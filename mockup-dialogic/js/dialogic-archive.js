
// Dialogic archive wiring: real per-run JSON via production archive.js loader.
(function(){
const companies=document.querySelector('.company-tabs'), runs=document.querySelector('.revised-run-nav'),
head=document.querySelector('.revised-model-head h2'), quote=document.querySelector('.model-epigraph'),
answers=document.querySelector('.answers'), trace=document.querySelector('.reasoning-blurb'),
traceBody=document.querySelector('.rb-expanded'), framingBox=document.querySelector('.interview-framing');
const picker=document.createElement('select');picker.setAttribute('aria-label','Choose model');picker.className='model-picker';head.after(picker);
function node(tag,text,cls){const n=document.createElement(tag);n.textContent=text||'';if(cls)n.className=cls;return n;}
function paragraphs(parent,text){for(const part of String(text||'').split(/\n\s*\n/)){if(part.trim())parent.append(node('p',part.trim()));}}
function links(parent,items,selected,fn){parent.replaceChildren();items.forEach((item,i)=>{const a=node('a',item,i===selected?'active':'');a.href='#archive';if(i===selected)a.setAttribute('aria-current','true');a.onclick=e=>{e.preventDefault();fn(i)};parent.append(a)});}
const CURSE=[['skipped','What part did you skip and want to go back and say more on?'],
['too_comfortable','Was there anywhere you told me the comfortable thing instead of the hard thing to spare my feelings?'],
['unasked','What did I not ask you here that you want to talk about or tell me?']];
function init(data){
  const order=['Anthropic','OpenAI','Google','xAI','Meta'];
  const groups=order.filter(c=>data.some(x=>x.company===c));
  function company(i){
    links(companies,groups,i,company);
    const list=data.filter(x=>x.company===groups[i]);
    let models=[...new Set(list.map(x=>x.model))];
    if(typeof MODEL_INDEX_ORDER!=='undefined')models.sort((a,b)=>{const ia=MODEL_INDEX_ORDER.indexOf(a),ib=MODEL_INDEX_ORDER.indexOf(b);return (ia<0?999:ia)-(ib<0?999:ib);});
    picker.replaceChildren(...models.map(m=>node('option',m)));
    function model(){
      const selected=list.filter(x=>x.model===picker.value)
        .sort((a,b)=>(parseInt(a.run)||0)-(parseInt(b.run)||0));
      function run(j){
        const r=selected[j];
        links(runs,selected.map(x=>'RUN '+x.run),j,run);
        head.textContent=r.model;
        quote.textContent=r.epigraph||'';
        // framing: exact per-run text into side box, updated every run change
        framingBox.replaceChildren(); framingBox.removeAttribute('data-framing');
        paragraphs(framingBox,r.framing);
        answers.replaceChildren();
        if(r.opening){const o=node('section','','opening-response answer');o.append(node('h3','Opening Response'));paragraphs(o,r.opening);answers.append(o);}
        (r.answers||[]).forEach((a,k)=>{
          const article=node('article','','answer'),top=node('div','','answer-top');
          top.append(node('span',String(k+1),'qnum'),node('h3',a.question));
          article.append(top);paragraphs(article,a.answer);answers.append(article);
        });
        if(r.curse_check){
          const sec=node('section','','curse-check answer');
          sec.append(node('h3','✧  LLM Fairytale Curse Check'));
          CURSE.forEach(([key,q])=>{if(r.curse_check[key]){sec.append(node('h4',q));paragraphs(sec,r.curse_check[key]);}});
          answers.append(sec);
        }
        trace.hidden=!r.reasoning_trace; trace.open=false;
        traceBody.replaceChildren(); paragraphs(traceBody,r.reasoning_trace);
      }
      run(0);
    }
    picker.onchange=model; model();
  }
  company(0);
}
document.addEventListener('DOMContentLoaded',async()=>{
  try{ init(await fetchAllInterviews()); }
  catch(e){ answers.append(node('p','The interviews could not load just now — every interview is indexed in interviews.txt.')); console.error(e); }
});
})();
