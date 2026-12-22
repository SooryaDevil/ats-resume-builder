const $=id=>document.getElementById(id)
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const shapes={
folder:'M3 6h7l2 2h9v12H3z',download:'M12 3v12m-5-5 5 5 5-5M4 15v6h16v-6',edit:'M16 4l4 4-12 12H4v-4zM13 7l4 4',target:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',check:'M4 5l8-3 8 3v7q0 6-8 10-8-4-8-10zM8 12l3 3 5-6',doc:'M5 3h10l4 4v14H5zM9 11h6m-6 5h6',person:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2q0-5 8-5t8 5v2',hat:'M2 9l10-5 10 5-10 5zM6 11v6l6 3 6-3v-6M22 9v7',code:'M7 6l-5 6 5 6m10-12 5 6-5 6M14 4l-4 16',case:'M3 7h18v13H3zM8 7V4h8v3M3 12h18m-9-1v3',star:'M12 2l3 7h7l-5.5 5 2 7-6.5-4-6.5 4 2-7L2 9h7z'}
const icon=k=>'<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+shapes[k]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.i)))
const groups={education:'Education',projects:'Projects',experience:'Experience',awards:'Certifications & achievements'}
const titles={education:'Degree and institution',projects:'Project and technologies',experience:'Role and organization',awards:'Award or certification'}
const blank=()=>({name:'',email:'',phone:'',city:'',github:'',linkedin:'',summary:'',skills:'',job:'',terms:'',font:'Classic',education:[],projects:[],experience:[],awards:[],example:false,preset:''})
const sample=()=>({...blank(),example:true,name:'Ananya Rao',email:'ananya@example.com',phone:'+91 00000 00000',city:'Bengaluru, India',github:'github.com/example',linkedin:'linkedin.com/in/example',summary:'Computer science student building backend services and data tools in C++ and Python. Interested in software engineering internships focused on reliable systems.',skills:'Languages: C++, Python, SQL, JavaScript\nBackend: FastAPI, Redis, PostgreSQL, REST APIs\nTools: Git, Docker, Linux, GitHub Actions',education:[['B.Tech in Computer Science, Example University','Aug 2023 – May 2027','Coursework: Data Structures, Algorithms, Operating Systems, DBMS']],projects:[['PocketCache | C++, STL','2026','Implemented an in-memory LRU cache using a hash map and doubly linked list for average O(1) lookup.\nWrote five regression tests covering expiration, eviction and zero capacity.'],['MotionGate | Python, FFmpeg','2026','Tracked moving objects across 61 synthetic frames and exported directional crossings to CSV.\nAdded a replay view to inspect tracking errors frame by frame.']],experience:[['Student Developer, Example Coding Club','2025 – 2026','Built a FastAPI endpoint for workshop registration and added automated tests for duplicate requests.']],awards:[['Campus Coding Challenge','2025','Placed second in a team programming contest.']]})
const presets={'Amazon SDE':'C++, Python, Java, data structures, algorithms, object-oriented design, AWS, SQL, NoSQL, Git, debugging, CI/CD, microservices','Raptee.HV ML':'Python, PyTorch, scikit-learn, NumPy, Pandas, time series, ONNX, TensorRT, RAG, embeddings, PostgreSQL, Git, Linux, Docker','SambaNova Cloud':'Python, Go, Linux, TCP/IP, DNS, HTTP, Docker, Kubernetes, AWS, Terraform, Prometheus, Grafana, CI/CD, GitHub Actions','AI2SEE Vision':'Python, PyTorch, TensorFlow, OpenCV, object detection, tracking, segmentation, transformers, video processing, inference, APIs'}
const key='preplab-studio-v1'
function parse(x){
 let d=blank()
 for(let k in d){
 if(k in groups){
 if(!Array.isArray(x[k])||!x[k].every(row=>Array.isArray(row)&&row.length===3&&row.every(v=>typeof v==='string')))throw Error()
 d[k]=x[k]
 }else if(typeof d[k]===typeof x[k]) d[k]=x[k]
 }
 d.font=d.font==='Modern'?'Modern':'Classic'
 return d
}
let d=sample(),lines=[],raw=''
try{if(localStorage[key])d=parse(JSON.parse(localStorage[key]))}catch{}
function save(){
 try{localStorage.setItem(key,JSON.stringify(d));$('saved').textContent='✓ Saved on this browser'}catch{$('saved').textContent='Save a backup before leaving'}
}
function field(k,title,rows=0,ph=''){
 let [id,i,j]=k.split('/'),v=i==null?d[id]:d[id][i][j]
 let a=' data-k="'+k+'" placeholder="'+esc(ph)+'"'
 return '<label>'+title+(rows?'<textarea'+a+' rows="'+rows+'">'+esc(v)+'</textarea>':'<input'+a+' value="'+esc(v)+'">')+'</label>'
}
function block(id,title,ico,inside){
 return '<details id="'+id+'"><summary>'+icon(ico)+title+'</summary><div class="inner">'+inside+'</div></details>'
}
function build(open='personal'){
 $('hint').textContent=d.example?'Fictional sample for practice. Start blank to create your own resume.':''
 $('start').textContent=d.example?'Start blank':'New resume'
 $('form').innerHTML=block('personal','Contact details','person',field('name','Full name',0,'Your name')+'<div class="row">'+field('email','Email')+field('phone','Phone')+'</div>'+field('city','City and country')+field('github','GitHub or portfolio')+field('linkedin','LinkedIn'))+
 block('bio','Professional summary','doc',field('summary','Optional · 2–3 focused lines',4,'Your field, strongest skill and target role'))+
 block('skill','Technical skills','code',field('skills','One category per line',5,'Languages: C++, Python\nTools: Git, Docker'))+
 Object.keys(groups).map((g,n)=>block(g,groups[g],['hat','folder','case','star'][n],(g==='projects'?'<p>Use one line per bullet. Describe what you built, how it works and what you verified. Include a visible repository URL if useful.</p>':'')+
 d[g].map((v,i)=>field(g+'/'+i+'/0',titles[g])+field(g+'/'+i+'/1','Dates')+field(g+'/'+i+'/2','Details · one bullet per line',4)+'<div class="controls">'+(i?'<button data-up="'+g+'/'+i+'" class="link">Move up</button>':'')+'<button class="link danger" data-del="'+g+'/'+i+'">Remove</button></div><hr>').join('')+'<button data-add="'+g+'">＋ Add '+['education','project','experience','achievement'][n]+'</button>')).join('')
 $(open).open=true
 for(let id of ['font','job','terms','preset'])$(id).value=d[id]
 render()
}
$('form').oninput=e=>{
 let [k,i,j]=e.target.dataset.k.split('/')
 if(i==null)d[k]=e.target.value
 else d[k][i][j]=e.target.value
 render();save()
}
$('form').onclick=e=>{
 let {add,del,up}=e.target.dataset
 if(!(add||del||up))return
 let [g,i]=(add||del||up).split('/')
 if(add)d[g].push(['','',''])
 else if(up)d[g].splice(i-1,0,d[g].splice(i,1)[0])
 else if(confirm('Remove this entry?'))d[g].splice(i,1)
 else return
 build(g);save()
 if(add)$(g).querySelectorAll('input')[d[g].length*2-2].focus()
 else $(g).scrollIntoView({block:'nearest'})
}
function render(){
 lines=[]
 const put=(k,s)=>{if(s.trim())lines.push([k,s.trim()])}
 put('name',d.name)
 for(let contact of [[d.email,d.phone,d.city],[d.github,d.linkedin]])put('contact',contact.map(x=>x.trim()).filter(Boolean).join('  |  '))
 for(let [k,title] of [['summary','Summary'],['skills','Technical skills']]){
 if(d[k].trim())put('title',title.toUpperCase())
 d[k].split('\n').forEach(s=>put('text',s))
 }
 for(let g in groups){
 if(d[g].some(row=>row.join('').trim()))put('title',groups[g].toUpperCase())
 for(let [title,date,body] of d[g]){
 put('item',[title,date].filter(x=>x.trim()).join('  |  '))
 body.split('\n').map(x=>x.replace(/^\s*[-•*]\s+/,'').trim()).filter(Boolean).forEach(s=>put('bullet','• '+s))
 }
 }
 raw=lines.map(([k,s])=>(k==='title'?'\n':'')+s).join('\n').trim()
 $('paper').innerHTML=lines.map(([k,s])=>'<div class="'+k+'">'+esc(s)+'</div>').join('')||'<p style="text-align:center;color:#707389">Your resume will appear here as you type.</p>'
 $('paper').className=d.font.toLowerCase()
 $('plain').textContent=raw
 let count=raw?raw.split(/\s+/).length:0
 $('stats').textContent=count+' words  ·  Single column  ·  A4 print layout'
 let tests=[[!d.example,'Use your own details and remove the fictional example.'],[d.name.trim(),'Add your full name.'],[/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim()),'Check your email address.'],[d.phone.replace(/\D/g,'').length>=7,'Include a reachable phone number.'],[d.education.some(v=>v[0].trim()&&v[1].trim()),'Include a degree and graduation date.'],[d.skills.trim(),'List your relevant skills.'],[[...d.projects,...d.experience].some(v=>v[0].trim()&&v[2].trim()),'Describe at least one project or role.'],[!/\b(TODO|TBD|example)\b|\[.+?\]|00000 00000/i.test(raw),'Replace sample text and placeholders.'],[!lines.some(([k,s])=>k==='bullet'&&s.length>240),'Shorten bullets longer than 240 characters.']]
 let issues=tests.filter(([pass])=>!pass)
 $('checks').innerHTML='<h2>'+issues.length+' items to review</h2>'+issues.map(([,s])=>'<div class="test bad"><b>!</b>'+s+'</div>').join('')+'<div class="test"><b>✓</b>Single column with text headings</div><div class="test"><b>✓</b>Contact details in the document body</div>'
 compare()
}
function compare(){
 let dict=[...Object.values(presets).join(', ').split(', '),...'C|C#|JavaScript|TypeScript|React|Node.js|Rust|HTML|CSS|R|FastAPI|Django|Redis|MySQL|GCP|Azure|Kafka|Ansible|NLP|LLM|machine learning|deep learning|computer vision|REST|testing|GitHub|OOP|system design|distributed systems|data analysis|communication|leadership|SDLC|Agile|YOLO|Excel|Tableau|Power BI|S3|EC2'.split('|'),...d.terms.split(',')]
 function has(text,t){
 let s=t.replace(/[.*+?^$()|[\]\\]/g,'\\$&')
 return new RegExp('(^|[^a-z0-9+#])'+s+'(?![a-z0-9+#])','i').test(text)
 }
 let terms=[...new Set(dict.map(x=>x.trim().toLowerCase()).filter(t=>t&&has(d.job,t)))]
 let evidence=lines.filter(([k])=>!['name','contact','title'].includes(k)).map(x=>x[1]).join(' ')
 let yes=terms.filter(t=>has(evidence,t)),no=terms.filter(t=>!has(evidence,t))
 const tags=(ts,c)=>ts.map(t=>'<span class="tag '+c+'">'+esc(t)+'</span>').join('')
 $('results').innerHTML='<p>Literal phrase overlap only. Only include skills you can demonstrate. Role lists include alternatives.</p>'+(terms.length?'<h2>'+yes.length+' of '+terms.length+' phrases found</h2>'+tags(yes,'')+'<h3>Missing from resume</h3>'+(tags(no,'gap')||'None from this list.'):'Paste a job description. Add unfamiliar terms above to include them in the comparison.')
}

