"""Inventory Thai equivalents of production pages and audit a release candidate."""
import argparse
import csv
import json
import re
import xml.etree.ElementTree as ET
from functools import lru_cache
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

SITE = "https://www.ddnzglobal.com"
LOCALES = {"zh", "zh-cn", "ru", "fr", "es", "ar", "pt", "tr", "id", "pl", "th"}


def public_path(url):
    parsed = urlsplit(url)
    if f"{parsed.scheme}://{parsed.netloc}" != SITE or parsed.query or parsed.fragment:
        raise ValueError(f"Expected a canonical DDNZ URL: {url}")
    pathname = unquote(parsed.path)
    if not pathname.startswith("/") or pathname.startswith("//") or not pathname.endswith("/"):
        raise ValueError(f"Expected a trailing-slash page: {url}")
    if any(part in {".", ".."} for part in pathname.split("/")):
        raise ValueError(f"Unsafe page path: {url}")
    return pathname


def sitemap(path):
    rows = {}
    for item in ET.parse(path).getroot().findall("{*}url"):
        location = item.findtext("{*}loc")
        pathname = public_path(location)
        if pathname in rows:
            raise ValueError(f"Duplicate page: {location}")
        rows[pathname] = {
            tag.get("hreflang").lower(): public_path(tag.get("href"))
            for tag in item.findall("{*}link") if tag.get("rel") == "alternate"
        }
    if "/" not in rows:
        raise ValueError(f"No homepage in {path}")
    return rows


def base(path):
    segments = path.strip("/").split("/")
    if segments[0] in LOCALES:
        segments = segments[1:]
    return "/" + "/".join(segments).rstrip("/") + ("/" if any(segments) else "")


def page_family(path):
    if path.startswith("/blog/"):
        return "articles"
    if path.startswith("/shipping-from-china-to-"):
        return "freight routes"
    if path.startswith("/services/"):
        return "freight services"
    if path.startswith("/sourcing-services"):
        return "buyer services"
    if path in {"/", "/about/", "/how-we-work/", "/get-a-quote/", "/insights/", "/products/"}:
        return "core"
    return "product pages and tools"


def production_groups(production):
    by_default = {}
    for path, alternates in production.items():
        if path.startswith("/th/"):
            continue
        if path.startswith("/blog/") or "/blog/" in path:
            declared = alternates.get("x-default")
            key = declared if declared in production else path
        else:
            key = base(path)
        by_default.setdefault(key, []).append(path)
    routes = {}
    for key, members in by_default.items():
        preferred = next((path for path in members if path == base(path)), key)
        source = preferred if preferred in members else sorted(members)[0]
        thai = "/th" + base(source)
        if thai in routes:
            raise ValueError(f"Two production content groups would use {thai}: {routes[thai]['source']} and {source}")
        routes[thai] = {"family": page_family(base(source)), "source": source, "members": sorted(members)}
    return dict(sorted(routes.items()))


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.lang = ""
        self.canonicals = []
        self.alternates = {}
        self.robots = []
        self.anchor_ids = set()
        self.links = []
        self.main_count = 0
        self.main_depth = 0
        self.main_text = []
        self.h1_count = 0
        self.main_h1 = 0
        self.in_head = False
        self.in_title = False
        self.nontext = 0
        self.title = []
        self.description = ""

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "html":
            self.lang = a.get("lang", "")
        if tag == "head":
            self.in_head = True
        if tag == "title" and self.in_head:
            self.in_title = True
        if tag in {"script", "style"}:
            self.nontext += 1
        if tag == "main":
            self.main_count += 1
            self.main_depth += 1
        if tag == "h1":
            self.h1_count += 1
            if self.main_depth:
                self.main_h1 += 1
        if tag == "link" and a.get("rel") == "canonical":
            self.canonicals.append(a.get("href"))
        if tag == "link" and a.get("rel") == "alternate" and a.get("hreflang"):
            self.alternates[a["hreflang"].lower()] = a.get("href")
        if tag == "meta" and a.get("name") == "robots":
            self.robots.append(a.get("content", ""))
        if tag == "meta" and a.get("name") == "description":
            self.description = a.get("content", "")
        if a.get("id"):
            self.anchor_ids.add(a["id"])
        if tag == "a" and a.get("href"):
            self.links.append((a["href"], a.get("hreflang", "").lower(), bool(self.main_depth)))

    def handle_endtag(self, tag):
        if tag == "main" and self.main_depth:
            self.main_depth -= 1
        if tag == "head":
            self.in_head = False
        if tag == "title":
            self.in_title = False
        if tag in {"script", "style"} and self.nontext:
            self.nontext -= 1

    def handle_data(self, data):
        if self.main_depth and not self.nontext:
            self.main_text.append(data)
        if self.in_title:
            self.title.append(data)


