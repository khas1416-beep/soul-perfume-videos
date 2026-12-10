"""Original score for «الصفحة 7» (40 s), synthesized from scratch (royalty free).
'Office noir funk' in D minor at 100 BPM: muted slap-ish bass, clavinet plucks, rim/hat brushes,
a keyboard-clicking ostinato for the all-nighter, a sneaky low 'bassoon' motif for Karim,
a hollow victory fanfare when he steals the credit, a piling-up staccato for the folders,
a dead stop + ticking drone for 'page seven', a glassy freeze shimmer, and a D-major brass-pad
reveal that resolves into a soft piano for the message.
usage: python3 sound.py score.wav clap.wav"""
import numpy as np, wave, sys
SR = 48000; OUT = sys.argv[1]; CLAP = sys.argv[2] if len(sys.argv) > 2 else None; T = 40.0
rng = np.random.default_rng(4077)
mus = np.zeros(int(T * SR))
def midi(n): return 440 * 2 ** ((n - 69) / 12)
def put(x, at, g=1.0):
    i = int(at * SR); j = min(len(mus), i + len(x))
    if 0 <= i < len(mus): mus[i:j] += x[:j - i] * g
def tt(d): return np.arange(int(d * SR)) / SR
def env(n, a, k):
    x = np.arange(n) / SR; return np.minimum(1, x / max(a, 1e-4)) * np.exp(-k * x)
def bass(n, d=0.3):
    t = tt(d); f = midi(n)
    x = np.tanh(2.5 * (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 20)))
    return x * env(len(t), 0.003, 9) * 0.5
def clav(n, d=0.22):
    t = tt(d); f = midi(n)
    saw = 2 * ((f * t) % 1) - 1
    x = saw * (0.5 + 0.5 * np.exp(-t * 40)) + 0.4 * np.sign(np.sin(2 * np.pi * f * t))
    return x * env(len(t), 0.002, 18) * 0.12
def piano(n, d=1.6):
    t = tt(d); f = midi(n)
    x = sum(np.sin(2 * np.pi * f * k * t) * np.exp(-t * (1.5 + k * 1.2)) / k for k in range(1, 6))
    return x * env(len(t), 0.003, 1.2) * 0.35
def pad(notes, d, g=0.2, bright=0.0):
    t = tt(d); x = 0
    for n in notes:
        for s in (-0.005, 0, 0.005):
            ph = 2 * np.pi * midi(n) * (1 + s) * t
            x = x + np.sin(ph) + bright * 0.4 * (2 * ((midi(n) * (1 + s) * t) % 1) - 1)
    x = x / (len(notes) * 3)
    return x * g * np.minimum(1, t / 0.3) * np.minimum(1, np.maximum(0, d - t) / 0.4)
def bassoon(n, d=0.3):
    t = tt(d); f = midi(n)
    x = np.sign(np.sin(2 * np.pi * f * t)) * 0.5 + np.sin(2 * np.pi * 2 * f * t) * 0.3
    return x * env(len(t), 0.02, 6) * 0.18
def hat(g=1.0):
    n = rng.standard_normal(int(0.05 * SR)); t = np.arange(len(n)) / SR
    return np.diff(np.r_[0, np.diff(np.r_[0, n])]) * np.exp(-t * 90) * 0.12 * g
def rim():
    t = tt(0.06)
    return (np.sin(2 * np.pi * 1700 * t) * 0.5 + rng.standard_normal(len(t)) * 0.3) * np.exp(-t * 80) * 0.3
def kick():
    t = tt(0.35); f = 45 + 120 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.001, 10) * 0.9
def snare():
    t = tt(0.2)
    return (rng.standard_normal(len(t)) * 0.5 + np.sin(2 * np.pi * 190 * t) * 0.5) * np.exp(-t * 22) * 0.45
def click():
    n = rng.standard_normal(int(0.02 * SR)); t = np.arange(len(n)) / SR
    return np.diff(np.r_[0, n]) * np.exp(-t * 250) * 0.3
