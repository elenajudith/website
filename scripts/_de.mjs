import fs from 'node:fs';import {load} from 'cheerio';import path from 'node:path';
const files=[];(function w(d){for(const f of fs.readdirSync(d)){const p=path.join(d,f);fs.statSync(p).isDirectory()?w(p):f.endsWith('.html')&&files.push(p)}})('dist/en');
const de=/[äöüßÄÖÜ]|\b(und|der|die|das|ich|nicht|mit|für|eine?|ist|auf|sich|wir|du|dich|mir|mich|auch|wie|zu|von|bei|dass|mein|meine|dir|euch|ihr|es|sehr|war|hat|habe|uns|Danke|DANKE|Schön)\b/i;
const keys=new Map();
for(const p of files){const $=load(fs.readFileSync(p,'utf8'));$('script,style').remove();
 $('body *').contents().each((i,n)=>{if(n.type==='text'){const t=n.data.replace(/\s+/g,' ').trim();if(t.length>1&&de.test(t)&&!keys.has(t))keys.set(t,p)}});
 $('[alt],[aria-label],[title],[placeholder]').each((i,e)=>{for(const a of ['alt','aria-label','title','placeholder']){const t=($(e).attr(a)||'').trim();if(t&&de.test(t)&&!keys.has(t))keys.set(t,p+' @'+a)}});}
const o={};for(const [k,v] of keys)o[k]=v;fs.writeFileSync('/home/claude/dekeys.json',JSON.stringify(o,null,1));
console.log(keys.size,[...keys.keys()].join('').length);
