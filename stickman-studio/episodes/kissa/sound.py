"""Original score for «الكيسة» (40 s), synthesized from scratch (royalty free).
A street-food 'gnawa funk': metal krakeb (qraqeb) triplets + a guembri-like plucked bass riff in D minor
pentatonic at 104 BPM, with a cash-register 'ding' as a recurring motif.
Hook: shutter slam + boom + falling coin shimmer. Busy snack: full groove. Hand in the till: the bass
riff goes sly (chromatic). Credit book: a scribbling pulse. Price war: tempo feels faster, rising
detuned saw stabs. Shutter down: everything drops to rain-noise + a low drone. Investigation: heartbeat
bass. Twist (the mirror): one stopped beat, then a huge hit. Reopening: key flips to D major, bright
krakeb. Message: water drops (the 'drip' of the title) play the theme slowly and resolve."""
import numpy as np, wave, sys
SR = 48000; OUT = sys.argv[1]; T = 40.0
rng = np.random.default_rng(4040)
mus = np.zeros(int(T * SR))
def midi(n): return 440 * 2 ** ((n - 69) / 12)
def put(x, at, g=1.0):
    i = int(at * SR); j = min(len(mus), i + len(x))
    if 0 <= i < len(mus): mus[i:j] += x[:j - i] * g
def tt(d): return np.arange(int(d * SR)) / SR
def env(n, a, k):
    x = np.arange(n) / SR; return np.minimum(1, x / max(a, 1e-4)) * np.exp(-k * x)
def guembri(n, d=0.45):
    t = tt(d); f = midi(n)
    x = sum((0.7 ** k) * np.sin(2 * np.pi * f * (k + 1) * t + 0.3 * k) * np.exp(-t * (6 + 5 * k)) for k in range(5))
    thump = np.sin(2 * np.pi * 60 * t) * np.exp(-t * 40) * 0.6
    return np.tanh(1.6 * (x + thump)) * env(len(t), 0.003, 1.5) * 0.55
def krakeb(g=1.0):
    n = rng.standard_normal(int(0.09 * SR)); t = np.arange(len(n)) / SR
    m = sum(np.sin(2 * np.pi * f * t) for f in (3100, 4270, 5650, 7020)) / 4
    return (np.diff(np.r_[0, n]) * 0.35 + m * 0.6) * np.exp(-t * 55) * 0.35 * g
def kick():
    t = tt(0.35); f = 48 + 110 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.001, 10)
def clap():
    n = rng.standard_normal(int(0.18 * SR)); t = np.arange(len(n)) / SR
    return np.diff(np.r_[0, n]) * np.exp(-t * 22) * 0.3
def ding(n=93, d=1.2):
    t = tt(d); f = midi(n)
    x = np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 6)
    return x * env(len(t), 0.001, 2.5) * 0.35
def saw(n, d, g=0.2):
    t = tt(d); f = midi(n)
    x = sum(np.sin(2 * np.pi * f * (1 + s) * k * t) / k for k in range(1, 7) for s in (-0.006, 0.006))
    return x / 6 * g * np.minimum(1, t / 0.01) * np.exp(-t * 4)
def drone(n, d, g=0.25):
    t = tt(d); f = midi(n)
    x = np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.5 * t) + 0.3 * np.sin(2 * np.pi * f * 2 * t)
    return x * g * np.minimum(1, t / 0.4) * np.minimum(1, np.maximum(0, d - t) / 0.4)
def pad(notes, d, g=0.22):
    t = tt(d)
    x = sum(np.sin(2 * np.pi * midi(n) * (1 + s) * t) for n in notes for s in (-0.004, 0, 0.004))
    return x / (len(notes) * 3) * g * np.minimum(1, t / 0.4) * np.minimum(1, np.maximum(0, d - t) / 0.4)
def boom(d=1.4):
    t = tt(d); f = 32 + 120 * np.exp(-t * 12)
    return np.tanh(2.4 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * env(len(t), 0.001, 2.6)
def shimmer(d=1.0):
    t = tt(d); x = sum(np.sin(2 * np.pi * (2600 + 430 * i) * t + i) for i in range(7)) / 7
    return x * env(len(t), 0.01, 3) * 0.14
def drop(n):
    t = tt(0.35); f = midi(n) * (1 + 0.6 * np.exp(-t * 40))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.001, 12) * 0.5
def rain(d, g=0.06):
    n = rng.standard_normal(int(d * SR)); k = np.ones(30) / 30
    x = n - np.convolve(n, k, 'same')
    return x * g * np.minimum(1, np.arange(len(n)) / SR / 0.3)
def riser(d):
    t = tt(d)
    return (rng.standard_normal(len(t)) * 0.08 + np.sin(2 * np.pi * np.cumsum(150 + 1500 * (t / d) ** 2) / SR) * 0.1) * (t / d) ** 2

BPM = 104; b = 60 / BPM
D = 50  # D3
MINP = [0, 3, 5, 7, 10, 12, 15]
MAJP = [0, 2, 4, 7, 9, 12, 14]
RIFF = [0, None, 0, 3, None, 2, 1, None]

