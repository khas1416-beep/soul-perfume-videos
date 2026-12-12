"""Original score for «اللباس» (40 s), synthesized from scratch (royalty free).
Ironic bank-lobby lounge jazz in D minor at 96 BPM: FM electric piano, brushed swing hats, walking upright bass;
a bright brass-ish stab when the suit walks in; a stretched 'waiting room' section with a ticking clock and a
detuning e-piano; heartbeat pulses for the ID card; a reverse swell into the name hit; a nostalgic toy-xylophone
school theme with tape wobble for the flashback; a string swell for the teacher's line; and a warm resolution in F.
usage: python3 sound.py score.wav"""
import numpy as np, wave, sys
SR = 48000; OUT = sys.argv[1]; T = 40.0
rng = np.random.default_rng(1953)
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

def epiano(n, d=0.8, g=0.05, det=0.0):
    t = tt(d); f = midi(n) * (1 + det)
    mod = np.sin(2 * np.pi * f * 1.0 * t) * 1.4 * np.exp(-t * 4)
    tine = np.sin(2 * np.pi * f * 7.0 * t) * 0.15 * np.exp(-t * 18)
    return (np.sin(2 * np.pi * f * t + mod) + tine) * env(len(t), 0.003, 2.2) * g
def chord(ns, at, d=0.8, g=0.035, det=0.0):
    for k, n in enumerate(ns): put(epiano(n, d, g, det), at + k * 0.008)
def upright(n, d=0.35, g=0.2):
    t = tt(d); f = midi(n)
    x = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(4 * np.pi * f * t) * np.exp(-t * 8)
    return x * env(len(t), 0.004, 5) * g
def brush(g=1.0, d=0.12):
    t = tt(d); return hp(rng.standard_normal(len(t)), 2) * np.exp(-t * 30) * 0.04 * g
def kick(g=1.0):
    t = tt(0.25); f = 55 + 70 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.001, 12) * 0.45 * g
def stab(ns, d=0.35, g=0.05):
    t = tt(d); x = 0
    for n in ns:
        ph = 2 * np.pi * midi(n) * t
        x = x + np.tanh(2.2 * (np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.3 * np.sin(3 * ph)))
    return x / len(ns) * env(len(t), 0.01, 6) * g
def tick(g=1.0, f=2400):
    t = tt(0.03); return np.sin(2 * np.pi * f * t) * np.exp(-t * 200) * 0.12 * g
def subhit(d=1.6, g=0.8):
    t = tt(d); f = 75 * np.exp(-t * 2.2) + 28
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.003, 1.6) * g
def revswell(d=1.0, g=0.12):
    t = tt(d); x = lp(rng.standard_normal(len(t)), 6) + 0.6 * np.sin(2 * np.pi * 220 * t)
    return x * (t / d) ** 4 * g
def pad(ns, d, g=0.04, a=0.6, vib=0.0):
    t = tt(d); x = 0
    for n in ns:
        for det in (0.995, 1.0, 1.005):
            f = midi(n) * det * (1 + vib * np.sin(2 * np.pi * 5.2 * t))
            ph = 2 * np.pi * np.cumsum(f) / SR
            x = x + (2 * ((ph / (2 * np.pi)) % 1) - 1)
    return fade(lp(x / (3 * len(ns)), 16), a, 0.7) * g
def xylo(n, g=0.07, wob=0.0):
    t = tt(0.7); f = midi(n) * (1 + wob)
    return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 20)) * env(len(t), 0.001, 7) * g
def heart(g=1.0):
    t = tt(0.22); f = 50 + 30 * np.exp(-t * 20)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.002, 16) * 0.5 * g

B = 60 / 96; E = B / 2
Dm = [(50, [62, 65, 69, 72]), (55, [62, 65, 67, 71]), (48, [60, 64, 67, 71]), (57, [61, 64, 67, 70])]  # Dm9 G13 Cmaj7 A7b9

# ---- 0–2.4 hook: hit, crash of air, ticking dread, second hit on «قديمة»
put(subhit(1.4), 0.0); put(kick(1.5), 0.0)
put(stab([50, 57, 62, 65], 0.6, 0.08), 0.02)
for i in range(8): put(tick(1.2, 2600 if i % 2 else 1900), 0.25 + i * 0.1)
put(revswell(0.9, 0.12), 0.25); put(subhit(1.0, 0.6), 1.12); put(stab([49, 56, 61, 64], 0.5, 0.07), 1.12)

