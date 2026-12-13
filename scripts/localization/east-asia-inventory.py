"""Inventory Japanese and Korean expansion from canonical production language groups."""
import argparse
import csv
import json
import xml.etree.ElementTree as ET
from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit

SITE = 'https://www.ddnzglobal.com'
LANGUAGES = {'zh-cn', 'ru', 'fr', 'es', 'ar', 'pt', 'tr', 'th', 'vi', 'id', 'pl', 'ja', 'ko'}
CORE = {'/', '/about/', '/how-we-work/', '/get-a-quote/', '/insights/', '/products/'}


def split(url):
    path = urlsplit(url).path
    parts = path.strip('/').split('/')
    lang = parts.pop(0) if parts[0] in LANGUAGES else 'en'
    return lang, '/' + '/'.join(parts).strip('/') + ('/' if any(parts) else '')


def category(path):
    if '/blog/' in path:
        return '文章'
    if path.startswith(('/shipping-from-china-to-', '/air-freight-from-china-to-')):
        return '国家、地区与货运路线'
    if path.startswith('/services/'):
        return '货运服务'
    if path.startswith('/sourcing-services'):
        return '采购支持'
    return '全站核心' if path in CORE else '产品与工具'


def read(path):
    groups = {}
    for row in ET.parse(path).getroot():
        url = row.findtext('{*}loc')
        if urlsplit(url).netloc != 'www.ddnzglobal.com':
            raise ValueError(url)
        lang, base = split(url)
        if base.startswith('/blog/'):
            default = next((tag.attrib['href'] for tag in row.findall('{*}link')
                if tag.attrib.get('hreflang') == 'x-default'), url)
            base = urlsplit(default).path
        group = groups.setdefault(base, {})
        if lang in group and group[lang] != url:
            raise ValueError(f'Conflicting URL for {base} {lang}')
        group[lang] = url
    return groups


def main():
    cli = argparse.ArgumentParser()
    cli.add_argument('production', type=Path)
    cli.add_argument('candidate', type=Path)
    cli.add_argument('output', type=Path)
    args = cli.parse_args()
    original = read(args.production)
    candidate = read(args.candidate)
    args.output.mkdir(parents=True, exist_ok=True)
    counts = Counter()
    with (args.output / '页面台账.csv').open('w', newline='', encoding='utf-8-sig') as file:
        rows = csv.writer(file)
        rows.writerow(['栏目', '内容组', '正式参考', '现有语种', '日语路径', '日语状态', '韩语路径', '韩语状态'])
        for base, locales in sorted(original.items(), key=lambda item: (category(item[0]), item[0])):
            family = category(base)
            counts[family] += 1
            cells = []
            for lang in ('ja', 'ko'):
                published = locales.get(lang)
                preview = candidate.get(base, {}).get(lang)
                if family == '文章':
                    cells += ['', '保留现有语种及原网址']
                    continue
                if set(locales) == {'zh-cn'}:
                    cells += ['', '正式站中文专页，沿用现有语种范围']
                    continue
                target = urlsplit(preview or published).path if published or preview else f'/{lang}{base}'
                status = '已上线' if published else '本机已生成' if preview else '待本地化'
                counts[lang + ':' + status] += 1
                cells += [target, status]
            rows.writerow([family, base, locales.get('en') or next(iter(locales.values())),
                ', '.join(locales), *cells])
    print(json.dumps(dict(counts), ensure_ascii=False))


if __name__ == '__main__':
    main()
