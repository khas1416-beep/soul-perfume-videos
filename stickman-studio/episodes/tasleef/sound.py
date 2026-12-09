"""Original score for «السلف» (40 s): late-night lo-fi — dusty Rhodes chords, soft boom-bap, 808 sub,
vinyl crackle. Hook: 808 drop + stab. Conflict: minor drift, ticking hats, sub pulses. Alone beat: rain + lone piano.
Twist: heartbeat + suspense pad, hit on the reveal. Message: warm major strings and a gentle resolve."""
import numpy as np, wave, sys, os
SR = 48000; OUT = sys.argv[1]; T = 40.0
rng = np.random.default_rng(404)
def midi(n): return 440 * 2 ** ((n - 69) / 12)
def env(n, a, k):
    x = np.arange(n) / SR; return np.minimum(1, x / max(a, 1e-4)) * np.exp(-k * x)
def rhodes(f, d=1.6):
    t = np.arange(int(d * SR)) / SR
    x = np.sin(2*np.pi*f*t + 1.2*np.sin(2*np.pi*f*t)*np.exp(-t*4)) + 0.3*np.sin(2*np.pi*2*f*t)*np.exp(-t*3)
    x *= 1 + 0.15*np.sin(2*np.pi*4.5*t)
    return x * env(len(t), 0.005, 1.8) * np.minimum(1, (d - t) / 0.15)
def kick():
    t = np.arange(int(0.35*SR))/SR; f = 45 + 90*np.exp(-t*30)
    return np.sin(2*np.pi*np.cumsum(f)/SR) * env(len(t), 0.001, 9)
def sub(f, d=0.8):
    t = np.arange(int(d*SR))/SR
    return np.tanh(1.5*np.sin(2*np.pi*f*t)) * env(len(t), 0.004, 2.5) * np.minimum(1, (d-t)/0.05)
def snare():
    n = rng.standard_normal(int(0.22*SR)); t = np.arange(len(n))/SR
    n = np.convolve(n, [1,-0.6], 'same')
    return (n*0.5 + np.sin(2*np.pi*190*t)*0.6) * env(len(n), 0.001, 22)
def hat(o=False):
    n = rng.standard_normal(int((0.18 if o else 0.05)*SR)); n = np.diff(np.r_[0, n])
    return n * env(len(n), 0.0005, 18 if o else 70) * 0.35
def pad(fs, d, bright=1.0):
    t = np.arange(int(d*SR))/SR
    x = sum(np.sin(2*np.pi*f*(1+det)*t*k + k)/k**(1.6/bright) for f in fs for k in (1,2,3) for det in (-0.004, 0.004))
    return x/len(fs)*0.4 * np.minimum(1, t/0.8) * np.minimum(1, np.maximum(0, d-t)/0.7)
def piano(f, d=2.0):
    t = np.arange(int(d*SR))/SR
    return (np.sin(2*np.pi*f*t) + 0.4*np.sin(2*np.pi*2*f*t)*np.exp(-t*2) + 0.15*np.sin(2*np.pi*3*f*t)*np.exp(-t*4)) * env(len(t), 0.002, 1.6)
def heart():
    t = np.arange(int(0.25*SR))/SR; f = 55 + 30*np.exp(-t*25)
    return np.sin(2*np.pi*np.cumsum(f)/SR) * env(len(t), 0.002, 14)
mus = np.zeros(int(T*SR))
def put(x, at, g=1.0):
    i = int(at*SR); j = min(len(mus), i+len(x))
    if 0 <= i < len(mus): mus[i:j] += x[:j-i]*g
