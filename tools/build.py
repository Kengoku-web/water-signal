from pathlib import Path
import base64
root=Path(__file__).resolve().parents[1]
s=root/'src'
out=(s/'page.html').read_text()
for k,v in [('ENGINE','engine.js'),('INTERFACE','ui.js'),('MAPDATA','map.json'),('REGULARFONT','regular.ttf'),('BOLDFONT','bold.ttf')]:
 out=out.replace(k,base64.b64encode((s/v).read_bytes()).decode() if v.endswith('.ttf') else (s/v).read_text())
out=out.replace('</head>','<!-- '+(s/'inter-OFL.txt').read_text()+(s/'manrope-OFL.txt').read_text()+' -->\n</head>')
(root/'index.html').write_text(out)
