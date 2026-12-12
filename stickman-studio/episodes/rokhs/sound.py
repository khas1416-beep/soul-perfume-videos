"""Original score for «الرخص» (40 s), synthesized from scratch (royalty free).
Sunny corniche groove in G at 112 BPM: steel-drum FM bells, shaker, darbuka, round bass; a cash-register hook;
a minor 'costs rising' tension with pizzicato ticks; a deflating 'wah-wah' bass when customers leave; a warm
accordion theme for Si Brahim; pulsing suspense; tremolo strings and a sub hit for the carved name; a detuned
lo-fi music box for the flashback; and the groove coming back warmer for the message.
usage: python3 sound.py score.wav"""
import numpy as np, wave, sys
SR = 48000; OUT = sys.argv[1]; T = 40.0
rng = np.random.default_rng(2112)
mus = np.zeros(int(T * SR))
def midi(n): return 440 * 2 ** ((n - 69) / 12)
def tt(d): return np.arange(int(d * SR)) / SR
def put(x, at, g=1.0):
    i = int(at * SR); j = min(len(mus), i + len(x))
    if 0 <= i < len(mus): mus[i:j] += x[:j - i] * g
def env(n, a, k):
    x = np.arange(n) / SR; return np.minimum(1, x / max(a, 1e-4)) * np.exp(-k * x)
def fade(x, a=0.05, r=0.2):
    n = len(x); t = np.arange(n) / SR; d = n / SR
    return x * np.minimum(1, t / a) * np.minimum(1, np.maximum(0, d - t) / r)
def lp(x, k=8): return np.convolve(x, np.ones(k) / k, mode="same")
def hp(x, k=4): return x - lp(x, k)

def steel(n, d=0.5, g=0.08):
    t = tt(d); f = midi(n)
    mod = np.sin(2 * np.pi * f * 2.0 * t) * 2.2 * np.exp(-t * 6)
    return np.sin(2 * np.pi * f * t + mod) * env(len(t), 0.002, 5) * g
def bell(n, d=1.2, g=0.06, det=0.0):
    t = tt(d); f = midi(n) * (1 + det)
    return (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 6)) * env(len(t), 0.002, 3) * g
def bass(n, d=0.3, g=0.22, bend=0.0):
    t = tt(d); f = midi(n) * (1 + bend * t / d)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.tanh(1.5 * (np.sin(ph) + 0.3 * np.sin(2 * ph))) * fade(np.ones(len(t)), 0.005, 0.05) * g
def shaker(g=1.0):
    t = tt(0.06); return hp(rng.standard_normal(len(t)), 2) * np.exp(-t * 60) * 0.05 * g
def dum(g=1.0):
    t = tt(0.3); f = 70 + 60 * np.exp(-t * 25)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.001, 9) * 0.5 * g
def tek(g=1.0):
    t = tt(0.08); return (hp(rng.standard_normal(len(t)), 3) * 0.5 + np.sin(2 * np.pi * 900 * t)) * np.exp(-t * 55) * 0.12 * g
def subhit(d=1.6):
    t = tt(d); f = 80 * np.exp(-t * 2.4) + 30
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.003, 1.8) * 0.8
def swell(d=1.0, g=0.12):
    t = tt(d); x = hp(rng.standard_normal(len(t)), 5); return x * (t / d) ** 3 * g
def pad(ns, d, g=0.04, a=0.6, vib=0.0):
    t = tt(d); x = 0
    for n in ns:
        for det in (0.996, 1.0, 1.004):
            f = midi(n) * det * (1 + vib * np.sin(2 * np.pi * 5.5 * t))
            ph = 2 * np.pi * np.cumsum(f) / SR
            x = x + (2 * ((ph / (2 * np.pi)) % 1) - 1)
    return fade(lp(x / (3 * len(ns)), 14), a, 0.6) * g
def trem(ns, d, g=0.04):
    t = tt(d); return pad(ns, d, 1.0, 0.1) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 12 * t))) * g
def pizz(n, g=0.08):
    t = tt(0.25); return np.sin(2 * np.pi * midi(n) * t) * env(len(t), 0.002, 18) * g

B = 60 / 112; E = B / 2
G3 = 55
# ---- 0–2.75 hook: register bell + hit + riser
put(subhit(1.4), 0.0, 0.8); put(dum(1.4), 0.0)
for i, n in enumerate([84, 88, 91]): put(bell(n, 0.6, 0.07), 0.38 + i * 0.05)
put(swell(1.0, 0.1), 0.4); put(subhit(1.2), 1.4, 0.6); put(dum(1.2), 1.4)
for i, n in enumerate([79, 78, 77, 76]): put(steel(n, 0.3, 0.07), 1.5 + i * 0.12)
put(swell(1.2, 0.12), 1.55)

