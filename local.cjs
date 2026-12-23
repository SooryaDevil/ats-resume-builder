// Local-only companion for the downloadable edition. Run with Node 22 or later.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const review=require('./api/review.js')
const dir=path.join(__dirname,fs.existsSync(path.join(__dirname,'public'))?'public':'dist')
const types={'.js':'application/javascript','.mjs':'application/javascript','.html':'text/html','.css':'text/css'}
http.createServer(async(req,res)=>{
 if(req.headers.host!=='127.0.0.1:8787'){res.writeHead(403);return res.end()}
 const route=req.url.split('?')[0]
 if(route==='/api/review'){
  res.status=n=>{res.statusCode=n;return res}
  res.json=v=>{res.setHeader('Content-Type','application/json');res.end(JSON.stringify(v))}
  try{
   let text=''
   req.setEncoding('utf8')
   for await(const chunk of req){text+=chunk;if(text.length>60000)return res.status(413).json({error:'Request too large'})}
   req.body=JSON.parse(text||'{}')
   return await review(req,res)
  }catch{return res.status(400).json({error:'Invalid request'})}
 }
 const file=path.resolve(dir,'.'+(route==='/'?'/index.html':route))
 if(!file.startsWith(dir+path.sep)||!types[path.extname(file)]){res.writeHead(404);return res.end()}
 fs.readFile(file,(err,data)=>{
  if(err){res.writeHead(404);return res.end()}
  res.setHeader('Content-Type',types[path.extname(file)]+'; charset=utf-8')
  res.end(data)
 })
}).listen(8787,'127.0.0.1',()=>console.log('Open http://127.0.0.1:8787'))
