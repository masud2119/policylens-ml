
import {retrieve,evaluate,weights} from './ml.mjs';
import {generate} from './llm.mjs';
const $=x=>document.getElementById(x);
function el(tag,t){const x=document.createElement(tag);if(t!==undefined)x.textContent=t;return x;}
function pct(n){return Math.round(n*100)+'%';}
const examples=['Who must approve a least-privilege request?','All users are down and there is no workaround','What is the cafeteria lunch menu?'];
let run=0, active=null;
function score(n){return n.toFixed(3);}
function label(type,text){$('mode').textContent=type;$('answer').textContent=text;$('quotes').replaceChildren();}
function search(){
 const question=$('q').value.trim();if(!question)return;
 run++;active?.abort();active=null;
 $('notice').textContent='';
 const r=retrieve(question,$('ranker').value);
 $('llm').disabled=!r.accepted||!globalThis.LanguageModel;
 $('llm').title=globalThis.LanguageModel?'':'On-device LLM needs a compatible desktop Chrome browser.';
 $('source').replaceChildren(...r.ranked.filter(d=>d.evidence>0).map((d,i)=>{
  const article=el('article');const meta=el('div',d.id+'  /  rank '+(i+1)+'  /  score '+score(d.score));meta.className='mono';
  article.append(meta,el('h3',d.title),el('p',d.body));return article;
 }));
 if(!$('source').childElementCount)$('source').append(el('p','No policy terms matched this question.'));
 if(!r.accepted)label('No answer · low evidence','I couldn’t find enough support in the demo policies to answer this.');
 else label('Source excerpt · not generated',r.ranked[0].body+' ['+r.ranked[0].id+']');
 return {question,r};
}
$('form').onsubmit=e=>{e.preventDefault();search();};
$('ranker').onchange=search;
for(const q of examples){const b=el('button',q);b.type='button';b.onclick=()=>{$('q').value=q;search();};$('examples').append(b);}
$('llm').onclick=async()=>{
 const saved=search();if(!saved?.r.accepted)return;
 const id=run; const ctl=new AbortController();active=ctl;
 $('llm').disabled=true;$('notice').textContent='Starting on-device model…';
 const timer=setTimeout(()=>ctl.abort(),100000);
 try{
  const result=await generate(saved.question,saved.r.ranked.filter(x=>x.evidence>0),{signal:ctl.signal,progress:n=>{if(id===run)$('notice').textContent='Downloading the on-device model: '+pct(n);}});
  if(id!==run)return;
  if(!result)label('No answer · model abstained','The model did not find enough support to answer this question.');
  else{
   label('On-device LLM · citations checked',result.answer);
   $('quotes').replaceChildren(...result.citations.map(c=>el('li','['+c.id+'] “'+c.quote+'”')));
  }
  $('notice').textContent='Check the policy excerpts before acting on generated text.';
 }catch(e){if(id===run)$('notice').textContent='Generation unavailable or citation check failed. The source excerpt is still shown.';}
 finally{clearTimeout(timer);if(id===run){active=null;$('llm').disabled=false;}}
};
const ml=evaluate('learned'), baseline=evaluate('baseline');
for(const [name,k] of [['Top-1 accuracy','top1'],['Recall@3','recall3'],['MRR@3','mrr3'],['Out-of-scope abstention','abstain']]){
 const tr=el('tr');tr.append(el('th',name),el('td',pct(baseline[k])),el('td',pct(ml[k])));$('metrics').append(tr);
}
for(const row of ml.rows){
 const tr=el('tr');tr.append(...[row.q,row.expected??'Abstain',row.predicted??'Abstain',row.expected?(row.rank||'Miss'):'—'].map(v=>el('td',v)));$('cases').append(tr);
}
$('weights').textContent=weights.map(score).join(' / ');
$('q').value=examples[0];search();

