"""Original score for «الميزان» (40 s), synthesized from scratch (royalty free).
'Souk morning → flashy chaabi → lonely stall → the lady's secret → the honest scale' in A hijaz
at 108 BPM: darbuka dum/tek + bendir frame drum, an oud-like plucked line (Karplus-Strong with
a soft pick), a cheesy detuned 'wedding keyboard' lead for Yassine's neon stall, a scale 'clank'
motif (two metal pans), a breathy ney flute for the lady, a ticking kitchen-scale blip, tremolo
strings for the twist, a dull shutter roll for the closed stall and a warm A-major resolve.
usage: python3 sound.py score.wav"""
import numpy as np, wave, sys
SR = 48000; OUT = sys.argv[1]; T = 40.0
rng = np.random.default_rng(4242)
mus = np.zeros(int(T * SR))
def midi(n): return 440 * 2 ** ((n - 69) / 12)
def put(x, at, g=1.0):
    i = int(at * SR); j = min(len(mus), i + len(x))
    if 0 <= i < len(mus): mus[i:j] += x[:j - i] * g
def tt(d): return np.arange(int(d * SR)) / SR
def env(n, a, k):
    x = np.arange(n) / SR; return np.minimum(1, x / max(a, 1e-4)) * np.exp(-k * x)
def fade(x, a=0.05, r=0.2):
    n = len(x); t = np.arange(n) / SR; d = n / SR
    return x * np.minimum(1, t / a) * np.minimum(1, np.maximum(0, d - t) / r)
def lp(x, k=8): return np.convolve(x, np.ones(k) / k, mode="same")
def ks(n, d=0.6, damp=0.497, bright=0.7):
    f = midi(n); N = max(2, int(SR / f)); L = int(d * SR)
    buf = lp(rng.uniform(-1, 1, N), 3) * bright; out = np.zeros(L)
    for i in range(L):
        out[i] = buf[i % N]; buf[i % N] = damp * (buf[i % N] + buf[(i + 1) % N])
    return fade(out, 0.002, 0.05) * 0.55
def oud(n, d=0.5, g=1.0):
    x = ks(n, d, 0.4985, 0.8); t = tt(len(x) / SR)
    return (np.tanh(x * 1.8) * 0.6 + np.sin(2 * np.pi * midi(n) * 2 * t) * env(len(t), 0.002, 9) * 0.08) * g
def dum(g=1.0):
    t = tt(0.35); f = 70 + 90 * np.exp(-t * 28)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.001, 10) * 0.7 * g
def tek(g=1.0):
    t = tt(0.09); x = lp(rng.standard_normal(len(t)), 2) * 0.5 + np.sin(2 * np.pi * 900 * t) * 0.5
    return x * np.exp(-t * 55) * 0.35 * g
def bendir(g=1.0):
    t = tt(0.4); x = np.sin(2 * np.pi * 95 * t) * np.exp(-t * 9) * 0.5 + lp(rng.standard_normal(len(t)), 4) * np.exp(-t * 14) * 0.35
    return x * 0.6 * g
def keyb(n, d, g=0.08):
    t = tt(d); f = midi(n) * (1 + 0.004 * np.sin(2 * np.pi * 5.5 * t))
    ph = np.cumsum(f) / SR
    x = sum((2 * ((ph * k) % 1) - 1) for k in (1, 1.008)) / 2 + 0.4 * np.sign(np.sin(2 * np.pi * ph * 2))
    return fade(lp(x, 6), 0.01, 0.06) * g
def ney(n, d, g=0.1):
    t = tt(d); f = midi(n) * (1 + 0.006 * np.sin(2 * np.pi * 5 * t) * np.minimum(1, t / 0.4))
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) + 0.2 * np.sin(2 * ph) + lp(rng.standard_normal(len(t)), 10) * 0.35
    return fade(x, 0.15, 0.25) * g
def pad(notes, d, g=0.08, a=0.6):
    t = tt(d); x = 0
    for n in notes:
        f = midi(n); x = x + np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t + 0.4)
    return fade(x / len(notes) * (1 + 0.12 * np.sin(2 * np.pi * 0.5 * t)), a, 0.6) * g
