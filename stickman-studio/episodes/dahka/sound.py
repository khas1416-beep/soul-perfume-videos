"""Original score for «الضحكة» (40 s), synthesized from scratch (royalty free).
A night-workshop 'darbuka lo-fi': soft marimba + warm Rhodes-like electric piano in G minor at 92 BPM,
darbuka doum/tek pattern, a mocking 'ha-ha' pizzicato motif for the laughing neighbourhood,
a screwdriver-tick ostinato during the repair montage, a rising build into the shop with the queue,
dead silence + heartbeat when Rachid walks in, a music-box reveal for the framed cardboard,
and a G-major resolve for the message."""
import numpy as np, wave, sys
SR = 48000; OUT = sys.argv[1]; T = 40.0
rng = np.random.default_rng(777)
mus = np.zeros(int(T * SR))
def midi(n): return 440 * 2 ** ((n - 69) / 12)
def put(x, at, g=1.0):
    i = int(at * SR); j = min(len(mus), i + len(x))
    if 0 <= i < len(mus): mus[i:j] += x[:j - i] * g
def tt(d): return np.arange(int(d * SR)) / SR
def env(n, a, k):
    x = np.arange(n) / SR; return np.minimum(1, x / max(a, 1e-4)) * np.exp(-k * x)
def marimba(n, d=0.6):
    t = tt(d); f = midi(n)
    x = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * f * 3.9 * t) * np.exp(-t * 30) + 0.15 * np.sin(2 * np.pi * f * 9.2 * t) * np.exp(-t * 60)
    return x * env(len(t), 0.002, 7) * 0.4
def rhodes(notes, d=1.6, g=0.18):
    t = tt(d); x = 0
    for n in notes:
        f = midi(n)
        x = x + (np.sin(2 * np.pi * f * t + 0.6 * np.sin(2 * np.pi * f * t) * np.exp(-t * 3)) + 0.3 * np.sin(2 * np.pi * 2 * f * t)) * (1 + 0.15 * np.sin(2 * np.pi * 5 * t))
    return x / len(notes) * env(len(t), 0.01, 1.6) * g
def doum():
    t = tt(0.4); f = 70 + 90 * np.exp(-t * 25)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.001, 9) * 0.8
def tek(g=1.0):
    n = rng.standard_normal(int(0.08 * SR)); t = np.arange(len(n)) / SR
    x = np.diff(np.r_[0, n]) * 0.5 + np.sin(2 * np.pi * 1800 * t) * 0.4
    return x * np.exp(-t * 60) * 0.35 * g
def pizz(n, d=0.25):
    t = tt(d); f = midi(n)
    x = sum(np.sin(2 * np.pi * f * k * t) / k for k in range(1, 5))
    return x * env(len(t), 0.002, 16) * 0.3
def boom(d=1.4):
    t = tt(d); f = 30 + 110 * np.exp(-t * 12)
    return np.tanh(2.2 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * env(len(t), 0.001, 2.6)
def pad(notes, d, g=0.2):
    t = tt(d)
    x = sum(np.sin(2 * np.pi * midi(n) * (1 + s) * t) for n in notes for s in (-0.004, 0, 0.004))
    return x / (len(notes) * 3) * g * np.minimum(1, t / 0.5) * np.minimum(1, np.maximum(0, d - t) / 0.5)
def musicbox(n, d=1.2):
    t = tt(d); f = midi(n)
    x = np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 4.1 * t) * np.exp(-t * 8)
    return x * env(len(t), 0.001, 3.2) * 0.3
def tick():
    n = rng.standard_normal(int(0.03 * SR)); t = np.arange(len(n)) / SR
    return np.diff(np.r_[0, n]) * np.exp(-t * 200) * 0.25
def riser(d):
    t = tt(d)
    return (rng.standard_normal(len(t)) * 0.07 + np.sin(2 * np.pi * np.cumsum(200 + 1400 * (t / d) ** 2) / SR) * 0.1) * (t / d) ** 2
def heart():
    return np.r_[doum() * 0.7, np.zeros(int(0.12 * SR))]

BPM = 92; b = 60 / BPM
G = 55  # G3
MIN = [0, 2, 3, 5, 7, 8, 10, 12, 14, 15]
MAJ = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16]
CH_MIN = [[G, G + 3, G + 7], [G - 4, G, G + 3], [G - 2, G + 2, G + 5], [G - 5, G - 2, G + 2]]   # Gm Eb Bb F
CH_MAJ = [[G, G + 4, G + 7], [G - 7, G - 3, G], [G - 5, G - 1, G + 2], [G - 3, G, G + 4]]      # G C D Em

def drums(t0, t1, g=1.0, step=b):
    t = t0; k = 0
    while t < t1 - 0.05:
        if k % 8 in (0, 3): put(doum(), t, 0.55 * g)
        if k % 8 in (2, 5, 6): put(tek(), t, 0.5 * g)
        if k % 2 == 1: put(tek(0.5), t + step / 2, 0.4 * g)
        t += step / 2 * 2 if False else step / 2; k += 1
def mel(t0, t1, scale, seq, g=1.0, step=b / 2, base=G + 12):
    t = t0; k = 0
    while t < t1 - 0.05:
        m = seq[k % len(seq)]
        if m is not None: put(marimba(base + scale[m]), t, 0.5 * g)
        t += step; k += 1
