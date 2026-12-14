# Thumbnail title shown on the first 2.5s of a video, so every platform's cover carries it.
# Usage: python3 scripts/title_card.py IN.mp4 OUT.mp4 "first line" "second line (highlighted)"
# Adds the small SOUL PERFUME logo too.
import subprocess, sys, tempfile, os, html
from playwright.sync_api import sync_playwright

src, out, l1, l2 = sys.argv[1:5]
png = os.path.join(tempfile.mkdtemp(), "title.png")
page = ('<html dir="rtl"><body style="margin:0;background:transparent;font-family:Cairo,\'Noto Sans Arabic\',sans-serif">'
        '<div style="position:absolute;top:1270px;left:60px;right:60px;text-align:center;font-size:82px;font-weight:900;line-height:1.45;color:#fff">'
        '<span style="background:rgba(0,0,0,.78);padding:4px 26px;border-radius:14px;-webkit-box-decoration-break:clone">'
        f'{html.escape(l1)}<br><span style="color:#ffd400">{html.escape(l2)}</span></span></div></body></html>')
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1080, "height": 1920})
    pg.set_content(page); pg.wait_for_timeout(500); pg.screenshot(path=png, omit_background=True); b.close()
font = "/usr/share/fonts/truetype/google-fonts/ofl/montserrat/Montserrat[wght].ttf"
logo = (f"drawtext=fontfile='{font}':text='SOUL PERFUME':fontsize=38:fontcolor=white@0.9:borderw=0.6:"
        "bordercolor=white@0.6:x=48:y=88:shadowcolor=black@0.5:shadowx=2:shadowy=2")
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", src, "-i", png, "-filter_complex",
                f"[0:v]scale=1080:1920,{logo}[v];[v][1:v]overlay=0:0:enable='lt(t,2.5)'[o]",
                "-map", "[o]", "-map", "0:a?", "-c:v", "libx264", "-crf", "21", "-pix_fmt", "yuv420p",
                "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", out], check=True)
