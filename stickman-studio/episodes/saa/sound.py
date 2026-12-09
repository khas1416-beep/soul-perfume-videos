"""Original score for «الساعة» (40 s): a 'clockwork' score built from scratch (royalty free).
A ticking woodblock is the metronome of the whole film. Music-box celesta + plucked 'qanun-like' strings
in A minor (hijaz colour: Bb and C#) over a low cello drone and a soft darbuka.
Hook: alarm-bell hit + cash shimmer. Night: the tick slows and echoes. The offer: dark hijaz pulse.
Twist: everything stops (silence + one heartbeat), then a big hit. Phone call home: the key lifts to
A major, warm strings. Message: the music box plays the theme slowly and resolves."""
import numpy as np, wave, sys
SR = 48000; OUT = sys.argv[1]; T = 40.0
rng = np.random.default_rng(1212)
mus = np.zeros(int(T * SR))
def midi(n): return 440 * 2 ** ((n - 69) / 12)
def put(x, at, g=1.0):
    i = int(at * SR); j = min(len(mus), i + len(x))
    if 0 <= i < len(mus): mus[i:j] += x[:j - i] * g
def env(n, a, k):
    x = np.arange(n) / SR; return np.minimum(1, x / max(a, 1e-4)) * np.exp(-k * x)
def tt(d): return np.arange(int(d * SR)) / SR
def celesta(n, d=1.2):
    t = tt(d); f = midi(n)
    x = np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 4.0 * t) * np.exp(-t * 18) + 0.2 * np.sin(2 * np.pi * f * 7.1 * t) * np.exp(-t * 30)
    return x * env(len(t), 0.002, 3.2) * 0.6
def pluck(n, d=0.7):
    t = tt(d); f = midi(n)
    x = sum((0.8 ** k) * np.sin(2 * np.pi * f * (k + 1) * t) * np.exp(-t * (5 + 4 * k)) for k in range(6))
    return x * env(len(t), 0.002, 2) * 0.5
def cello(n, d, g=0.3):
    t = tt(d); f = midi(n); vib = 1 + 0.004 * np.sin(2 * np.pi * 5 * t)
    ph = 2 * np.pi * np.cumsum(f * vib) / SR
    x = np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.25 * np.sin(3 * ph)
    return x * g * np.minimum(1, t / 0.3) * np.minimum(1, np.maximum(0, d - t) / 0.4)
def tick(hi=True):
    t = tt(0.05); f = 2400 if hi else 1700
    return np.sin(2 * np.pi * f * t) * np.exp(-t * 160) * 0.5
def doum():
    t = tt(0.4); f = 70 + 90 * np.exp(-t * 25)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.002, 9)
def tek():
    n = rng.standard_normal(int(0.07 * SR)); t = np.arange(len(n)) / SR
    return (np.diff(np.r_[0, n]) * 0.5 + np.sin(2 * np.pi * 900 * t)) * np.exp(-t * 70) * 0.25
def bell(n, d=2.0):
    t = tt(d); f = midi(n)
    x = sum(a * np.sin(2 * np.pi * f * m * t) * np.exp(-t * k) for a, m, k in ((1, 1, 1.5), (0.6, 2.76, 3), (0.4, 5.4, 6), (0.25, 8.9, 9)))
    return x * env(len(t), 0.001, 0.5) * 0.4
def boom(d=1.4):
    t = tt(d); f = 34 + 130 * np.exp(-t * 14)
    return np.tanh(2.2 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * env(len(t), 0.001, 2.8)
def shimmer(d=1.0):
    t = tt(d); x = sum(np.sin(2 * np.pi * (3000 + 500 * i) * t + i) for i in range(6)) / 6
    return x * env(len(t), 0.01, 3) * 0.15
def heart():
    return np.r_[doum() * 0.9, np.zeros(int(0.12 * SR)), doum() * 0.6]
def pad(notes, d, g=0.25):
    t = tt(d)
    x = sum(np.sin(2 * np.pi * midi(n) * (1 + s) * t) for n in notes for s in (-0.004, 0, 0.004))
    return x / (len(notes) * 3) * g * np.minimum(1, t / 0.5) * np.minimum(1, np.maximum(0, d - t) / 0.5)
def riser(d):
    t = tt(d)
    return (rng.standard_normal(len(t)) * 0.1 + np.sin(2 * np.pi * np.cumsum(200 + 1400 * (t / d) ** 2) / SR) * 0.12) * (t / d) ** 2

BPM = 96; b = 60 / BPM
A = 57  # A3
HIJAZ = [0, 1, 4, 5, 7, 8, 10, 12, 13, 16]   # A hijaz: A Bb C# D E F G A
MAJ = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21]
THEME = [4, 3, 2, 1, 2, None, 4, 5]

def ticks(t0, t1, step=b, g=0.6):
    t = t0; k = 0
    while t < t1 - 0.02:
        put(tick(k % 2 == 0), t, g); t += step; k += 1
def groove(t0, t1, root, scale, mel, drum=True, g=1.0, inst=pluck):
    t = t0; k = 0
    while t < t1 - 0.05:
        if drum:
            if k % 4 == 0: put(doum(), t, 0.55 * g)
            if k % 4 == 2: put(doum(), t + b * 0.5, 0.35 * g)
            put(tek(), t + b * 0.5, 0.5 * g)
            if k % 2: put(tek(), t, 0.35 * g)
        m = mel[k % len(mel)]
        if m is not None: put(inst(root + 12 + scale[m]), t, 0.22 * g)
        t += b; k += 1