def chords(t0, t1, prog, g=1.0, bars=2 * b * 2):
    t = t0; k = 0
    while t < t1 - 0.1:
        put(rhodes(prog[k % len(prog)], min(bars + 0.3, t1 - t + 0.3), 0.2 * g), t); t += bars; k += 1

# 0–2.2 hook: hit + mocking 'ha ha ha' pizz falling
put(boom(), 0.0, 0.9)
for i, n in enumerate([79, 76, 79, 76, 72, 67]): put(pizz(n), 0.08 + i * 0.17, 0.8)
put(riser(0.6), 1.55, 0.3)
# 2.2–5.6 night study: soft rhodes + marimba, no drums
chords(2.2, 5.6, CH_MIN, 0.9, bars=1.7)
mel(2.4, 5.6, MIN, [0, None, 2, 4, None, 3, 2, None], 0.6, step=0.42)
# 5.6–9.0 sign in the street: groove enters
drums(5.65, 9.0, 0.8); chords(5.65, 9.0, CH_MIN, 0.8, bars=1.7)
mel(5.65, 9.0, MIN, [4, 4, 2, None, 4, 5, 4, None], 0.7, step=b / 2)
# 9.0–14.6 mockery: 'ha-ha' pizz motif, cheeky bass
drums(9.05, 14.6, 0.9)
t = 9.1
while t < 14.5:
    for i, n in enumerate([74, 71, 74, 71]): put(pizz(n), t + i * 0.13, 0.55)
    put(pizz(G - 12, 0.4), t, 0.6); t += 1.3
chords(9.05, 14.6, CH_MIN, 0.6, bars=1.4)
# 14.7–19.1 montage: ticking screwdriver ostinato + building marimba
for i in range(int(4.3 / (b / 4))): put(tick(), 14.75 + i * b / 4, 0.8)
drums(14.75, 19.1, 0.7)
mel(14.75, 19.1, MIN, [0, 2, 4, 2, 0, 2, 4, 6, 4, 6, 7, 6, 7, 8, 9, 8], 0.75, step=b / 2)
put(riser(1.2), 17.9, 0.3)
# 19.1–21.6 shop with a queue: bright full groove (Bb major colour)
put(boom(0.8), 19.15, 0.5)
drums(19.15, 21.6, 1.0); chords(19.15, 21.6, [[G + 3, G + 7, G + 10], [G + 5, G + 9, G + 12]], 1.0, bars=1.2)
mel(19.15, 21.6, MAJ, [7, 4, 5, 7, 9, 7, 5, 4], 0.7, step=b / 2, base=G + 3)
# 21.6–25.1 Rachid walks in: music cuts, bell, heartbeat
put(musicbox(G + 29, 1.4), 21.7, 0.5)
for i in range(6): put(heart(), 22.0 + i * 0.55, 0.55)
put(pad([G - 12, G - 11, G - 5], 3.4, 0.18), 21.7)
# 25.2–28.2 the neighbourhood waits: tension pulse
for i in range(10): put(tek(0.6), 25.25 + i * 0.3, 0.6)
put(pad([G - 12, G - 6, G + 1], 3.0, 0.2), 25.2); put(riser(1.0), 27.2, 0.35)
# 28.3–31.4 the repair, the refusal of money: soft groove returns, warm
put(boom(0.9), 28.3, 0.5)
chords(28.3, 31.4, CH_MAJ, 0.8, bars=1.5)
mel(28.4, 31.3, MAJ, [4, None, 2, 0, None, 2, 4, None], 0.6, step=0.38)
# 31.4–36 twist: framed cardboard — music box theme
put(pad([G, G + 4, G + 7, G + 11], 4.6, 0.22), 31.4)
for i, s in enumerate([4, 5, 7, 9, 7, 5, 4, 2, 4, 7, 11, 12]): put(musicbox(G + 24 + MAJ[min(s, 9)] if s < 10 else G + 24 + 12 + (s - 10) * 2), 31.5 + i * 0.37, 0.6)
put(boom(1.2), 33.95, 0.45)
# 36–40 message: G major resolve, light drums
drums(36.1, 39.3, 0.6); chords(36.1, 40, CH_MAJ, 0.9, bars=1.0)
mel(36.1, 39.2, MAJ, [0, 2, 4, 7, 4, 2, 4, 7, 9, 7], 0.6, step=b / 2)
for n in (G, G + 4, G + 7, G + 12, G + 16): put(marimba(n, 1.2), 39.2, 0.5)

ir = rng.standard_normal(int(0.9 * SR)) * np.exp(-np.arange(int(0.9 * SR)) / SR * 5) * 0.03
y = mus + np.convolve(mus, ir)[:len(mus)]
y *= np.minimum(1, (T - np.arange(len(y)) / SR) / 0.8)
y = np.tanh(y * 0.9)
y = y / (np.abs(y).max() + 1e-9) * 0.7
st = np.stack([y, np.r_[y[int(0.012 * SR):], np.zeros(int(0.012 * SR))] * 0.9 + y * 0.1], 1)
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype(np.int16).tobytes())
print("ok", OUT)
