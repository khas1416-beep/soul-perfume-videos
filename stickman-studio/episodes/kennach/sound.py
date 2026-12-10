"""Original score for «الكناش» (40 s), synthesized from scratch (royalty free).
'Bakery chaabi-pop' in A (Hijaz colour) at 112 BPM in a 6/8 lilt: plucked oud (Karplus-Strong),
darbuka doum/tek, bendir frame-drum, kanun-like tremolo, a warm accordion-ish reed pad,
an empty music-box for the 'no' (bank + neighbours), oven-timer bells for the orders that
multiply (1 → 5 → 20), cheeky reed staccatos for the friends' laughter, a lonely night oud
for the single message, a big drum-roll + full A-major lift for the queue, and a soft
music-box + oud resolve for the message.
usage: python3 sound.py score.wav bell.wav"""
import numpy as np, wave, sys
SR = 48000; OUT = sys.argv[1]; BELL = sys.argv[2] if len(sys.argv) > 2 else None; T = 40.0
rng = np.random.default_rng(5150)
mus = np.zeros(int(T * SR))
def midi(n): return 440 * 2 ** ((n - 69) / 12)
def put(x, at, g=1.0):
    i = int(at * SR); j = min(len(mus), i + len(x))
    if 0 <= i < len(mus): mus[i:j] += x[:j - i] * g
def tt(d): return np.arange(int(d * SR)) / SR
def env(n, a, k):
    x = np.arange(n) / SR; return np.minimum(1, x / max(a, 1e-4)) * np.exp(-k * x)
def oud(n, d=0.6, bright=0.5):
    """Karplus-Strong plucked string"""
    f = midi(n); N = int(SR / f); L = int(d * SR)
    buf = rng.uniform(-1, 1, N) * (0.6 + 0.4 * bright); out = np.zeros(L)
    for i in range(L):
        out[i] = buf[i % N]
        buf[i % N] = 0.497 * (buf[i % N] + buf[(i + 1) % N])
    return out * 0.32 * np.minimum(1, np.maximum(0, d - np.arange(L) / SR) / 0.05)
def reed(notes, d, g=0.18, vib=5.5):
    t = tt(d); x = 0
    for n in notes:
        f = midi(n) * (1 + 0.004 * np.sin(2 * np.pi * vib * t))
        ph = 2 * np.pi * np.cumsum(f) / SR
        x = x + np.sin(ph) + 0.45 * np.sin(2 * ph) + 0.25 * np.sin(3 * ph) + 0.12 * np.sign(np.sin(ph))
    x = x / (len(notes) * 1.8)
    return x * g * np.minimum(1, t / 0.08) * np.minimum(1, np.maximum(0, d - t) / 0.15)
def mbox(n, d=1.2):
    t = tt(d); f = midi(n)
    x = np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * f * 3.01 * t) * np.exp(-t * 8)
    return x * env(len(t), 0.002, 3.2) * 0.18
def bell(n, d=1.2):
    t = tt(d); f = midi(n)
    x = sum(np.sin(2 * np.pi * f * r * t) * np.exp(-t * k) * a for r, k, a in [(1, 3, 1), (2.76, 6, 0.5), (5.4, 11, 0.25)])
    return x * env(len(t), 0.001, 1.0) * 0.16
def doum():
    t = tt(0.45); f = 70 + 90 * np.exp(-t * 25)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.001, 7) * 0.8
def tek(g=1.0):
    t = tt(0.08)
    return (np.sin(2 * np.pi * 820 * t) * 0.4 + rng.standard_normal(len(t)) * 0.5) * np.exp(-t * 70) * 0.28 * g
def bendir():
    t = tt(0.3)
    return (rng.standard_normal(len(t)) * 0.35 + np.sin(2 * np.pi * 110 * t) * 0.5) * np.exp(-t * 16) * 0.3
def boom(d=1.4):
    t = tt(d); f = 32 + 100 * np.exp(-t * 11)
    return np.tanh(2.0 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * env(len(t), 0.001, 2.4)
def riser(d):
    t = tt(d)
    return (rng.standard_normal(len(t)) * 0.06 + np.sin(2 * np.pi * np.cumsum(260 + 1400 * (t / d) ** 2) / SR) * 0.1) * (t / d) ** 2
def kanun(n, d):
    t = tt(d); f = midi(n)
    trem = 0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 14 * t))
    x = (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(4 * np.pi * f * t)) * trem
    return x * 0.09 * np.minimum(1, t / 0.02) * np.minimum(1, np.maximum(0, d - t) / 0.1)

