import * as fs from 'node:fs';
const NL=String.fromCharCode(10),CR=String.fromCharCode(13);
const isU=(c:number)=>c>=65&&c<=90,isD=(c:number)=>c>=48&&c<=57;
const check=(l:string)=>{
let s=(l.endsWith(CR)?l.slice(0,-1):l).split(' ').join('').toUpperCase();
const a=isU(s.charCodeAt(0)),b=isU(s.charCodeAt(1)),cc=a&&b?s.slice(0,2):'XX';
let ok=a&&b&&isD(s.charCodeAt(2))&&isD(s.charCodeAt(3))&&s.length>14&&s.length<35;
let rem=0;for(let i=0;i<s.length;i++){const c=s.charCodeAt((i+4)%s.length);
if(isD(c))rem=(rem*10+c-48)%97;else if(isU(c))rem=(rem*100+c-55)%97;else ok=false;}
return cc+(ok&&rem===1?' VALID':' INVALID');};
const run=(t:string)=>{const a=t.split(NL);if(!a[a.length-1])a.pop();
return a.length?a.map(check).join(NL)+NL:'';};
const g=fs.existsSync('/input')?fs.readdirSync('/input'):[];
const ins=g.filter(x=>x.endsWith('.in')).sort();
ins.length?(fs.mkdirSync('/output',{recursive:true}),ins.forEach(x=>
fs.writeFileSync('/output/'+x.slice(0,-3)+'.out',
run(fs.readFileSync('/input/'+x,'utf8'))))):process.stdout.write(
run(fs.readFileSync(0,'utf8')));
