import * as fs from 'node:fs';const check=(l:string)=>{
const s=l.replace(/\r$/,'').replaceAll(' ','').toUpperCase();
const cc=/^[A-Z]{2}/.test(s)?s.slice(0,2):'XX';
let ok=s.length>=15&&s.length<=34&&/^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(s);
let rem=0;for(const ch of s.slice(4)+s.slice(0,4)){
const c=ch.charCodeAt(0);rem=c<58?(rem*10+c-48)%97:(rem*100+c-55)%97;}
return cc+(ok&&rem===1?' VALID':' INVALID');};
const run=(t:string)=>{const a=t.split('\n');
if(!a[a.length-1])a.pop();return a.length?a.map(check).join('\n')+'\n':'';}
const f=fs.existsSync('/input')?fs.readdirSync('/input'):[];
const g=f.filter(x=>x.endsWith('.in')).sort();
g.length?(fs.mkdirSync('/output',{recursive:true}),g.forEach(x=>
fs.writeFileSync('/output/'+x.slice(0,-3)+'.out',
run(fs.readFileSync('/input/'+x,'utf8'))))):process.stdout.write(
run(fs.readFileSync(0,'utf8')));
