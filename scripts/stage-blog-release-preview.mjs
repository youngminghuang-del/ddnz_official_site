// Local/PR preview only. Production still requires strict live Notion Published status.
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
const read=async f=>JSON.parse(await fs.readFile(f,'utf8'));
const {releases}=await read('src/data/blog-release-manifest.json');const data=await read('src/data/notionBlogData.json');
for(const e of releases){
 const r=await read(e.release_file),g=await read(e.schema_file),a=g['@graph'].find(n=>n['@type']==='BlogPosting');
 let post=data.find(p=>p.id===e.notion_page_id);
 const fields={...(post && post.language!==e.language ? {slug:e.slug,language:e.language,title:a.headline,summary:a.description}:{}),...(r.editorialTitle ? {title:r.editorialTitle} : {}),...(r.editorialSummary ? {summary:r.editorialSummary} : {}),date:r.articleDate,lastEdited:r.modifiedAt || r.articleDate,content:r.content,toc:r.toc,wordCount:r.wordCount,readMinutes:r.readMinutes,reviewer:r.reviewer,thumbnailUrl:e.cover};
 if(post)Object.assign(post,fields);
 else data.unshift({id:e.notion_page_id,slug:e.slug,status:'Published',title:a.headline,summary:a.description,language:e.language,category:'Project Logistics',leadGoal:'Freight Export',productCategory:'Not Applicable',qualityScore:88,lastVerified:r.approvedAt,primaryCTA:'Freight Quote',evidenceCount:1,topicCount:1,auditCount:1,reviewMode:'human',governed:true,...(r.governance || {}),...fields});
}
// These linked articles predate the manifest and are absent from the committed
// Notion snapshot. Use their approved release files for offline previews only.
// A standalone catalog can be staged without the site-specific supplement.
const supplement = 'scripts/linked-article-previews.json';
const linkedArticles = existsSync(supplement) ? await read(supplement) : [];
for (const {file, post} of linkedArticles) {
  if (data.some(p => p.id === post.id || (p.language === post.language && p.slug === post.slug))) continue;
  const release = await read(file);
  if (release.slug !== post.slug || release.language !== post.language || !release.content) {
    throw new Error('Mismatched linked article preview: ' + file);
  }
  const {content, toc, wordCount, readMinutes, reviewer} = release;
  data.push({...post, content, toc, wordCount, readMinutes, reviewer});
}
await fs.writeFile('src/data/notionBlogData.json',JSON.stringify(data,null,2)+'\n');
