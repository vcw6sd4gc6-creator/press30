import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {mark,landscape} from './src/art.mjs'
const read=f=>readFileSync('src/'+f,'utf8')
const model=read('model.mjs').replaceAll('export ','')
const js=model+'\n'+read('art.mjs').replaceAll('export ','')+'\n'+read('ui.mjs')
const template=`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>%%TITLE%%</title><meta name="description" content="%%DESC%%"><link rel="icon" href="/icon.svg"><link rel="canonical" href="%%ORIGIN%%%%PATH%%"><meta property="og:title" content="%%TITLE%%"><meta property="og:description" content="%%DESC%%"><meta property="og:image" content="%%ORIGIN%%/cover.svg"><style>${read('style.css')}</style></head><body><header id="nav"></header><main id="main">%%MAIN%%</main><footer id="foot"></footer><dialog id="modal"></dialog><div id="toast" role="status" hidden></div><noscript>맞춤 학습에는 자바스크립트가 필요해요. %%LIST%%</noscript><script type="module" src="/app.js"></script></body></html>`
const film=readFileSync('demo.mp4').toString('base64')
mkdirSync('dist/server',{recursive:true})
writeFileSync('dist/server/index.js',model+'\nconst '+Object.entries({client:js,template,mark,landscape,film}).map(([k,v])=>k+'='+JSON.stringify(v)).join(',\n')+';\n'+read('server.mjs'))