def boom(d=1.4):
    t = tt(d); f = 30 + 110 * np.exp(-t * 12)
    return np.tanh(2.2 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * env(len(t), 0.001, 2.6)
def riser(d):
    t = tt(d)
    return (rng.standard_normal(len(t)) * 0.06 + np.sin(2 * np.pi * np.cumsum(220 + 1500 * (t / d) ** 2) / SR) * 0.1) * (t / d) ** 2
def shimmer(d):
    t = tt(d); x = 0
    for k, n in enumerate([86, 89, 93, 98, 101]):
        x = x + np.sin(2 * np.pi * midi(n) * t) * np.exp(-t * (2 + k)) * (0.5 + 0.5 * np.sin(2 * np.pi * (6 + k) * t))
    return x * 0.08
def tick():
    t = tt(0.04)
    return np.sin(2 * np.pi * 2600 * t) * np.exp(-t * 160) * 0.25

BPM = 100; b = 60 / BPM
D = 50  # D3
MIN = [0, 2, 3, 5, 7, 8, 10, 12, 14, 15]
MAJ = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16]

def groove(t0, t1, g=1.0, full=True):
    t = t0; k = 0
    while t < t1 - 0.05:
        st = k % 16
        if full and st in (0, 6, 10): put(kick(), t, 0.6 * g)
        if full and st in (4, 12): put(snare(), t, 0.5 * g)
        if st % 2 == 0: put(hat(1.0 if st % 4 == 2 else 0.6), t, g)
        if not full and st in (4, 12): put(rim(), t, 0.6 * g)
        t += b / 4; k += 1
def bassline(t0, t1, root, pat, g=1.0):
    t = t0; k = 0
    while t < t1 - 0.05:
        m = pat[k % len(pat)]
        if m is not None: put(bass(root + m, 0.22), t, 0.7 * g)
        t += b / 4; k += 1
def clavs(t0, t1, chord, g=1.0):
    t = t0; k = 0
    while t < t1 - 0.05:
        if k % 4 in (1, 3) or k % 8 == 6:
            for n in chord: put(clav(n), t, 0.5 * g)
        t += b / 4; k += 1

# 0–3 hook: hit, falling page-flutter arps, stinger
put(boom(), 0.0, 0.9)
for i, n in enumerate([86, 81, 77, 74, 69, 65, 62]): put(clav(n, 0.3), 0.08 + i * 0.13, 1.4)
put(pad([D, D + 3, D + 6], 1.2, 0.25, 0.5), 1.85)
put(boom(0.8), 1.9, 0.5); put(riser(0.8), 2.2, 0.25)
# 3–6.9 all-nighter: soft keys + clicky ostinato + bass pulse
put(pad([D, D + 3, D + 7, D + 10], 3.9, 0.16), 3.0)
for i in range(int(3.8 / (b / 4))): put(click(), 3.05 + i * b / 4, 0.7 if i % 4 else 1.0)
for i, s in enumerate([0, 2, 3, 5, 7, 5, 3, 2, 3, 5, 7, 9]): put(piano(D + 24 + MIN[s % 10], 0.9), 3.1 + i * 0.31, 0.5)
bassline(3.0, 6.88, D - 12, [0, None, None, None, None, None, 0, None], 0.6)
# 6.9–12.7 office day + Karim: funk groove, sneaky bassoon motif
groove(6.9, 12.7, 0.85)
bassline(6.9, 12.7, D - 12, [0, None, 0, 12, None, 10, None, 7, 0, None, 3, None, 5, None, 7, 10], 1.0)
clavs(6.9, 12.7, [D + 12, D + 15, D + 19], 0.9)
for i, (n, d) in enumerate([(D - 2, 0.3), (D + 1, 0.3), (D + 3, 0.5), (D + 1, 0.3), (D - 2, 0.6)]):
    put(bassoon(n, d), 9.2 + [0, 0.3, 0.6, 1.1, 1.4][i], 1.0)
put(pad([D + 1, D + 4, D + 8], 0.8, 0.3, 0.6), 12.05)
# 12.7–17.9 the meeting: hollow 'victory' fanfare for the thief, minor undercurrent
groove(12.75, 17.9, 0.7, full=False)
bassline(12.75, 17.9, D - 12, [0, None, None, 0, None, None, 3, None], 0.8)
for i, n in enumerate([D + 12, D + 15, D + 19, D + 24]): put(pad([n, n + 7], 0.9, 0.18, 0.8), 13.0 + i * 0.6)
put(boom(1.0), 14.8, 0.6); put(pad([D - 12, D - 11, D - 5], 1.6, 0.2), 14.85)
for i, n in enumerate([D + 24, D + 27, D + 31, D + 36]): put(pad([n], 0.5, 0.18, 1.0), 16.65 + i * 0.2)
# 17.9–20.7 hallway: sad piano + sneaky wink
for i, n in enumerate([D + 15, D + 14, D + 12, D + 10, D + 12]): put(piano(n, 1.2), 17.95 + i * 0.45, 0.5)
put(pad([D - 2, D + 2, D + 5], 2.8, 0.14), 17.9)
put(bassoon(D + 7, 0.2), 19.4, 1.0); put(bassoon(D + 10, 0.4), 19.6, 1.0)
# 20.7–23.5 folders pile up: accelerating staccato stack
groove(20.75, 23.5, 0.8)
t = 20.8; step = 0.4; k = 0
while t < 23.45:
    put(clav(D + 12 + MIN[k % 10], 0.18), t, 1.3); put(bass(D - 12 + MIN[k % 7], 0.18), t, 0.6)
    t += step; step = max(0.12, step * 0.86); k += 1
