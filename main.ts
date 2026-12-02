import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
const[V,Q,G,N,A,U,C]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const Z=v=>v?.e;

const TOK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let m;
function parse(s){const t=[];let x,i=0;while(x=TOK.exec(s))t.push(x);const o=v=>t[i]?.[5]===v,b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a},p=()=>{const e=t[i++];if(e[1])return['l',+e[1]];if(e[2])return['l',e[2].slice(1,-1).replace(/""/g,'"')];if(e[3]){const[a,c=a]=e[3].replace(/\$/g,'').split(':').map(at);return['g',[a[0],a[1],c[0],c[1]],a===c]}if(e[4]){const w=e[4],a=[];if(!o('('))return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['e'];for(i++;!o(')');o(',')&&i++)a.push(k());i++;return['f',w,a]}const a=k();i++;return a},n=()=>{let a=o('-')||o('+')?['n',t[i++][5],n()]:p();for(;o('%');i++)a=['p',a];return a},k=b(b(b(b(b(n,'^'),'*/'),'+-'),'&'),'=<><>><=>=');return k()}
const Tn=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(Z(v))return v;if(typeof v==='boolean')return+v;m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?m[2]?+m[1]/100:+m[1]:V};
const Tt=v=>typeof v==='string'?v:v===null?'':Z(v)?v:typeof v==='boolean'?v?'TRUE':'FALSE':String(+v.toPrecision(15));
const Tb=v=>typeof v==='boolean'?v:Z(v)?v:v===null?false:typeof v==='number'?v!==0:v==='TRUE'?true:v==='FALSE'?false:V;
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const bl=t=>typeof t==='number'?0:typeof t==='string'?'':false;
const od=(a,b)=>{if(a===null)a=bl(b);if(b===null)b=bl(a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const fi=x=>isFinite(x)?x:U,wh=v=>Z(v)?v:v|0,ac=(a,l,h)=>a.length<l||a.length>h;
function wb(text){
const cells=new Map(),order=[];
for(const line of text.split('\n')){if(!line)continue;const[rf,s]=line.split('\t'),[c,r]=at(rf),x={};if(s[0]==='='){x.a=parse(s.slice(1));order.push(rf)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:s!==''&&+s==s?+s:s;cells.set(r*32+c,x)}
const fs=[...cells.values()].filter(x=>x.a);
const wk=(n,o)=>{if(!n)return;const k=n[0];if(k==='g')for(let r=n[1][1];r<=n[1][3];r++)for(let c=n[1][0];c<=n[1][2];c++){const x=cells.get(r*32+c);if(x&&x.a)o.add(x)}else if(k==='b'){wk(n[2],o);wk(n[3],o)}else if(k==='n'||k==='p')wk(n[k==='n'?2:1],o);else if(k==='f')for(const a of n[2])wk(a,o)};
const dp=new Map();for(const f of fs){const o=new Set();wk(f.a,o);dp.set(f,o)}
const ci=new Set();for(const f of fs){const s=new Set(),st=[...dp.get(f)];while(st.length){const w=st.pop();if(w===f){ci.add(f);break}if(s.has(w))continue;s.add(w);st.push(...dp.get(w))}}
const gv=(c,r)=>{const x=cells.get(r*32+c);if(!x||!x.a)return x?x.v:null;if(ci.has(x))return C;if(x.v===undefined)x.v=ev(x.a)??0;return x.v};
const wt=x=>wh(Tn(ev(x)));
const rc=n=>n[0]==='g'?n[1]:null;
const co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gv(c,r));return o};
const nm=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of co(q)){if(Z(v))return v;if(typeof v==='number')o.push(v)}}else{const v=Tn(ev(x));if(Z(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;const r=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||Z(x)||rk(x)!==r)continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const sd=(a,l)=>{if(ac(a,1,2))return V;const t=Tt(ev(a[0]));if(Z(t))return t;const n=a.length===2?wt(a[1]):1;if(Z(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{if(ac(a,1,1))return V;let n=Tn(ev(a[0]));if(Z(n))return n;n|=0;if(n<61||n>2958465)return U;const d=new Date(n*864e5-2209161600000);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const sm=x=>x.reduce((s,y)=>s+y,0),ag=(a,f)=>{const x=nm(a);return Z(x)?x:f(x)};
const H={
SUM:a=>ag(a,x=>fi(sm(x))),
AVERAGE:a=>ag(a,x=>x.length?fi(sm(x)/x.length):Q),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q))if(typeof v==='number')n++;continue}const v=ev(x);if(typeof v==='number')n++;else if(v!==null&&!Z(v)&&(typeof v!=='string'||!Z(Tn(v))))n++}return n},
IF:a=>{if(ac(a,2,3))return V;const c=Tb(ev(a[0]));if(Z(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(ac(a,3,4))return V;const v=ev(a[0]);if(Z(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;const c=wt(a[2]);if(Z(c))return c;const p=a.length===4?Tb(ev(a[3])):true;if(Z(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return G;const k=lk(v,co([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?A:gv(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(ac(a,2,3))return V;const q=rc(a[0]);if(!q)return V;let r=wt(a[1]);if(Z(r))return r;let c=1;if(a.length===3){c=wt(a[2]);if(Z(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return G;return gv(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(ac(a,2,3))return V;const v=ev(a[0]);if(Z(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length===3){t=wt(a[2]);if(Z(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return A;const k=lk(v,co(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?co(q):[ev(x)]){const t=Tt(v);if(Z(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(ac(a,1,1))return V;const t=Tt(ev(a[0]));return Z(t)?t:t.length},
DATE:a=>{if(ac(a,3,3))return V;const p=a.map(wt);for(const v of p)if(Z(v))return v;if(p[0]<1900||p[0]>9999)return U;const o=p[0]*12+(p[1]-1),w=o/12|0,s=(Date.UTC(w,o%12,1)+2209161600000)/864e5+(p[2]-1);return s<61||s>2958465?U:fi(s)},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function bn(op,a,b){if(op==='&'){const s=Tt(a),t=Tt(b);return Z(s)?s:Z(t)?t:s+t}if('=<>'.includes(op[0])){if(Z(a))return a;if(Z(b))return b;const o=od(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}const x=Tn(a),y=Tn(b);if(Z(x))return x;if(Z(y))return y;if(op==='^'){if(x===0&&y===0)return U;if(x===0&&y<0)return Q;const p=x**y;return p!==p?U:fi(p)}const r=op==='+'?x+y:op==='-'?x-y:op==='*'?x*y:y===0?Q:x/y;return Z(r)?r:fi(r)}
function ev(n){const[k,a,b,c]=n;if(k==='l')return a;if(k==='e')return N;if(k==='g')return b?gv(a[0],a[1]):V;if(k==='n'){if(a==='+')return ev(b);const x=Tn(ev(b));return Z(x)?x:-x}if(k==='p'){const x=Tn(ev(a));return Z(x)?x:x/100}if(k==='f'){const f=H[a];return f?f(b):N}return bn(a,ev(b),ev(c))}
const fm=v=>Z(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):String(v);
return order.map(r=>r+'\t'+fm(gv(...at(r)))+'\n').join('')}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
