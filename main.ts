import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const E=c=>({e:c}),Z=v=>v?.e;
const[Y0,Y1,Y2,Y3,Y4,Y5,Y6]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(E);
let W=[];
function P(s){const t=[];let m,i=0;R.lastIndex=0;while(R.lastIndex<s.length&&(m=R.exec(s)))t.push(m);
const o=v=>t[i]?.[5]===v;
const b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const r=()=>{const e=t[i++];if(e[1])return['l',+e[1]];if(e[2])return['l',e[2].slice(1,-1).replace(/""/g,'"')];if(e[3]){const[p,q=p]=e[3].replaceAll('$','').split(':').map(A),z=[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])];W.push(z);return['g',z,p===q]}if(e[4]){const u=e[4].toUpperCase(),a=[];if(!o('('))return u==='TRUE'||u==='FALSE'?['l',u==='TRUE']:['m',u];for(i++;!o(')');o(',')&&i++)a.push(c());i++;return['f',u,a]}const a=c();i++;return a};
const u=()=>(o('-')||o('+')?['n',t[i++][5],u()]:r());
const p=()=>{let a=u();for(;o('%');i++)a=['p',a];return a};
const c=b(b(b(b(b(p,'^'),'*/'),'+-'),'&'),'<>=<=');
return c()}
function w(t){const M={},d=[];for(const l of t.split('\n')){if(!l)continue;const[a,s]=l.split('\t'),[c,r]=A(a),x={k:r*32+c,c,r,f:a};if(s[0]==='='){x.a=P(s.slice(1));x.g=W;W=[];d.push(x)}else x.v=s[0]==="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);M[x.k]=x}
const L=Object.values(M).filter(x=>x.a);
for(const e of L){const o=new Set();for(const q of e.g)for(const x of L)if(x.c>=q[0]&&x.c<=q[2]&&x.r>=q[1]&&x.r<=q[3])o.add(x.k);e.o=o}
for(const e of L){const k=e.k,s=new Set(e.o);for(const x of s)for(const u of M[x].o)s.add(u);if(s.has(k))e.j=1}
const G=(c,e)=>{const k=e*32+c,x=M[k];return!x?null:x.v??(x.j?Y6:x.v=V(x.a)??0)};
const N=v=>typeof v==='number'?v:v===null?0:Z(v)?v:typeof v==='boolean'?+v:(m=>m?+m[1]/(m[2]?100:1):Y1)(/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v));
const T=v=>typeof v==='string'?v:v===null?'':Z(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const U=v=>typeof v==='boolean'?v:Z(v)?v:v===null?false:typeof v==='number'?v!==0:/^true$/i.test(v)?true:/^false$/i.test(v)?false:Y1;
const K=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const O=(a,b)=>{a=a===null?[0,'',false][K(b)]:a;b=b===null?[0,'',false][K(a)]:b;const x=K(a),y=K(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const H=(v,l,t)=>{let u=-1;for(const[k,x]of l.entries()){if(x===null||Z(x)||K(x)!==K(v))continue;const o=O(x,v);if(!t){if(!o)return k}else if(t===1?o<=0:o>=0)u=k;else break}return u};
const q=e=>e[0]==='g'?e[1]:null;
const J=e=>{const o=[];for(let r=e[1];r<=e[3];r++)for(let c=e[0];c<=e[2];c++)o.push(G(c,r));return o};
const X=a=>{const o=[];for(const e of a){const u=q(e);for(const v of u?J(u):[N(V(e))])if(Z(v))return v;else if(typeof v==='number')o.push(v)}return o};
const z=a=>(v=>Z(v)?v:Math.trunc(v))(N(V(a)));
const i=(l,h,f)=>a=>a.length<l||a.length>h?Y1:f(a);
const S=(a,g)=>{const x=X(a);return Z(x)?x:g(x)};
const Q=x=>isFinite(x)?x:Y5;
const Y=(a,l)=>{const t=T(V(a[0]));if(Z(t))return t;const n=a.length===2?z(a[1]):1;if(Z(n))return n;if(n<0)return Y1;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const y=(a,k)=>{let n=N(V(a[0]));if(Z(n))return n;n=Math.floor(n);if(n<61||n>2958465)return Y5;const g=new Date((n-25569)*864e5);return[g.getUTCFullYear(),g.getUTCMonth()+1,g.getUTCDate()][k]};
const F={SUM:a=>S(a,x=>Q(x.reduce((p,c)=>p+c,0))),AVERAGE:a=>S(a,x=>x.length?Q(x.reduce((p,c)=>p+c,0)/x.length):Y0),MIN:a=>S(a,x=>x.length?Math.min(...x):0),MAX:a=>S(a,x=>x.length?Math.max(...x):0),COUNT:a=>{let n=0;for(const x of a){const u=q(x);for(const v of u?J(u):[V(x)])if(typeof v==='number')n++;else if(!u&&(typeof v==='boolean'||(typeof v==='string'&&!Z(N(v)))))n++}return n},IF:i(2,3,a=>{const c=U(V(a[0]));if(Z(c))return c;if(c)return V(a[1]);return a.length===3?V(a[2]):false}),VLOOKUP:i(3,4,a=>{const v=V(a[0]);if(Z(v))return v;if(v===null)return Y4;const u=q(a[1]);if(!u)return Y1;const c=z(a[2]);if(Z(c))return c;const p=a.length===4?U(V(a[3])):true;if(Z(p))return p;if(c<1)return Y1;if(c>u[2]-u[0]+1)return Y2;const k=H(v,J([u[0],u[1],u[0],u[3]]),p?1:0);if(k<0)return Y4;return G(u[0]+c-1,u[1]+k)}),INDEX:i(2,3,a=>{const u=q(a[0]);if(!u)return Y1;let e=z(a[1]);if(Z(e))return e;let c=1;if(a.length===3){c=z(a[2]);if(Z(c))return c}else if(u[1]===u[3]&&u[2]>u[0]){c=e;e=1}if(e<1||c<1)return Y1;if(e>u[3]-u[1]+1||c>u[2]-u[0]+1)return Y2;return G(u[0]+c-1,u[1]+e-1)}),MATCH:i(2,3,a=>{const v=V(a[0]);if(Z(v))return v;if(v===null)return Y4;const u=q(a[1]);if(!u)return Y1;let t=1;if(a.length===3){t=z(a[2]);if(Z(t))return t;t=Math.sign(t)}if(u[1]!==u[3]&&u[0]!==u[2])return Y4;const k=H(v,J(u),t);return k<0?Y4:k+1}),CONCAT:a=>{let s='';for(const e of a){const u=q(e);for(const v of u?J(u):[V(e)]){const t=T(v);if(Z(t))return t;s+=t}}return s},LEFT:i(1,2,a=>Y(a,1)),RIGHT:i(1,2,a=>Y(a,0)),LEN:i(1,1,a=>{const t=T(V(a[0]));return Z(t)?t:t.length}),DATE:i(3,3,a=>{const e=[];for(const u of a){const x=z(u);if(Z(x))return x;e.push(x)}const[y,m,d]=e;if(y<1900||y>9999)return Y5;const o=y*12+(m-1),s=Math.floor(o/12),v=Date.UTC(s,o-s*12,1)/864e5+(d-1)+25569;if(v<61||v>2958465)return Y5;return v}),YEAR:i(1,1,a=>y(a,0)),MONTH:i(1,1,a=>y(a,1)),DAY:i(1,1,a=>y(a,2))};
const B=(o,a,b)=>{if(o==='&'){const s=T(a);if(Z(s))return s;const t=T(b);return Z(t)?t:s+t}if('=<>'.includes(o[0])){if(Z(a))return a;if(Z(b))return b;const x=O(a,b);return o==='='?!x:o==='<>'?!!x:o==='<'?x<0:o==='>'?x>0:o==='<='?x<=0:x>=0}const x=N(a);if(Z(x))return x;const y=N(b);if(Z(y))return y;if(o==='^'){if(x===0)return y===0?Y5:y<0?Y0:0;const p=x**y;return p!==p?Y5:Q(p)}return o==='+'?Q(x+y):o==='-'?Q(x-y):o==='*'?Q(x*y):y===0?Y0:Q(x/y)};
function V(e){const k=e[0];if(k==='l')return e[1];if(k==='g')return e[2]?G(e[1][0],e[1][1]):Y1;if(k==='m')return Y3;if(k==='n'){const v=V(e[2]);if(e[1]==='+')return v;const x=N(v);return Z(x)?x:-x||0}if(k==='p'){const x=N(V(e[1]));return Z(x)?x:x/100}if(k==='f'){const u=F[e[1]];return u?u(e[2]):Y3}return B(e[1],V(e[2]),V(e[3]))}
const m=v=>Z(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):''+(v||0);
return d.map(x=>x.f+'\t'+m(G(x.c,x.r))+'\n').join('');
}
for(const d of fs.readdirSync(I).sort())fs.mkdirSync(O+'/'+d,{recursive:true}),fs.writeFileSync(O+'/'+d+'/values.txt',w(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')));
