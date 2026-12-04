
import {docs, training, benchmark} from './data.mjs';
const stop=new Set('a an the i my me is are was am for to of in what when who how it and or can we should on do with after our only all be keeps'.split(' '));
const tokens=s=>(s.toLowerCase().match(/[a-z0-9]+/g)||[]).filter(t=>!stop.has(t)).map(t=>t.length>4?t.replace(/(?:ing|ed|s)$/,''):t);
function tf(words){const m=new Map(); for(const w of words)m.set(w,(m.get(w)||0)+1);return m;}
const bodies=docs.map(d=>tf(tokens(d.title+' '+d.tags+' '+d.body)));
const tagSets=docs.map(d=>new Set(tokens(d.title+' '+d.tags)));
const idf=new Map();
for(const b of bodies)for(const w of b.keys())idf.set(w,(idf.get(w)||0)+1);
for(const [w,c] of idf)idf.set(w,Math.log((docs.length+1)/(c+1))+1);
const vec=t=>new Map([...t].filter(([w])=>idf.has(w)).map(([w,n])=>[w,(1+Math.log(n))*idf.get(w)]));
const norm=m=>Math.hypot(...m.values());
const vectors=bodies.map(vec);
function features(q,i){
 const t=tf(tokens(q)), v=vec(t), b=vectors[i];
 let dot=0, hit=0, tag=0;
 for(const [w,n] of v) {if(b.has(w)){dot+=n*b.get(w);hit++;} if(tagSets[i].has(w))tag++;}
 return [1, dot/(norm(v)*norm(b)||1), hit/(t.size||1), tag/(t.size||1)];
}
const sigmoid=x=>1/(1+Math.exp(-x));
const linear=(w,x)=>w.reduce((s,v,i)=>s+v*x[i],0);
export function train(rows=training){
 const pairs=rows.flatMap(([q,id])=>docs.map((d,i)=>[features(q,i),d.id===id?1:0]));
 const w=[0,0,0,0];
 for(let epoch=0;epoch<420;epoch++){
   const g=[0,0,0,0];
   for(const [x,y] of pairs){const diff=(sigmoid(linear(w,x))-y)*(y?3:1);x.forEach((v,i)=>g[i]+=diff*v);}
   w.forEach((v,i)=>w[i]-=.9*(g[i]/pairs.length+(i?.005*v:0)));
 }
 return w;
}
export const weights=train();
export function retrieve(q, mode='learned'){
 const ranked=docs.map((d,i)=>{const x=features(q,i);return {...d,evidence:x[2],score:mode==='baseline'?x[1]:sigmoid(linear(weights,x))};}).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));
 const accepted=ranked[0].evidence>0&&(mode==='baseline'?ranked[0].score>=.12:ranked[0].score>=.26);
 return {accepted, ranked:ranked.slice(0,3)};
}
export function evaluate(mode){
 const rows=benchmark.map(([q,expected])=>{const r=retrieve(q,mode);const rank=r.accepted?r.ranked.findIndex(x=>x.id===expected)+1:0;return {q,expected,predicted:r.accepted?r.ranked[0].id:null,rank};});
 const supported=rows.filter(x=>x.expected), unsupported=rows.filter(x=>!x.expected);
 const mean=(r,f)=>r.reduce((a,b)=>a+f(b),0)/r.length;
 return {rows,top1:mean(supported,x=>x.rank===1?1:0),recall3:mean(supported,x=>x.rank>0?1:0),mrr3:mean(supported,x=>x.rank?1/x.rank:0),abstain:mean(unsupported,x=>x.predicted?0:1)};
}