def trem(notes, d, g=0.07):
    t = tt(d); x = 0
    for n in notes:
        f = midi(n); ph = np.cumsum(f * (1 + 0.003 * np.sin(2 * np.pi * 6 * t))) / SR
        x = x + (2 * (ph % 1) - 1)
    x = lp(x / len(notes), 10) * (0.6 + 0.4 * np.sin(2 * np.pi * 12 * t) ** 2)
    return fade(x, 0.08, 0.3) * g
def clank(g=1.0, hi=False):
    t = tt(0.5); b = 1.25 if hi else 1.0
    x = sum(np.sin(2 * np.pi * f * b * t) * a for f, a in [(620, 1), (1530, 0.5), (2690, 0.3)])
    return x * env(len(t), 0.0005, 9) * 0.09 * g
def boom(d=1.6):
    t = tt(d); f = 30 + 80 * np.exp(-t * 9)
    return np.tanh(2.2 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * env(len(t), 0.001, 2.2) * 0.85
def riser(d, g=0.1):
    t = tt(d)
    return (lp(rng.standard_normal(len(t)), 3) * 0.4 + np.sin(2 * np.pi * np.cumsum(300 + 1400 * (t / d) ** 2) / SR)) * (t / d) ** 2 * g
def blip(g=1.0, f=1800):
    t = tt(0.08); return np.sin(2 * np.pi * f * t) * np.exp(-t * 40) * 0.15 * g
def roll(d=0.5, g=1.0):
    t = tt(d); x = lp(rng.standard_normal(len(t)), 30) * (1 + np.sign(np.sin(2 * np.pi * 26 * t))) * 0.5
    return fade(x, 0.02, 0.1) * 0.7 * g

BEAT = 60 / 108
# A hijaz: A Bb C# D E F G
HJ = [57, 58, 61, 62, 64, 65, 67, 69]
def maqsum(t0, t1, g=1.0):
    pat = [("d", 0), ("t", 0.5), ("t", 1.0), ("d", 1.5), ("t", 2.0), ("d", 2.5), ("t", 3.0), ("t", 3.5)]
    t = t0
    while t < t1:
        for k, o in pat:
            at = t + o * BEAT
            if at < t1: put(dum(g) if k == "d" else tek(g), at)
        t += 4 * BEAT

# ---------- 0 – 2.7 HOOK: boom, coin-shower riser, double clank ----------
put(boom(2.2), 0.0, 0.9)
put(riser(1.0, 0.1), 0.0)
put(clank(1.6), 0.05); put(clank(1.6, True), 1.0)
put(boom(1.4), 1.0, 0.5)
put(trem([45, 52, 58], 2.6, 0.08), 0.05)
for k, n in enumerate([69, 70, 73, 74, 73, 70, 69]): put(oud(n, 0.35, 0.7), 1.1 + k * 0.2)

# ---------- 2.7 – 8.3 SOUK MORNING: bendir + oud line ----------
for k in range(int((8.28 - 2.7) / BEAT)): put(bendir(0.9 if k % 2 == 0 else 0.5), 2.7 + k * BEAT)
line = [57, 61, 62, 64, 65, 64, 62, 61, 62, 64, 65, 67, 65, 64, 61, 57]
for k, n in enumerate(line): put(oud(n, 0.45), 2.75 + k * BEAT / 2 * 1.3, 0.75)
for k, n in enumerate([45, 45, 50, 45]): put(oud(n, 0.9, 0.9), 2.7 + k * 1.4)
put(clank(0.8), 5.6); put(clank(0.8, True), 7.1)

# ---------- 8.3 – 11.3 YASSINE'S NEON CHAABI: maqsum + wedding keyboard ----------
maqsum(8.28, 11.33, 1.0)
riff = [69, 70, 73, 70, 69, 67, 65, 67, 69, 70, 73, 74, 73, 70, 69, 69]
for k, n in enumerate(riff): put(keyb(n, BEAT / 2 * 0.95, 0.06), 8.3 + k * BEAT / 2)
for k in range(6): put(oud(45 if k % 2 == 0 else 52, 0.4), 8.3 + k * BEAT)

# ---------- 11.3 – 14.0 THE SCALE LIES: tense drone, ticking ----------
put(trem([45, 46], 2.8, 0.07), 11.33)
for k in range(10): put(blip(0.8, 2200 if k % 4 == 0 else 1700), 11.4 + k * 0.27)
put(boom(1.3), 12.5, 0.6); put(clank(1.3, True), 12.5)

# ---------- 14.0 – 17.1 HAMZA: warm, light, honest ----------
put(pad([57, 61, 64], 3.1, 0.07), 14.05)
for k, n in enumerate([69, 73, 76, 74, 73, 69, 73, 74]): put(ks(n, 0.6, 0.498, 0.5), 14.2 + k * 0.36, 0.5)
for k in range(5): put(bendir(0.5), 14.1 + k * BEAT * 1.1)

# ---------- 17.1 – 20.0 CROWD vs ALONE: busy maqsum fades into lonely oud ----------
maqsum(17.12, 18.9, 0.8)
for k, n in enumerate(riff[:8]): put(keyb(n, BEAT / 2 * 0.95, 0.045), 17.15 + k * BEAT / 2)
for k, n in enumerate([64, 62, 61, 58, 57]): put(oud(n, 0.9, 0.7), 18.95 + k * 0.22)

# ---------- 20.0 – 23.2 YASSINE LAUGHS: keyboard stabs + dum ----------
for k in range(6): put(dum(0.9), 20.05 + k * BEAT); put(tek(0.7), 20.05 + k * BEAT + BEAT / 2)
for k, n in enumerate([69, 73, 76, 81]): put(keyb(n, 0.2, 0.06), 20.1 + k * 0.12)
for k, n in enumerate([70, 69, 67, 65, 64]): put(keyb(n, 0.3, 0.05), 21.1 + k * 0.38)

# ---------- 23.2 – 26.0 THE LADY: ney + soft bendir ----------
put(ney(69, 1.0), 23.25); put(ney(70, 0.6), 24.25); put(ney(73, 0.9), 24.85); put(ney(69, 0.9), 25.6)
for k in range(5): put(bendir(0.45), 23.3 + k * 0.56)
put(pad([45, 52], 2.8, 0.05), 23.2)

# ---------- 26.0 – 29.0 TWIST: boom, tremolo strings rising to A major ----------
put(riser(0.8, 0.1), 25.9)
put(boom(1.8), 26.75, 1.0)
put(trem([57, 61, 64, 69], 2.3, 0.09), 26.75)
for k, n in enumerate([69, 73, 76, 81]): put(oud(n, 0.6, 0.8), 27.5 + k * 0.14)
put(clank(1.2), 27.5)

# ---------- 29.0 – 31.3 AT HOME: kitchen-scale blips + ney ----------
put(pad([45, 52, 57], 2.3, 0.05), 29.0)
put(blip(1.2, 2400), 29.35); put(blip(1.2, 2800), 30.1)
put(ney(64, 1.0, 0.08), 29.4); put(ney(65, 0.9, 0.08), 30.3)

# ---------- 31.3 – 35.0 THE LEDGER + THE SHUTTER ----------
for k in range(5): put(tek(0.8), 31.4 + k * 0.29)
put(trem([45, 46, 52], 2.4, 0.06), 31.3)
for k in range(5): put(ks(69 + [0, 4, 7, 4, 12][k], 0.5, 0.498, 0.5), 32.9 + k * 0.14, 0.5)
put(roll(0.45, 0.8), 33.6); put(boom(1.0), 34.0, 0.5)

# ---------- 35.0 – 40 MESSAGE: A major resolve ----------
put(pad([45, 52, 57, 61], 5.0, 0.08, 0.6), 34.95)
for k in range(4): put(bendir(0.4), 35.0 + k * BEAT * 1.5)
put(boom(1.6), 36.82, 0.6)
for k, n in enumerate([69, 73, 76, 81, 76, 73]): put(oud(n, 0.8, 0.6), 36.95 + k * 0.3)
put(ney(81, 1.6, 0.07), 38.3)
put(clank(0.8, True), 39.3)

mus = np.tanh(mus * 1.3) / 1.3
mus[-int(0.8 * SR):] *= np.linspace(1, 0, int(0.8 * SR))
mus = mus / (np.max(np.abs(mus)) + 1e-9) * 0.85
y = np.int16(np.clip(mus, -1, 1) * 32767)
with wave.open(OUT, "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
print("ok", OUT)