def audit(candidate_root, production, groups, index):
    @lru_cache(None)
    def load(path):
        source = candidate_root / path.lstrip("/") / "index.html"
        if not source.is_file():
            return None
        page = Page()
        page.feed(source.read_text(encoding="utf-8"))
        return page

    thai_chars = re.compile(r"[ก-๛]")
    issues = []
    english_handoffs = set()
    for path in sorted(production.keys() - index.keys()):
        issues.append((path, "production URL missing from candidate sitemap"))
    for thai, group in groups.items():
        if thai not in index:
            issues.append((thai, "Thai URL missing from candidate sitemap"))
            continue
        page = load(thai)
        if page is None:
            issues.append((thai, "missing static HTML"))
            continue
        h1_count = page.h1_count if group["family"] == "articles" else page.main_h1
        if page.lang != "th" or page.main_count != 1 or h1_count != 1:
            issues.append((thai, "expected Thai document language, one main, and one static H1"))
        if page.canonicals != [SITE + thai] or any("noindex" in token.lower() for token in page.robots):
            issues.append((thai, "wrong canonical or noindex"))
        if not all(thai_chars.search(value) for value in ("".join(page.title), page.description, "".join(page.main_text))):
            issues.append((thai, "missing Thai title, description, or body"))
        if page.alternates.get("th") != SITE + thai or index[thai].get("th") != thai:
            issues.append((thai, "Thai self alternate missing from HTML or sitemap"))
        expected_sources = set(group["members"])
        html_sources = set(page.alternates.values())
        for path in sorted(expected_sources):
            existing = load(path)
            if (SITE + path not in html_sources or path not in index[thai].values() or
                not existing or existing.alternates.get("th") != SITE + thai or
                index.get(path, {}).get("th") != thai):
                issues.append((thai, f"no reciprocal Thai alternate for {path}"))
        equivalent = set(page.alternates.values())
        for href, lang, within_main in page.links:
            absolute = urlsplit(urljoin(SITE + thai, href))
            if f"{absolute.scheme}://{absolute.netloc}" != SITE:
                continue
            if not absolute.path.endswith("/") and Path(absolute.path).suffix:
                continue
            path_only = absolute._replace(query="", fragment="").geturl().rstrip("/") + "/"
            try:
                target_path = public_path(path_only)
            except ValueError:
                issues.append((thai, f"invalid same-site path: {href}"))
                continue
            translated = load(target_path)
            if target_path.startswith("/th/"):
                if translated is None:
                    issues.append((thai, f"broken Thai link: {href}"))
                elif absolute.fragment and unquote(absolute.fragment) not in translated.anchor_ids:
                    issues.append((thai, f"Thai anchor absent from the static target: {href}"))
            elif within_main and SITE + target_path not in equivalent:
                local = "/th" + base(target_path)
                if local in groups:
                    english_handoffs.add((thai, href, lang or "unspecified"))
    return issues, sorted(english_handoffs)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("production_sitemap", type=Path)
    parser.add_argument("candidate", type=Path, help="Build output directory with candidate sitemap")
    parser.add_argument("output", type=Path)
    parser.add_argument("--inventory", action="store_true", help="Report coverage without requiring full release readiness")
    args = parser.parse_args()
    production = sitemap(args.production_sitemap)
    index = sitemap(args.candidate / "sitemap.xml")
    groups = production_groups(production)
    issues, handoffs = audit(args.candidate, production, groups, index)
    args.output.mkdir(parents=True, exist_ok=True)
    counts = {}
    with (args.output / "泰语页面清单.csv").open("w", encoding="utf-8-sig", newline="") as file:
        writer = csv.writer(file)
        writer.writerow(["页面类型", "生产源页", "计划泰语路径", "候选站点地图有此泰语路径", "生产版语言路径"])
        for thai, match in groups.items():
            family = counts.setdefault(match["family"], {"groups": 0, "thai_in_candidate": 0})
            family["groups"] += 1
            family["thai_in_candidate"] += thai in index
            writer.writerow([match["family"], match["source"], thai, "有" if thai in index else "待完成",
                             " | ".join(match["members"])])
    report = {
        "production_urls": len(production),
        "production_groups": len(groups),
        "thai_in_candidate": sum(route in index for route in groups),
        "groups_by_family": counts,
        "candidate_routes_outside_production": sorted(set(index) - set(production) - set(groups)),
        "issues": sorted(set(issues)),
        "thai_content_links_outside_thai": handoffs,
    }
    (args.output / "覆盖与链接检查.json").write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n")
    print(json.dumps({k: v for k, v in report.items() if k not in {"issues", "thai_content_links_outside_thai"}},
                     ensure_ascii=False, indent=2))
    print(f"{len(report['issues'])} coverage issues, {len(handoffs)} Thai content links to other language pages.")
    if not args.inventory and (issues or handoffs):
        raise SystemExit(1)


if __name__ == "__main__":
    main()
