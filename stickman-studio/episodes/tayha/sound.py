"""Original score for «الطيحة» (40 s): a 'citrus' groove built from scratch (royalty free).
Kalimba plucks + steel-drum hits in D minor over a 6/8-feel gnawa-style handclap and a round sub bass.
Failures: falling kalimba glissandos and a deflating 'wah'. Family/friends: sparse, mocking clap loop.
Rooftop + notebook: lonely kalimba with a warm pad, pencil-scratch hats. Sixth time: drums return,
key lifts to F major, shutter-riser into a bright steel-drum hook. Message: stair-climb arpeggio, resolve."""
import numpy as np, wave, sys
SR = 48000; OUT = sys.argv[1]; T = 40.0
rng = np.random.default_rng(606)
mus = np.zeros(int(T * SR))
def midi(n): return 440 * 2 ** ((n - 69) / 12)
def put(x, at, g=1.0):
    i = int(at * SR); j = min(len(mus), i + len(x))
    if 0 <= i < len(mus): mus[i:j] += x[:j - i] * g
def env(n, a, k):
    x = np.arange(n) / SR; return np.minimum(1, x / max(a, 1e-4)) * np.exp(-k * x)
def kalimba(n, d=0.8):
    t = np.arange(int(d * SR)) / SR; f = midi(n)
    x = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 40) + 0.15 * np.sin(2 * np.pi * f * 2.01 * t) * np.exp(-t * 8)
    return x * env(len(t), 0.001, 5)
def steel(n, d=0.9):
    t = np.arange(int(d * SR)) / SR; f = midi(n)
    x = sum(a * np.sin(2 * np.pi * f * m * t) * np.exp(-t * k) for a, m, k in ((1, 1, 4), (0.5, 2, 6), (0.35, 3.01, 9), (0.2, 4.2, 14)))
    return x * env(len(t), 0.003, 3) * 0.6
def sub(n, d=0.4):
    t = np.arange(int(d * SR)) / SR; f = midi(n)
    return np.tanh(1.4 * np.sin(2 * np.pi * f * t)) * env(len(t), 0.005, 4)
def kick():
    t = np.arange(int(0.3 * SR)) / SR; f = 48 + 120 * np.exp(-t * 32)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.001, 10)
def clap():
    n = rng.standard_normal(int(0.16 * SR)); t = np.arange(len(n)) / SR
    bursts = sum(np.exp(-((t - d) * 900) ** 2) for d in (0, 0.01, 0.022))
    return n * (bursts * 0.6 + env(len(n), 0.001, 30) * 0.5) * 0.7
def shk():
    n = np.diff(np.r_[0, rng.standard_normal(int(0.06 * SR))]); return n * env(len(n), 0.005, 60) * 0.25
def scratch():
    n = np.diff(np.r_[0, rng.standard_normal(int(0.09 * SR))]); t = np.arange(len(n)) / SR
    return n * (0.5 + 0.5 * np.sin(2 * np.pi * 30 * t)) * env(len(n), 0.01, 25) * 0.2
def pad(notes, d, g=0.3):
    t = np.arange(int(d * SR)) / SR
    x = sum(np.sin(2 * np.pi * midi(n) * (1 + s) * t) for n in notes for s in (-0.005, 0, 0.005))
    return x / (len(notes) * 3) * g * np.minimum(1, t / 0.4) * np.minimum(1, np.maximum(0, d - t) / 0.4)
