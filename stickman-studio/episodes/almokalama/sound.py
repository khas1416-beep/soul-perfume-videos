"""Original score + custom SFX for «المكالمة» (45 s). Hijaz-flavoured suspense, quiet under the voice."""
import numpy as np, wave, sys, os
SR = 48000
OUT = sys.argv[1]
T = 45.0
rng = np.random.default_rng(7)
t_ = lambda d: np.arange(int(d * SR)) / SR
def env(n, a, d, k=4):
    x = np.arange(n) / SR
    e = np.minimum(1, x / max(a, 1e-4)) * np.exp(-k * x / max(d, 1e-4))
    return e
def write(name, x):
    x = np.clip(x, -1, 1)
    with wave.open(os.path.join(OUT, name), "wb") as w:
        w.setnchannels(2 if x.ndim == 2 else 1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())
def lp(x, c):  # one-pole lowpass
    a = np.exp(-2 * np.pi * c / SR); y = np.zeros_like(x); s = 0.0
    for i in range(len(x)):
        s = (1 - a) * x[i] + a * s; y[i] = s
    return y
def midi(n): return 440 * 2 ** ((n - 69) / 12)
def pluck(f, d=1.2, k=3.5, br=6):
    t = t_(d); x = sum(np.sin(2*np.pi*f*h*t)/h**1.3 for h in range(1, br)); return x * env(len(t), 0.004, d, k)
def pad(f, d):
    t = t_(d); x = sum(np.sin(2*np.pi*f*m*t + np.sin(2*np.pi*0.3*t)*0.4) for m in (1, 1.003, 0.5, 2.001)) / 4
    a = np.minimum(1, t / 0.8) * np.minimum(1, (d - t) / 0.8); return x * a
def kick():
    d = 0.35; t = t_(d); f = 120 * np.exp(-t * 18) + 45; return np.sin(2*np.pi*np.cumsum(f)/SR) * env(len(t), 0.001, d, 6)
def tickS():
    d = 0.05; n = rng.standard_normal(int(d*SR)); return np.diff(np.r_[0, n]) * env(len(n), 0.0005, d, 60) * 0.5
def hit():
    d = 2.5; t = t_(d); x = sum(np.sin(2*np.pi*midi(n)*t) for n in (38, 45, 50, 53)) / 4
    x += rng.standard_normal(len(t)) * env(len(t), 0.001, 0.2, 20) * 0.5; return x * env(len(t), 0.002, d, 1.6)

mus = np.zeros(int(T * SR))
def put(buf, x, at, g=1.0):
    i = int(at * SR); j = min(len(buf), i + len(x)); buf[i:j] += x[: j - i] * g
# Hijaz on D: D Eb F# G A Bb C
HJ = [50, 51, 54, 55, 57, 58, 60, 62]
# 0–4.3 hook: hit + drone
put(mus, hit(), 0.0, 0.55); put(mus, pad(midi(38), 4.5), 0, 0.25)
# 4.3–7.6 home: warm plucks (D major-ish, calm)
for i, n in enumerate([62, 66, 69, 66, 64, 67, 71, 67]):
    put(mus, pluck(midi(n), 1.0), 4.35 + i * 0.4, 0.16)
put(mus, pad(midi(50), 3.4), 4.3, 0.12)
# 7.6–15.7 call: heartbeat-ish pulse + hijaz arpeggio rising
for b in np.arange(7.6, 15.6, 0.5):
    put(mus, kick(), b, 0.35)
for i, b in enumerate(np.arange(8.7, 15.6, 0.25)):
    put(mus, pluck(midi(HJ[(i * 3) % 8] + (12 if i > 16 else 0)), 0.5, 7), b, 0.07 + 0.002 * i)
put(mus, pad(midi(38), 8.3), 7.5, 0.2)
# 15.7–19.8 run + agency: fast drums + ticking
for b in np.arange(15.7, 19.9, 0.25):
    put(mus, kick(), b, 0.3 if int(b * 4) % 2 == 0 else 0.15)