def groove(t0, t1, root, scale, riff=RIFF, g=1.0, kr=True, kk=True, step=b):
    t = t0; k = 0
    while t < t1 - 0.05:
        if kk and k % 4 == 0: put(kick(), t, 0.6 * g)
        if kk and k % 4 == 2: put(clap(), t, 0.5 * g)
        if kr:
            for q in range(3): put(krakeb(0.9 if q == 0 else 0.55), t + q * step / 3, g)
        m = riff[k % len(riff)]
        if m is not None: put(guembri(root + scale[m]), t, 0.5 * g)
        t += step; k += 1

# 0–2.05 hook
put(boom(), 0.0, 0.9); put(saw(D + 15, 0.6, 0.35), 0.0); put(shimmer(1.6), 0.05, 1.0)
for i in range(10): put(krakeb(1.0), 0.1 + i * 0.16, 0.7)
put(riser(0.5), 1.5, 0.3)
# 2.05–4.75 busy snack: full groove, ding motif
groove(2.05, 4.75, D - 12, MINP, g=0.9)
put(ding(), 2.1, 0.6); put(ding(98), 3.3, 0.4)
# 4.75–9.1 hand in the till: sly chromatic riff
groove(4.75, 9.05, D - 12, [0, 1, 3, 4, 6, 7, 12], riff=[0, None, 1, 2, None, 1, 0, None], g=0.8)
for i in range(4): put(ding(91 - i * 2, 0.8), 5.3 + i * 0.95, 0.3)
# 9.1–12.85 friends + credit: lighter krakeb, scribble pulse
groove(9.1, 12.8, D - 12, MINP, riff=[0, 2, None, 3, 4, None, 3, 2], g=0.75, kk=False)
for i in range(8): put(clap(), 9.3 + i * b / 2, 0.15)
# 12.85–15.5 credit book grows: pad + rising riff
put(pad([D, D + 3, D + 7], 2.7, 0.22), 12.85)
for i, s in enumerate([0, 1, 2, 3, 4, 5, 6]): put(guembri(D - 12 + MINP[s]), 12.9 + i * 0.36, 0.45)
# 15.5–20.75 price war: driving, stabs going down
groove(15.5, 20.7, D - 12, MINP, riff=[0, 0, 3, 0, 2, 0, 1, 0], g=0.95, step=b * 0.8)
for i, n in enumerate([D + 19, D + 17, D + 15, D + 12, D + 10, D + 7]): put(saw(n, 0.5, 0.22), 15.9 + i * 0.75)
# 20.75–24.4 shutter down: rain + drone
put(boom(1.2), 20.75, 0.7); put(rain(3.6, 0.07), 20.8); put(drone(D - 24, 3.6, 0.22), 20.8)
for i, s in enumerate([4, 3, 2, 0]): put(guembri(D - 12 + MINP[s], 0.8), 21.2 + i * 0.75, 0.35)
# 24.4–27.85 investigation: heartbeat bass, ticking krakeb
for i in range(6):
    put(kick(), 24.5 + i * 0.58, 0.55); put(kick(), 24.66 + i * 0.58, 0.35)
put(pad([D - 12, D - 11, D - 5], 3.3, 0.2), 24.4)
put(riser(0.9), 26.9, 0.35)
# 27.85 twist: hit + low stab
put(boom(1.6), 27.85, 0.95); put(saw(D - 1, 1.0, 0.3), 27.85); put(shimmer(1.0), 28.6, 0.6)
put(pad([D - 12, D - 9, D - 6], 2.4, 0.22), 28.1)
# 30.5–34.8 reopening: D major, bright groove
put(shimmer(0.8), 30.4, 0.8)
groove(30.5, 34.75, D - 12, MAJP, riff=[0, None, 2, 4, None, 3, 2, None], g=0.85)
for i, n in enumerate([D + 24, D + 28, D + 31]): put(ding(n + 12, 0.9), 31.7 + i * 0.85, 0.3)
# 34.8–40 message: water drops play the theme, pad resolves
put(pad([D - 12, D - 5, D + 4, D + 7], 5.2, 0.28), 34.8)
for i, s in enumerate([4, 3, 2, 1, 2, 3, 2, 1, 0]): put(drop(D + 24 + MAJP[s]), 35.0 + i * 0.42, 0.45)
put(boom(0.9), 37.93, 0.4)
for i in range(6): put(krakeb(0.6), 38.0 + i * b / 3, 0.5)
for n in (D, D + 4, D + 7, D + 12): put(guembri(n, 1.6), 39.0, 0.25)

ir = rng.standard_normal(int(0.8 * SR)) * np.exp(-np.arange(int(0.8 * SR)) / SR * 6) * 0.03
y = mus + np.convolve(mus, ir)[:len(mus)]
y *= np.minimum(1, (T - np.arange(len(y)) / SR) / 0.8)
y = np.tanh(y * 0.9)
y = y / (np.abs(y).max() + 1e-9) * 0.7
st = np.stack([y, np.r_[y[int(0.011 * SR):], np.zeros(int(0.011 * SR))] * 0.9 + y * 0.1], 1)
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype(np.int16).tobytes())
print("ok", OUT)