put(riser(1.0), 22.5, 0.3)
# 23.5–27 page seven: music drops out, ticking drone
put(boom(1.4), 23.55, 0.5)
put(pad([D - 12, D - 11, D - 6], 3.4, 0.22), 23.55)
for i in range(int(3.4 / 0.5)): put(tick(), 23.6 + i * 0.5, 1.0)
put(boom(1.2), 25.15, 0.8); put(pad([D + 13, D + 18], 1.8, 0.16, 0.8), 25.2); put(riser(0.9), 26.1, 0.35)
# 27–29 freeze: glassy shimmer + heartbeat-like bass
put(shimmer(2.0), 27.0, 1.0)
for i in range(4): put(kick(), 27.2 + i * 0.45, 0.5)
# 29–31.6 Hamza explains: confident groove returns in F major colour
put(boom(0.8), 29.1, 0.45)
groove(29.1, 31.55, 0.8)
bassline(29.1, 31.55, D - 9, [0, None, 7, None, 12, None, 7, None], 0.9)
clavs(29.1, 31.55, [D + 15, D + 19, D + 22], 0.9)
for i, s in enumerate([0, 2, 4, 5, 7, 9, 7, 11]): put(piano(D + 15 + MAJ[s % 10], 0.6), 30.0 + i * 0.18, 0.4)
# 31.6–35.5 reveal: soft hold, then D-major brass pad bloom when the name flips
put(pad([D, D + 4, D + 7], 2.8, 0.16), 31.65)
for i, n in enumerate([D + 12, D + 16, D + 19]): put(piano(n, 1.4), 31.7 + i * 0.8, 0.4)
put(boom(1.2), 34.45, 0.6)
put(pad([D, D + 7, D + 12, D + 16, D + 19], 1.6, 0.3, 0.9), 34.45)
for i, n in enumerate([D + 24, D + 28, D + 31, D + 36]): put(piano(n, 1.0), 34.5 + i * 0.12, 0.45)
# 35.5–40 message: piano + light groove resolve in D major
put(pad([D - 5, D - 1, D + 2], 1.7, 0.16), 35.55)
for i, s in enumerate([4, 2, 0, 2, 4, 4, 4]): put(piano(D + 12 + MAJ[s], 0.8), 35.6 + i * 0.22, 0.45)
groove(37.2, 39.4, 0.6, full=False)
put(pad([D, D + 4, D + 7, D + 11], 2.8, 0.2, 0.3), 37.2)
for n in (D, D + 7, D + 12, D + 16, D + 19): put(piano(n, 1.4), 39.2, 0.45)

ir = rng.standard_normal(int(0.8 * SR)) * np.exp(-np.arange(int(0.8 * SR)) / SR * 6) * 0.03
y = mus + np.convolve(mus, ir)[:len(mus)]
y *= np.minimum(1, (T - np.arange(len(y)) / SR) / 0.8)
y = np.tanh(y * 0.9)
y = y / (np.abs(y).max() + 1e-9) * 0.7
st = np.stack([y, np.r_[y[int(0.011 * SR):], np.zeros(int(0.011 * SR))] * 0.9 + y * 0.1], 1)
def save(path, arr):
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((arr * 32767).astype(np.int16).tobytes())
save(OUT, st)
if CLAP:  # a small round of applause (several hand claps)
    c = np.zeros(int(0.5 * SR))
    for k in range(5):
        n = rng.standard_normal(int(0.03 * SR)); tq = np.arange(len(n)) / SR
        burst = np.diff(np.r_[0, n]) * np.exp(-tq * 120)
        i = int(k * 0.011 * SR + rng.integers(0, 300)); c[i:i + len(burst)] += burst * (0.6 + 0.4 * rng.random())
    c = c / np.abs(c).max() * 0.6
    save(CLAP, np.stack([c, c], 1))
print("ok", OUT)
