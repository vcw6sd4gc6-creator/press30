import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {mark,landscape} from './src/art.mjs'
const read=f=>readFileSync('src/'+f,'utf8')
const model=(read('choices.mjs')+'\n'+read('model.mjs').slice(read('model.mjs').indexOf('\n'))).replaceAll('export ','')
const discover=read('discovery.mjs').replaceAll('export ','')
const lifeCore=read('life.mjs').replaceAll('export ','')
const lifeFilm=readFileSync('watch.mp4').toString('base64')
const lifeAssets={watch:read('watch.html'),'ocr.js':readFileSync('assets/ocr.js','utf8'),'life.js':lifeCore+'\n'+read('pixel.mjs')+'\n'+read('sim-ui.mjs'),'life.css':read('life.css'),'life.html':read('life.html'),'life-icon.svg':readFileSync('assets/life-icon.svg','utf8'),'seoul.webp':readFileSync('assets/seoul.webp').toString('base64'),'guide':read('guide.html')}
const js=model+'\n'+discover+'\n'+read('live-ui.mjs')+'\n'+read('art.mjs').replaceAll('export ','')+'\n'+read('ui.mjs')
const template=`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>%%TITLE%%</title><meta name="description" content="%%DESC%%"><link rel="icon" href="/icon.svg"><link rel="canonical" href="%%ORIGIN%%%%PATH%%"><meta property="og:title" content="%%TITLE%%"><meta property="og:description" content="%%DESC%%"><meta property="og:image" content="%%ORIGIN%%/media/sky.webp"><style>${read('style.css')}</style></head><body><header id="nav"></header><main id="main">%%MAIN%%</main><footer id="foot"></footer><dialog id="modal"></dialog><div id="toast" role="status" hidden></div><noscript>맞춤 학습에는 자바스크립트가 필요해요. %%LIST%%</noscript><script type="module" src="/app.js?v=9"></script></body></html>`
const media=Object.fromEntries(['sky',0,1,2,3,4,5,6,7].map(k=>[k,readFileSync('assets/'+k+'.webp').toString('base64')]))
const film=readFileSync('demo.mp4').toString('base64')
mkdirSync('dist/server',{recursive:true})
writeFileSync('dist/server/index.js',model+'\n'+discover+'\n'+read('remote.mjs')+'\n'+lifeCore+'\n'+read('life-api.mjs')+'\nconst '+Object.entries({client:js,template,mark,landscape,film,media,lifeAssets,lifeFilm}).map(([k,v])=>k+'='+JSON.stringify(v)).join(',\n')+';\n'+read('server.mjs'))
