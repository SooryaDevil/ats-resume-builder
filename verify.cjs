const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path')
const assert=require('node:assert/strict')
const dir=fs.existsSync('public')?'public':'dist'
const html=fs.readFileSync(dir+'/index.html','utf8')
const fields={},nav=new Array(5).fill(null).map(()=>({classList:{toggle(){}}}))
globalThis.document={getElementById:id=>fields[id]??={value:'',dataset:{},scrollIntoView(){},focus(){}},querySelectorAll:s=>s==='nav button'?nav:[],querySelector:()=>({})}
globalThis.window=globalThis
globalThis.location={hash:'#match'}
globalThis.localStorage={getItem(k){return this[k]},setItem(k,v){this[k]=v}}
globalThis.confirm=()=>true
globalThis.assert=assert
const files=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>fs.readFileSync(path.join(dir,m[1]),'utf8'))
assert.equal(files.length,4)
vm.runInThisContext(files.join('\n;\n')+'\n'+
";(async()=>{"+
"let before=blank();delete before.company;assert.equal(parse(before).company,'');"+
"let profile=fromText('Sam User\\nsam@example.org\\nEducation\\nBTech | 2027\\nSkills\\nC++, Python\\nProjects\\nExample | 2026\\n• Tested Redis and Python');"+
"assert.equal(profile.email,'sam@example.org');assert.equal(profile.projects[0][2],'Tested Redis and Python');"+
"d=profile;d.job='Required: Python or Java\\nPreferred: AWS';d.company='Demo';d.role='Engineer';build();"+
"assert(!('email' in requestData()));let report=localReview();assert(report.letter.includes('Engineer'));assert(report.gaps.some(g=>g.includes('AWS')));"+
"assert.throws(()=>decodeResult('bad'));assert.equal(decodeResult(JSON.stringify(report)).summary,report.summary);"+
"$('engine').value='local';tab(3);await $('generate').onclick();assert($('review').innerHTML.includes('Evidence and fit'));"+
"$('proposal0').value='Reviewed';$('review').onclick({target:{dataset:{apply:'0'}}});assert.equal(d.summary,'Reviewed');"+
"$('snap').onclick();d.name='New';assert.equal(vault[0].doc.name,'Sam User');"+
"let xml=await documentXML(await word(lines,'Classic').arrayBuffer());assert(xml.includes('Reviewed'));"+
"console.log('Draft, scanner mapping, coach, review approval, tracker and Word XML passed')})()")
const handler=require('./api/review.js')
async function test(){
 const input={posting:'Python',entries:[]}
 let request={method:'POST',headers:{'content-type':'application/json','x-studio-password':'bad'},body:input}
 let result={setHeader(){},status(n){this.code=n;return this},json(v){this.value=v}}
 process.env.STUDIO_PASSWORD='test-only'
 process.env.OLLAMA_MODEL='demo'
 await handler(request,result)
 assert.equal(result.code,401)
 global.fetch=async(url,opt)=>({ok:true,json:async()=>url.includes('127.0.0.1')?{response:'local'}:{candidates:[{content:{parts:[{text:'cloud'}]}}]}})
 request.headers['x-studio-password']='test-only'
 await handler(request,result);assert.equal(result.value.text,'local')
 delete process.env.OLLAMA_MODEL
 process.env.GEMINI_API_KEY='fake'
 process.env.GEMINI_MODEL='fake'
 await handler(request,result);assert.equal(result.value.text,'cloud')
 request.body.posting='x'.repeat(40000)
 await handler(request,result);assert.equal(result.code,413)
 console.log('Server access and mock model checks passed')
}
test()
