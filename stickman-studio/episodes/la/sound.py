"""Original score for «لا» (40 s): an 'office funk' built from scratch (royalty free).
FM marimba plucks in A minor, a filtered saw bass, synthetic kick/snare, clock-tick hats.
Night: ticking clock + cold pad. Meeting: tension pulse. Heart: heartbeat + riser into the reveal hit.
Stamps: three stomps. "No": silence, then a huge hit. Message: warm C major pad and a rising marimba line."""
import numpy as np, wave, sys
SR = 48000; OUT = sys.argv[1]; T = 40.0
rng = np.random.default_rng(404)
mus = np.zeros(int(T * SR))
def midi(n): return 440 * 2 ** ((n - 69) / 12)
def put(x, at, g=1.0):
    i = int(at * SR); j = min(len(mus), i + len(x))
    if 0 <= i < len(mus): mus[i:j] += x[:j - i] * g
def env(n, a, k):
    x = np.arange(n) / SR; return np.minimum(1, x / max(a, 1e-4)) * np.exp(-k * x)
def marimba(n, d=0.7, bright=1.0):
    t = np.arange(int(d * SR)) / SR; f = midi(n)
    mod = np.sin(2 * np.pi * f * 4 * t) * 2.2 * bright * np.exp(-t * 18)
    return (np.sin(2 * np.pi * f * t + mod) + 0.25 * np.sin(2 * np.pi * f * 3.9 * t) * np.exp(-t * 30)) * env(len(t), 0.002, 6)
def saw_bass(n, d=0.35):
    t = np.arange(int(d * SR)) / SR; f = midi(n)
    x = 2 * ((t * f) % 1) - 1
    k = int(SR / (200 + 1400 * np.exp(-6))) or 1
    x = np.convolve(x, np.ones(18) / 18, 'same')
    return np.tanh(x * 1.6) * env(len(t), 0.004, 5)
def kick():
    t = np.arange(int(0.35 * SR)) / SR; f = 45 + 110 * np.exp(-t * 35)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.001, 9)
def snare():
    t = np.arange(int(0.22 * SR)) / SR; n = rng.standard_normal(len(t))
    return (n * 0.6 + np.sin(2 * np.pi * 190 * t) * 0.5) * env(len(t), 0.001, 22)
def tick(g=1.0):
    n = rng.standard_normal(int(0.03 * SR)); n = np.diff(np.r_[0, n])
    t = np.arange(len(n)) / SR
    return (n * 0.3 + np.sin(2 * np.pi * 5200 * t) * 0.5) * env(len(n), 0.0003, 120) * g
def shaker():
    n = rng.standard_normal(int(0.08 * SR)); n = np.diff(np.r_[0, n])
    return n * env(len(n), 0.01, 50) * 0.25
def pad(notes, d, g=0.3, det=0.004):
    t = np.arange(int(d * SR)) / SR
    x = sum(np.sin(2 * np.pi * midi(n) * (1 + s) * t) for n in notes for s in (-det, 0, det))
    x += 0.3 * sum(np.sin(2 * np.pi * midi(n) * 2 * t) for n in notes)
    return x / (len(notes) * 3) * g * np.minimum(1, t / 0.5) * np.minimum(1, np.maximum(0, d - t) / 0.5)
def heart():
    t = np.arange(int(0.25 * SR)) / SR; f = 55 + 30 * np.exp(-t * 25)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.002, 14)
