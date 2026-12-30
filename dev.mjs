import {createServer} from 'node:http'
import {statSync} from 'node:fs'
const arg=k=>process.argv[process.argv.indexOf(k)+1]
const port=+(process.argv.includes('--port')?arg('--port'):process.env.PORT||5173)
createServer(async(req,res)=>{
 try {
 const app=await import('./dist/server/index.js?b='+statSync('dist/server/index.js').mtimeMs)
 const r=await app.default.fetch(new Request(new URL(req.url,'http://localhost:'+port),{headers:req.headers,method:req.method}),process.env)
 res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))
 }catch(e){res.writeHead(500);res.end('Local build error');console.error(e.name)}
}).listen(port,process.argv.includes('--host')?arg('--host'):'127.0.0.1')
