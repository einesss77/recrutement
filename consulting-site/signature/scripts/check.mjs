import {canIndex,seoConfig} from '../src/seo.mjs';
import {readFile,readdir,stat} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import assert from 'node:assert/strict';
const root=resolve(import.meta.dirname,'../dist');
async function walk(dir){const result=[];for(const entry of await readdir(dir,{withFileTypes:true})){const p=join(dir,entry.name);if(entry.isDirectory())result.push(...await walk(p));else result.push(p)}return result}
const files=await walk(root),pages=files.filter(p=>p.endsWith('.html'));
const roles=['developpeur-fullstack','data-engineer','ingenieur-ia'];
for(const page of pages){
 const route=page.slice(root.length).replaceAll('\\','/');
 if(route.startsWith('/gestion-realisations/'))continue;
 const html=await readFile(page,'utf8');
 assert.doesNotMatch(route,/\/realisations\//,route);
 if(/^\/(?:en\/)?index\.html$/.test(route)){
  const sections=[...html.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual(sections.slice(0,3),['outsourcing','suivi','accompagnements'],route);
  const management=html.match(/<section [^>]*id="suivi"[^>]*>(.*?)<\/section>/s)?.[1]||'';
  assert.equal((management.match(/<article /g)||[]).length,4,route);
  assert.doesNotMatch(management,/cb-report|data-period|data-moment|\s+hidden[ >]/);
  assert.ok(management.includes(route.startsWith('/en/')?'One point of contact':'Un seul interlocuteur'),route);
 }
 assert.doesNotMatch(html,/référent|your B(?:&amp;|&)M lead|cb-report|sample-week/i,route);
 assert.doesNotMatch(html,/\/realisations\/|product[- ]designer|architecte[- ]cloud|cloud architect|product[- ]owner|developpeur-back-end|back-end developer|développeur back-end|exemple fictif|fictional example/i,route);
 if(/^\/(?:en\/)?(?:profils-et-squads\/)?index\.html$/.test(route)){
  const entries=[...html.matchAll(route.includes('/profils-et-squads/')
    ? /<details id="([^"]+)"[^>]*>(.*?)<\/details>/gs
    : /<details id="([^"]+)"[^>]*>(.*?<\/details>\s*<a [^>]+>)/gs)];
  assert.deepEqual(entries.map(([,slug])=>slug),roles,route);
  for(const [,slug,section] of entries){
   assert.ok(section.includes('href="'+(route.startsWith('/en/')?'/en':'')+'/contact/?besoin=profil&amp;profil='+slug+'"'),route+' contact '+slug);
  }
 }
 if(route.endsWith('/contact/index.html')){
  assert.deepEqual(Object.keys(JSON.parse(html.match(/data-profiles='([^']+)'/)[1])),roles,route);
 }
}
let links=0;
for(const page of pages){const html=await readFile(page,'utf8');assert.equal((html.match(/<h1[ >]/g)||[]).length,1,`One H1: ${page}`);assert(html.includes(page.slice(root.length).replaceAll(String.fromCharCode(92),'/').startsWith('/en/')?'lang="en"':'lang="fr"'),page);const route='/'+page.slice(root.length+1).replaceAll(String.fromCharCode(92),'/').replace(/index\.html$/,'');const expected=seoConfig().indexing&&canIndex(route)?'index,follow,max-image-preview:large':'noindex,follow';assert(html.includes('content="'+expected+'"'),`Indexation policy: ${page}`);for(const match of html.matchAll(/(?:href|src)="([^"#]+)(?:#[^"]*)?"/g)){const url=match[1].replaceAll('&amp;','&');if(!url.startsWith('/'))continue;const pathname=new URL(url,'http://localhost').pathname;let target=resolve(root,'.'+pathname);try{if((await stat(target)).isDirectory())target=join(target,'index.html');await stat(target)}catch{throw new Error(`Missing link or asset: ${url} from ${page}`)}links++}}
const fonts=await readFile(join(root,'assets/fonts.css'),'utf8');for(const match of fonts.matchAll(/url\(([^)]+)\)/g)){const target=resolve(root,'assets',match[1]);assert((await stat(target)).size>1000,`Font: ${target}`)}
console.log(`Passed: ${pages.length} pages, ${links} internal links/assets, local fonts, unique H1s, environment-aware indexation.`);

for(const file of files){const relative=file.slice(root.length+1).replaceAll('\\','/');assert(!/(^|\/)(\.local|config\.json|projects\.json)(\/|$)/i.test(relative),'No private data in build: '+relative)}