def boom(d=1.3):
    t = np.arange(int(d * SR)) / SR; f = 36 + 140 * np.exp(-t * 15)
    return np.tanh(2.0 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * env(len(t), 0.001, 3)
def wah(d=0.9):
    t = np.arange(int(d * SR)) / SR; f = 330 * np.exp(-t * 1.2)
    x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.3
    return np.convolve(x, np.ones(30) / 30, 'same') * env(len(t), 0.01, 2)
def riser(d):
    t = np.arange(int(d * SR)) / SR
    return (rng.standard_normal(len(t)) * 0.12 + np.sin(2 * np.pi * np.cumsum(180 + 1000 * (t / d) ** 2) / SR) * 0.15) * (t / d) ** 2

BPM = 104; b = 60 / BPM; e8 = b / 2
D = 62  # D4
DMIN = [0, 3, 5, 7, 10, 12, 15, 17]   # D minor pentatonic
FMAJ = [0, 2, 4, 7, 9, 12, 14, 16]    # F major pentatonic
F = 65

def groove(t0, t1, root, scale, mel, drums=True, g=1.0, bassline=(0, 0, 5, 3)):
    t = t0; k = 0
    while t < t1 - 0.05:
        bt = k % 4
        if drums:
            if bt == 0: put(kick(), t, 0.7 * g)
            if bt == 2: put(kick(), t + e8 * 0.5, 0.45 * g)
            if bt in (1, 3): put(clap(), t, 0.35 * g)
            put(shk(), t + e8, 0.5 * g)
        put(sub(root - 24 + bassline[k % 4], 0.35), t, 0.35 * g)
        m = mel[k % len(mel)]
        if m is not None: put(kalimba(root + 12 + scale[m % 8]), t + (e8 if k % 2 else 0), 0.22 * g)
        t += b; k += 1

# 0–2.2 hook: hit, five stamp-notes falling, crash
put(boom(), 0.0, 0.9)
for i in range(5): put(steel(D + 12 + DMIN[7 - i], 0.4), 0.08 + i * 0.18, 0.3)
put(boom(0.9), 1.0, 0.6); put(clap(), 1.0, 0.6)
for i in range(8): put(kalimba(D + 24 - i * 2, 0.25), 1.1 + i * 0.07, 0.16)
# 2.2–5.85 bright opening groove, then the shutter: wah down
groove(2.2, 4.25, D, DMIN, [0, 2, 4, 5, 4, 2, None, 3])
put(wah(1.2), 4.3, 0.5); put(boom(0.8), 4.8, 0.5)
put(pad([D - 12, D - 9, D - 5], 1.0, 0.22), 4.85)
# 5.85–8.95 montage: quick groove, three stamps, collapse
groove(5.85, 7.85, D, DMIN, [4, None, 3, None, 2, None, 1, None], g=0.9)
for a in (6.25, 6.85, 7.45): put(steel(D + DMIN[1], 0.3), a, 0.3)
put(boom(1.0), 7.85, 0.6)
for i in range(10): put(kalimba(D + 24 - i * 3, 0.2), 7.9 + i * 0.06, 0.14)
# 8.95–14.05 family + friends: sparse mocking clap loop, minor pad
t = 8.95; k = 0
while t < 14.0:
    if k % 4 in (1, 3): put(clap(), t, 0.25)
    if k % 4 == 0: put(sub(D - 24, 0.5), t, 0.3)
    t += b; k += 1
put(pad([D - 12, D - 9, D - 5], 2.6, 0.22), 8.95)
for i, s in enumerate([4, 3, 4, 3, 2]): put(kalimba(D + 12 + DMIN[s], 0.5), 11.7 + i * 0.29, 0.18)   # teasing figure
put(pad([D - 14, D - 10, D - 7], 2.4, 0.2), 11.65)
# 14.05–19.95 rooftop + notebook: lonely kalimba, warm pad, pencil hats
put(pad([D - 12, D - 5, D + 3], 2.1, 0.28), 14.05)
for i, s in enumerate([2, 1, 0]): put(kalimba(D + DMIN[s] + 12, 1.0), 14.3 + i * 0.6, 0.16)
put(pad([F - 12, F - 5, F + 4], 3.9, 0.26), 16.1)
for i in range(14): put(scratch(), 16.3 + i * 0.26, 0.6)
for i, s in enumerate([0, 2, 3, 4, 5, 4]): put(kalimba(F + 12 + FMAJ[s], 0.7), 16.4 + i * 0.55, 0.16)
# 19.95–24.95 lessons: gentle groove returns (no kick), hope building
groove(19.95, 24.9, F, FMAJ, [0, 2, None, 4, 2, None, 5, 4], drums=False, g=0.8, bassline=(0, 0, 7, 5))
for a in (20.05, 21.35, 23.65): put(steel(F + 12 + FMAJ[4], 0.6), a, 0.28)
put(riser(1.2), 23.7, 0.35)
# 24.95–29.0 sixth time: boom, footsteps pulse, shutter riser
put(boom(1.2), 25.0, 0.7)
t = 25.2
while t < 27.35:
    put(kick(), t, 0.4); put(shk(), t + e8, 0.4); t += b
put(riser(1.1), 27.4, 0.6)
put(pad([F - 12, F - 5, F + 4, F + 7], 1.6, 0.3), 27.4)
for i, s in enumerate([0, 2, 4, 5, 7]): put(steel(F + 12 + FMAJ[s], 0.6), 28.4 + i * 0.1, 0.2)
# 29.0–35.15 renovated shop + queue: full bright groove in F major
put(boom(0.8), 29.88, 0.5)
groove(29.9, 33.4, F, FMAJ, [0, 2, 4, 5, 7, 5, 4, 2], bassline=(0, 0, 7, 5))
put(boom(1.0), 33.42, 0.6); put(clap(), 33.42, 0.5)
groove(33.6, 35.1, F, FMAJ, [4, None, 2, None, 0, None, 2, None], g=0.8, bassline=(0, 0, 7, 5))
# 35.15–40 message: stair-climb arpeggio, resolve in F
put(pad([F - 12, F - 5, F + 4, F + 7], 4.6, 0.3), 35.15)
for i in range(6): put(steel(F + FMAJ[i] + 12, 0.8), 35.6 + i * 0.42, 0.24)
put(boom(0.9), 37.87, 0.4)
t = 37.9
while t < 39.4:
    put(kick(), t, 0.35); put(shk(), t + e8, 0.35); t += b
for n in (F, F + 4, F + 7, F + 12): put(kalimba(n + 12, 2.0), 39.35, 0.2)

ir = rng.standard_normal(int(0.9 * SR)) * np.exp(-np.arange(int(0.9 * SR)) / SR * 6) * 0.03
y = mus + np.convolve(mus, ir)[:len(mus)]
y *= np.minimum(1, (T - np.arange(len(y)) / SR) / 0.8)
y = np.tanh(y * 0.9)
y = y / (np.abs(y).max() + 1e-9) * 0.7
st = np.stack([y, np.r_[y[int(0.011 * SR):], np.zeros(int(0.011 * SR))] * 0.9 + y * 0.1], 1)
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype(np.int16).tobytes())
print("ok", OUT)
