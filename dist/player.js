let track,position,delay=650,playing=null,playLang
function pause(){
 clearInterval(playing);playing=null
 if($('#play'))$('#play').textContent='Play'
}
modal.addEventListener('close',()=>{pause();if(!modal.open)modal.classList.remove('theater')})
function visualize(i,lang=state.lang,custom=null){
 pause()
 playLang=lang
 let p=problems[i]
 let {frames,code,result}=custom||{frames:recordings[i][lang],code:p[lang],result:recordings[i].result}
 track={i,frames,result}
 modal.classList.add('theater')
 openDialog(custom?'Your code':p.pattern,`
 <div class="traceHead">${custom?'<small>Draft walkthrough · supported statements only</small>':`<small>LeetCode #${p.id} · ${p.name}</small><div class="langs">${['java','python'].map((v,k)=>`<button data-trace="lang" data-k="${k}" class="${lang===v?'chosen':''}">${k?'Python':'Java'}</button>`).join('')}</div>`}</div>
 ${custom?'':`<p class="clue">${concepts[p.pattern][1]}</p><div class="traceExample">${escapeHtml(p.example)}</div>`}
 <div class="traceControls"><button data-trace="reset" aria-label="Restart visualization">${icon('reset',17)}</button><button data-trace="prev" class="secondary">Back</button><button id="play" data-trace="play" class="primary">Play</button><button data-trace="step" class="secondary">Step</button><span id="stepNum"></span><button data-trace="speed" id="speed">${speedLabel()}</button></div>
 <input id="timeline" aria-label="Execution step" type="range" min="0" max="${frames.length}" value="0">
 <div class="tracePanels"><div><b id="nextLine">Next line</b>
 <pre id="listing">${code.split('\n').map((s,j)=>`<span><em>${j+1}</em>${escapeHtml(s)}</span>`).join('')}</pre></div>
 <div><b>Variables <small>· changes in green</small></b><div id="variables"></div></div></div>
 <div class="traceFoot">${custom?'':`<button data-trace="why">${icon('bulb',16)}Explain this example</button>`}<button class="secondary" data-act="close">Close</button></div>
 <p id="why" hidden>${p.walk}</p>`)
 $('#timeline').oninput=e=>{pause();frame(+e.target.value)}
 frame(0)
}
function speedLabel(){return ['0.5×','1×','2×','4×'][[1300,650,325,160].indexOf(delay)]}
function cell(v,old,changed=true){
 if(Array.isArray(v)&&v.length)return '<span class="cells">'+v.map((item,k)=>cell(item,Array.isArray(old)?old[k]:undefined,changed)).join('')+'</span>'
 const hot=changed&&JSON.stringify(v)!==JSON.stringify(old)
 return `<span class="value ${hot?'hot':''}">${escapeHtml(Array.isArray(v)?'[]':v===''?'""':String(v))}</span>`
}
function frame(n){
 const {frames,result}=track
 position=Math.max(0,Math.min(frames.length,n))
 const finished=position===frames.length
 const [line,vars]=frames[finished?position-1:position]
 const prev=frames[position-1]?.[1]||{}
 $('#stepNum').textContent=finished?'Finished':(position+1)+' / '+frames.length
 $('#nextLine').textContent=finished?'Execution complete':'Next line · '+line
 $('#timeline').value=position
 $('[data-trace="prev"]').disabled=!position
 $('[data-trace="step"]').disabled=finished
 const list=$('#listing'),active=list.children[line-1]
 list.querySelector('.live')?.classList.remove('live')
 if(!finished&&active){
  active.classList.add('live')
  list.scrollTop=active.offsetTop-list.clientHeight/2+12
  list.scrollLeft=Math.max(0,active.textContent.search(/\S/)*7-20)
 }
 const box=$('#variables')
 box.innerHTML=(finished?`<div class="variable output"><strong>Result</strong>${cell(result)}</div>`:'')+Object.entries(vars).map(([k,v])=>`<div class="variable"><strong>${escapeHtml(k)}</strong>${cell(v,prev[k],position>0&&!finished)}</div>`).join('')||'<small>No variables yet.</small>'
 const hot=box.querySelector('.hot')
 if(finished||!position)box.scrollTop=0
 else if(hot&&(hot.offsetTop+hot.clientHeight>box.scrollTop+box.clientHeight||hot.offsetTop<box.scrollTop))box.scrollTop=hot.offsetTop-30
 if(finished){pause();$('#play').textContent='Replay'}
}
function play(){
 if(position===track.frames.length)frame(0)
 $('#play').textContent='Pause'
 playing=setInterval(()=>frame(position+1),delay)
}
modal.addEventListener('click',e=>{
 const btn=e.target.closest('[data-trace]')
 if(!btn)return
 switch(btn.dataset.trace){
 case 'lang':visualize(track.i,+btn.dataset.k?'python':'java');break
 case 'prev':pause();frame(position-1);break
 case 'step':pause();frame(position+1);break
 case 'reset':pause();frame(0);break
 case 'play':if(playing)pause();else play();break
 case 'why':$('#why').hidden=!$('#why').hidden;if(!$('#why').hidden)$('#why').scrollIntoView({block:'nearest'});break
 case 'speed':delay=({1300:650,650:325,325:160,160:1300})[delay];btn.textContent=speedLabel();if(playing){pause();play()}break
 }
})
