"""Assemble one Worker file from the readable game, the film and a public source archive."""
import base64, zipfile, pathlib, os
os.chdir(pathlib.Path(__file__).resolve().parent.parent)
P=pathlib.Path
source=P('worker/game.mjs').read_text()
movie=P('Press30.mp4').read_bytes()
with zipfile.ZipFile('Press30.zip','w') as z:
 for name in ['.gitignore','worker/game.mjs','package.json','scripts/dev.mjs','scripts/package.py','test/desk.test.mjs','README.md','wrangler.jsonc','Press30.mp4']:
  item=zipfile.ZipInfo(name,(2026,12,31,0,0,0));item.external_attr=0o644<<16
  z.writestr(item,P(name).read_bytes(),compress_type=zipfile.ZIP_STORED if name=='Press30.mp4' else zipfile.ZIP_DEFLATED)
raw=P('Press30.zip').read_bytes()
prefix=f"const archiveSize={len(raw)},filmSize={len(movie)},filmOffset={raw.index(movie)},bundle='"
P('worker/index.js').write_text(source+prefix+base64.b64encode(raw).decode()+"';\n")
