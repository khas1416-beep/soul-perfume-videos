"""Original score for «الألف» (40 s): a light gnawa-inspired groove, all synthesized (royalty free).
Guembri-style bass plucks (Karplus-Strong), krakeb metal clacks in a 6/8 swing, bendir frame drum,
oud-like plucked melody in D phrygian-dominant. Hook: drop + clack burst. Rain: drone + rain only.
Montage: groove returns brighter with claps. Twist: groove cuts, drone + heartbeat, hit on the reveal.
Message: warm D major pad and a rising pluck line that resolves."""
import numpy as np, wave, sys
SR = 48000; OUT = sys.argv[1]; T = 40.0
rng = np.random.default_rng(1000)
mus = np.zeros(int(T * SR))
def midi(n): return 440 * 2 ** ((n - 69) / 12)
def put(x, at, g=1.0):
    i = int(at * SR); j = min(len(mus), i + len(x))
    if 0 <= i < len(mus): mus[i:j] += x[:j - i] * g
def env(n, a, k):
    x = np.arange(n) / SR; return np.minimum(1, x / max(a, 1e-4)) * np.exp(-k * x)
def ks(f, d=1.2, damp=0.996, bright=0.5):
    """Karplus-Strong pluck"""
    n = int(d * SR); p = max(2, int(SR / f))
    buf = rng.uniform(-1, 1, p); buf = np.convolve(buf, np.ones(3) / 3, 'same') * (1 - bright) + buf * bright
    y = np.zeros(n); y[:p] = buf
    for i in range(p, n): y[i] = damp * 0.5 * (y[i - p] + y[i - p + 1])
    return y * np.minimum(1, (n - np.arange(n)) / (0.05 * SR))
_cache = {}
def pluck(n, d=1.0, damp=0.996, bright=0.5):
    k = (n, d, damp, bright)
    if k not in _cache: _cache[k] = ks(midi(n), d, damp, bright)
    return _cache[k]
def krakeb():
    n = rng.standard_normal(int(0.07 * SR)); n = np.diff(np.r_[0, np.diff(np.r_[0, n])])
    t = np.arange(len(n)) / SR
    ring = np.sin(2 * np.pi * 3100 * t) * 0.4 + np.sin(2 * np.pi * 4700 * t) * 0.25
    return (n * 0.25 + ring) * env(len(n), 0.0005, 55) * 0.5
def bendir(low=True):
    t = np.arange(int(0.4 * SR)) / SR
    if low:
        f = 70 + 60 * np.exp(-t * 30); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.001, 8)
    n = rng.standard_normal(len(t)); n = np.convolve(n, [1, -0.8], 'same')
    return (n * 0.4 + np.sin(2 * np.pi * 240 * t) * 0.5) * env(len(t), 0.001, 25)
def clap():
    n = rng.standard_normal(int(0.15 * SR)); n = np.convolve(n, [1, -0.5], 'same')
    e = sum(env(len(n), 0.0005, 60) * (np.arange(len(n)) >= int(k * SR)) for k in (0, 0.008, 0.016))
    return n * e * 0.25
def drone(fs, d, g=0.3):
    t = np.arange(int(d * SR)) / SR
    x = sum(np.sin(2 * np.pi * f * t * k + 0.3 * np.sin(2 * np.pi * 0.2 * t)) / k ** 1.4 for f in fs for k in (1, 2, 3, 4))
    return x / len(fs) * g * np.minimum(1, t / 0.6) * np.minimum(1, np.maximum(0, d - t) / 0.6)
def heart():
    t = np.arange(int(0.25 * SR)) / SR; f = 55 + 30 * np.exp(-t * 25)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.002, 14)
