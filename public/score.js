// Local, deterministic rubric. Never send contact details to a model.
function scoreDraft(doc,{terms,rows}){
 const work=doc.projects.concat(doc.experience)
 const bullets=work.flatMap(x=>x[2].split('\n')).map(clean).filter(Boolean)
 const factors=[]
 function check(title,checks){
   const earned=checks.reduce((sum,[pass,n])=>sum+(pass?n:0),0)
   factors.push({title,earned,max:10,note:checks.map(([pass,n,label])=>(pass?'✓ ':'+ ')+label+' ('+n+')').join(' · ')})
 }
 check('Contact details',[[doc.name.trim(),3,'Name'],[/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(doc.email.trim()),4,'Valid email format'],[doc.phone.replace(/\D/g,'').length>=7,3,'Phone with 7+ digits']])
 check('Resume sections',[[doc.skills.trim(),3,'Skills'],[doc.education.some(x=>x[0].trim()&&x[1].trim()),3,'Education with date'],[work.some(x=>x[0].trim()&&x[2].trim()),4,'Named project or role with details']])
 const detailed=new Set(bullets.filter(s=>s.split(' ').length>=6).map(s=>s.toLowerCase()))
 check('Descriptive bullets',[[detailed.size,5,'One bullet of 6+ words'],[detailed.size>=2,5,'A second distinct bullet of 6+ words']])
 const action=/^(?:[•*]\s*)?(built|created|developed|implemented|designed|deployed|improved|optimized|optimised|reduced|increased|trained|tested|automated|led|managed|integrated|maintained|analyzed|analysed|delivered|wrote|launched|resolved|refactored|debugged|migrated|engineered|evaluated|configured|collaborated|contributed|build|design|develop|maintain|manage|test)\b/i
 check('Writing clarity',[[bullets.some(s=>action.test(s)),5,'Recognized opening action verb'],[bullets.length&&bullets.every(s=>s.split(' ').length<=35),5,'All bullets within 35 words']])
 const weights={Required:3,Preferred:1,Other:2,Responsibilities:2}
 const units=new Map()
 for(const t of terms){
   const contexts=rows.filter(r=>r.items.includes(t))
   const best=contexts.sort((a,b)=>weights[b.level]-weights[a.level])[0]
   // Group unambiguous lists. Mixed clauses still need human review.
   const choices=best&&best.items.length>1&&/\bor\b/i.test(best.s)&&!/\b(and|plus|with|also|but)\b/i.test(best.s)&&
      best.s.split(/\s*,\s*(?:or\s+)?|\s+or\s+/i).every(part=>best.items.filter(i=>i.has(clean(part))).length===1)
   const items=choices?best.items:[t]
   const key=JSON.stringify(items.map(x=>x.name))
   const weight=best?weights[best.level]:2
   units.set(key,{name:items.map(x=>x.name).join(' or '),weight,hit:items.some(i=>i.hits.length),proof:items.some(i=>bullets.some(s=>i.has(s)))})
 }
 const list=[...units.values()]
 if(list.length){
   const total=list.reduce((s,x)=>s+x.weight,0)
   for(const [title,k,max,tip] of [['Job keywords','hit',45,'Missing'],['Skills in project or work bullets','proof',15,'Needs an example']]){
     const found=list.reduce((s,x)=>s+(x[k]?x.weight:0),0)
     const gaps=list.filter(x=>!x[k]&&(k==='hit'||x.hit)).sort((a,b)=>b.weight-a.weight)
     const note=found+' of '+total+' weighted points covered. '+(gaps.length?tip+' — '+gaps.map(x=>x.name).join(', '):found===total?'All groups covered.':'See missing keywords above.')
     factors.push({title,earned:Math.round(max*found/total),max,note})
   }
 }
 return {list,factors,total:factors.reduce((s,x)=>s+x.earned,0),max:list.length?100:40}
}
function updateScore(analysis){
 const {list,factors,total,max}=scoreDraft(d,analysis)
 const label=(list.length?'ATS estimate ':'Resume checks ')+total+'/'+max
 const intro=(d.example?'Fictional sample. ':'')+(list.length?'Based on '+list.length+' skill groups and your resume. This estimate cannot predict hiring decisions.':d.job.trim()?'Add custom terms from this posting in Job match to unlock the full score.':'Paste a job description in Job match to unlock the full score out of 100.')
 const method='Each resume check earns the points in parentheses. A plus marks an unmet check. Each work or project line counts as a bullet. '+(list.length?'Required terms weigh 3, preferred terms 1 and others 2. Repetitions use the highest weight. Simple “or” lists share credit. Each job category uses its covered weight divided by total weight, multiplied by its maximum and rounded. Check mixed alternatives and eligibility manually. A mention cannot verify proficiency. ':'')+'Only include skills you can demonstrate. This rubric checks the editor text, not how a specific employer parses a PDF.'
 const breakdown=list.map(x=>x.name+' ×'+x.weight+' — '+(x.proof?'in a bullet':x.hit?'listed only':'missing'))
 $('badge').textContent=label
 $('matchScore').textContent=label+' · View breakdown'
 $('badge').onclick=$('matchScore').onclick=()=>tab(2)
 if($('coachScore'))$('coachScore').textContent=label+' · Open breakdown'
 const box=$('scoring')
 const open=box.querySelector?.('details')?.open
 box.innerHTML='<div class="scorebox"><div class="dial" style="--pct:'+100*total/max+'%"><div><b>'+total+'</b><small>/ '+max+'</small></div></div><div><strong>'+(list.length?'Estimated job fit':'Resume checks')+'</strong><p>'+esc(intro)+'</p></div></div>'+
 factors.map(f=>'<div class="factor"><div class="bar">'+f.title+'<span>'+f.earned+' / '+f.max+'</span></div><div class="meter"><div style="width:'+100*f.earned/f.max+'%"></div></div><p>'+esc(f.note)+'</p></div>').join('')+
 '<div class="actions"><button data-go="0">Edit resume</button><button data-go="1">Job match</button></div><details '+(open?'open':'')+'><summary>How your score works</summary><div class="inner">'+esc(method)+'<ul>'+breakdown.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div></details>'
 box.onclick=e=>{if(e.target.dataset.go!==undefined)tab(Number(e.target.dataset.go))}
 $('report').onclick=()=>download(new Blob([[label,[d.company,d.role].filter(Boolean).join(' · '),intro,...factors.map(f=>f.title+' '+f.earned+'/'+f.max+'\n'+f.note),method,...breakdown].join('\n\n')],{type:'text/plain;charset=utf-8'}),'ATS.txt')
}
