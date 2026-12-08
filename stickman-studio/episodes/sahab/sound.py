"""Original score for «الصاحب» (30 s): plucked-string (Karplus-Strong) groove in D minor,
handclap/darbuka pattern, empty lonely pad in the conflict, warm major lift at the twist."""
import numpy as np, wave, sys, os
SR = 48000; OUT = sys.argv[1]; T = 30.0
rng = np.random.default_rng(23)
def midi(n): return 440 * 2 ** ((n - 69) / 12)
def env(n, a, k):
    x = np.arange(n) / SR; return np.minimum(1, x / max(a, 1e-4)) * np.exp(-k * x)
def pluck(f, d=1.4, bright=0.5):
    n = int(d * SR); p = max(2, int(SR / f)); buf = rng.uniform(-1, 1, p)
    out = np.empty(n)
    for i in range(n):
        out[i] = buf[i % p]
        buf[i % p] = 0.996 * (bright * buf[i % p] + (1 - bright) * buf[(i + 1) % p]) if True else 0
    return out * env(n, 0.002, 1.2)
def pad(f, d):
    t = np.arange(int(d * SR)) / SR
    x = sum(np.sin(2 * np.pi * f * k * t + k) / k for k in (1, 2, 3)) * (1 + 0.3 * np.sin(2 * np.pi * 0.3 * t))
    return x * np.minimum(1, t / 0.8) * np.minimum(1, (d - t) / 0.8)
def doum():
    d = 0.35; t = np.arange(int(d * SR)) / SR; f = 90 * np.exp(-t * 9) + 55
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.001, 9)
def tak():
    d = 0.08; n = rng.standard_normal(int(d * SR)); return np.diff(np.r_[0, n]) * env(len(n), 0.0005, 45) * 0.5
def clap():
    d = 0.15; n = rng.standard_normal(int(d * SR)); e = env(len(n), 0.001, 25)
    return n * e * 0.35
mus = np.zeros(int(T * SR))
def put(x, at, g=1.0):
    i = int(at * SR); j = min(len(mus), i + len(x));
    if i < len(mus): mus[i:j] += x[:j - i] * g
BPM = 96; b = 60 / BPM
# hook: bright arpeggio + doum hits, then everything drops out at 1.8 (friends vanish)
for i, n in enumerate([62, 65, 69, 74, 69, 65]): put(pluck(midi(n)), i * b / 2, 0.35)
put(doum(), 0.0, 0.8); put(doum(), b, 0.6)
put(pad(midi(50), 1.4), 1.8, 0.10)
# problem: groove (Dm - C - Bb - A)
prog = [[50, 57, 62, 65], [48, 55, 60, 64], [46, 53, 58, 62], [45, 52, 57, 61]]
t = 3.1; k = 0
while t < 9.9:
    ch = prog[k % 4]
    for s in range(8):
        n = ch[[0, 2, 1, 3, 2, 1, 3, 2][s]]
        put(pluck(midi(n), 1.0, 0.55), t + s * b / 2, 0.22)
    put(pluck(midi(ch[0] - 12), 1.8, 0.4), t, 0.35)
    for s in range(4):
        put(doum() if s in (0, 2) else tak(), t + s * b, 0.55)
        put(tak(), t + s * b + b / 2, 0.25)
        if s in (1, 3): put(clap(), t + s * b, 0.5)
    t += 4 * b; k += 1
# conflict: lonely pad + slow plucks
for a, n in [(9.9, 50), (12.9, 46), (16.4, 45)]:
    put(pad(midi(n), 3.6), a, 0.11); put(pad(midi(n + 7), 3.6), a, 0.06)
for i in range(9): put(pluck(midi([62, 65, 61][i % 3]), 1.6, 0.6), 10.2 + i * 1.05, 0.14)
# twist: warm lift (F - C - Bb - F)
warm = [[53, 60, 65, 69], [48, 55, 64, 67], [46, 53, 62, 65], [53, 57, 60, 65]]
t = 19.5; k = 0
while t < 29.8:
    ch = warm[k % 4]
    put(pad(midi(ch[0]), 4 * b + 0.3), t, 0.07)
    for s in range(8):
        put(pluck(midi(ch[[1, 2, 3, 2, 1, 2, 3, 2][s]]), 1.2, 0.5), t + s * b / 2, 0.18 if t < 26.7 else 0.13)
    if t > 22.8 and t < 26.6:
        for s in range(4): put(doum() if s % 2 == 0 else tak(), t + s * b, 0.4)
    t += 4 * b; k += 1
mus /= np.abs(mus).max() + 1e-9
fade = np.ones_like(mus); n = int(1.2 * SR); fade[-n:] = np.linspace(1, 0, n)
x = mus * 0.8 * fade
with wave.open(os.path.join(OUT, "score.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
print("ok")
