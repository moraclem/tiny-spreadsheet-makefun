import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:u='/input',MAKEFUN_OUTPUT_DIR:v='/output'}=process.env;
let[D,V,R,N,A,U,Z]='DIV/0! VALUE! REF! NAME? N/A NUM! CIRC!'.split(' ').map(e=>({e:'#'+e}));
const fin=x=>x*0==0?x:U;
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function tn(v){if(v===+v)return v;if(v==null)return 0;if(v?.e)throw v;if(v===v+''){let m=NT.exec(v);if(!m)throw V;return+m[1]/(m[2]?100:1)}return+v}
function tt(v){if(v===v+'')return v;if(v==null)return'';if(v?.e)throw v;return v!==+v?v?'TRUE':'FALSE':''+ +v.toPrecision(15);}
function tb(v){if(v?.e)throw v;if(v==null)return false;if(v===+v)return v!==0;if(v===v+''){let u=v.toUpperCase();if(u=='TRUE')return true;if(u=='FALSE')return false;throw V}return v}
const chk=v=>{if(v?.e)throw v;return v};
const rk=v=>v===+v?0:v===v+''?1:2;
const bl=v=>v===+v?0:v===v+''?'':false;
function cmp(a,b){a=a??bl(b);b=b??bl(a);let x=rk(a),y=rk(b);if(x-y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
function lk(v,L,t){let f=-1,w=rk(v);for(let k=0;k<L.length;k++){let x=L[k];if(x==null||x.e||rk(x)!=w)continue;let o=cmp(x,v);if(!t){if(!o)return k}else if(o*t<=0)f=k;else break}return f}
const wn=a=>Math.trunc(tn(a()));
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?)(?![\w.(])|([\w.]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let Tt,J,at,DP;
function tk(f){let t=[],m,k,v;for(TR.lastIndex=0;TR.lastIndex<f.length&&(m=TR.exec(f));){k=0;while(m[++k]===undefined);v=m[k];t.push('nsrwo'[k-1]+(k==2?v.slice(1,-1).replaceAll('""','"'):k==3?v.replace(/\$/g,''):k==4?v.toUpperCase():v))}J=0;return t}
function pe(p){let t=Tt[J++]||'w?',a;
if('ns'.includes(t[0]))a=()=>t[0]=='n'?+t.slice(1):t.slice(1);
else if(t[0]=='r'){let s=t.slice(1),q=s.split(':'),x=q[0],y=q[1]||x,A=x.charCodeAt(0)&31,B=+x.slice(1),C=y.charCodeAt(0)&31,D=+y.slice(1),w=[A<C?A:C,B<D?B:D,A<C?C:A,B<D?D:B],f;if(!q[1]){DP.push(B*32+A);f=()=>cv(B*32+A)}else{for(let r=w[1],c;r<=w[3];r++)for(c=w[0];c<=w[2];c++)DP.push(r*32+c);f=()=>V}f.q=w;a=f}
else if(t[0]=='w'){let w=t.slice(1);if(Tt[J]=='o('){J++;let g=[];while(Tt[J]&&Tt[J]!='o)'){g.push(pe(0));if(Tt[J]=='o,')J++;}J++;a=()=>fn(w,g);}else a=()=>w=='TRUE'||w=='FALSE'?w[0]=='T':N}
else if(t=='o('){a=pe(0);J++;}else if(t[0]=='o'){let x=pe(6);a=()=>t=='o+'?x():-tn(x())||0;}else a=()=>N;
for(;;){let u=Tt[J];if(!u||u[0]!='o')break;let o=u.slice(1);if(o=='%'){J++;let l=a;a=()=>tn(l())/100;continue}let q=+'111233445'['=<>&+-*/^'.indexOf(o[0])];if(!(q>=p))break;J++;let l=a,r=pe(q+1);a=()=>{if(o=='&'){let x=tt(l()),y=tt(r());return x+y}if('=<>'.includes(o[0])){let x=chk(l()),y=chk(r()),c=cmp(x,y);return o=='>='?c>=0:o=='<='?c<=0:o=='>'?c>0:o=='<'?c<0:o=='='?c==0:c!=0}let x=tn(l()),y=tn(r());if(o=='/')return y?fin(x/y):D;if(o=='^'){if(!x)return!y?U:y<0?D:0;let z=x**y;return z!=z?U:fin(z)}return fin(o=='+'?x+y:o=='-'?x-y:x*y)}}
return a}
function cv(k){let x=at[k];if(x==null)return null;if(!x.f)return x;if(x.m!=null)return x.m;if(cyc(k))return Z;let v;try{v=x.f()}catch(e){v=e}return x.m=v==null?0:v}
function cyc(k,t=k,s=[k]){for(let d of at[k].d){if(d==t)return 1;if(!s.includes(d)){s.push(d);if(at[d]?.f&&cyc(d,t,s))return 1}}return 0}
function co(q){let o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(cv(r*32+c));return o}
const ea=(g,f)=>{for(let a of g){let q=a.q;if(q)for(let v of co(q))f(v,1);else f(a)}};
const AC={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
function fn(n,g){let a=AC[n];if(a&&(g.length<(a/10|0)||g.length>a%10))return V;
if(/^(SUM|AVERAGE|MIN|MAX)$/.test(n)){let s=0,c=0,i=1/0,j=-i,a=v=>{s+=v;c++;i=v<i?v:i;j=v>j?v:j};ea(g,(v,r)=>{if(r){chk(v);if(v===+v)a(v)}else a(tn(v()))});return n=='SUM'?fin(s):n=='AVERAGE'?c?fin(s/c):D:c?n=='MIN'?i:j:0}
if(n=='COUNT'){let c=0;ea(g,(v,r)=>{if(r){if(v===+v)c++}else{try{v=v();if(v!=null){tn(v);c++}}catch{}}});return c}
if(n=='IF')return tb(g[0]())?g[1]():g.length==3?g[2]():false;if(n=='VLOOKUP'||n=='MATCH'){let v=chk(g[0]());if(v==null)return A;let q=g[1].q;if(!q)return V;
if(n=='VLOOKUP'){let col=wn(g[2]),ap=g.length==4?tb(g[3]()):true;if(col<1)return V;if(col>q[2]-q[0]+1)return R;let k=lk(v,co([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?A:cv((q[1]+k)*32+q[0]+col-1)}
let t=g.length==3?Math.sign(wn(g[2])):1;if(q[1]!=q[3]&&q[0]!=q[2])return A;let k=lk(v,co(q),t);return k<0?A:k+1}
if(n=='INDEX'){let q=g[0].q;if(!q)return V;let h=q[3]-q[1]+1,w=q[2]-q[0]+1,r=wn(g[1]),c=g.length==3?wn(g[2]):1;if(g.length<3&&h==1&&w>1)c=r,r=1;if(r<1||c<1)return V;if(r>h||c>w)return R;return cv((q[1]+r-1)*32+q[0]+c-1)}
if(n=='CONCAT'){let s='';ea(g,(v,r)=>{s+=tt(r?v:v())});return s}
if(n=='LEFT'||n=='RIGHT'){let t=tt(g[0]()),y=g.length==2?wn(g[1]):1;if(y<0)return V;return n=='LEFT'?t.slice(0,y):y?t.slice(-y):''}
if(n=='LEN')return tt(g[0]()).length
if(n=='DATE'){let[y,m,d]=g.map(wn);if(y<1900||y>9999)return U;let w=Date.UTC(y,m-1,d)/864e5+25569;if(!(w>=61&&w<=2958465))return U;return w}if(/^(YEAR|MONTH|DAY)$/.test(n)){let x=wn(g[0]);if(!(x>=61&&x<=2958465))return U;let d=new Date((x-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]['YMD'.indexOf(n[0])]}
return N}
for(let id of fs.readdirSync(u)){
let t=fs.readFileSync(u+'/'+id+'/workbook.txt','utf8');
at={};let ord=[];
for(let l of t.split('\n')){
if(!l)continue;let[ref,c]=l.split('\t'),k=+ref.slice(1)*32+ref.charCodeAt(0)-64;
if(c[0]=='='){Tt=tk(c.slice(1));DP=[];at[k]={f:pe(0),d:DP};ord.push([ref,k]);}
else at[k]=c[0]=="'"?c.slice(1):c=='TRUE'||c=='FALSE'?c[0]=='T':/^-?\d+(\.\d+)?$/.test(c)?+c:c;
}fs.mkdirSync(v+'/'+id,{recursive:true});
fs.writeFileSync(v+'/'+id+'/values.txt',ord.map(([ref,k])=>{let v=cv(k);return ref+'\t'+(v&&v.e?v.e:v==null?0:v===v+''?JSON.stringify(v):v!==+v?v?'TRUE':'FALSE':''+v)+'\n'}).join(''));
}
