import {randomBytes,randomInt,createHash} from 'node:crypto';
import {writeFileSync} from 'node:fs';
const names=['Victor','Mevin','Rachael','Erick','Larry','Justus'];
let recipients; do {recipients=[...names]; for(let i=5;i>0;i--){let j=randomInt(i+1); [recipients[i],recipients[j]]=[recipients[j],recipients[i]]}}while(recipients.some((n,i)=>n===names[i]));
const records={}, links={}; names.forEach((name,i)=>{const token=randomBytes(32).toString('base64url'); records[createHash('sha256').update(token).digest('hex')]={name,recipient:recipients[i]};links[name]=`/#${token}`});
writeFileSync('.env.local',`SANTA_DRAW=${JSON.stringify(records)}\n`,{mode:0o600,flag:'wx'});writeFileSync('private-links.json',JSON.stringify(links,null,2),{mode:0o600,flag:'wx'});console.log('Created private links and draw. Do not commit either file.');
