const $=s=>document.querySelector(s), main=$('main'), modal=$('dialog')
const key='algoTrail.v1'
const blank=()=>({day:0,done:{},draft:{},saved:[],lang:'java',auto:true,anchor:''})
const valid=s=>s && Number.isInteger(s.day)&&s.day>=0&&s.day<30&&['java','python'].includes(s.lang)&&typeof s.auto==='boolean'&&typeof s.anchor==='string'&&Array.isArray(s.saved)&&s.saved.every(i=>Number.isInteger(i)&&i>=0&&i<60)&&[s.done,s.draft].every(o=>o&&typeof o==='object'&&!Array.isArray(o))&&Object.entries(s.done).every(([i,d])=>/^(?:[0-9]|[1-5][0-9])$/.test(i)&&/^\d{4}-\d\d-\d\d$/.test(d))&&Object.entries(s.draft).every(([k,v])=>/^\d{1,2}(java|python)$/.test(k)&&typeof v==='string')
let state=blank(),page='Practice',selected=-1,filter='all',phase=0,timer,back='Practice',failed=false
try {const obj=JSON.parse(localStorage.getItem(key));if(valid(obj))state=obj}catch{failed=true}
function notice(t){clearTimeout(timer);$('#notice').textContent=t;timer=setTimeout(()=>$('#notice').textContent='',3200)}
function save(){try{localStorage.setItem(key,JSON.stringify(state));failed=false}catch{failed=true;notice('Storage unavailable. Export a backup in Settings.')}} 
function date(offset=0){let d=new Date();d.setDate(d.getDate()+offset);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function streak(){const dates=new Set(Object.values(state.done));let k=dates.has(date())?0:1,n=0;while(dates.has(date(-k++)))n++;return n}
const count=d=>Number(!!state.done[d*2])+Number(!!state.done[d*2+1])
function nextOpen(d){for(let i=1;i<=30;i++)if(count((d+i)%30)<2)return (d+i)%30;return d}
function rotate(){
 if(state.auto&&count(state.day)===2&&state.anchor&&state.anchor<date()){state.day=nextOpen(state.day);state.anchor=date();save()}
}
rotate()
const paths={
Practice:'M4 5h16v15H4zM8 3v4m8-4v4M4 10h16m-11 5 2 2 4-4',
Topics:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
Progress:'M4 19v-6m7.5 6V5M19 19V9',
settings:'M9.4 4.2 10 2h4l.6 2.2 2.3 1.3 2.3-.5 2 3.5-1.6 1.7v3.6l1.6 1.7-2 3.5-2.3-.5-2.3 1.3L14 22h-4l-.6-2.2-2.3-1.3-2.3.5-2-3.5 1.6-1.7v-3.6L2.8 8.5l2-3.5 2.3.5zM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2',
layers:'m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
code:'m7 7-5 5 5 5m10 0 5-5-5-5M14 4l-4 16',
bookmark:'M6 4q0-1 1-1h10q1 0 1 1v17l-6-4-6 4z',
check:'M4 12l5 5L20 6',
close:'M6 6l12 12M6 18 18 6',
down:'m7 10 5 5 5-5',
bulb:'M9 18c0-5-4-4-4-9a7 7 0 1 1 14 0c0 5-4 4-4 9zm1 4h4',
copy:'M8 8h12v13H8zM4 16H3V3h12v1',
reset:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
book:'M3 4q5-2 9 1 4-3 9-1v16q-5-2-9 1-4-3-9-1zM12 5v16',
cal:'M4 5h16v15H4zM8 3v4m8-4v4M4 10h16',
switch:'M3 7h7m5 0h6M3 17h11m5 0h2M10 4v6h5V4zM14 14v6h5v-6z'
}
const icon=(k,n=19)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${k==='Progress'?2.6:1.9}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
const fire='<svg width="21" height="24" viewBox="0 0 24 26" fill="none" aria-hidden="true"><path d="M13 1c2 6-3 8 1 11 2-1 3-4 3-6 10 11 3 19-5 19C3 25-1 16 5 9c0 3 1 4 2 4 0-6 6-7 6-12" fill="#ff8437"/><path d="M12 13c0 4-4 4-4 8 1 5 8 4 8-1 0-3-3-4-4-7" fill="#ffd675"/></svg>'
function header(){
 $('header').innerHTML=`<div class="top wrap"><button class="brand" data-act="Practice"><img src="logo.svg" alt="">AlgoTrail</button>
 <nav>${['Practice','Topics','Learn','Progress'].map(v=>`<button data-act="${v}" class="${(selected>=0?'Practice':page)===v?'active':''}">${icon(v==='Learn'?'book':v)}${v}</button>`).join('')}</nav>
 <div class="tools"><span class="streak" title="Consecutive days with at least one solved problem">${fire}${streak()} day streak</span><button data-act="settings" aria-label="Settings" class="gear">${icon('settings',22)}</button></div></div>`
}
const escapeHtml=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function art(i){
 const p=problems[i],odd=i%2, c=odd?'#486bb5':'#188459',b=odd?'#96baff':'#65bd91',a=odd?'#789be5':'#38a977',d=odd?'#d4e1ff':'#b2e7c7'
 const rect=(x,y,w,h,color)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${color}"/>`
 const lines=s=>`<path d="${s}" fill="none" stroke="${c}" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>`
 const dots=(pts)=>pts.map(([x,y],j)=>`<circle cx="${x}" cy="${y}" r="7" fill="${[c,a,b][j%3]}" />`).join('')
 let content=''
 switch(p.topic){
 case 0:content=!odd?[19,33,25,44].map((h,k)=>rect(10+k*13,55-h,9,h,[b,a,'#8bd2a9',c][k])).join(''):[0,1,2].map((k)=>rect(8+k*12,10,10,10,[c,a,b][k])+rect(25+k*12,48,10,10,[b,a,c][k])).join('')+lines('M13 26v8q0 3 4 3h13m-5-5 5 5-5 5M54 42v-8q0-3-4-3H37m5-5-5 5 5 5');break
 case 1:content=[0,1,2,3].map(k=>rect(6+14*k,15,12,16,k===2?c:b)).join('')+lines('M46 41a11 11 0 1 1-22 0 11 11 0 0 1 22 0M43 49l10 10');break
 case 3:content=lines('M16 34h36')+dots([[12,34],[34,34],[56,34]]);break
 case 4:content=[0,1,2,3].map(k=>rect(14,11+12*k,40,9,[d,b,a,c][k])).join('');break
 case 5:content=lines('M8 19h52M8 49h52')+[0,1,2,3].map(k=>rect(9+13*k,24,10,20,[c,a,b,d][k])).join('');break
 case 7:content=lines('M13 22 42 12 54 40 24 54 13 22 54 40 42 12 24 54')+dots([[13,22],[42,12],[54,40],[24,54]]);break
 case 8:case 9:content=Array.from({length:9},(_,j)=>rect(11+j%3*16,11+Math.floor(j/3)*16,14,14,[c,b,b,d,c,b,d,d,c][j])).join('');break
 default:content=lines('M34 12 16 33 8 54M16 33l11 21M34 12l17 21-9 21M51 33l9 21')+dots([[34,12],[16,33],[51,33],[8,54],[27,54],[42,54],[60,54]])
 }
 return `<div class="art ${odd?'blue':''}"><svg viewBox="0 0 68 68" aria-hidden="true">${content}</svg></div>`
}
const difficulty=p=>`<span class="tag level${p.level}">${['Easy','Medium','Hard'][p.level]}</span>`
const bookmark=i=>`<button class="mark ${state.saved.includes(i)?'on':''}" data-act="save" data-i="${i}" aria-pressed="${state.saved.includes(i)}" aria-label="${state.saved.includes(i)?'Remove bookmark':'Bookmark'} ${problems[i].name}">${icon('bookmark',22)}</button>`
function card(i){
 const p=problems[i],done=state.done[i],started=state.draft[i+'java']||state.draft[i+'python']
 return `<article class="card">${art(i)}<div class="cardText"><div class="row"><h3><button data-act="solve" data-i="${i}">${p.name}</button></h3>${difficulty(p)}</div><p>${p.statement}</p><span class="small">${icon('clock',16)}${p.minutes} min <span class="patternTag">· &nbsp;${p.pattern}</span> ${done?`<span class="complete">${icon('check',16)}Completed</span>`:started?' · In progress':''}</span></div>
 <div class="actions">${bookmark(i)}<button class="${done?'secondary':'primary'}" data-act="solve" data-i="${i}">${done?'Review':started?'Continue':'Start problem'}</button></div></article>`
}
function meter(n,total){return `<div class="meter" aria-hidden="true"><i style="width:${n/total*100}%"></i></div>`}
function toggle(){return `<button data-act="auto" class="auto" role="switch" aria-checked="${state.auto}" title="Open the next unfinished day tomorrow after finishing this set"><span class="toggle"></span>Auto-rotate</button>`}
function practice(){
 const d=state.day,i=d*2,n=count(d),topic=topics[d%10],end=Object.keys(state.done).length===60
 return `<section class="hero"><div class="eyebrow">${icon('cal',17)} Daily practice</div>
 <h1 class="${topic.length>14?'long':''}">Day ${d+1} <i></i> ${topic}</h1>
 <div class="meta"><span>${icon('layers')}${phases[Math.floor(d/10)]}</span><span>${icon('code')}2 problems</span><span>${icon('clock',17)}${problems[i].minutes+problems[i+1].minutes} min</span></div>
 <div class="heroControls"><button class="primary" data-act="choose">${icon('Topics',17)}Change topic${icon('down',17)}</button>${toggle()}</div></section>
 <div class="setHeading"><h2>Today’s problems</h2><div class="stats">${meter(n,2)}<span>${n} of 2 completed</span></div></div>
 <div class="cards">${card(i)}${card(i+1)}</div>
 <div class="foot"><button data-act="prev" ${d===0?'disabled':''}>Previous day</button><button class="dayLink" data-act="Topics">${icon('cal',17)}Day ${d+1} of 30${icon('down',16)}</button><button data-act="${end?'Progress':'next'}" class="secondary">${end?'View progress':d===29?'Next unfinished day':'Next day'}</button></div>`
}
function plan(){
 return `<h1>Topics</h1><p>Pick a day to practice. Each round revisits all ten topics with a harder set.</p>
 <div class="filters">${phases.map((ph,i)=>`<button class="${phase===i?'chosen':''}" data-act="phase" data-i="${i}">${ph}</button>`).join('')}</div>
 <div class="plan">${topics.map((t,j)=>{const d=phase*10+j;return `<button data-act="day" data-i="${d}" class="tile ${state.day===d?'current':''}">${art(d*2)}<div><small>Day ${d+1}${d===state.day?' · Current':''}</small><h3>${t}</h3></div><span>${count(d)===2?icon('check'):count(d)+' / 2'}</span></button>`}).join('')}</div>`
}
function progress(){
 const total=Object.keys(state.done).length
 const days=Array.from({length:30},(_,d)=>d).filter(d=>filter==='all'||filter==='bookmarks'&&state.saved.some(i=>Math.floor(i/2)===d)||filter==='completed'&&count(d)>0||filter==='pending'&&count(d)<2)
 return `<div class="between"><h1>Progress</h1><button class="secondary" data-act="restart">${icon('reset',17)}Restart from Day 1</button></div>
 <section class="summary"><h2>${total} of 60 problems completed</h2>${meter(total,60)}<p>${daysComplete()} of 30 days finished · ${60-total} problems remaining · ${streak()} day streak</p></section>
 <div class="filters">${['all','pending','completed','bookmarks'].map((v,i)=>`<button class="${filter===v?'chosen':''}" data-act="filter" data-i="${i}">${['All','Uncompleted','Completed','Bookmarks'][i]}</button>`).join('')}</div>
 ${days.map(d=>`<section class="group"><button class="groupTitle" data-act="day" data-i="${d}">Day ${d+1} · ${topics[d%10]}</button>${[2*d,2*d+1].filter(i=>filter==='all'||filter==='bookmarks'&&state.saved.includes(i)||filter==='completed'&&state.done[i]||filter==='pending'&&!state.done[i]).map(i=>`<div class="progressLine"><button data-act="solve" data-i="${i}">${problems[i].name}</button><span class="${state.done[i]?'complete':''}">${state.done[i]?'Completed':state.draft[i+'java']||state.draft[i+'python']?'In progress':'Uncompleted'}</span>${bookmark(i)}</div>`).join('')}</section>`).join('')||`<p class="empty">${filter==='bookmarks'?'Bookmark a problem to revisit it here.':filter==='completed'?'Mark a problem complete to see it here.':'All problems completed.'}</p>`}`
}
const daysComplete=()=>Array.from({length:30},(_,i)=>count(i)).filter(c=>c===2).length
const languages=()=>`<div class="langs">${['java','python'].map((lang,i)=>`<button data-act="language" data-i="${i}" class="${lang===state.lang?'chosen':''}">${i?'Python':'Java'}</button>`).join('')}</div>`
function solution(p){
 let java=state.lang==='java'
 let note=(java?'Use inside a class with import java.util.*; ':'')+'These learning examples use simplified signatures. Match the LeetCode stub when submitting. '
 if(p.topic===3)note+='Node(value) has val and next fields.'
 if(p.topic===6)note+='Node has val, left and right fields. Examples use level order.'
 return `<button class="secondary" data-act="demo" data-i="${selected}">Visualize solution</button><h3>Walkthrough</h3><p>${p.walk}</p><div class="codeLabel"><b>${java?'Java':'Python'} solution</b><button data-act="copy">${icon('copy',16)}Copy</button></div><pre><code>${escapeHtml(p[state.lang])}</code></pre><small>${note}</small><h3>Time complexity</h3><p>${p.time}</p><h3>Space complexity</h3><p>${p.space}</p>`
}
function solve(){
 let i=selected,p=problems[i],done=state.done[i]
 return `<div class="between breadcrumb"><button data-act="back">${icon('close',17)}Back to ${back.toLowerCase()}</button>${bookmark(i)}</div>
 <section class="workspace"><div class="row"><small>Day ${Math.floor(i/2)+1} · ${topics[p.topic]}</small>${difficulty(p)}<span class="small">${icon('clock',16)}${p.minutes} min</span></div>
 <h1>${p.name}</h1><a class="source" href="https://leetcode.com/problems/${p.slug}/" target="_blank" rel="noopener noreferrer">LeetCode #${p.id}</a><p>${p.statement}</p><div class="example"><b>Example</b><code>${escapeHtml(p.example)}</code></div>
 <details class="pattern"><summary>${icon('layers')}${p.pattern}${icon('down')}</summary><p><b>Recognize it</b> · ${concepts[p.pattern][0]}</p><p>${concepts[p.pattern][1]}</p></details>
 <details><summary>${icon('bulb')}Hint${icon('down')}</summary><p>${p.hint}</p></details>
 <button data-act="demo" data-i="${i}" class="secondary showTrace">${icon('code')}Visualize solution</button>
 <div class="between draftHead"><h3>Your approach</h3>${languages()}</div>
 <textarea spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Your code or notes" placeholder="Write your code or notes here…">${escapeHtml(state.draft[i+state.lang]||'')}</textarea>
 <div class="row"><button class="secondary" data-act="draft">Visualize draft</button><button data-act="help">Supported code</button></div><small>Drafts stay in this browser. Use LeetCode for full submissions.</small>
 <details class="solution"><summary>${icon('book')}Worked solution & complexity${icon('down')}</summary><div class="answer">${solution(p)}</div></details>
 <div class="between finish"><button class="${done?'secondary':'primary'}" data-act="done">${icon('check')}${done?'Mark uncompleted':'Mark complete'}</button><button data-act="other">${i%2?'First problem':'Second problem'}</button></div></section>`
}
function render(scroll=true){
 header()
 main.className=selected>=0?'narrow wrap':'wrap'
 main.innerHTML=(failed?'<p class="warning">Storage unavailable. Export your progress before closing.</p>':'')+(selected>=0?solve():page==='Practice'?practice():page==='Topics'?plan():page==='Learn'?learn():progress())
 if(scroll)window.scrollTo(0,0)
}
function openDialog(title,html){
 modal.innerHTML=`<div class="between"><h2 id="modalHeading">${title}</h2><button aria-label="Close" class="gear" data-act="close">${icon('close',22)}</button></div>${html}`
 modal.setAttribute('aria-labelledby','modalHeading')
 if(!modal.open)modal.showModal()
}
function settings(){
 openDialog('Settings',`<div class="setting">Language${languages()}</div><div class="setting">Daily practice${toggle()}</div><p>With auto-rotate on, the next unfinished day opens on your next visit after midnight once you complete both problems. Missed days stay pending.</p><h3>Progress backup</h3><p>Progress and drafts stay in this browser. Export a backup to move them to another device.</p><div class="row"><button class="secondary" data-act="export">Export backup</button><button class="secondary" data-act="import">Import backup</button></div><input type="file" hidden accept=".json,application/json"><button class="dangerLink" data-act="restart">${icon('reset',17)}Restart from Day 1</button>`)
}
function go(d){state.day=d;state.anchor=date();page='Practice';selected=-1;save();render()}
function changePage(p){page=p;selected=-1;phase=Math.floor(state.day/10);filter='all';render()}
let imported
document.addEventListener('click',async e=>{
 const btn=e.target.closest('button[data-act]');if(!btn)return
 const act=btn.dataset.act,i=Number(btn.dataset.i)
 if(modal.open&&!['language','auto','import','export'].includes(act))modal.close()
 switch(act){
 case 'learnTab':learnTab=i;render(false);break
 case 'Practice':case 'Learn':case 'Progress':case 'Topics':rotate();changePage(act);break
 case 'settings':settings();break
 case 'draft':showDraft();break
 case 'help':openDialog('Draft visualizer',draftHelp());break
 case 'sample':visualize(selected,state.lang,draftTrace(sampleDraft[state.lang],state.lang));break
 case 'demo':visualize(i);break
 case 'phase':phase=i;render(false);break
 case 'filter':filter=['all','pending','completed','bookmarks'][i];render(false);break
 case 'day':go(i);break
 case 'prev':go(state.day-1);break
 case 'next':go(state.day===29?nextOpen(29):state.day+1);break
 case 'choose':openDialog('Change topic',`<p>${phases[Math.floor(state.day/10)]} · Round ${Math.floor(state.day/10)+1} of 3</p><div class="choices">${topics.map((t,j)=>{const d=10*Math.floor(state.day/10)+j;return `<button class="${d===state.day?'chosen':''}" data-act="day" data-i="${d}">${t}<small>Day ${d+1}</small></button>`}).join('')}</div><button class="secondary full" data-act="Topics">View all 30 days</button>`);break
 case 'auto':state.auto=!state.auto;state.anchor=date();save();document.querySelectorAll('.auto').forEach(t=>t.setAttribute('aria-checked',state.auto));if(!modal.open)notice(state.auto?'Next unfinished day opens tomorrow after both problems are complete.':'Auto-rotate off. Choose your next day manually.');break
 case 'solve':back=page;selected=i;render();break
 case 'back':selected=-1;render();break
 case 'other':selected^=1;render();break
 case 'save':if(state.saved.includes(i))state.saved=state.saved.filter(v=>v!==i);else state.saved.push(i);save();if(selected<0&&page==='Progress')render(false);else btn.outerHTML=bookmark(i);notice(state.saved.includes(i)?'Saved to Progress · Bookmarks':'Bookmark removed');break
 case 'language':state.lang=i?'python':'java';save();if(selected>=0){$('textarea').value=state.draft[selected+state.lang]||'';$('.answer').innerHTML=solution(problems[selected]);$('main .langs').outerHTML=languages()}if(modal.open)$('dialog .langs').outerHTML=languages();break
 case 'done':{
 const was=!!state.done[selected]
 if(was)delete state.done[selected];else state.done[selected]=date()
 if(Math.floor(selected/2)===state.day)state.anchor=date()
 save();selected=-1;render();notice(was?'Marked uncompleted':count(state.day)===2&&page==='Practice'?'Both problems complete. Well done!':'Problem completed');break}
 case 'copy':try{await navigator.clipboard.writeText(problems[selected][state.lang]);notice('Solution copied')}catch{let r=document.createRange();r.selectNodeContents($('pre code'));getSelection().removeAllRanges();getSelection().addRange(r);notice('Code selected. Use Copy on your device.')}break
 case 'restart':openDialog('Restart from Day 1?',`<p>This clears your completions, streak, drafts and bookmarks. You can save a backup first.</p><button class="secondary" data-act="export">Export backup</button><div class="finish between"><button data-act="close">Cancel</button><button class="primary danger" data-act="confirm">Restart from Day 1</button></div>`);break
 case 'confirm':state={...blank(),lang:state.lang,auto:state.auto};go(0);notice('Fresh start · Day 1');break
 case 'export':{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));a.download='AlgoTrail-'+date()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);break}
 case 'import':$('input[type=file]').click();break
 case 'restore':state=imported;imported=null;save();changePage('Practice');notice('Backup restored');break
 }
})
document.addEventListener('change',async e=>{
 if(e.target.type!=='file'||!e.target.files[0])return
 try{const data=JSON.parse(await e.target.files[0].text());if(!valid(data))throw Error()
 imported=data;openDialog('Restore backup?',`<p>Replace your current progress with Day ${data.day+1} and ${Object.keys(data.done).length} completed problems from this backup?</p><div class="between"><button data-act="close">Cancel</button><button class="primary" data-act="restore">Restore backup</button></div>`)}catch{openDialog('Invalid backup','<p>Choose a JSON file exported from AlgoTrail.</p><button class="secondary" data-act="settings">Settings</button>')}
})
document.addEventListener('input',e=>{if(e.target.tagName==='TEXTAREA'){state.draft[selected+state.lang]=e.target.value;save()}})
document.addEventListener('keydown',e=>{if(e.target.tagName==='TEXTAREA'&&e.key==='Tab'&&!e.shiftKey){e.preventDefault();let t=e.target;t.setRangeText('    ',t.selectionStart,t.selectionEnd,'end');t.dispatchEvent(new Event('input',{bubbles:true}))}})
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&page==='Practice'&&selected<0&&!modal.open){rotate();render(false)}})
render()
