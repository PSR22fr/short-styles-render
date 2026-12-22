"""render_ci.py STYLE CHUNK CHUNKS [max_frames] -> parts/STYLE-CHUNK.mp4   |   render_ci.py fonts"""
import sys,json,subprocess,threading,http.server,functools,time
from pathlib import Path
from playwright.sync_api import sync_playwright
import imageio_ffmpeg
R=Path(__file__).resolve().parent.parent
FONTS=["Segoe Print","Comic Sans MS","Georgia","Consolas","Bahnschrift","Impact","Arial Black","Arial"]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
def page(p,root):
    srv=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(H,directory=str(root)));threading.Thread(target=srv.serve_forever,daemon=True).start()
    b=p.chromium.launch(args=["--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]);g=b.new_page(viewport=dict(width=1080,height=1920));er=[]
    g.on("console",lambda m:er.append(m.text) if m.type=="error" else None);g.on("pageerror",lambda e:er.append(str(e)));return b,g,er,f"http://127.0.0.1:{srv.server_port}/"
def missing(g):
    return g.evaluate("""F=>{const c=document.createElement('canvas').getContext('2d'),w=(f,b)=>{c.font='80px '+(f?'"'+f+'",':'')+b;return c.measureText('Where does it go 10 KG').width};return F.filter(f=>w(f,'monospace')===w('','monospace')&&w(f,'serif')===w('','serif'))}""",FONTS)
with sync_playwright() as p:
    if sys.argv[1]=="fonts":
        b,g,er,u=page(p,R);g.goto("about:blank");m=missing(g);print("missing fonts:",m or "none");sys.exit(0)
    st,k,n=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);mx=int(sys.argv[4]) if len(sys.argv)>4 else 0
    P=R/st;N=int(json.loads((P/"timings.json").read_text(encoding="utf-8"))["duration"]*30);fr=list(range(k*N//n,(k+1)*N//n));fr=fr[:mx] if mx else fr
    b,g,er,u=page(p,P);g.goto(u+"index.html");g.wait_for_function("window.ready===true",timeout=120000)
    (R/"parts").mkdir(exist_ok=True);out=R/f"parts/{st}-{k:02d}.mp4"
    ff=subprocess.Popen([imageio_ffmpeg.get_ffmpeg_exe(),"-v","error","-y","-f","image2pipe","-framerate","30","-c:v","mjpeg","-i","-","-c:v","libx264","-preset","medium","-crf","18","-pix_fmt","yuv420p","-r","30",str(out)],stdin=subprocess.PIPE)
    t0=time.time()
    for i in fr:
        g.evaluate("async t=>{window.setTime(t);await new Promise(r=>requestAnimationFrame(()=>r()))}",i/30);ff.stdin.write(g.screenshot(type="jpeg",quality=95))
    ff.stdin.close();rc=ff.wait();b.close()
    print(f"{st} chunk {k}: {len(fr)} frames, {(time.time()-t0)/len(fr):.2f}s each, errors: {er[:5]}")
    if rc or er: sys.exit("render problem")