def boom(d=1.4):
    t = np.arange(int(d * SR)) / SR; f = 38 + 130 * np.exp(-t * 16)
    return np.tanh(2.2 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * env(len(t), 0.001, 3)
def riser(d):
    t = np.arange(int(d * SR)) / SR
    n = rng.standard_normal(len(t)) * (t / d) ** 2 * 0.15
    s = np.sin(2 * np.pi * np.cumsum(200 + 900 * (t / d) ** 2) / SR) * (t / d) ** 2 * 0.15
    return n + s

BPM = 100; b = 60 / BPM; e8 = b / 2
A = 57  # A3
PENT = [0, 3, 5, 7, 10, 12, 15, 17]
BASSL = [A - 12, A - 12, A - 9, A - 7, A - 12, A - 12, A - 5, A - 7]

def groove(t0, t1, mel=None, drums=True, shake=False, g=1.0, bass=True):
    t = t0; k = 0
    while t < t1 - 0.05:
        beat = k % 4
        if drums:
            if beat in (0, 2): put(kick(), t, 0.7 * g)
            if beat in (1, 3): put(snare(), t, 0.3 * g)
        put(tick(), t, 0.25 * g); put(tick(), t + e8, 0.15 * g)
        if shake: put(shaker(), t + e8, 0.6 * g)
        if bass:
            bn = BASSL[k % len(BASSL)]
            put(saw_bass(bn, 0.3), t, 0.3 * g)
            if beat == 3: put(saw_bass(bn + 12, 0.15), t + e8, 0.2 * g)
        if mel is not None:
            st = mel[k % len(mel)]
            if st is not None: put(marimba(A + 12 + PENT[st % 8]), t + (e8 if k % 3 == 2 else 0), 0.22 * g)
        t += b; k += 1

# 0–2.85 hook: hit + paper chaos + stop
put(boom(), 0.0, 0.9); put(riser(0.2), 0.0, 0.5)
for i in range(10): put(marimba(A + 12 + PENT[(i * 3) % 8], 0.3), 0.05 + i * 0.12, 0.2)
put(boom(0.8), 1.52, 0.5); put(snare(), 1.52, 0.5)
for i, s in enumerate([7, 5, 4, 2]): put(marimba(A + 12 + PENT[s], 0.5), 1.65 + i * 0.25, 0.25)
# 2.85–8.75 bouncy office groove
groove(2.85, 8.75, mel=[0, 2, 4, None, 3, 2, 0, None])
put(kick(), 4.1, 0.6)
# 8.75–11.35 night: cold pad + clock ticks, lonely marimba
put(pad([A - 12, A - 5, A + 3], 2.7, 0.3), 8.7)
for i in range(10): put(tick(1.3), 8.85 + i * 0.25, 0.5)
for i, s in enumerate([4, 3, 2, 0]): put(marimba(A + PENT[s] + 12, 0.9, 0.5), 9.0 + i * 0.6, 0.18)
# 11.35–14.3 cafe: groove with shaker, playful
groove(11.35, 14.3, mel=[4, 5, 4, 2, 5, 6, 5, 4], shake=True)
# 14.3–17.25 meeting: tension pulse (bass eighths, no melody)
t = 14.3
while t < 17.2:
    put(saw_bass(A - 12, 0.18), t, 0.28); put(tick(), t, 0.2); t += e8
put(pad([A - 12, A - 11, A - 5], 2.95, 0.2), 14.3)
put(boom(0.9), 15.98, 0.45)
for i, s in enumerate([5, 6, 7]): put(marimba(A + 12 + PENT[s], 0.6), 15.98 + i * 0.12, 0.22)
# 17.25–20.45 heartbeat + rising hope
for i in range(5): put(heart(), 17.3 + i * 0.625, 0.6); put(heart(), 17.5 + i * 0.625, 0.4)
put(pad([A - 12, A - 8, A - 5], 3.2, 0.22), 17.25)
for i, s in enumerate([0, 2, 3, 4, 5, 7]): put(marimba(A + 12 + PENT[s], 0.6), 18.6 + i * 0.28, 0.18)
# 20.45–23.05 riser into the reveal, hit, dissonant low
put(riser(1.65), 20.47, 0.9)
put(boom(1.8), 22.12, 1.0); put(pad([A - 24, A - 23, A - 18], 1.0, 0.35), 22.12)
put(boom(0.8), 22.6, 0.55)
# 23.05–26.4 stamps: dark pulse + three stomps
t = 23.05
while t < 24.85:
    put(kick(), t, 0.5); put(tick(), t + e8, 0.2); t += b
for i in range(3): put(boom(0.6), 24.9 + i * 0.22, 0.5); put(snare(), 24.9 + i * 0.22, 0.35)
put(pad([A - 12, A - 9, A - 6], 1.5, 0.25), 25.4)
# 26.4–29.1 morning: soft marimba, no drums
groove(26.4, 29.05, mel=[0, None, 2, None, 4, None, 2, None], drums=False, g=0.7, bass=False)
put(pad([A - 12, A - 5, A + 0], 2.6, 0.18), 26.4)
# 29.1–30.72 build: ticking accelerando, then silence
ts = 29.1; step = 0.25
while ts < 30.45:
    put(tick(1.4), ts, 0.5); ts += step; step = max(0.07, step * 0.85)
put(riser(1.0), 29.5, 0.5)
# 30.72 "لا": massive hit
put(boom(2.0), 30.72, 1.1); put(snare(), 30.72, 0.7); put(kick(), 30.72, 0.9)
for n in (A - 12, A - 5, A + 0, A + 3): put(marimba(n + 12, 1.2), 30.74, 0.18)
# 31.3–35.95 lesson: pad + pulsing "yes" plucks, opening up at 34.9
put(pad([A - 12, A - 5, A + 3], 3.7, 0.25), 31.25)
for i in range(14): put(marimba(A + 12 + PENT[(i * 2) % 5], 0.35), 31.5 + i * 0.17, 0.13)
put(riser(0.9), 34.0, 0.4)
put(pad([48, 55, 64], 1.2, 0.28), 34.9)
# 35.95–40 message: warm C major, rising line, resolve
C = 60
put(pad([C - 12, C - 5, C + 4, C + 7], 4.0, 0.32), 35.95)
for i, n in enumerate([C, C + 4, C + 7, C + 12, C + 11, C + 12, C + 16]): put(marimba(n + 12, 1.0), 36.0 + i * 0.32, 0.22)
put(boom(1.0), 37.05, 0.45)
t = 36.0
while t < 38.3:
    put(kick(), t, 0.4); put(tick(), t + e8, 0.18); t += b
for n in (C, C + 4, C + 7, C + 12): put(marimba(n + 12, 2.0, 0.6), 38.4, 0.2)

ir = rng.standard_normal(int(0.8 * SR)) * np.exp(-np.arange(int(0.8 * SR)) / SR * 7) * 0.03
y = mus + np.convolve(mus, ir)[:len(mus)]
y *= np.minimum(1, (T - np.arange(len(y)) / SR) / 1.0)
y = np.tanh(y * 0.9)
y = y / (np.abs(y).max() + 1e-9) * 0.7
st = np.stack([y, np.r_[y[int(0.012 * SR):], np.zeros(int(0.012 * SR))] * 0.9 + y * 0.1], 1)
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype(np.int16).tobytes())
print("ok", OUT)
