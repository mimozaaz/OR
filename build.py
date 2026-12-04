#!/usr/bin/env python3
"""Build index.html from src/: shell.html + style.css + game/*.js (concatenated in file-name order).
The game code is one block scope at runtime (functions hoist across all files), so keep it a single <script>."""
import glob,os,sys
R=os.path.dirname(os.path.abspath(__file__))
shell=open(f"{R}/src/shell.html").read()
css=open(f"{R}/src/style.css").read()
game="".join(open(f).read() for f in sorted(glob.glob(f"{R}/src/game/*.js")))
out=shell.replace("/*{{STYLE}}*/",css,1).replace("//{{GAME}}",game,1)
open(f"{R}/index.html","w").write(out)
print("built index.html",len(out.encode()),"bytes from",len(glob.glob(f"{R}/src/game/*.js")),"files")
