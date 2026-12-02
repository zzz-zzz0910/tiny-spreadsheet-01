import fs from'fs'
const V='#VALUE!',H='#DIV/0!',Q='#REF!',A='#NAME?',U='#N/A',O='#NUM!',C='#CIRC!'
let q,j,m,x,G,Fm,st,stk,cyc,Z,VV,GG
const e=v=>v?.[0]=='#'
const N=v=>typeof v!='string'?v==null?0:+v:e(v)?v:(m=/^([+-]?[\d.]+)(e[+-]?\d+)?(%)?$/i.exec(v.trim()))?isNaN(x=+(m[1]+(m[2]||'')))?V:x*(m[3]?.01:1):V
const T=v=>v==null?'':typeof v=='number'?+v.toPrecision(15)+'':typeof v=='boolean'?v?'TRUE':'FALSE':v
const B=v=>e(v)?v:v==null?!1:typeof v!='string'?!!v:(v=v.toUpperCase())=='TRUE'?!0:v=='FALSE'?!1:V
const Y=v=>typeof v=='number'?0:typeof v=='string'?1:2
const cp=(a,b)=>{a=a??[0,'',!1][Y(b)];b=b??[0,'',!1][Y(a)];let x=Y(a);if(x!=Y(b))return x<Y(b)?-1:1;return(x==1&&(a=a.toLowerCase(),b=b.toLowerCase()),a<b?-1:a>b?1:0)}
const tk=s=>s.match(/\$?[A-Z]\$?\d+|[A-Z]+|[\d.]+|"[^"]*"|<=|>=|<>|[()+\-*/^%,:&<>=]/g)||[]
const rf=t=>{t=t.replaceAll('$','');return[t.charCodeAt(0)-65,+t.slice(1)-1]}
const tr=Math.trunc
const bi=(f,o)=>()=>{let a=f();while(q[j]&&o.includes(q[j]))a=['o',q[j++],a,f()];return a}
const pr=()=>{let t=q[j++];if(t=='('){let x=cm();return j++,x}if(t[0]=='"')return['s',t.slice(1,-1)];if(t[0]>='.'&&t[0]<='9')return+t;if(t=='TRUE'||t=='FALSE')return t=='TRUE';if(/\d/.test(t)){let u=rf(t),w=q[j]==':'?(j++,rf(q[j++])):0;return w?['g',u[0],u[1],w[0],w[1]]:['r',u[0],u[1]]}if(q[j]=='('){j++;let a=[];while(q[j]!=')'&&a.push(cm()))if(q[j]==',')j++;j++;return['f',t,a]}return A}
const sg=()=>{let x=q[j]=='-'?(j++,['u',sg()]):q[j]=='+'?(j++,sg()):pr();while(q[j]=='%'){j++;x=['p',x]}return x}
const pw=bi(sg,'^')
const ml=bi(pw,'*/')
const ad=bi(ml,'+-')
const ct=bi(ad,'&')
const cm=bi(ct,['=','<>','<','>','<=','>='])
const ev=n=>{if(typeof n!='object')return n;let k=n[0];if(k=='s')return n[1];if(k=='r')return cv(n[1],n[2]);if(k=='g')return V;if(k=='u'||k=='p'){let x=N(ev(n[1]));return e(x)?x:k=='u'?-x||0:x/100}if(k=='o'){let a=ev(n[2]),b=ev(n[3]),o=n[1];if(e(a))return a;if(e(b))return b;if(o=='&')return T(a)+T(b);if(o[0]>='<'&&o[0]<='>'){let c=cp(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}let x=N(a),y=N(b);if(e(x))return x;if(e(y))return y;let r=o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:o=='/'?y?x/y:H:!x?y?y<0?H:0:O:x**y;return e(r)?r:isFinite(r)?r||0:O}let f=FN[n[1]];return f?f(n[2]):A}
const cv=(c,r)=>{let i=r*26+c,cl=G[i];if(!Array.isArray(cl))return cl??null;if(cyc[i])return C;if(i in Z)return Z[i];let v=ev(cl);return Z[i]=v==null?0:v}
const rg=n=>{if(!Array.isArray(n)||!'rg'.includes(n[0]))return null;let[,a,b,c,d]=n;c??=a;d??=b;return[a<c?a:c,b<d?b:d,a<c?c:a,b<d?d:b]}
const wk=(n,ls)=>{if(!Array.isArray(n))return;let g=rg(n);if(g){for(let r=g[1];r<=g[3];r++)for(let c=g[0];c<=g[2];c++)ls.push(r*26+c);return}for(let x of n)wk(x,ls)}
const dfs=i=>{st[i]=1;stk.push(i);let ls=[];wk(G[i],ls);for(let k of ls){if(!Array.isArray(G[k]))continue;if(st[k]==1){stk.slice(stk.indexOf(k)).forEach(x=>cyc[x]=1)}else if(!st[k])dfs(k)}stk.pop();st[i]=2}
const ec=(g,f)=>{for(let r=g[1];r<=g[3];r++)for(let c=g[0];c<=g[2];c++){let x=f(cv(c,r));if(x!==undefined)return x}}
const lk=(v,L,t)=>{let tv=Y(v),b=-1;for(let i=0;i<L.length;i++){let x=L[i];if(x==null||e(x)||Y(x)!=tv)continue;let c=cp(x,v);if(!t){if(!c)return i}else if(t==1?c>0:c<0)break;else b=i}return t?b:-1}
const ag=(a,w)=>{let s=0,n=0,mn=1/0,mx=-1/0,u=v=>{s+=v;n++;mn=v<mn?v:mn;mx=v>mx?v:mx};for(let x of a){let g=rg(x),r=g?ec(g,v=>{if(e(v))return v;if(typeof v=='number')u(v)}):(v=>{let y=N(v);if(e(y))return y;u(y)})(ev(x));if(r!==undefined)return r}if(w<2&&!isFinite(s))return O;return[s,n?s/n:H,n?mn:0,n?mx:0][w]}
const vr=a=>{VV=ev(a[0]);if(e(VV))return VV;if(VV==null)return U;GG=rg(a[1]);if(!GG)return V}
const vl=a=>{if(a.length<3||a.length>4)return V;let z=vr(a);if(z)return z;let v=VV,g=GG,c=N(ev(a[2]));if(e(c))return c;c=tr(c);let p=B(a.length>3?ev(a[3]):!0);if(e(p))return p;if(c<1)return V;if(c>g[2]-g[0]+1)return Q;let L=[];g[2]=g[0];ec(g,v=>{L.push(v)});let k=lk(v,L,p?1:0);return k<0?U:cv(g[0]+c-1,g[1]+k)}
const ix=a=>{if(a.length<2||a.length>3)return V;let g=rg(a[0]);if(!g)return V;let y=N(ev(a[1]));if(e(y))return y;y=tr(y);let z=1;if(a.length>2){z=N(ev(a[2]));if(e(z))return z;z=tr(z)}else if(g[1]==g[3]&&g[2]>g[0]){z=y;y=1}if(y<1||z<1)return V;if(y>g[3]-g[1]+1||z>g[2]-g[0]+1)return Q;return cv(g[0]+z-1,g[1]+y-1)}
const mt=a=>{if(a.length<2||a.length>3)return V;let z=vr(a);if(z)return z;let v=VV,g=GG,t=1;if(a.length>2){let y=N(ev(a[2]));if(e(y))return y;t=Math.sign(tr(y))}if(g[3]>g[1]&&g[2]>g[0])return U;let L=[];ec(g,v=>{L.push(v)});let k=lk(v,L,t);return k<0?U:k+1}
const cn=a=>{let s='';for(let x of a){let g=rg(x),r=g?ec(g,v=>{if(e(v))return v;s+=T(v)}):(v=>{if(e(v))return v;s+=T(v)})(ev(x));if(r!==undefined)return r}return s}
const lr=(a,d)=>{if(a.length<1||a.length>2)return V;let v=ev(a[0]);if(e(v))return v;let s=T(v),n=1;if(a[1]){n=N(ev(a[1]));if(e(n))return n;n=tr(n)}if(n<0)return V;return d?n?s.slice(-n):'':s.slice(0,n)}
const dt=a=>{if(a.length!=3)return V;let p=a.map(x=>N(ev(x))),w=p.find(e);if(w)return w;p=p.map(tr);let[y,mo,d]=p;if(y<1900||y>9999)return O;let s=Date.UTC(y,mo-1,d)/864e5+25569;return!isFinite(s)||s<61||s>2958465?O:s}
const yd=(a,k)=>{if(a.length!=1)return V;let s=N(ev(a[0]));if(e(s))return s;s=Math.floor(s);if(s<61||s>2958465)return O;let d=new Date((s-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const FN={SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),COUNT:a=>{let n=0;for(let x of a){let g=rg(x);g?ec(g,v=>{if(typeof v=='number')n++}):(v=>{if(v!=null&&!e(N(v)))n++})(ev(x))}return n},IF:a=>{if(a.length<2||a.length>3)return V;let b=B(ev(a[0]));if(e(b))return b;return b?ev(a[1]):a.length>2?ev(a[2]):!1},VLOOKUP:vl,INDEX:ix,MATCH:mt,CONCAT:cn,LEFT:a=>lr(a,0),RIGHT:a=>lr(a,1),LEN:a=>{if(a.length!=1)return V;let v=T(ev(a[0]));return e(v)?v:v.length},DATE:dt,YEAR:a=>yd(a,0),MONTH:a=>yd(a,1),DAY:a=>yd(a,2)}
let{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:P='/output'}=process.env
for(let id of fs.readdirSync(I)){let t=fs.readFileSync(I+'/'+id+'/workbook.txt')+'';G=[];Fm=[];Z=[];st={};stk=[];cyc={};for(let L of t.split('\n')){let p=L.split('\t'),u=p[0],s=p[1]||'',i=(u.slice(1)-1)*26+u.charCodeAt()-65;G[i]=s[0]=='='?(q=tk(s.slice(1)),j=0,Fm.push(i),cm()):s[0]=="'"?s.slice(1):s[0]=='T'||s[0]=='F'?s[0]=='T':s&&+s==s?+s:s}for(let i of Fm)if(!st[i])dfs(i);let o='';for(let i of Fm){let v=cv(i%26,i/26|0);o+=String.fromCharCode(i%26+65)+(i/26+1|0)+'\t'+(v==null?'0':v===!0?'TRUE':v===!1?'FALSE':typeof v=='number'?''+v:e(v)?v:JSON.stringify(v))+'\n'}fs.mkdirSync(P+'/'+id,{recursive:!0});fs.writeFileSync(P+'/'+id+'/values.txt',o)}
