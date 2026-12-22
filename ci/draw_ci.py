"""draw_ci.py STYLE : let the free DeepSeek model write kit.js, shotsA.js, shotsB.js from ci/briefs. File edits only, no shell, no web."""
import json,os,subprocess,sys,time
from pathlib import Path
R=Path(__file__).resolve().parent.parent;st=sys.argv[1];P=R/st;M="deepseek-v4.1-flash-free"
RULES="\n---\nRules: work only inside this folder with relative paths; create the file directly; you cannot run commands or use the web; do not edit this brief; finish the whole file.\n"
ok={"*":"allow","**/.git/**":"deny","*.env":"deny"}
cfg={"share":"disabled","autoupdate":False,"provider":{"opencode":{"models":{M:{"options":{"reasoningEffort":"low"}}}}},"permission":{"*":"deny","read":ok,"edit":ok,"glob":"allow","grep":"allow","list":"allow","todowrite":"allow","external_directory":"deny","bash":"deny","webfetch":"deny","websearch":"deny","task":"deny"}}
env={k:v for k,v in os.environ.items() if k in("PATH","HOME","LANG","TMPDIR")};env["OPENCODE_CONFIG_CONTENT"]=json.dumps(cfg)
bad=[]
for j in("kit","shotsA","shotsB"):
    f=P/f"{j}.js"
    for n in range(4):
        if f.exists() and f.stat().st_size>1500: break
        (P/"DELEGATE_BRIEF.md").write_text((R/f"ci/briefs/{st}-{j}.md").read_text(encoding="utf-8")+RULES,encoding="utf-8");t=time.time()
        try: r=subprocess.run(["opencode","run","--pure","--dir",str(P),"-m","opencode/"+M,"Read DELEGATE_BRIEF.md in this folder and do the whole job it describes."],env=env,stdin=subprocess.DEVNULL,capture_output=True,text=True,timeout=480);tail=(r.stdout+r.stderr)[-500:]
        except subprocess.TimeoutExpired: tail="timed out"
        (P/"DELEGATE_BRIEF.md").unlink();good=f.exists()
        if good: Path("chk.mjs").write_bytes(f.read_bytes());good=subprocess.run(["node","--check","chk.mjs"]).returncode==0
        print(st,j,"try",n+1,"ok" if good else "FAILED",round(time.time()-t),"s","" if good else tail,flush=True)
        if f.exists() and not good: f.unlink()
        if not good: time.sleep(20)
    if not f.exists(): bad.append(j);break
sys.exit(f"missing {bad}" if bad else 0)
