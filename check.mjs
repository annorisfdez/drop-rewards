import { readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
const files = readdirSync('_astro').filter(f => f.endsWith('.js')).map(f => '_astro/'+f).concat(['custom.js','server.mjs']);
let failed=0;
for(const file of files){const r=spawnSync(process.execPath,['--check',file],{encoding:'utf8'});if(r.status){failed++;console.error(file,r.stderr);}}
if(failed) process.exit(1);
console.log(`Syntax verified: ${files.length} JavaScript files`);