# ---- 2.4–9.6 bank-lobby lounge (ironic elevator jazz)
def lounge(t0, t1, inten=1.0, prog=Dm, det=0.0):
    tb = t0; k = 0
    walk = [0, 3, 5, 7, 8, 7, 5, 3]
    while tb < t1 - 0.05:
        root, ch = prog[(k // 8) % len(prog)]
        sw = E * 0.16 if k % 2 else 0
        put(brush(inten * (1.0 if k % 2 else 0.55)), tb + sw)
        if k % 4 == 0: put(kick(0.5 * inten), tb)
        if k % 2 == 0: put(upright(root - 12 + walk[(k // 2) % 8] * (1 if k % 16 < 8 else 0), E * 1.8, 0.18 * inten), tb)
        if k % 8 in (1, 4): chord(ch, tb + sw, 0.9, 0.03 * inten, det * np.sin(tb * 3))
        tb += E; k += 1
lounge(2.4, 9.6, 1.0)
mel = [(74, 0.6), (72, 0.3), (69, 0.6), (65, 0.3), (67, 0.9), (69, 0.6), (72, 0.3), (74, 0.6), (77, 0.9)]
tm = 2.6
for n, d in mel:
    put(epiano(n + 12, d * 1.4, 0.045), tm); tm += d

# ---- 9.7–13.2 the suit: brighter, brassy stabs, bounce
lounge(9.7, 13.2, 1.15, prog=[(53, [65, 69, 72, 76]), (58, [65, 69, 72, 74]), (53, [64, 69, 72, 76]), (55, [65, 67, 71, 74])])
for i, at in enumerate([9.75, 10.35, 11.45, 12.05]): put(stab([65, 69, 72, 77] if i % 2 == 0 else [67, 71, 74, 79], 0.3, 0.06), at)

# ---- 13.3–19.1 waiting: ticking clock, detuning e-piano, low drone, time stretching
tb = 13.3; k = 0
while tb < 19.05:
    put(tick(1.0, 2200 if k % 2 else 1700), tb)
    if k % 4 == 0: chord([62, 65, 69], tb, 1.4, 0.03, det=-0.004 * (tb - 13.3) / 6)
    if k % 2 == 0: put(upright(38, 0.5, 0.12), tb)
    tb += B * 0.75 * (1 + 0.08 * (tb - 13.3)); k += 1
put(pad([38, 45, 50], 5.8, 0.03, 1.5), 13.3)
for i, n in enumerate([74, 72, 70, 69]): put(epiano(n, 1.4, 0.04, det=-0.003 * i), 14.5 + i * 1.1)

# ---- 19.2–22.8 the ID card: heartbeat pulse + rising tremolo
for i in range(9):
    at = 19.25 + i * 0.4
    put(heart(1.0), at); put(heart(0.6), at + 0.14)
put(pad([50, 53, 57], 1.8, 0.035, 0.6), 19.2); put(pad([51, 54, 58], 1.8, 0.045, 0.4), 21.0)
for i in range(14): put(xylo(86 + (i % 2), 0.025), 21.0 + i * 0.12)
put(revswell(1.2, 0.14), 21.65)

# ---- 22.85 the name: big hit, held chord
put(subhit(2.0, 1.0), 22.85); put(kick(1.6), 22.85)
put(stab([50, 57, 62, 66, 69], 1.2, 0.08), 22.86)
put(pad([62, 66, 69, 74], 1.3, 0.05, 0.02), 22.86)

# ---- 24.1–31.1 flashback classroom: toy xylophone school theme with tape wobble, soft pad
school = [72, 72, 79, 79, 81, 81, 79, 77, 77, 76, 76, 74, 74, 72, 79, 77, 76, 74, 72, 74, 76, 72]
for i, n in enumerate(school):
    put(xylo(n, 0.065, wob=0.006 * np.sin(i * 0.9)), 24.2 + i * 0.3)
put(pad([60, 64, 67], 3.6, 0.025, 1.0, vib=0.003), 24.1); put(pad([57, 60, 65], 3.4, 0.025, 0.8, vib=0.003), 27.7)
for i in range(12): put(upright([48, 55, 53, 48][i % 4] - 12, 0.5, 0.11), 24.2 + i * 0.6)
crackle = np.zeros(int(7.0 * SR)); idx = rng.integers(0, len(crackle), 500); crackle[idx] = rng.uniform(-0.12, 0.12, 500)
put(lp(crackle, 3), 24.1, 0.5)

# ---- 31.2–34.4 the teacher's line: string swell + sparse piano
put(pad([53, 57, 60, 65], 3.3, 0.045, 1.2, vib=0.004), 31.1)
for i, n in enumerate([77, 76, 72, 74, 69]): put(epiano(n, 1.4, 0.04), 31.3 + i * 0.62)
put(revswell(0.8, 0.08), 33.7)

# ---- 34.5–40 message: warm lounge resolved in F major, final chord
lounge(34.5, 39.3, 0.8, prog=[(53, [64, 65, 69, 72]), (58, [62, 65, 69, 74]), (55, [65, 67, 70, 74]), (60, [64, 67, 70, 72])])
for i, n in enumerate([81, 79, 77, 76, 77, 72]): put(epiano(n, 0.9, 0.04), 34.7 + i * 0.75)
put(pad([53, 57, 60, 64], 5.3, 0.025, 1.0), 34.5)
put(kick(1.0), 39.35); put(upright(41, 1.0, 0.22), 39.35); chord([65, 69, 72, 76, 79], 39.35, 1.2, 0.05)

mus *= np.minimum(1, np.maximum(0, (T - np.arange(len(mus)) / SR) / 0.35))
mus = mus / (np.max(np.abs(mus)) + 1e-9) * 0.8
pcm = (np.clip(mus, -1, 1) * 32767).astype(np.int16)
with wave.open(OUT, "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print("wrote", OUT, len(pcm) / SR)