$('preset').innerHTML='<option value="">Custom job description</option>'+Object.keys(presets).map(t=>'<option>'+t+'</option>').join('')
$('preset').onchange=()=>{
 d.preset=$('preset').value; d.job=$('job').value=presets[d.preset]||'';compare();save()
}
for(let id of ['job','terms','font'])$(id).oninput=()=>{
 d[id]=$(id).value
 if(id==='job')d.preset=$('preset').value=''
 render();save()
}
function tab(n){
 document.querySelectorAll('nav button').forEach((b,i)=>{
 b.classList.toggle('active',i===n)
 $(['editor','match','audit'][i]).hidden=i!==n
 })
 document.querySelector('aside').scrollTop=0
}
document.querySelectorAll('nav button').forEach((b,i)=>b.onclick=()=>tab(i))
function toggle(plain){
 $('plain').hidden=!plain;$('paper').hidden=plain
 $('toggle').innerHTML=icon('doc')+(plain?'Preview':'Plain text')
}
$('toggle').onclick=()=>toggle($('plain').hidden)
$('read').onclick=()=>{toggle(true);$('plain').scrollIntoView({block:'nearest'})}
const dialog=document.querySelector('dialog')
$('close').onclick=()=>dialog.close()
function modal(title,description,items){
 $('heading').textContent=title
 $('body').innerHTML='<p>'+esc(description)+'</p>'
 for(let [text,action] of items){
 let b=document.createElement('button')
 b.textContent=text;b.onclick=()=>{dialog.close();action()}
 $('body').append(b)
 }
 dialog.showModal()
}
function download(blob,ext){
 let a=document.createElement('a')
 a.download=(d.name.trim()||'My').replace(/[^\p{L}\p{N}-]+/gu,'_')+'_Resume.'+ext
 a.href=URL.createObjectURL(blob);a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function replace(next){
 if((raw||d.job||d.terms)&&!confirm('Replace the current draft? Download a backup first if you want to keep it.'))return
 d=next;tab(0);build();toggle(false);save()
}
$('start').onclick=()=>replace(blank())
function restore(){
 let f=document.createElement('input');f.type='file';f.accept='.json'
 f.onchange=async()=>{
 if(!f.files.length)return
 try{let x=JSON.parse(await f.files[0].text());replace(parse(x))}
 catch{alert('Choose a valid Resume Studio JSON backup.')}
 }
 f.click()
}
$('files').onclick=()=>modal('Manage drafts','One draft is stored in this browser, including the job description. Export a backup before switching roles. Backups contain personal details.',[
 ['Download draft backup (.json)',()=>download(new Blob([JSON.stringify(d)],{type:'application/json'}),'json')],
 ['Load draft backup',restore],['Open fictional example',()=>replace(sample())],['Clear this draft',()=>replace(blank())]])
$('exportBtn').onclick=()=>{
 if(!raw)return alert('Add resume content before exporting.')
 modal('Export resume',(d.example?'Fictional sample. Start blank before applying. ':'')+'For PDF, choose Save as PDF in the print window. Select A4 and turn off headers and footers. Follow the employer’s requested file format.',[
 ['Word document (.docx)',()=>download(word(lines,d.font),'docx')],
 ['Print / Save as PDF',()=>window.print()],
 ['Plain text (.txt)',()=>download(new Blob([raw],{type:'text/plain;charset=utf-8'}),'txt')]])
}
build()
if(!d.example)save()
