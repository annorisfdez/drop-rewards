import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
const files=['index.html','custom.css','custom.js',...readdirSync('_astro').filter(f=>/\.(js|css)$/.test(f)).map(f=>'_astro/'+f)];
const missing=new Set();
for(const file of files){
 const text=readFileSync(file,'utf8');
 for(const match of text.matchAll(/["'`(]((?:\/assets\/|\/_astro\/|\/draco\/|\.\/)[^"'`\s)${}]+\.(?:js|css|avif|webp|png|svg|glb|woff2?|ttf|otf|wasm))["'`)]/gi)){
  const resource=match[1];const path=resource.startsWith('/')?'.'+resource:resolve(dirname(file),resource);
  if(!existsSync(path))missing.add(`${file}: ${resource}`);
 }
}
for(const [mode,count] of [['landscape',801],['portrait',800]]){
 for(let n=0;n<count;n++)if(!existsSync(`assets/sequence/${mode}/seq-${n}.avif`))missing.add(`sequence/${mode}/seq-${n}.avif`);
}
if(missing.size){console.error('Missing resources:',...missing);process.exit(1);}
console.log('Verified static resources and all 1,601 animation frames');