# 0–3 hook: alarm bell + boom + coins shimmer, fast ticking
put(boom(), 0.0, 0.85); put(bell(A + 24, 2.4), 0.0, 0.5); put(shimmer(1.4), 0.05, 0.9)
ticks(0.1, 1.9, b / 4, 0.45)
put(boom(0.9), 1.95, 0.6); put(bell(A + 25, 1.6), 1.95, 0.35); put(shimmer(1.0), 1.95, 0.8)
# 3–8.35 lazy groove: celesta theme, laid-back
cello_root = A - 24
put(cello(cello_root, 5.3, 0.18), 3.0)
groove(3.0, 8.3, A, HIJAZ, THEME, drum=True, g=0.75, inst=celesta)
ticks(3.0, 8.3, b, 0.3)
# 8.35–11.3 night: ticks slow down with an echo, soft pad
put(pad([A - 12, A - 9, A - 5], 3.0, 0.22), 8.35)
for i, dt in enumerate([0.55, 0.6, 0.66, 0.73, 0.8]):
    at = 8.4 + sum([0.55, 0.6, 0.66, 0.73, 0.8][:i]); put(tick(i % 2 == 0), at, 0.5); put(tick(i % 2 == 0), at + 0.18, 0.18)
for i, s in enumerate([4, 2, 1, 0]): put(celesta(A + 12 + HIJAZ[s], 1.0), 8.6 + i * 0.7, 0.16)
# 11.3–13 stuck: one repeated note, like a stuck clock
for i in range(6): put(pluck(A + 12, 0.3), 11.35 + i * 0.27, 0.18)
put(pad([A - 12, A - 11, A - 5], 1.7, 0.2), 11.3)
# 13–16.3 watch shop: ticking ensemble, warm plucks
ticks(13.0, 16.3, b / 2, 0.28)
put(cello(A - 24, 3.3, 0.18), 13.0)
groove(13.05, 16.3, A, HIJAZ, [0, 2, 4, None, 5, 4, 2, None], drum=False, g=0.8)
# 16.3–20.5 the offer: dark hijaz pulse, low cello, darbuka
put(cello(A - 24 + 1, 4.2, 0.22), 16.3)
groove(16.3, 20.4, A - 12, HIJAZ, [0, 1, None, 1, 0, None, 4, 1], drum=True, g=0.85)
put(shimmer(1.2), 17.67, 0.8); put(boom(1.0), 18.95, 0.45)
# 20.5–24.15 laugh then silence beat
groove(20.5, 23.3, A, HIJAZ, [4, 5, 4, 2, 4, 5, 7, None], drum=True, g=0.8)
put(riser(0.8), 23.35, 0.25)
ticks(23.4, 24.15, b, 0.55)
put(heart(), 23.6, 0.7)
# 24.15–29.05 twist: big hit, heartbeats, phone counter
put(boom(1.5), 24.15, 0.8); put(bell(A + 12, 2.5), 24.15, 0.25)
for k in range(5): put(heart(), 24.9 + k * 0.85, 0.5)
put(pad([A - 12, A - 11, A - 8], 4.8, 0.22), 24.2)
put(boom(1.0), 25.85, 0.5); put(boom(1.2), 27.45, 0.6)
# 29.05–32.5 hourglass: slow descending celesta, sand pulse
for i, s in enumerate([9, 8, 7, 6, 5, 4, 3, 2]): put(celesta(A + HIJAZ[s] + 12, 0.9), 29.1 + i * 0.42, 0.15)
put(cello(A - 24, 3.4, 0.2), 29.05)
ticks(29.05, 32.45, b, 0.3)
# 32.5–35.9 the call home: key lifts to A major, warm groove
put(riser(0.6), 32.0, 0.3)
put(pad([A - 12, A - 8, A - 5, A], 3.4, 0.26), 32.5)
groove(32.5, 35.85, A, MAJ, [0, 2, 3, 4, 3, 2, 4, 5], drum=True, g=0.8)
put(bell(A + 28, 1.5), 34.75, 0.25)
# 35.9–40 message: music-box theme in major, slow, resolve
put(pad([A - 12, A - 5, A + 4, A + 7], 4.1, 0.3), 35.9)
for i, s in enumerate([4, 3, 2, 1, 2, 3, 4]): put(celesta(A + 12 + MAJ[s], 1.4), 36.0 + i * 0.45, 0.2)
ticks(36.0, 39.0, b, 0.25)
put(boom(0.9), 37.58, 0.35)
for n in (A, A + 4, A + 7, A + 12): put(celesta(n + 12, 2.2), 39.0, 0.18)

ir = rng.standard_normal(int(1.0 * SR)) * np.exp(-np.arange(int(1.0 * SR)) / SR * 5) * 0.03
y = mus + np.convolve(mus, ir)[:len(mus)]
y *= np.minimum(1, (T - np.arange(len(y)) / SR) / 0.8)
y = np.tanh(y * 0.9)
y = y / (np.abs(y).max() + 1e-9) * 0.7
st = np.stack([y, np.r_[y[int(0.012 * SR):], np.zeros(int(0.012 * SR))] * 0.9 + y * 0.1], 1)
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype(np.int16).tobytes())
print("ok", OUT)
