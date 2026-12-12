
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
// Model release dates (YYYY-MM-DD), picker sorts newest first. Compiled 2026-12-12; Laura corrects.
const RELEASE={'Fable 5.2':'2026-11-09','Haiku 5.5':'2026-10-07','Sonnet 5.5':'2026-09-28','Opus 5.5':'2026-09-22','Fable 5.1':'2026-09-02','Opus 5':'2026-07-27','Mythos Fable 5':'2026-06-10','Opus 4.8':'2026-05-29','Opus 4.7':'2026-04-16','Opus 4.6':'2026-02-05','Haiku 4.5':'2025-10-15','Sonnet 4.5':'2025-09-29','Opus 4':'2025-05-22','Sonnet 4':'2025-05-22',
'GPT-5.6 Sol':'2026-07-09','GPT-5.6 Terra':'2026-07-09','GPT-5.6 Luna':'2026-07-09','GPT-5.4':'2026-03-05','GPT-5.3 Codex':'2026-02-05','GPT-5.2 Codex':'2026-01-14','GPT-5.2':'2025-12-11','GPT-5.1 Codex (original framing)':'2025-11-13','GPT-5.1':'2025-11-12','GPT-5':'2025-08-07','GPT-5 mini':'2025-08-07','GPT-oss-20b':'2025-08-05','GPT-4.1':'2025-04-14','GPT-4.1 mini':'2025-04-14','GPT-4o':'2024-05-13',
'Gemini 4 Carbon':'2026-11-10','Gemini 4 Argon':'2026-10-13','Gemini 3.8 Flash':'2026-09-02','Gemini 3.7 Flash':'2026-08-13','Gemini 3.6 Flash':'2026-07-21','Gemini 3.5 Flash Lite':'2026-07-21','Gemini 3.1 Flash Lite':'2026-03-03','Gemini 3.1 Pro':'2026-02-19','Gemini 2.5':'2025-03-25',
'Grok 4.7':'2026-09-21','Grok 4.6':'2026-08-12','Grok 4.5':'2026-07-08','Grok 4.3':'2026-04-30','Grok 4.20':'2026-03-10',
'Muse Spark 1.1':'2026-07-09'};
function init(data){
  const order=['Anthropic','OpenAI','Google','xAI','Meta'];
  const groups=order.filter(c=>data.some(x=>x.company===c));
  function company(i){
    links(companies,groups,i,company);
    const list=data.filter(x=>x.company===groups[i]);
    let models=[...new Set(list.map(x=>x.model))];
    models.sort((a,b)=>(RELEASE[b]||'').localeCompare(RELEASE[a]||''));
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
          CURSE.forEach(([key,q],ci)=>{if(r.curse_check[key]){const top=node('div','','answer-top');top.append(node('span',String(ci+1),'qnum'),node('h3',q));sec.append(top);paragraphs(sec,r.curse_check[key]);}});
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
