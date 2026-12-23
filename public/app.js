const $=id=>document.getElementById(id)
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const shapes={
folder:'M3 6h7l2 2h9v12H3z',download:'M12 3v12m-5-5 5 5 5-5M4 15v6h16v-6',edit:'M16 4l4 4-12 12H4v-4zM13 7l4 4',target:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',check:'M4 5l8-3 8 3v7q0 6-8 10-8-4-8-10zM8 12l3 3 5-6',doc:'M5 3h10l4 4v14H5zM9 11h6m-6 5h6',person:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2q0-5 8-5t8 5v2',hat:'M2 9l10-5 10 5-10 5zM6 11v6l6 3 6-3v-6M22 9v7',code:'M7 6l-5 6 5 6m10-12 5 6-5 6M14 4l-4 16',case:'M3 7h18v13H3zM8 7V4h8v3M3 12h18m-9-1v3',star:'M12 2l3 7h7l-5.5 5 2 7-6.5-4-6.5 4 2-7L2 9h7z'}
const icon=k=>'<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+shapes[k]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.i)))
const groups={education:'Education',projects:'Projects',experience:'Experience',awards:'Certifications & achievements'}
const titles={education:'Degree and institution',projects:'Project and technologies',experience:'Role and organization',awards:'Award or certification'}
const blank=()=>({company:'',role:'',letter:'',name:'',email:'',phone:'',city:'',github:'',linkedin:'',summary:'',skills:'',job:'',terms:'',font:'Classic',education:[],projects:[],experience:[],awards:[],example:false,preset:''})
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
const pool = [
 ...Object.values(presets).join(', ').split(', '),
 ...'C|C#|JavaScript|TypeScript|React|Node.js|Rust|HTML|CSS|R|FastAPI|Django|Redis|MySQL|GCP|Azure|Kafka|Ansible|NLP|LLM|machine learning|deep learning|computer vision|REST APIs|testing|GitHub|OOP|system design|distributed systems|data analysis|communication|leadership|SDLC|Agile|YOLO|Excel|Tableau|Power BI|S3|EC2|Lambda|SQS|Spring Boot|Spring|Hibernate|JavaScript|Angular|Vue|Next.js|Express|Flask|MongoDB|SQLite|GraphQL|Kotlin|Swift|PHP|Ruby|Flutter|Dart|Scala|Bash|Shell scripting|Jenkins|Argo CD|Datadog|vLLM|SGLang|monitoring|alerting|incident response|networking|operating systems|databases|GitLab|code review|technical documentation|problem solving|collaboration|open source|GenAI|ETL|Spark|Airflow|Keras|TFLite|quantization|distillation|pruning|vector databases|prompt engineering|sensor fusion|feature engineering|model evaluation|state machines|embedded Linux|Polars|CUDA|PyTorch Lightning|image processing|video understanding|fine tuning|LLMOps|MLOps|LangChain|React Native|Tailwind CSS|Figma|AWS CloudFormation|unit testing|JUnit|DevOps|Jira|Scrum|automation|infrastructure as code|data visualization|data engineering|natural language processing|multithreading|data science|Matplotlib|Seaborn|pytorch|pandas'.split('|')]
