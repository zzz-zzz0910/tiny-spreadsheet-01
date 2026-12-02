import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs'
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env
const E=x=>({e:x}),e=v=>v&&v.e,V=E('#VALUE!'),A=E('#N/A'),G=E('#DIV/0!'),U=E('#NUM!'),M=E('#NAME?'),Rf=E('#REF!')
const F=x=>Number.isFinite(x)?x:U,nu=v=>typeof v=='number',st=v=>typeof v=='string',bo=v=>typeof v=='boolean'
function N(v){if(nu(v))return v;if(v==null)return 0;if(e(v))return v;if(bo(v))return v?1:0;const m=/^([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)(%?)$/.exec(v.trim());return m?m[4]?+m[1]/100:+m[1]:V}
const T=v=>st(v)?v:v==null?'':e(v)?v:bo(v)?v?'TRUE':'FALSE':''+ +v.toPrecision(15)
function B(v){if(bo(v))return v;if(e(v))return v;if(v==null)return false;if(nu(v))return v!==0;return/^true$/i.test(v)?true:/^false$/i.test(v)?false:V}
const R=v=>nu(v)?0:st(v)?1:2
function Y(a,b){a??=[0,'',false][R(b)];b??=[0,'',false][R(a)];const x=R(a),y=R(b);if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return x!=y?x<y?-1:1:a<b?-1:a>b?1:0}
const D=(y,m,d)=>Date.UTC(y,m-1,d)/864e5,EP=D(1899,12,30),C=n=>new Date((n+EP)*864e5).toISOString().slice(0,10).split('-').map(Number)
const K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)]
function P(s){const t=[];let m,i=0;K.lastIndex=0;while(K.lastIndex<s.length&&(m=K.exec(s)))t.push(m);const op=v=>t[i]?.[5]==v,lv=['<><=>=','&','+-','*/','^'],ex=d=>{let a=d>4?pc():ex(d+1);while(t[i]&&lv[d]?.includes(t[i][5]))a=['b',t[i++][5],a,ex(d+1)];return a},pr=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replace(/""/g,'"')];if(x[3]){const[p,q=p]=x[3].replace(/\$/g,'').split(':').map(at);return['g',[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])],p==q]}if(x[4]){const w=x[4].toUpperCase(),a=[];if(!op('('))return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['m',w];for(i++;!op(')');op(',')&&i++)a.push(ex(0));i++;return['f',w,a]}const z=ex(0);i++;return z},un=()=>(op('-')||op('+')?['n',t[i++][5],un()]:pr()),pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};return ex(0)}
function W(text){
const cs=new Map(),ord=[]
for(const line of text.split('\n').filter(Boolean)){const[ref,s]=line.split('\t'),[c,r]=at(ref),x={};if(s[0]=='='){x.a=P(s.slice(1));ord.push(ref)}else x.v=s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);cs.set(r*32+c,x)}
const fs=[...cs.values()].filter(x=>x.a)
const dep=new Map(),w=(n,d)=>{if(n[0]=='g'){const q=n[1];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const g=cs.get(r*32+c);if(g&&g.a)d.add(g)}}else if(n[0]=='b'){w(n[2],d);w(n[3],d)}else if(n[0]=='n')w(n[2],d);else if(n[0]=='p')w(n[1],d);else if(n[0]=='f')for(const a of n[2])w(a,d)}
for(const f of fs){const d=new Set();w(f.a,d);dep.set(f,d)}
const ci=new Set()
for(const f of fs){const s=new Set(dep.get(f));for(const g of s)for(const h of dep.get(g))s.add(h);if(s.has(f))ci.add(f)}
const get=(c,r)=>{const x=cs.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(ci.has(x))return E('#CIRC!');if(x.v==null)x.v=ev(x.a)??0;return x.v}
const q=n=>n[0]=='g'?n[1]:null
const all=r=>{const o=[];for(let y=r[1];y<=r[3];y++)for(let c=r[0];c<=r[2];c++)o.push(get(c,y));return o}
const it=(a,f)=>{for(const x of a){const r=q(x);if(r)for(const v of all(r)){const z=f(v,1);if(e(z))return z}else{const z=f(ev(x),0);if(e(z))return z}}}
const ns=a=>{const o=[];const z=it(a,(v,r)=>{if(r){if(e(v))return v;if(nu(v))o.push(v)}else{const w=N(v);if(e(w))return w;o.push(w)}});return e(z)?z:o}
const lk=(v,l,t)=>{let f=-1,k=-1;for(const x of l){k++;if(x==null||e(x)||R(x)!=R(v))continue;const o=Y(x,v);if(t==0){if(o==0)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f}
const Z=v=>{const x=N(v);return e(x)?x:Math.trunc(x)}
const ze=x=>Z(ev(x))
const ac=(a,l,h)=>a.length<l||a.length>h
const sd=(a,l)=>{if(ac(a,1,2))return V;const t=T(ev(a[0]));if(e(t))return t;const n=a.length==2?ze(a[1]):1;if(e(n))return n;if(n<0)return V;return l?t.slice(0,n):t.slice(-n||9e9)}
const pt=(a,k)=>{if(ac(a,1,1))return V;let n=N(ev(a[0]));if(e(n))return n;if((n=n|0)<61||n>2958465)return U;return C(n)[k]}
function ev(n){const k=n[0];if(k=='l')return n[1];if(k=='g')return n[2]?get(n[1][0],n[1][1]):V;if(k=='m')return M;if(k=='n'){const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return e(x)?x:-x||0}if(k=='p'){const x=N(ev(n[1]));return e(x)?x:x/100}if(k=='f'){const f=FN[n[1]];return f?f(n[2]):M}return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(op,a,b){if(op=='&'){const s=T(a);if(e(s))return s;const t=T(b);return e(t)?t:s+t}if('=<>'.includes(op[0])){if(e(a))return a;if(e(b))return b;const o=Y(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;if(op!='^')return op=='/'?y==0?G:F(x/y):F(op=='+'?x+y:op=='-'?x-y:x*y);if(x==0)return y==0?U:y<0?G:0;const p=x**y;return p!=p?U:F(p)}
const ex=(a,h)=>{const x=ns(a);return e(x)?x:x.reduce((m,y)=>h?y>m?y:m:y<m?y:m,x[0]??0)}
const sm=a=>{const x=ns(a);return e(x)?x:[x.reduce((s,y)=>s+y,0),x.length]}
const FN={SUM:a=>{const s=sm(a);return e(s)?s:F(s[0])},AVERAGE:a=>{const s=sm(a);return e(s)?s:s[1]?F(s[0]/s[1]):G},MIN:a=>ex(a,0),MAX:a=>ex(a,1),COUNT:a=>{let n=0;it(a,(v,r)=>{if(nu(v))n++;else if(!r&&(bo(v)||st(v)&&!e(N(v))))n++});return n},IF:a=>{if(ac(a,2,3))return V;const c=B(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},VLOOKUP:a=>{if(ac(a,3,4))return V;const v=ev(a[0]);if(e(v))return v;if(v==null)return A;const r=q(a[1]);if(!r)return V;const col=ze(a[2]);if(e(col))return col;const ap=a.length==4?B(ev(a[3])):true;if(e(ap))return ap;if(col<1)return V;if(col>r[2]-r[0]+1)return Rf;const k=lk(v,all([r[0],r[1],r[0],r[3]]),ap?1:0);return k<0?A:get(r[0]+col-1,r[1]+k)},INDEX:a=>{if(ac(a,2,3))return V;const r=q(a[0]);if(!r)return V;let row=ze(a[1]),col=a.length==3?ze(a[2]):1;if(e(row))return row;if(e(col))return col;if(a.length<3&&r[1]==r[3]&&r[2]>r[0]){col=row;row=1}if(row<1||col<1)return V;if(row>r[3]-r[1]+1||col>r[2]-r[0]+1)return Rf;return get(r[0]+col-1,r[1]+row-1)},MATCH:a=>{if(ac(a,2,3))return V;const v=ev(a[0]);if(e(v))return v;if(v==null)return A;const r=q(a[1]);if(!r)return V;let t=a.length==3?ze(a[2]):1;if(e(t))return t;t=Math.sign(t);if(r[1]!=r[3]&&r[0]!=r[2])return A;const k=lk(v,all(r),t);return k<0?A:k+1},CONCAT:a=>{let s='';const z=it(a,v=>{const t=T(v);if(e(t))return t;s+=t});return e(z)?z:s},LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>{if(ac(a,1,1))return V;const t=T(ev(a[0]));return e(t)?t:t.length},DATE:a=>{if(ac(a,3,3))return V;const p=a.map(ze);if(p.some(e))return p.find(e);if(p[0]<1900||p[0]>9999)return U;const mo=p[0]*12+p[1]-1,yy=mo/12|0,s=D(yy,mo-yy*12+1,1)+p[2]-1-EP;return s<61||s>2958465?U:s},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)}
return ord.map(ref=>{const[c,r]=at(ref),v=get(c,r);return ref+'\t'+(e(v)?v.e:st(v)?JSON.stringify(v):bo(v)?v?'TRUE':'FALSE':''+v)+'\n'}).join('')
}
for(const id of b(I).sort()){const o=O+'/'+id;a(o,{recursive:true});d(o+'/values.txt',W(c(I+'/'+id+'/workbook.txt','utf8')))}
