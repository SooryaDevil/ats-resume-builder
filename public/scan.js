// Read only the main document part. No macros or embedded files are executed.
async function documentXML(bytes){
 const view=new DataView(bytes),u=i=>view.getUint16(i,true),v=i=>view.getUint32(i,true)
 let end=bytes.byteLength-22
 while(end>=0&&v(end)!==0x06054b50)end--
 if(end<0)throw Error('Invalid archive')
 const decoder=new TextDecoder()
 for(let n=u(end+10),p=v(end+16);n>0;n--){
  if(v(p)!==0x02014b50)break
  const name=decoder.decode(bytes.slice(p+46,p+46+u(p+28)))
  if(name==='word/document.xml'){
   const off=v(p+42),start=off+30+u(off+26)+u(off+28)
   const data=bytes.slice(start,start+v(p+20))
   if(u(p+10)===0)return decoder.decode(data)
   if(u(p+10)!==8)break
   const reader=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader()
   let size=0,out=[]
   while(true){
    const {done,value}=await reader.read()
    if(done)break
    size+=value.length
    if(size>8000000){await reader.cancel();throw Error('Too large')}
    out.push(value)
   }
   return new Blob(out).text()
  }
  p+=46+u(p+28)+u(p+30)+u(p+32)
 }
 throw Error('Missing document')
}
async function extract(file){
 if(file.size>10000000)throw Error('Size')
 if(/\.txt$/i.test(file.name))return file.text()
 if(/\.docx$/i.test(file.name)){
  const xml=await documentXML(await file.arrayBuffer())
  if(/<!DOCTYPE/i.test(xml))throw Error()
  const doc=new DOMParser().parseFromString(xml,'application/xml')
  return Array.from(doc.getElementsByTagNameNS('*','p'),p=>Array.from(p.getElementsByTagNameNS('*','t'),t=>t.textContent).join('')).join('\n')
 }
 if(!/\.pdf$/i.test(file.name))throw Error()
 const pdf=await import('./pdf/pdf.min.mjs')
 pdf.GlobalWorkerOptions.workerSrc=new URL('pdf/pdf.worker.min.mjs',document.baseURI).href
 const task=pdf.getDocument({data:await file.arrayBuffer(),isEvalSupported:false})
 try{
  const doc=await task.promise
  if(doc.numPages>20)throw Error()
  let result=''
  for(let n=1;n<=doc.numPages;n++){
   const page=await doc.getPage(n)
   const {items}=await page.getTextContent()
   let y
   for(const item of items){
    if(!item.str)continue
    if(y!==undefined&&Math.abs(y-item.transform[5])>4)result+='\n'
    result+=item.str+(item.hasEOL?'\n':' ')
    y=item.transform[5]
   }
   result+='\n'
  }
  return result
 }finally{await task.destroy()}
}
function fromText(text){
 let result={...blank(),job:d.job,preset:d.preset,terms:d.terms,company:d.company,role:d.role}
 const labels={summary:'summary',profile:'summary',objective:'summary','professional summary':'summary','career objective':'summary',skills:'skills','technical skills':'skills',technologies:'skills',education:'education','academic qualifications':'education',projects:'projects','academic projects':'projects','personal projects':'projects',experience:'experience',internships:'experience','work experience':'experience','professional experience':'experience',achievements:'awards',awards:'awards',certifications:'awards','certifications & achievements':'awards'}
 let section='',last=null
 for(let line of text.split(/\r?\n/).map(s=>s.trim()).filter(Boolean)){
  const label=line.split(':')[0].toLowerCase()
  if(Object.hasOwn(labels,label)){
   section=labels[label];last=null
   line=line.slice(label.length+1).trim()
   if(!line)continue
  }
  if(!section){
   const email=line.match(/[^\s|]+@[^\s|]+/),phone=line.match(/\+?\d[\d ().-]{6,}\d/),github=line.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/[^\s|]+/i),linkedin=line.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/[^\s|]+/i)
   for(let [k,m] of Object.entries({email,phone,github,linkedin}))if(m&&!result[k]){result[k]=m[0];line=line.replace(m[0],'')}
   line=line.replace(/[|·]+/g,' ').trim()
   if(!line)continue
   if(!result.name)result.name=line
   else if(!result.city&&line.length<48)result.city=line
   else result.summary+=line+'\n'
  }else if(section in groups){
   if(!last||(!/^[•*–-]/.test(line)&&/\s\|\s/.test(line))){
    const a=line.split(/\s+\|\s+/),date=a.length>1&&/\d{4}|present/i.test(a.at(-1))?a.pop():''
    last=[a.join(' | '),date,''];result[section].push(last)
   }else last[2]+=(last[2]?'\n':'')+line.replace(/^[•*–-]\s*/,'')
  }else result[section]+=(result[section]?'\n':'')+line
 }
 return result
}
$('importer').onclick=()=>{
 modal('Import resume','Text PDF, DOCX or TXT up to 10 MB. Extraction runs here. Check the text and section headings before replacing your draft.',[])
 $('body').insertAdjacentHTML('beforeend','<input id="upload" aria-label="Select resume" type="file" accept=".pdf,.docx,.txt"><p id="scanmsg" role="status">You can also paste text below. Scanned images need OCR first.</p><textarea rows="10" id="extracted" aria-label="Extracted resume" placeholder="Your name, contact details and sections such as Skills, Education and Projects"></textarea><button id="acceptText" class="primary">Import into editor</button>')
 const box=$('extracted'),input=$('upload'),msg=$('scanmsg'),btn=$('acceptText')
 input.onchange=async()=>{
  if(!input.files[0])return
  btn.disabled=input.disabled=true;msg.textContent='Reading document…';box.value=''
  try{
   box.value=(await extract(input.files[0])).trim()
   msg.textContent=box.value?'Review the text here. Check dates, line breaks and separate projects in the editor after import.':'No readable text found. Paste the resume below.'
  }catch{msg.textContent='Unable to read this file. Try an unlocked text PDF up to 20 pages, DOCX, or paste its text.'}
  finally{btn.disabled=input.disabled=false}
 }
 btn.onclick=()=>{
  if(!box.value.trim()||box.value.length>50000){msg.textContent='Enter between 1 and 50,000 characters.';return}
  if(replace(fromText(box.value)))dialog.close()
 }
}
