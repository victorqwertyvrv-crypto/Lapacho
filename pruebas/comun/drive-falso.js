module.exports=()=>{ // corre en la página
 window.LAPACHO_GD={clientId:'1',forzar:true};window.GERR='';window.D=[];window.LOG=[];window.FALLA=null;let n=0;
 window.google={accounts:{oauth2:{initTokenClient:o=>({requestAccessToken(){setTimeout(()=>window.GERR?o.error_callback({type:window.GERR}):o.callback({access_token:'t',expires_in:3600}),20)}}),revoke(){window.REV=1}}}};
 const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{'Content-Type':'application/json'}}),F=window.fetch,E=(s,m,r)=>J({error:{message:m,errors:[{reason:r}]}},s);
 window.fetch=async(u,o={})=>{u=String(u);if(!/googleapis/.test(u))return F(u,o);const U=new URL(u),m=o.method||'GET',id=(U.pathname.match(/files\/([^/]+)$/)||[])[1],up=/upload/.test(U.pathname),q=U.searchParams.get('q')||'';
  LOG.push(m+(up?' up ':' ')+(id||q));if(FALLA){const f=FALLA(m,up,id);if(f==='red')throw new TypeError('Failed to fetch');if(f)return E(...f)}
  await new Promise(r=>setTimeout(r,window.LENTO||0));
  if(m==='GET'&&!id){const nom=(q.match(/name ?= ?'([^']*)'/)||[])[1],con=(q.match(/contains '([^']*)'/)||[])[1],pa=(q.match(/'([^']*)' in parents/)||[])[1],eq=(q.match(/lpEq' and value='([^']*)'/)||[])[1];
   return J({files:D.filter(d=>!d.trashed&&(!nom||d.name===nom)&&(!con||d.name.startsWith(con))&&(!pa||(d.parents||[]).includes(pa))&&(!eq||(d.appProperties||{}).lpEq===eq)).sort((a,b)=>b.modifiedTime.localeCompare(a.modifiedTime)).map(({cuerpo,...r})=>({...r,size:String((cuerpo||'').length)}))})}
  const d=D.find(d=>d.id===id);if(id&&!d)return E(404,'File not found: '+id,'notFound');
  if(m==='GET')return U.searchParams.get('alt')==='media'?new Response(d.cuerpo):J({...d,cuerpo:undefined});
  let body=o.body;if(body instanceof Blob)body=await body.text();const mt=new Date(Date.now()+(++n)).toISOString();
  if(m==='PATCH'){if(up)d.cuerpo=body;else{const x=JSON.parse(body);if(x.name)d.name=x.name;d.appProperties={...d.appProperties,...x.appProperties}}d.modifiedTime=mt;return J({...d,cuerpo:undefined})}
  let meta,c='';if(up){const pp=body.split('\r\n\r\n');meta=JSON.parse(pp[1].split('\r\n--')[0]);c=pp.slice(2).join('\r\n\r\n').replace(/\r\n--lapacho\w+--$/,'')}else meta=JSON.parse(body);
  const x={id:'d'+n,webViewLink:'https://x/'+n,modifiedTime:mt,trashed:false,...meta,cuerpo:c};D.push(x);return J({...x,cuerpo:undefined})};
 actualizarGDVisible();};