BPM = 86; b = 60/BPM
# hook: riser into 808 drop + minor stab
r = np.arange(int(0.5*SR))/SR; put(rng.standard_normal(len(r))*(r/0.5)**2*0.15, 0.0)
put(kick(), 0.02, 1.0); put(sub(midi(29), 1.2), 0.02, 0.8)
for n in (53, 56, 60, 63): put(rhodes(midi(n), 1.4), 0.02, 0.28)
put(kick(), 1.78, 0.9); put(sub(midi(32), 0.9), 1.78, 0.6)
for n in (56, 60, 63, 67): put(rhodes(midi(n), 1.0), 1.78, 0.25)
# problem: warm lo-fi 2.85 – 11.4 (Db maj7 – Cm7 – Bbm7 – Ab)
prog = [(49, 53, 56, 60), (48, 51, 55, 58), (46, 49, 53, 56), (44, 48, 51, 55)]
t = 2.85; k = 0
while t < 11.3:
    ch = prog[(k // 4) % 4]
    if k % 4 == 0:
        for n in ch: put(rhodes(midi(n + 12), 4*b), t, 0.16)
        put(sub(midi(ch[0] - 12), 2*b), t, 0.5)
    if k % 2 == 0: put(kick(), t, 0.6)
    else: put(snare(), t, 0.35)
    put(hat(), t + b/2, 0.5); put(hat(), t, 0.35)
    t += b; k += 1
# conflict 11.4 – 22.9: minor drift (Fm – Db – Bbm – C), ticking 16th hats, heavier sub
prog2 = [(41, 44, 48, 51), (37, 41, 44, 48), (34, 37, 41, 44), (36, 40, 43, 46)]
t = 11.45; k = 0
while t < 22.8:
    ch = prog2[(k // 4) % 4]
    if k % 4 == 0:
        put(pad([midi(n + 24) for n in ch], 4*b, 0.8), t, 0.22)
        put(sub(midi(ch[0] - 0), 1.2*b), t, 0.6)
    if k % 2 == 0: put(kick(), t, 0.7)
    else: put(snare(), t, 0.4)
    for s in range(4): put(hat(), t + s*b/4, 0.32 if s % 2 else 0.45)
    t += b; k += 1
for a in (17.6, 20.85): put(kick(), a, 0.6)
# alone beat 22.9 – 24.1: rain + lone piano
rain = rng.standard_normal(int(1.5*SR)); rain = np.convolve(rain, np.ones(8)/8, 'same')*0.2
rain *= np.minimum(1, np.arange(len(rain))/(0.15*SR)) * np.minimum(1, (len(rain)-np.arange(len(rain)))/(0.3*SR))
put(rain, 22.85)
for i, n in enumerate([72, 68, 65, 63]): put(piano(midi(n), 1.6), 22.95 + i*0.28, 0.2)
# twist 24.1 – 32.5: suspense pad + heartbeat; reveal hits
put(pad([midi(41), midi(48), midi(53)], 8.4, 0.6), 24.1, 0.3)
hb = 24.3
while hb < 32.3:
    put(heart(), hb, 0.6); put(heart(), hb + 0.22, 0.4); hb += 0.85
put(kick(), 30.95, 0.9); put(sub(midi(29), 1.5), 30.95, 0.6)
for n in (53, 56, 59, 62): put(piano(midi(n), 2.0), 30.95, 0.16)
# resolve 32.5 – 40: warm major strings + gentle beat (Ab – Eb – Fm – Db – Ab)
prog3 = [(56, 60, 63), (51, 55, 58), (53, 56, 60), (49, 53, 56), (56, 60, 63, 68)]
for i, ch in enumerate(prog3):
    a = 32.5 + i*1.5
    put(pad([midi(n) for n in ch], 1.9 if i < 4 else 2.6, 1.4), a, 0.32)
    for n in ch: put(rhodes(midi(n + 12), 1.4), a, 0.1)
    put(sub(midi(ch[0] - 24), 1.2), a, 0.45)
t = 35.6; k = 0
while t < 39.2:
    if k % 2 == 0: put(kick(), t, 0.45)
    else: put(snare(), t, 0.25)
    put(hat(), t + b/2, 0.35); t += b; k += 1
for i, n in enumerate([80, 84, 87, 92]): put(piano(midi(n), 1.8), 38.1 + i*0.08, 0.12)
# vinyl crackle all over
cr = np.zeros(len(mus)); idx = rng.integers(0, len(mus), 1400); cr[idx] = rng.standard_normal(1400)
mus += np.convolve(cr, [1, -0.5, 0.2], 'same')*0.05
mus /= np.abs(mus).max() + 1e-9
fade = np.ones_like(mus); n = int(1.0*SR); fade[-n:] = np.linspace(1, 0, n)
x = mus*0.8*fade
with wave.open(os.path.join(OUT, "score.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype(np.int16).tobytes())
print("ok")
