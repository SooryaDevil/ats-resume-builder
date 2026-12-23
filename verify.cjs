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
assert.equal(files.length,5)
vm.runInThisContext(files.join('\n;\n')+'\n'+
";(async()=>{"+
"let before=blank();delete before.company;assert.equal(parse(before).company,'');"+
"let profile=fromText('Sam User\\nsam@example.org\\nEducation\\nBTech | 2027\\nSkills\\nC++, Python\\nProjects\\nExample | 2026\\n• Tested Redis and Python');"+
"assert.equal(profile.email,'sam@example.org');assert.equal(profile.projects[0][2],'Tested Redis and Python');"+
"d=profile;d.job='Required: Python or Java\\nPreferred: AWS';d.company='Demo';d.role='Engineer';build();"+
 "assert($('badge').textContent.includes('/100'));assert($('scoring').innerHTML.includes('AWS'));let output;const oldDownload=download;download=b=>output=b;$('report').onclick();download=oldDownload;assert((await output.text()).includes('ATS estimate'));"+
"assert(!('email' in requestData()));let report=localReview();assert(report.letter.includes('Engineer'));assert(report.gaps.some(g=>g.includes('AWS')));"+
"assert.throws(()=>decodeResult('bad'));assert.equal(decodeResult(JSON.stringify(report)).summary,report.summary);"+
"$('engine').value='local';tab(3);await $('generate').onclick();assert($('review').innerHTML.includes('Evidence and fit'));"+
"$('proposal0').value='Reviewed';$('review').onclick({target:{dataset:{apply:'0'}}});assert.equal(d.summary,'Reviewed');"+
"let original=current(),base=assess(d).total;assert(requestData().ats.groups.length);"+
"let trial=previewEdits(d,[{key:'projects/0',text:'Tested Redis and Python on AWS with 55 requests'}]);assert(trial.warning.includes('AWS')&&trial.warning.includes('55'));assert.equal(original,current());"+
"let rewrite='Tested Redis and Python together in a project';$('proposal1').value=rewrite;$('proposal0').value='Reviewed';"+
"showReview({...report,summary:'Reviewed',edits:[{key:'projects/0',text:rewrite}]},'Gemini mock');"+
"assert($('projection').innerHTML.includes('+5'));$('review').onclick({target:{id:'applyAll',dataset:{}}});assert.equal(assess(d).total,base+5);"+
"$('review').onclick({target:{id:'undoAI',dataset:{}}});assert.equal(current(),original);console.log('ATS previews, warnings, apply and undo passed');"+
"$('snap').onclick();d.name='New';assert.equal(vault[0].doc.name,'Sam User');"+
"let xml=await documentXML(await word(lines,'Classic').arrayBuffer());assert(xml.includes('Reviewed'));"+
"console.log('Draft, scanner mapping, coach, review approval, tracker and Word XML passed')})()")
const handler=require('./api/review.js')
async function test(){
 const input={posting:'Python',entries:[]}
 let request={method:'POST',headers:{'content-type':'application/json','x-studio-password':'bad'},body:input}
 let result={setHeader(){},status(n){this.code=n;return this},json(v){this.value=v}}
 process.env.STUDIO_PASSWORD='test-only'
 delete process.env.OLLAMA_MODEL
 delete process.env.GEMINI_MODEL
 process.env.GEMINI_API_KEY="secret-value"
 await handler(request,result);assert.equal(result.code,503);assert(result.value.error.includes("GEMINI_MODEL"));assert(!result.value.error.includes("secret-value"))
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
vm.runInThisContext(String.raw`
{
 const evaluate=(a)=>scoreDraft(a,analyzeJob(a.job,a.terms,a))
 let testDoc=blank()
 assert.equal(evaluate(testDoc).total,0)
 assert.equal(evaluate(testDoc).max,40)
 testDoc.job='Required: Java, Python, or C++\nPreferred: AWS\nAWS'
 assert.equal(evaluate(testDoc).list.length,2)
 assert.equal(evaluate(testDoc).total,0)
 Object.assign(testDoc,{name:'Test User',phone:'1234567890',email:'test@example.com',skills:'Python, AWS',education:[['CS','2027','']],projects:[['Lab','','Built Python workers to process queued messages\nTested AWS workflows using a local simulator']]})
 assert.equal(evaluate(testDoc).total,100)
 testDoc.projects[0][2]=testDoc.projects[0][2].replace('AWS','cloudless')
 assert(evaluate(testDoc).total<100)
 testDoc.job='Required: Python\nPreferred: Python'
 assert.equal(evaluate(testDoc).list[0].weight,3)
 assert.equal(evaluate(testDoc).list.length,1)
 testDoc.job='Unknown specialty'
 assert.equal(evaluate(testDoc).max,40)
 updateScore(analyzeJob('<img src=x>','<img src=x>',testDoc))
 assert(!$('scoring').innerHTML.includes('<img'))
 console.log('Score tests passed')
}
`)