# ---- 2.75–10.14 sunny groove in G
prog = [(G3, [67, 71, 74]), (G3 + 5, [67, 72, 76]), (G3 + 2, [66, 69, 74]), (G3 + 5, [67, 72, 76])]
mel = [79, 81, 83, 81, 79, 76, 74, 76, 79, 83, 86, 83, 81, 79, 81, 79]
def groove(t0, t1, inten=1.0, melody=True, keys_=prog):
    tb = t0; k = 0
    while tb < t1 - 0.05:
        root, ch = keys_[(k // 8) % len(keys_)]
        put(shaker(inten * (1 if k % 2 else 0.6)), tb)
        if k % 4 == 0: put(dum(0.8 * inten), tb)
        if k % 4 == 2: put(tek(inten), tb)
        if k % 8 == 7: put(tek(0.6 * inten), tb)
        if k % 2 == 0: put(bass(root - 12 + (7 if k % 8 == 6 else 0), E * 1.6, 0.2 * inten), tb)
        if k % 4 == 1 or k % 4 == 3:
            for n in ch: put(steel(n, 0.25, 0.025 * inten), tb)
        if melody and k % 2 == 0: put(steel(mel[(k // 2) % len(mel)], 0.45, 0.07 * inten), tb)
        tb += E; k += 1
groove(2.75, 10.14, 1.0)
put(pad([67, 71, 74], 7.4, 0.02, 1.0), 2.75)
for i in range(4): put(bell(91 + (i % 2) * 2, 0.5, 0.04), 9.2 + i * 0.2)   # coins

# ---- 10.14–15.46 tension in E minor: pizz ticks, dark pad, slower pulse
tb = 10.14; k = 0
while tb < 15.4:
    put(pizz([64, 67, 71, 67][k % 4] + (1 if tb > 13.1 else 0), 0.09), tb)
    if k % 2 == 0: put(bass(40 + (1 if tb > 13.1 else 0), E * 1.8, 0.16), tb)
    if k % 4 == 0: put(dum(0.6), tb)
    put(shaker(0.4), tb + E / 2)
    tb += E; k += 1
put(pad([52, 55, 59], 3.0, 0.03, 0.6), 10.14); put(pad([53, 56, 60], 2.3, 0.035, 0.3), 13.14)
put(swell(0.8, 0.08), 12.4)

# ---- 15.46–18.31 deflate: wah-wah descending bass
for i, n in enumerate([52, 51, 50, 47]):
    put(bass(n, 0.55, 0.2, bend=-0.06), 15.6 + i * 0.6)
    put(steel(n + 24, 0.4, 0.05), 15.6 + i * 0.6)
put(pad([47, 50, 55], 2.8, 0.03, 0.8), 15.46)

# ---- 18.31–20.86 warm accordion theme for Si Brahim (G major)
acc = [(74, 0.4), (76, 0.2), (78, 0.2), (79, 0.6), (78, 0.2), (76, 0.2), (74, 0.4), (71, 0.3)]
tm = 18.4
for n, d in acc:
    put(pad([n, n - 12], d * 1.1, 0.07, 0.03, vib=0.004), tm); tm += d
groove(18.31, 20.86, 0.6, melody=False)
put(pad([55, 59, 62, 67], 2.5, 0.03, 0.4), 18.31)

# ---- 20.86–26.84 suspense: pulsing eighth bass, rising strings
tb = 20.86; k = 0
while tb < 26.8:
    put(bass(43 + (2 if tb > 23.6 else 0), E * 0.8, 0.17), tb)
    if k % 4 == 0: put(dum(0.5), tb)
    tb += E; k += 1
put(pad([55, 58, 62], 2.7, 0.035, 0.8), 20.86); put(pad([57, 60, 64], 3.2, 0.04, 0.8), 23.6)
put(subhit(0.8), 21.66, 0.4); put(swell(1.4, 0.1), 25.4)
for i, n in enumerate([74, 76, 79, 81]): put(steel(n, 0.4, 0.05), 25.5 + i * 0.25)

# ---- 26.84–29.94 tremolo + the hit
put(trem([57, 60, 64], 2.2, 0.05), 26.84); put(trem([58, 62, 65], 0.9, 0.06), 28.1)
put(subhit(1.8), 29.05, 1.0); put(dum(1.4), 29.05)
put(pad([55, 59, 62, 67], 0.9, 0.05, 0.02), 29.06)

# ---- 29.94–33.69 flashback: detuned lo-fi music box
box = [79, 76, 72, 76, 74, 71, 67, 71, 72, 69, 66, 69, 67]
for i, n in enumerate(box): put(bell(n, 1.0, 0.05, det=0.006 * np.sin(i)), 30.0 + i * 0.28)
put(pad([48, 55, 64], 3.7, 0.02, 1.0), 29.94)
crackle = np.zeros(int(3.7 * SR)); idx = rng.integers(0, len(crackle), 400); crackle[idx] = rng.uniform(-0.15, 0.15, 400)
put(lp(crackle, 3), 29.94, 0.6)
put(subhit(1.0), 32.0, 0.5)

# ---- 33.69–40 message: warm groove back
put(pad([55, 59, 62, 67], 6.0, 0.035, 0.8), 33.69)
groove(33.69, 35.3, 0.55, melody=False)
groove(35.3, 39.5, 0.9, melody=True, keys_=[(G3, [67, 71, 74]), (G3 + 4, [67, 71, 76]), (G3 + 5, [69, 72, 76]), (G3 + 2, [66, 69, 74])])
put(swell(0.6, 0.08), 34.75)
put(dum(1.2), 39.55); put(bass(G3 - 12, 1.0, 0.25), 39.55)
for n in [67, 71, 74, 79]: put(steel(n, 0.9, 0.06), 39.55)

mus *= np.minimum(1, np.maximum(0, (T - np.arange(len(mus)) / SR) / 0.4))
mus = mus / (np.max(np.abs(mus)) + 1e-9) * 0.8
pcm = (np.clip(mus, -1, 1) * 32767).astype(np.int16)
with wave.open(OUT, "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print("wrote", OUT, len(pcm) / SR)
