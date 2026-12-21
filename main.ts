import f from'fs';let N=String.fromCharCode(10),U=c=>c>64&&c<91,D=c=>
c>47&&c<58,I='/input/',O='/output/',a,t,i,c,x,C=l=>{let s=l.replace(
/ /g,'').toUpperCase(),n=s.length,k=i=>s.charCodeAt(i),r=0,v=U(k(0))
&&U(k(1)),o=v&&D(k(2))&&D(k(3));n-=k(n-1)==13;for(i=4;i<n+4;i++)c=k(i
%n),r=(D(c)?r*10+c-48:U(c)?r*100+c-55:o=0)%97;return(v?s[0]+s[1]:'XX'
)+(o&&n>14&&n<35&&r==1?' VALID':' INVALID')},R=t=>(a=t.split(N),a.at(
-1)||a.pop(),a.length?a.map(C).join(N)+N:t),g=f.existsSync(I)?f.
readdirSync(I).filter(x=>x.endsWith('.in')):[];g[0]?f.mkdirSync(O,{
recursive:true}):g.push(0);for(x of g)t=R(''+f.readFileSync(x?I+x:0))
,x?f.writeFileSync(O+x.slice(0,-3)+'.out',t):process.stdout.write(t)
