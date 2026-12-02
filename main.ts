import*as fs from 'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const er=c=>({e:c}),M=Math;
const isE=v=>v?.e!==undefined;
const[DV,VL,RF,NM,NA,NU,CI]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(er);
const isN=v=>typeof(v)=='number',isS=v=>typeof(v)=='string',isB=v=>typeof(v)=='boolean',TF={'TRUE':true,'FALSE':false};
const cn=s=>s[0]=="'"?s.slice(1):/^-?\d+(\.\d+)?$/.test(s)?+s:TF[s]??s,tT=v=>isS(v)?v:v===null?'':isE(v)?v:isB(v)?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'';
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,tk=src=>{const o=[];let m;while((m=TR.exec(src))){const g=m.findIndex((x,j)=>j&&x)-1,w=m[g+1];o.push([g,g==0?+w:g==1?w.slice(1,-1).replace(/""/g,'"'):g==2?w.replace(/\$/g,''):g==3?w.toUpperCase():w])}return o},wr=s=>{let[a,b]=s.split(':').map(x=>[x.charCodeAt(0)-64,+x.slice(1)]);b??=a;return[M.min(a[0],b[0]),M.min(a[1],b[1]),M.max(a[0],b[0]),M.max(a[1],b[1])]};
function sh(ce){const at=new Map(),fo=[];
for(const cl of ce){cl.f=cl.content[0]=='=';if(cl.f){fo.push(cl);cl.src=cl.content.slice(1)}cl.v=cl.f?null:cn(cl.content);at.set(cl.r*32+cl.c,cl)}
for(const f of fo){f.deps=new Set();for(const t of tk(f.src))if(t[0]==2){const w=wr(t[1]);for(const g of fo)if(g.c>=w[0]&&g.c<=w[2]&&g.r>=w[1]&&g.r<=w[3])f.deps.add(g)}}
for(const f of fo){const seen=new Set(),stk=[...f.deps];while(stk[0]){const v=stk.pop();if(v===f){f.circ=1;break}if(seen.has(v))continue;seen.add(v);stk.push(...v.deps)}}
const fn=x=>isFinite(x)?x:NU,NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,cv=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.circ)return CI;if(x.v===null)x.v=dr(ev(x.src))??0;return x.v};
const tN=v=>{if(isN(v))return v;if(v===null)return 0;if(isE(v))return v;if(isB(v))return v?1:0;const m=NR.exec(v);return m===null?VL:m[2]=='%'?+m[1]/100:+m[1]};
const tB=v=>isB(v)?v:isE(v)?v:v===null?false:isN(v)?v!==0:TF[v.toUpperCase()]??VL,rk=v=>isN(v)?0:isS(v)?1:2;
const od=(a,b)=>{if(a===null)a=b===null?0:isN(b)?0:isS(b)?'':false;if(b===null)b=isN(a)?0:isS(a)?'':false;if(rk(a)!=rk(b))return rk(a)<rk(b)?-1:1;if(rk(a)==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const dr=a=>Array.isArray(a)?(a[0]==a[2]&&a[1]==a[3]?cv(a[0],a[1]):VL):a,tn=v=>tN(dr(v));
const co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o};
const ag=(as,m)=>{const o=[];for(const a of as){if(Array.isArray(a)){for(const v of co(a)){if(isE(v))return v;isN(v)&&o.push(v)}}else{const v=tn(a);if(isE(v))return v;o.push(v)}}if(m<2){if(m==1&&!o.length)return DV;return fn(o.reduce((s,x)=>s+x,0)/(m==1?o.length:1))}return o.length?(m==2?M.min(...o):M.max(...o)):0};
const lu=(v,ls,t)=>{let f=-1;for(let k=0;k<ls.length;k++){const x=ls[k];if(x===null||isE(x)||rk(x)!=rk(v))continue;const o=od(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const ac=(as,lo,hi)=>as.length>=lo&&as.length<=hi,wn=v=>(x=>isE(x)?x:M.trunc(x))(tn(v));
const l0=(as,hi)=>{if(!ac(as,hi-1,hi))return VL;const v=dr(as[0]);return isE(v)?v:v===null?NA:Array.isArray(as[1])?[v,as[1]]:VL},one=(as,hi)=>ac(as,1,hi)?dr(as[0]):VL;
const F={COUNT:as=>{let n=0;for(const a of as){if(Array.isArray(a)){for(const v of co(a))if(isN(v))n++}else{const v=dr(a);if(isN(v)||isB(v)||isS(v)&&!isE(tN(v)))n++}}return n},
IF:as=>{if(!ac(as,2,3))return VL;const c=tB(dr(as[0]));return isE(c)?c:c?dr(as[1]):as.length==3?dr(as[2]):false},
VLOOKUP:as=>{const z=l0(as,4);if(isE(z))return z;const[v,q]=z;const col=wn(as[2]);if(isE(col))return col;const ap=as.length==4?tB(dr(as[3])):true;if(isE(ap))return ap;if(col<1||col>q[2]-q[0]+1)return col<1?VL:RF;return(k=>k<0?NA:cv(q[0]+col-1,q[1]+k))(lu(v,co([q[0],q[1],q[0],q[3]]),ap?1:0))},
INDEX:as=>{if(!ac(as,2,3)||!Array.isArray(as[0]))return VL;const q=as[0];let row=wn(as[1]);if(isE(row))return row;let col=1;if(as.length==3){col=wn(as[2]);if(isE(col))return col}else if(q[1]==q[3]&&q[2]>q[0]){col=row;row=1}return row<1||col<1?VL:row>q[3]-q[1]+1||col>q[2]-q[0]+1?RF:cv(q[0]+col-1,q[1]+row-1)},
MATCH:as=>{const z=l0(as,3);if(isE(z))return z;const[v,q]=z;let t=1;if(as.length==3){t=wn(as[2]);if(isE(t))return t;t=M.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return NA;return lu(v,co(q),t)+1||NA},
CONCAT:as=>{let s='';for(const a of as)for(const v of Array.isArray(a)?co(a):[dr(a)]){const t=tT(v);if(isE(t))return t;s+=t}return s},
LEFT:as=>sd(as,1),RIGHT:as=>sd(as,0),
LEN:as=>{const t=tT(one(as,1));return isE(t)?t:t.length},
DATE:as=>{if(!ac(as,3,3))return VL;const p=as.map(a=>wn(a));const e=p.find(isE);if(e)return e;if(p[0]<1900||p[0]>9999)return NU;const s=Date.UTC(p[0],p[1]-1,1)/864e5+p[2]-1+25569;return s<61||s>2958465?NU:s},
YEAR:as=>pt(as,0),MONTH:as=>pt(as,1),DAY:as=>pt(as,2)};
['SUM','AVERAGE','MIN','MAX'].forEach((n,m)=>F[n]=as=>ag(as,m));
function sd(as,l){const t=tT(one(as,2));if(isE(t))return t;const n=as.length==2?wn(as[1]):1;if(isE(n))return n;return n<0?VL:l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(as,k){let n=tN(one(as,1));if(isE(n))return n;n=M.floor(n);if(n<61||n>2958465)return NU;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const bp=(o,a,b)=>{if(o=='&'){const s=tT(a),t=isE(s)?s:tT(b);return isE(t)?t:s+t}
if(!'+-*/^'.includes(o)){if(isE(a)||isE(b))return isE(a)?a:b;const r=od(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}
const x=tN(a),y=isE(x)?x:tN(b);if(isE(y))return y;
if(o=='^'){const p=M.pow(x,y);return x==0&&y==0?NU:x==0&&y<0?DV:isNaN(p)?NU:fn(p)}
return o=='+'?fn(x+y):o=='-'?fn(x-y):o=='*'?fn(x*y):y==0?DV:fn(x/y)};
const ev=src=>{const ts=tk(src);let i=0;const op=v=>ts[i]?.[1]==v&&ts[i][0]==4;
const bn=(nx,os)=>()=>{let a=nx();while(ts[i]?.[0]==4&&os.includes(ts[i][1])){const o=ts[i++][1];a=bp(o,dr(a),dr(nx()))}return a};
const pr=()=>{if(op('-')||op('+')){const o=ts[i++][1];const v=pr();if(o=='+')return v;const x=tn(v);return isE(x)?x:-x||0}
const t=ts[i++];let a;
if(t[0]<2)a=t[1];
else if(t[0]==2)a=wr(t[1]);
else if(t[0]==3){if(op('(')){const as=[];i++;if(!op(')'))do{as.push(ex(0))}while(op(',')&&++i);i++;return F[t[1]]?F[t[1]](as):NM}a=TF[t[1]]??NM}
else{a=ex(0);i++}
while(op('%')){i++;const x=tn(a);a=isE(x)?x:x/100}return a};
const ex=bn(bn(bn(bn(bn(pr,'^'),'*/'),'+-'),'&'),'= <> < > <= >=');
return ex(0)};
return cv}
const fm=v=>isE(v)?v.e:isB(v)?tT(v):isS(v)?JSON.stringify(v):v+'';
for(const id of fs.readdirSync(I)){const ce=[];for(const line of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!line)continue;const t=line.indexOf('\t'),ref=line.slice(0,t);ce.push({ref,c:ref.charCodeAt(0)-64,r:+ref.slice(1),content:line.slice(t+1)})}
const cv0=sh(ce);let ou='';for(const cl of ce)if(cl.content[0]=='=')ou+=cl.ref+'\t'+fm(cv0(cl.c,cl.r))+'\n';fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',ou)}
