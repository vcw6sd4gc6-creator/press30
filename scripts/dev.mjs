import {createServer} from 'node:http';
import {statSync} from 'node:fs';
const param=(name)=>process.argv.includes(name)&&process.argv[process.argv.indexOf(name)+1];
const port=Number(param('--port')||process.env.PORT||5173);
createServer(async(req,res)=>{
 try{
  const {default:app}=await import('../worker/index.js?v='+statSync('worker/index.js').mtimeMs);
  const request=new Request(new URL(req.url,'http://localhost:'+port),{method:req.method,headers:req.headers});
  const reply=await app.fetch(request,process.env);
  res.writeHead(reply.status,{...Object.fromEntries(reply.headers),'Cache-Control':'no-store'});
  res.end(Buffer.from(await reply.arrayBuffer()));
 }catch(e){console.error(e.name);res.writeHead(500);res.end('Service unavailable')}
}).listen(port,param('--host')||'127.0.0.1',()=>console.log('Press30 '+port));