const synonyms={
 'machine learning':['ML'],'deep learning':['DL'],'computer vision':['Computer Vision'],
 NLP:['natural language processing'],LLM:['LLMs','large language models','large language model'],
 'REST APIs':['REST API','RESTful APIs','RESTful API','REST'],
 'Node.js':['NodeJS'],'Next.js':['NextJS'],React:['React.js','ReactJS'],Vue:['Vue.js','VueJS'],
 JavaScript:['JS'],TypeScript:['TS'],PostgreSQL:['Postgres'],Kubernetes:['K8s'],Go:['Golang'],
 OOP:['object oriented programming'], 'object-oriented design':['OOD'],
 'data structures':['data structure','DSA'],algorithms:['algorithm','DSA'],
 'scikit-learn':['sklearn'],RAG:['retrieval augmented generation'],GenAI:['generative AI'],
 AWS:['Amazon Web Services'],GCP:['Google Cloud','Google Cloud Platform'],
 'CI/CD':['CICD','CI CD','continuous integration and continuous delivery'],
 'infrastructure as code':['IaC'],ONNX:['ONNX Runtime'],TFLite:['TensorFlow Lite'],
 'code review':['code reviews'],APIs:['API'],databases:['database'],transformers:['transformer']
}
function clean(s){return s.replace(/[\s‐‑–—-]+/g,' ').trim()}
function token(v){
 let q=clean(v).replace(/[.*+?^$()|[\]\\]/g,'\\$&')
 return new RegExp('(?:^|[^A-Za-z0-9+#])'+q+'(?![A-Za-z0-9+#])',v==='Go'||v==='R'||v==='C'?'':'i')
}
const tagsOf=items=>items.map(o=>'<span class="tag '+(o.hits.length?'':'gap')+'">'+(o.hits.length?'✓ ':'')+esc(o.name)+'</span>').join('')
function analyzeJob(post,extras,doc){
 let evidence=[['Summary',doc.summary],['Skills',doc.skills]]
 for(let k in groups)for(let [label,,body] of doc[k])evidence.push([groups[k],label+'\n'+body])
 evidence=evidence.flatMap(([section,v])=>v.split('\n').filter(x=>x.trim()).map(value=>({section,value,text:clean(value)})))
 let normalized=clean(post),terms=[],seen=new Set()
 for(const name of [...pool,...extras.split(',')].map(t=>t.trim()).filter(Boolean)){
   if(seen.has(clean(name).toLowerCase()))continue
   const variants=[name,...(synonyms[name]||[])]
   variants.forEach(v=>seen.add(clean(v).toLowerCase()))
   const patterns=variants.map(token),has=text=>patterns.some(p=>p.test(text))
   if(!has(normalized))continue
   terms.push({name,has,hits:evidence.filter(row=>has(row.text))})
 }
 const headings=[
 ['Preferred',/^(?:preferred(?: qualifications| requirements| skills| experience)?|nice to have(?:s)?|desirable(?: skills)?|bonus(?: skills)?)/i],
 ['Required',/^(?:(?:basic|required|minimum|mandatory|essential)(?: qualifications| requirements| skills| experience)?|requirements|qualifications|must have(?:s)?|who can apply|what we.re looking for)/i],
 ['Responsibilities',/^(?:key job responsibilities|responsibilities|what you.ll do|duties)/i],
 ['Other',/^(?:benefits|about (?:us|the role|the team)|job description|role overview|a day in the life)/i]]
 let category='Other',rows=[]
 for(let s of post.split(/[\n\r•▪●;]+|(?<=\.)\s+(?=[A-Z])/u)){
  s=s.replace(/^[\s*#\-–—]+/,'').replaceAll('**','').trim()
  for(const [label,re] of headings){
   let m=s.match(re)
   if(m&&/^(?:\s*[:–—-]\s*|\s*$)/.test(s.slice(m[0].length))){
    category=label;s=s.slice(m[0].length).replace(/^[\s:–—-]+/,'');break
   }
  }
  if(!s)continue
  const level=/\b(preferred|nice to have|a plus|optional)\b/i.test(s)?'Preferred':/\b(must|required|mandatory)\b/i.test(s)?'Required':category
  const items=terms.filter(t=>t.has(clean(s)))
  const manual=!items.length||/\b(or|either|one of|degree|enrolled|graduat\w*|years?|months?|bachelor\w*|master\w*|eligib\w*|onsite|location|work permit|authorized|availability|GPA|CGPA)\b|\d\+|%/i.test(s)
  rows.push({s,level,items,manual})
 }
 return {terms,rows}
}
function compare(){
 $('sampleFlag').hidden=!d.example
 $('clearjob').disabled=!d.job&&!d.terms
 $('status').textContent=d.job.trim()?'Updated locally as you type.':'Use Ctrl+V or the paste button. Text stays in this browser.'
 const analysis=d.job.trim()?analyzeJob(d.job,d.terms,d):{terms:[],rows:[]}
 updateScore(analysis)
 if(!d.job.trim()){ $('results').innerHTML='';return }
 const {terms,rows}=analysis
 const yes=terms.filter(o=>o.hits.length),missing=terms.filter(o=>!o.hits.length)
 let html=terms.length?'<div class="summary">'+yes.length+' of '+terms.length+' distinct terms found</div><div class="meter"><div style="width:'+100*yes.length/terms.length+'%"></div></div>':'<h3>No recognized skills yet</h3>Try adding a phrase from the posting above.'
 html+='<p>Keyword overlap only. Alternatives count separately. Check experience, dates and eligibility yourself.</p>'
 if(missing.length)html+='<h3>Missing terms</h3>'+tagsOf(missing)+'<p>Add a concrete example only if you have used the skill.</p>'
 if(yes.length)html+='<h3>Found in your resume</h3>'+tagsOf(yes)
 for(let label of ['Required','Preferred','Responsibilities','Other']){
  const subset=rows.filter(r=>r.level===label)
  if(!subset.length)continue
  html+='<h3>'+label+' · '+subset.length+'</h3>'
  for(const row of subset){
   const hits=[...new Set(row.items.flatMap(t=>t.hits))]
   let status=row.manual?'Review manually':!hits.length?'No terms found':row.items.some(o=>!o.hits.length)?'Partial overlap':'All terms found'
   html+='<details><summary><span>'+esc(row.s)+'<br><span class="tag '+(row.manual?'partial':status==='All terms found'?'':'gap')+'">'+status+'</span></span></summary><div class="inner">'+tagsOf(row.items)
   if(row.manual)html+='<p>Check the exact wording, including alternatives and any minimums. Marking a skill does not verify eligibility.</p>'
   if(!row.items.length)html+='<p>Use custom terms above to check a phrase from this line.</p>'
   for(const hit of hits)html+='<div class="evidence"><b>'+esc(hit.section)+'</b><br>'+esc(hit.value)+'</div>'
   html+='</div></details>'
  }
 }
 $('results').innerHTML=html+'<button id="backEdit">Edit resume</button>'
 $('backEdit').onclick=()=>tab(0)
}
$('own').onclick=()=>replace({...blank(),job:d.job,terms:d.terms,preset:d.preset})
$('paste').onclick=async()=>{
 try{
  const text=await navigator.clipboard.readText()
  if(!text.trim())throw Error()
  $('job').value=text
  $('job').dispatchEvent(new Event('input'))
 }catch{
  $('job').focus()
  $('status').textContent='Paste directly with Ctrl+V, Cmd+V or your phone’s Paste option.'
 }
}
$('clearjob').onclick=()=>{
 d.job=d.terms=d.preset=$('job').value=$('terms').value=$('preset').value=''
 compare();save();$('job').focus()
}
$('analyze').onclick=()=>{
 if(!d.job.trim()){$('job').focus();$('status').textContent='Paste the requirements here first.';return}
 compare();$('results').scrollIntoView({block:'start',behavior:'smooth'})
}
$('preset').innerHTML='<option value="">Custom job description</option>'+Object.keys(presets).map(t=>'<option>'+t+'</option>').join('')
$('preset').onchange=()=>{
 if(d.job.trim()&&!confirm('Replace the current job description?')){ $('preset').value=d.preset;return } d.preset=$('preset').value; d.job=$('job').value=presets[d.preset]||'';compare();save()
}
for(let id of ['job','terms','font'])$(id).oninput=()=>{
 d[id]=$(id).value
 if(id==='job')d.preset=$('preset').value=''
 render();save()
}
function tab(n){
 document.querySelectorAll('nav button').forEach((b,i)=>{
 b.classList.toggle('active',i===n)
 $(['editor','match','audit','coach','tracker'][i]).hidden=i!==n
 })
 if(window.refreshStudio)window.refreshStudio(n)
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
 d=next;tab(0);build();toggle(false);save();return true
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
$('files').onclick=()=>modal('Manage drafts','Backups include the current resume, job description and letter. Use Tracker to save named versions in this browser.',[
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
if(location.hash==='#match')tab(1)
if(location.hash==='#score')tab(2)
