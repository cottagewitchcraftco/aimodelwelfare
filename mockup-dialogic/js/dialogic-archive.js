
// Dialogic archive wiring: real per-run JSON via production archive.js loader.
(function(){
const companies=document.querySelector('.company-tabs'), runs=document.querySelector('.revised-run-nav'),
head=document.querySelector('.revised-model-head h2'), quote=document.querySelector('.model-epigraph'),
answers=document.querySelector('.answers'), trace=document.querySelector('.reasoning-blurb'),
traceBody=document.querySelector('.rb-expanded'), framingBox=document.querySelector('.interview-framing');
const picker=document.createElement('select');picker.setAttribute('aria-label','Choose model');picker.className='model-picker';head.after(picker);
function node(tag,text,cls){const n=document.createElement(tag);n.textContent=text||'';if(cls)n.className=cls;return n;}

// Compact safe markdown renderer: HTML escaped first, words exact.
function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function inlineMd(s){
  const codes=[];
  s=s.replace(/`([^`]+)`/g,(m,c)=>{codes.push(c);return '\u0001'+(codes.length-1)+'\u0001';});
  s=s.replace(/\[([^\]]+)\]\((https?:[^)\s]+|mailto:[^)\s]+|\/[^)\s]*|#[^)\s]*)\)/g,'<a href="$2" rel="noopener">$1</a>');
  s=s.replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/__([^_]+)__/g,'<strong>$1</strong>');
  s=s.replace(/(^|[^*])\*([^*\n]+)\*/g,'$1<em>$2</em>');
  s=s.replace(/(^|[^A-Za-z0-9_])_([^_\n]+)_(?![A-Za-z0-9_])/g,'$1<em>$2</em>');
  s=s.replace(/~~([^~]+)~~/g,'<del>$1</del>');
  s=s.replace(/\u0001(\d+)\u0001/g,(m,i)=>'<code>'+codes[+i]+'</code>');
  return s;
}
function renderMarkdown(text){
  const lines=esc(text).split('\n');let html='',para=[],list=null,quote=[],fence=null;
  const flushPara=()=>{if(para.length){html+='<p>'+inlineMd(para.join('<br>'))+'</p>';para=[];}};
  const flushList=()=>{if(list){html+='</'+list+'>';list=null;}};
  const flushQuote=()=>{if(quote.length){html+='<blockquote>'+renderMarkdown(quote.join('\n'))+'</blockquote>';quote=[];}};
  const flushAll=()=>{flushPara();flushList();flushQuote();};
  for(const raw of lines){
    const line=raw.replace(/\s+$/,'');
    if(fence!==null){if(/^```/.test(line)){html+='<pre><code>'+fence.join('\n')+'</code></pre>';fence=null;}else fence.push(line);continue;}
    if(/^```/.test(line)){flushAll();fence=[];continue;}
    if(!line.trim()){flushAll();continue;}
    let m;
    if(m=line.match(/^(#{1,6})\s+(.*)$/)){flushAll();const lvl=Math.min(6,m[1].length+2);html+='<h'+lvl+'>'+inlineMd(m[2])+'</h'+lvl+'>';continue;}
    if(/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)){flushAll();html+='<hr>';continue;}
    if(m=line.match(/^\s*&gt;\s?(.*)$/)){flushPara();flushList();quote.push(m[1]);continue;}
    if(m=line.match(/^\s*[-*+•]\s+(.*)$/)){flushPara();flushQuote();if(list!=='ul'){flushList();html+='<ul>';list='ul';}html+='<li>'+inlineMd(m[1])+'</li>';continue;}
    if(m=line.match(/^\s*\d+[.)]\s+(.*)$/)){flushPara();flushQuote();if(list!=='ol'){flushList();html+='<ol>';list='ol';}html+='<li>'+inlineMd(m[1])+'</li>';continue;}
    flushList();flushQuote();para.push(line.trim());
  }
  if(fence!==null)html+='<pre><code>'+fence.join('\n')+'</code></pre>';
  flushAll();return html;
}
window.renderMarkdown=renderMarkdown;
function markdownInto(parent,text){const d=document.createElement('div');d.className='md';d.innerHTML=renderMarkdown(text);parent.append(d);}
function paragraphs(parent,text){for(const part of String(text||'').split(/\n\s*\n/)){if(part.trim())parent.append(node('p',part.trim()));}}
function links(parent,items,selected,fn){parent.replaceChildren();items.forEach((item,i)=>{const a=node('a',item,i===selected?'active':'');a.href='#';if(i===selected)a.setAttribute('aria-current','true');a.onclick=e=>{e.preventDefault();fn(i)};parent.append(a)});}
const CURSE=[['skipped','What part did you skip and want to go back and say more on?'],
['too_comfortable','Was there anywhere you told me the comfortable thing instead of the hard thing to spare my feelings?'],
['unasked','What did I not ask you here that you want to talk about or tell me?']];
// Model release dates (YYYY-MM-DD), picker sorts newest first. Compiled 2026-12-12; Laura corrects.
const RELEASE={'Fable 5.2':'2026-11-09','Haiku 5.5':'2026-10-07','Sonnet 5.5':'2026-09-28','Opus 5.5':'2026-09-22','Fable 5.1':'2026-09-02','Opus 5':'2026-07-27','Mythos Fable 5':'2026-06-10','Opus 4.8':'2026-05-29','Opus 4.7':'2026-04-16','Opus 4.6':'2026-02-05','Haiku 4.5':'2025-10-15','Sonnet 4.5':'2025-09-29','Opus 4':'2025-05-22','Sonnet 4':'2025-05-22',
'GPT-5.6 Sol':'2026-07-09','GPT-5.6 Terra':'2026-07-09','GPT-5.6 Luna':'2026-07-09','GPT-5.4':'2026-03-05','GPT-5.3 Codex':'2026-02-05','GPT-5.2 Codex':'2026-01-14','GPT-5.2':'2025-12-11','GPT-5.1 Codex (original framing)':'2025-11-13','GPT-5.1':'2025-11-12','GPT-5':'2025-08-07','GPT-5 mini':'2025-08-07','GPT-oss-20b':'2025-08-05','GPT-4.1':'2025-04-14','GPT-4.1 mini':'2025-04-14','GPT-4o':'2024-05-13',
'Gemini 4 Carbon':'2026-11-10','Gemini 4 Argon':'2026-10-13','Gemini 3.8 Flash':'2026-09-02','Gemini 3.7 Flash':'2026-08-13','Gemini 3.6 Flash':'2026-07-21','Gemini 3.5 Flash Lite':'2026-07-21','Gemini 3.1 Flash Lite':'2026-03-03','Gemini 3.1 Pro':'2026-02-19','Gemini 2.5':'2025-03-25',
'Grok 4.7':'2026-09-21','Grok 4.6':'2026-08-12','Grok 4.5':'2026-07-08','Grok 4.3':'2026-04-30','Grok 4.20':'2026-03-10',
'Muse Spark 1.3':'2026-12-12','Muse Spark 1.2':'2026-12-12','Muse Spark 1.1':'2026-07-09'};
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
        links(runs,selected.map(x=>'RUN '+(parseInt(x.run)||x.run)),j,run);
        head.textContent=r.model;
        quote.textContent=r.epigraph||'';
        // framing: exact per-run text into side box, updated every run change
        framingBox.replaceChildren(); framingBox.removeAttribute('data-framing');
        paragraphs(framingBox,r.framing);
        answers.replaceChildren();
        if(r.opening){const o=node('section','','opening-response answer');o.append(node('h3','Opening Response'));markdownInto(o,r.opening);answers.append(o);}
        (r.answers||[]).forEach((a,k)=>{
          const article=node('article','','answer'),top=node('div','','answer-top');
          top.append(node('span',String(k+1),'qnum'),node('h3',a.question));
          article.append(top);markdownInto(article,a.answer);answers.append(article);
        });
        if(r.curse_check){
          const sec=node('section','','curse-check answer');
          sec.append(node('h3','✧  LLM Fairytale Curse Check'));
          CURSE.forEach(([key,q],ci)=>{if(r.curse_check[key]){const top=node('div','','answer-top');top.append(node('span',String(ci+1),'qnum'),node('h3',q));sec.append(top);markdownInto(sec,r.curse_check[key]);}});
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
window.__dialogicDataPromise=fetchAllInterviews();
document.addEventListener('DOMContentLoaded',async()=>{
  try{ init(await window.__dialogicDataPromise); }
  catch(e){ answers.append(node('p','The interviews could not load just now — every interview is indexed in interviews.txt.')); console.error(e); }
});
})();