def boom():
    t = np.arange(int(1.2 * SR)) / SR; f = 40 + 120 * np.exp(-t * 18)
    return np.tanh(2 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * env(len(t), 0.001, 3.5)

BPM = 104; b = 60 / BPM; tri = b / 3
D = 50  # D3
SCALE = [0, 1, 4, 5, 7, 8, 10, 12]  # D phrygian dominant
BASS = [D - 12, D - 12, D - 9 + 1, D - 12, D - 7, D - 12, D - 11, D - 12]

def groove(t0, t1, heavy=False, claps=False, mel=None, gmul=1.0):
    t = t0; k = 0
    while t < t1 - 0.05:
        bar = k // 4; beat = k % 4
        # guembri bass: beat + swung pickup
        bn = BASS[(k // 2) % len(BASS)]
        put(pluck(bn, 0.7, 0.993, 0.3), t, 0.55 * gmul)
        if beat in (1, 3): put(pluck(bn + 12 if beat == 3 else bn + 7, 0.4, 0.99, 0.3), t + 2 * tri, 0.35 * gmul)
        # krakeb: triplet swing (1 . 3)
        put(krakeb(), t, 0.5 * gmul); put(krakeb(), t + 2 * tri, 0.38 * gmul)
        if heavy: put(krakeb(), t + tri, 0.22 * gmul)
        # bendir
        if beat == 0 or (heavy and beat == 2): put(bendir(True), t, 0.65 * gmul)
        if beat in (1, 3): put(bendir(False), t, 0.35 * gmul)
        if claps and beat in (1, 3): put(clap(), t, 0.6 * gmul)
        if mel is not None and beat in (0, 2):
            step = mel[(k // 2) % len(mel)]
            if step is not None: put(pluck(D + 12 + SCALE[step % 8] + 12 * (step // 8), 0.9, 0.995, 0.7), t + (tri if beat == 2 else 0), 0.22 * gmul)
        t += b; k += 1

# 0–2.55 hook: riser, drop, krakeb burst, question sting
r = np.arange(int(0.45 * SR)) / SR; put(rng.standard_normal(len(r)) * (r / 0.45) ** 2 * 0.12, 0.0)
put(boom(), 0.02, 0.9); put(pluck(D - 12, 1.4, 0.995, 0.4), 0.02, 0.8)
for i in range(9): put(krakeb(), 0.05 + i * 0.07, 0.5 * (1 - i / 10))
for i, s in enumerate([7, 5, 4, 1]): put(pluck(D + 12 + SCALE[s], 0.8, 0.995, 0.7), 1.25 + i * 0.12, 0.3)
put(bendir(True), 1.25, 0.6)
# 2.55–9.45 problem: light groove, playful melody
groove(2.55, 9.45, mel=[0, 2, 4, 3, 2, None, 1, 0])
put(boom(), 8.03, 0.5)  # "0 DH"
# 9.45–15.55 conflict: heavier groove, melody climbs
groove(9.45, 15.55, heavy=True, mel=[4, 5, 4, 2, 4, 6, 5, 4])
# 15.55–18.65 rain: drone + lone pluck
put(drone([midi(D - 12), midi(D - 5)], 3.2, 0.25), 15.5)
for i, s in enumerate([7, 5, 4, 2, 1, 0]): put(pluck(D + SCALE[s] + 12, 1.2, 0.996, 0.5), 15.7 + i * 0.45, 0.18)
put(boom(), 17.18, 0.4)  # lightning
# 18.65–25.3 montage + return: groove back brighter with claps
groove(18.65, 25.25, claps=True, mel=[0, 4, 5, 7, 5, 4, 2, 4])
# 25.3–30.6 twist: groove cuts, drone + heartbeat, hit
put(drone([midi(D - 12), midi(D - 11), midi(D - 5)], 5.4, 0.3), 25.25)
put(boom(), 25.32, 0.7)
for i in range(7): put(heart(), 25.9 + i * 0.68, 0.55); put(heart(), 26.1 + i * 0.68, 0.35)
put(boom(), 26.5, 0.6)
for i, s in enumerate([1, 0]): put(pluck(D + SCALE[s] + 12, 1.4, 0.996, 0.6), 29.3 + i * 0.3, 0.25)
# 30.6–34.2 soft groove (half time) as Adil turns
groove(30.6, 34.15, gmul=0.6, mel=[0, None, 2, None])
# 34.2–40 message: D major warmth, rising line, final resolve
put(drone([midi(D - 12), midi(D - 5), midi(D + 4 - 0)], 5.8, 0.3), 34.2)
for i, n in enumerate([D + 12, D + 16, D + 19, D + 24, D + 21, D + 24]):
    put(pluck(n, 1.4, 0.997, 0.6), 34.3 + i * 0.5, 0.24)
put(boom(), 35.5, 0.45)
for i in range(6): put(krakeb(), 35.52 + i * tri, 0.3)
for n in (D + 12, D + 16, D + 19, D + 24): put(pluck(n, 2.5, 0.998, 0.5), 38.6, 0.2)

# soft room reverb + master
ir = rng.standard_normal(int(0.9 * SR)) * np.exp(-np.arange(int(0.9 * SR)) / SR * 6) * 0.03
wet = np.convolve(mus, ir)[:len(mus)]
y = mus + wet
y *= np.minimum(1, (T - np.arange(len(y)) / SR) / 1.0)  # fade out
y = np.tanh(y * 0.9)
y = y / (np.abs(y).max() + 1e-9) * 0.7
st = np.stack([y, np.r_[y[int(0.011 * SR):], np.zeros(int(0.011 * SR))] * 0.9 + y * 0.1], 1)
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype(np.int16).tobytes())
print("ok", OUT)