for b in np.arange(15.7, 19.9, 0.125):
    put(mus, tickS(), b, 0.5)
put(mus, pad(midi(39), 4.2), 15.7, 0.18)
# 19.8–21.6 tension holds then STOP at the shoulder tap (~21.7), soft resolve after
put(mus, pad(midi(38), 2.0), 19.8, 0.22)
for i, n in enumerate([74, 71, 69, 66, 69, 74]):
    put(mus, pluck(midi(n), 1.4, 2.5), 22.4 + i * 0.6, 0.12)
put(mus, pad(midi(50), 4.4), 22.2, 0.12)
# 26.6–32.3 message: steady, hopeful
for i, b in enumerate(np.arange(26.6, 32.3, 0.48)):
    put(mus, pluck(midi([62, 66, 69, 74][i % 4]), 0.8, 4), b, 0.09)
put(mus, pad(midi(50), 5.8), 26.5, 0.12)
# 32.3–40.9 twist: dark hit + drone + slow hijaz bells
put(mus, hit(), 32.35, 0.6)
put(mus, pad(midi(38), 8.6), 32.3, 0.26)
for i, b in enumerate(np.arange(33.5, 40.8, 0.9)):
    put(mus, pluck(midi(HJ[(7 - i) % 8] + 12), 1.6, 2.2), b, 0.07)
# 40.9–45 end: warm resolve
put(mus, pad(midi(50), 4.1), 40.9, 0.2); put(mus, pad(midi(57), 4.1), 40.9, 0.12)
for i, n in enumerate([62, 66, 69, 74]):
    put(mus, pluck(midi(n), 2.5, 1.8), 41.0 + i * 0.22, 0.12)
mus = lp(mus, 7000)
mus /= np.max(np.abs(mus)) + 1e-9
fade = np.ones_like(mus); n = int(1.2 * SR); fade[-n:] = np.linspace(1, 0, n)
write("score.wav", mus * 0.8 * fade)

# --- custom SFX ---
os.makedirs(os.path.join(OUT, "fx"), exist_ok=True)
# phone ring: Moroccan-style mobile trill (two short rings)
r = np.zeros(int(1.3 * SR))
for k in range(2):
    d = 0.42; tt = t_(d); x = (np.sign(np.sin(2*np.pi*1320*tt)) * 0.3 + np.sin(2*np.pi*1760*tt)) * (0.5 + 0.5*np.sign(np.sin(2*np.pi*20*tt)))
    put(r, x * env(len(tt), 0.005, d, 1.5) * 0.5, k * 0.6)
write("fx/ring.wav", lp(r, 6000))
# heartbeat
hb = np.zeros(int(0.8 * SR)); put(hb, kick(), 0, 0.9); put(hb, kick(), 0.2, 0.6); write("fx/heart.wav", lp(hb, 500))
# footstep
d = 0.12; n = rng.standard_normal(int(d*SR)); write("fx/step.wav", lp(n * env(len(n), 0.001, d, 30), 900) * 2.5)
# door
d = 0.6; tt = t_(d); x = np.sin(2*np.pi*np.cumsum(300 + 200*np.sin(tt*20))/SR)*env(len(tt),0.01,d,5)*0.3; put(x, kick(), 0.4, 0.8); write("fx/door.wav", x)
# shoulder tap
d = 0.15; n = rng.standard_normal(int(d*SR)); write("fx/tap.wav", lp(n*env(len(n),0.001,d,40),1500)*3)
# cash counting
c = np.zeros(int(1.2*SR))
for i in range(10):
    d = 0.06; n = rng.standard_normal(int(d*SR)); put(c, np.diff(np.r_[0,n])*env(len(n),0.001,d,50), i*0.1, 0.5)
write("fx/cash.wav", c)
print("ok")
