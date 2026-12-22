// Store three UTF-8 XML parts in an uncompressed OpenXML package.
function archive(files){
 const bytes=s=>new TextEncoder().encode(s),parts=[],dir=[]
 let offset=0,size=0
 function fields(...nums){return new Uint8Array(nums.flatMap(n=>[n&255,n>>>8&255]))}
 for(const [path,xml] of Object.entries(files)){
  const name=bytes(path),data=bytes(xml),len=data.length
  let crc=-1
  for(let b of data){
   crc^=b
   for(let j=0;j<8;j++)crc=crc>>>1^(crc&1?0xedb88320:0)
  }
  crc=~crc
  const base=[20,0,0,0,33,crc,crc>>>16,len,len>>>16,len,len>>>16,name.length,0]
  const h=fields(0x4b50,0x0403,...base)
  const d=fields(0x4b50,0x0201,20,...base,0,0,0,0,0,offset,offset>>>16)
  parts.push(h,name,data);dir.push(d,name)
  offset+=h.length+name.length+len;size+=d.length+name.length
 }
 const n=dir.length/2
 return new Blob([...parts,...dir,fields(0x4b50,0x0605,0,0,n,n,size,size>>>16,offset,offset>>>16,0)],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'})
}
function word(lines,font){
 const ns='http://schemas.openxmlformats.org/wordprocessingml/2006/main'
 const face=font==='Classic'?'Georgia':'Arial'
 const content=lines.map(([kind,s])=>{
  let major=['title','name','item'].includes(kind)
  const value=s.replace(/[\x00-\x08\x0b-\x1f]/g,'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  return '<w:p><w:pPr>'+(major?'<w:keepNext/>':'')+'<w:spacing w:before="'+(kind==='title'?240:kind==='item'?100:0)+'" w:after="50"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="'+face+'" w:hAnsi="'+face+'"/>'+(major?'<w:b/>':'')+'<w:sz w:val="'+(kind==='name'?44:kind==='title'?23:21)+'"/></w:rPr><w:t xml:space="preserve">'+value+'</w:t></w:r></w:p>'
 }).join('')
 return archive({
 '[Content_Types].xml':'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
 '_rels/.rels':'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
 'word/document.xml':'<w:document xmlns:w="'+ns+'"><w:body>'+content+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="900" w:right="960" w:bottom="900" w:left="960"/></w:sectPr></w:body></w:document>'
 })
}