BPM = 112; e = 60 / BPM / 2  # eighth note (6/8 feel: groups of 3 eighths)
A = 57  # A3
HIJ = [0, 1, 4, 5, 7, 8, 10, 12, 13, 16]  # A hijaz
MAJ = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16]

def drums(t0, t1, g=1.0, sparse=False):
    t = t0; k = 0
    while t < t1 - 0.05:
        st = k % 6
        if st == 0: put(doum(), t, 0.55 * g)
        if st == 3 and not sparse: put(doum(), t, 0.35 * g)
        if st in (2, 5): put(tek(), t, 0.8 * g)
        if st in (1, 4) and not sparse: put(tek(0.5), t, 0.5 * g)
        t += e; k += 1
def oudline(t0, t1, root, pat, g=1.0, scale=HIJ):
    t = t0; k = 0
    while t < t1 - 0.05:
        m = pat[k % len(pat)]
        if m is not None: put(oud(root + scale[m % len(scale)], 0.5), t, g)
        t += e; k += 1

# 0–2.95 hook: boom, falling coin-like oud run, question sting
put(boom(), 0.0, 0.9)
for i, s in enumerate([9, 8, 7, 6, 5, 4, 3, 2, 1, 0]): put(oud(A + 12 + HIJ[s], 0.35, 1.0), 0.06 + i * 0.1, 1.2)
put(reed([A, A + 1, A + 4], 1.2, 0.22), 1.55)
put(boom(0.7), 1.6, 0.4); put(riser(0.8), 2.15, 0.25)
# 2.95–6.6 the dream: kanun shimmer + gentle drums, then a heavy 'price' chord at 5.28
put(reed([A, A + 4, A + 7], 2.3, 0.12), 2.95)
for i, s in enumerate([0, 2, 4, 5, 4, 2, 4, 6]): put(kanun(A + 12 + MAJ[s], 0.27), 3.0 + i * 0.28, 1.0)
drums(2.95, 5.25, 0.6, sparse=True)
put(boom(1.1), 5.28, 0.7); put(reed([A - 12, A - 11, A - 5], 1.3, 0.22), 5.3)
# 6.6–10.6 bank + neighbours: hollow music box, slow and empty
for i, n in enumerate([A + 24, A + 20, A + 17, A + 13, A + 12]): put(mbox(n, 1.0), 6.7 + i * 0.4, 1.0)
put(boom(0.9), 7.4, 0.5)
put(reed([A - 2, A + 1, A + 5], 2.3, 0.12), 8.27)
for i, n in enumerate([A + 13, A + 12, A + 8, A + 7]): put(oud(n, 0.7), 8.4 + i * 0.5, 0.8)
# 10.6–15 kitchen night: groove starts — oud ostinato + darbuka, camera-click sting
drums(10.7, 15.0, 0.75)
oudline(10.7, 15.0, A - 12, [0, None, 4, 0, None, 2, 0, None, 4, 5, 4, 2], 0.85)
put(reed([A, A + 4, A + 7], 2.0, 0.1), 10.8); put(reed([A + 2, A + 5, A + 9], 2.0, 0.1), 12.9)
put(riser(0.5), 13.0, 0.25)
# 15–18.8 the rule + orders: brighter groove, kanun runs, bells mark 1 → 5 → 20
drums(15.0, 18.85, 0.9)
oudline(15.0, 18.85, A - 12, [0, None, 4, 7, 4, None], 0.9, MAJ)
for i, s in enumerate([0, 2, 4, 7, 9, 7, 4, 2]): put(kanun(A + 12 + MAJ[s], 0.22), 15.1 + i * 0.24, 0.9)
for i in range(1): put(bell(A + 24), 17.2, 1.0)
for i in range(5): put(bell(A + 26 + i, 0.6), 17.75 + i * 0.07, 0.7)
for i in range(12): put(bell(A + 28 + (i % 5), 0.5), 18.3 + i * 0.04, 0.45)
# 18.9–20.85 notebook: pen-scratch rhythm on bendir + oud motif
for i in range(8): put(bendir(), 18.95 + i * e * 1.5, 0.6)
for i, s in enumerate([0, 4, 2, 5, 4, 0]): put(oud(A + MAJ[s], 0.5), 19.0 + i * 0.3, 0.9)
# 20.95–23.5 friends laugh: cheeky reed staccatos (falling 'ha-ha-ha')
drums(20.95, 23.5, 0.6, sparse=True)
for i, n in enumerate([A + 19, A + 16, A + 19, A + 16, A + 12, A + 13, A + 12]): put(reed([n], 0.14, 0.32, 9), 21.0 + i * 0.18, 1.0)
for i, n in enumerate([A + 7, A + 8, A + 7, A + 5]): put(oud(n, 0.5), 22.4 + i * 0.25, 0.8)
# 23.6–28.5 small shop + the night message: calm, lonely oud + soft pad, a single 'send' bell
put(reed([A, A + 4, A + 9], 2.3, 0.1), 23.6)
oudline(23.6, 25.9, A - 12, [0, None, None, 4, None, None], 0.7, MAJ)
put(reed([A - 3, A + 1, A + 4], 2.5, 0.12), 26.0)
for i, s in enumerate([4, 2, 1, 0, 1, 2]): put(oud(A + HIJ[s], 0.8), 26.1 + i * 0.38, 0.75)
put(bell(A + 31, 1.5), 27.9, 0.9)
put(riser(1.0), 28.0, 0.25)
# 28.6–32.4 the morning reveal: drum roll as the shutter rises, full lift on the queue
for i in range(int(1.6 / 0.06)): put(tek(0.4 + 0.6 * i / 26), 28.65 + i * 0.06, 0.8)
put(boom(1.4), 30.25, 0.9)
drums(30.25, 32.5, 1.0)
put(reed([A, A + 4, A + 7, A + 12], 2.2, 0.24), 30.25)
oudline(30.25, 32.5, A, [0, 2, 4, 7, 4, 2], 0.9, MAJ)
for i, s in enumerate([7, 9, 11, 12]): put(kanun(A + 12 + MAJ[s % 10], 0.3), 30.3 + i * 0.3, 1.0)
# 32.4–40 message: music box + oud, gentle bendir, resolve in A major
put(reed([A - 5, A - 1, A + 2], 2.6, 0.12), 32.6)
for i, s in enumerate([4, 2, 0, 2, 4, 4, 4, 2, 2, 4]): put(mbox(A + 24 + MAJ[s], 0.9), 32.7 + i * 0.27, 1.0)
put(boom(0.9), 35.27, 0.45); put(reed([A, A + 4, A + 7, A + 11], 3.0, 0.16), 35.3)
for i in range(6): put(bendir(), 36.6 + i * e * 3, 0.5)
for i, s in enumerate([0, 2, 4, 7]): put(oud(A + MAJ[s], 0.8), 36.65 + i * 0.25, 0.8)
for n in (A - 12, A, A + 7, A + 12, A + 16): put(oud(n, 1.6), 38.4, 0.7)
put(mbox(A + 36, 1.4), 38.45, 1.0)

ir = rng.standard_normal(int(0.9 * SR)) * np.exp(-np.arange(int(0.9 * SR)) / SR * 5) * 0.03
y = mus + np.convolve(mus, ir)[:len(mus)]
y *= np.minimum(1, (T - np.arange(len(y)) / SR) / 0.8)
y = np.tanh(y * 0.9)
y = y / (np.abs(y).max() + 1e-9) * 0.7
st = np.stack([y, np.r_[y[int(0.013 * SR):], np.zeros(int(0.013 * SR))] * 0.9 + y * 0.1], 1)
def save(path, arr):
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((arr * 32767).astype(np.int16).tobytes())
save(OUT, st)
if BELL:  # a phone 'new order' notification: two quick bright bells
    b = np.zeros(int(0.5 * SR))
    for k, n in enumerate([88, 93]):
        x = bell(n, 0.35) * 4; i = int(k * 0.09 * SR); b[i:i + len(x)] += x[:len(b) - i]
    b = b / np.abs(b).max() * 0.6
    save(BELL, np.stack([b, b], 1))
print("ok", OUT)
