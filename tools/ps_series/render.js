// SOUL "المشكل والحل" series renderer.
// usage: node render.js spec.json narration.wav out.mp4
// spec: {n, badge?, scenes:[{kind:"hook|problem|step|solution|cta", title, icon, lines:[], say}]}
const fs = require('fs'), path = require('path'), cp = require('child_process');
const { chromium } = require('playwright');
const [specFile, wav, out] = process.argv.slice(2);
const spec = JSON.parse(fs.readFileSync(specFile, 'utf8'));
const FPS = 24, W = 1080, H = 1920, TAIL = 1.4;
const dur = parseFloat(cp.execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 "${wav}"`).toString());
const total = dur + 0.4 + TAIL;
const sc = spec.scenes;
const wts = sc.map(s => Math.max(12, (s.say || '').length));
const sumW = wts.reduce((a, b) => a + b, 0);
let t0 = 0.2; const times = [];
sc.forEach((s, i) => { const d = dur * wts[i] / sumW; times.push([t0, t0 + d]); t0 += d; });
times[0][0] = 0; times[sc.length - 1][1] = total; // first scene from 0, last holds through tail
const fontCss = f => path.resolve(__dirname, 'fonts', f);
const COL = { hook: '#f0b429', problem: '#e5533d', step: '#3fb8af', solution: '#2ecc71', cta: '#f0b429' };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const html = `<!doctype html><html dir="rtl"><meta charset="utf-8"><style>
@font-face{font-family:C;font-weight:900;src:url("file://${fontCss('cairo-arabic-900-normal.woff2')}") format("woff2");unicode-range:U+0600-06FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE80-FEFC}
@font-face{font-family:C;font-weight:700;src:url("file://${fontCss('cairo-arabic-700-normal.woff2')}") format("woff2");unicode-range:U+0600-06FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE80-FEFC}
@font-face{font-family:C;font-weight:900;src:url("file://${fontCss('cairo-latin-900-normal.woff2')}") format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F}
@font-face{font-family:C;font-weight:700;src:url("file://${fontCss('cairo-latin-700-normal.woff2')}") format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F}
*{box-sizing:border-box;margin:0}
body{width:${W}px;height:${H}px;overflow:hidden;font-family:C,'Noto Color Emoji',sans-serif;color:#fff;background:linear-gradient(170deg,#0a1f33 0%,#10375a 60%,#0a1f33 100%);position:relative}
#glow{position:absolute;inset:0;transition:none}
.badge{position:absolute;top:190px;left:50%;transform:translateX(-50%);background:#0d2a45;border:3px solid #f0b42955;border-radius:60px;padding:14px 46px;font-size:40px;font-weight:700;color:#f0b429;white-space:nowrap}
.wm{position:absolute;left:0;right:0;top:760px;text-align:center;direction:ltr;opacity:.07;line-height:.85}
.wm b{display:block;font-size:330px;font-weight:900;letter-spacing:6px}.wm i{display:block;font-style:normal;font-size:92px;font-weight:900;letter-spacing:34px;margin-top:10px}
.scene{position:absolute;inset:0;opacity:0}
.title{position:absolute;left:50px;right:50px;top:310px;text-align:center;font-size:118px;font-weight:900;line-height:1.12;-webkit-text-stroke:0;text-shadow:0 6px 0 #0006}
.icon{position:absolute;left:0;right:0;top:650px;text-align:center;font-size:250px;line-height:1}
.cards{position:absolute;left:60px;right:60px;top:930px;display:flex;flex-direction:column;gap:22px}
.card{border-radius:28px;padding:26px 36px;font-size:54px;font-weight:700;line-height:1.3;background:#0d2a45;border:4px solid;display:flex;gap:24px;align-items:center}
.card .num{flex:none;width:76px;height:76px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:46px;font-weight:900;color:#0a1f33}
.sub{position:absolute;left:70px;right:70px;top:1500px;text-align:center;font-size:44px;font-weight:700;line-height:1.35;background:#06131fcc;border-radius:26px;padding:18px 28px;color:#fff}
.logo{position:absolute;left:0;right:0;top:1000px;text-align:center;direction:ltr;line-height:.85}
.logo b{display:block;font-size:300px;font-weight:900;letter-spacing:6px;color:#f0b429}.logo i{display:block;font-style:normal;font-size:84px;font-weight:900;letter-spacing:32px;color:#fff;margin-top:10px}
#bar{position:absolute;left:0;bottom:250px;height:10px;background:#f0b429}
</style><body><div id="glow"></div>
<div class="wm"><b>SOUL</b><i>PERFUME</i></div>
<div class="badge">${esc(spec.badge || 'المشكل والحل')}${spec.n ? ' · ' + spec.n : ''}</div>
${sc.map((s, i) => `<div class="scene" id="s${i}" style="--c:${COL[s.kind] || '#f0b429'}">
<div class="title" style="color:${COL[s.kind] || '#f0b429'}">${esc(s.title || '')}</div>
${s.icon ? `<div class="icon">${s.icon}</div>` : ''}
${s.kind === 'cta' ? `<div class="logo"><b>SOUL</b><i>PERFUME</i></div>` : ''}
<div class="cards">${(s.lines || []).map((l, k) => `<div class="card" style="border-color:${COL[s.kind] || '#f0b429'}">${s.kind === 'step' || s.kind === 'solution' ? `<span class="num" style="background:${COL[s.kind]}">${k + 1}</span>` : ''}<span>${esc(l)}</span></div>`).join('')}</div>
<div class="sub">${esc(s.say || '')}</div></div>`).join('')}
<div id="bar"></div>
<script>
const SC=${JSON.stringify(sc.map((s, i) => ({ n: (s.lines || []).length, a: times[i][0], b: times[i][1] })))};
const ease=x=>1-Math.pow(1-Math.min(1,Math.max(0,x)),3);
window.draw=t=>{
 document.getElementById('bar').style.width=(1080*Math.min(1,t/${total}))+'px';
 SC.forEach((s,i)=>{const el=document.getElementById('s'+i);const lt=t-s.a,d=s.b-s.a;
  const on=t>=s.a&&t<s.b+(i==SC.length-1?1:0);el.style.opacity=on?Math.min(1,ease(lt/0.25))*(i==SC.length-1?1:Math.min(1,(s.b-t)/0.2+0.001)):0;
  if(!on)return;
  const ti=el.querySelector('.title');ti.style.transform='translateY('+(1-ease(lt/0.45))*60+'px) scale('+(0.9+0.1*ease(lt/0.45))+')';
  const ic=el.querySelector('.icon');if(ic){const p=ease((lt-0.15)/0.5);ic.style.transform='scale('+(0.4+0.6*p)+') translateY('+Math.sin(t*3)*8+'px)';ic.style.opacity=p}
  const lg=el.querySelector('.logo');if(lg){lg.style.transform='scale('+(0.8+0.2*ease(lt/0.6))+')'}
  el.querySelectorAll('.card').forEach((c,k)=>{const st=0.6+k*Math.min(1.1,Math.max(0.5,(d-1.2)/Math.max(1,s.n)));const p=ease((lt-st)/0.4);c.style.opacity=p;c.style.transform='translateX('+(1-p)*-80+'px)'});
 });};
</script></body></html>`;
(async () => {
  const dir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'psr-'));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  fs.writeFileSync(path.join(dir, 'p.html'), html);
  await page.goto('file://' + path.join(dir, 'p.html'));
  await page.evaluate(() => document.fonts.ready);
  const N = Math.ceil(total * FPS);
  for (let f = 0; f < N; f++) {
    await page.evaluate(t => window.draw(t), f / FPS);
    await page.screenshot({ path: path.join(dir, `f${String(f).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 88 });
  }
  await browser.close();
  cp.execSync(`ffmpeg -v error -y -framerate ${FPS} -i "${dir}/f%05d.jpg" -i "${wav}" -filter_complex "[1:a]adelay=300|300,apad,loudnorm=I=-16:TP=-1.5[a]" -map 0:v -map "[a]" -t ${total.toFixed(2)} -c:v libx264 -preset veryfast -crf 21 -pix_fmt yuv420p -r 30 -c:a aac -b:a 160k -movflags +faststart "${out}"`, { stdio: 'inherit' });
  fs.rmSync(dir, { recursive: true, force: true });
  console.log('done', out, total.toFixed(1) + 's');
})();
