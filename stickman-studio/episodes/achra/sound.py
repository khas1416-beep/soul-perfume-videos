"""Original score for «عشرة ثواني» (40 s), synthesized from scratch (royalty free).
'Garage groove → anger → regret' in D minor at 96 BPM: a gnawa-ish plucked guembri bass
(Karplus-Strong, low), metal 'anvil' clanks + qraqeb-style shakers for the workshop groove,
a ticking stopwatch that speeds up through the anger, a low detuned saw drone + heartbeat
under the shouting, a hollow organ pad for the unanswered calls, rain noise + soft FM
electric piano for the empty week, a music-box line for the drawer, a warm sepia pad for
the flashback, a sub boom + descending brass for «بسمية سعيد», and a calm D-major resolve
with ten soft ticks for the count-to-ten message.
usage: python3 sound.py score.wav tick.wav"""
import numpy as np, wave, sys
SR = 48000; OUT = sys.argv[1]; TICK = sys.argv[2] if len(sys.argv) > 2 else None; T = 40.0
rng = np.random.default_rng(1010)
mus = np.zeros(int(T * SR))
def midi(n): return 440 * 2 ** ((n - 69) / 12)
def put(x, at, g=1.0, buf=None):
    b = mus if buf is None else buf
    i = int(at * SR); j = min(len(b), i + len(x))
    if 0 <= i < len(b): b[i:j] += x[:j - i] * g
def tt(d): return np.arange(int(d * SR)) / SR
def env(n, a, k):
    x = np.arange(n) / SR; return np.minimum(1, x / max(a, 1e-4)) * np.exp(-k * x)
def fade(x, a=0.05, r=0.2):
    n = len(x); t = np.arange(n) / SR; d = n / SR
    return x * np.minimum(1, t / a) * np.minimum(1, np.maximum(0, d - t) / r)
def ks(n, d=0.7, damp=0.496, bright=0.6):
    f = midi(n); N = max(2, int(SR / f)); L = int(d * SR)
    buf = rng.uniform(-1, 1, N) * bright; out = np.zeros(L)
    for i in range(L):
        out[i] = buf[i % N]; buf[i % N] = damp * (buf[i % N] + buf[(i + 1) % N])
    return fade(out, 0.002, 0.06) * 0.5
def guembri(n, d=0.45):
    x = ks(n, d, 0.499, 0.9)
    t = tt(len(x) / SR)
    return np.tanh(x * 2.2) * 0.5 + np.sin(2 * np.pi * midi(n) * t) * env(len(t), 0.003, 6) * 0.25
def anvil(g=1.0):
    t = tt(0.35)
    x = sum(np.sin(2 * np.pi * f * t) * a for f, a in [(1180, 1), (2710, 0.6), (4130, 0.35), (5600, 0.2)])
    return x * env(len(t), 0.0005, 14) * 0.09 * g
def qraqeb(g=1.0):
    t = tt(0.07); return rng.standard_normal(len(t)) * np.exp(-t * 60) * 0.12 * g
def kick(g=1.0):
    t = tt(0.4); f = 50 + 110 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.001, 9) * 0.7 * g
def boom(d=1.8):
    t = tt(d); f = 28 + 90 * np.exp(-t * 9)
    return np.tanh(2.4 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * env(len(t), 0.001, 2.0) * 0.9
def saw(f, t):
    ph = (f * t) % 1.0; return 2 * ph - 1
def drone(n, d, g=0.12):
    t = tt(d); x = sum(saw(midi(n) * k, t) for k in (1, 1.006, 0.995)) / 3
    # crude low-pass: moving average
    k = 40; x = np.convolve(x, np.ones(k) / k, mode="same")
    return fade(x, 0.4, 0.5) * g
def pad(notes, d, g=0.1, a=0.6):
    t = tt(d); x = 0
    for n in notes:
        f = midi(n)
        x = x + np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2 * f * t + 0.3) + 0.15 * np.sin(2 * np.pi * 3 * f * t)
    x = x / len(notes) * (1 + 0.15 * np.sin(2 * np.pi * 0.6 * t))
    return fade(x, a, 0.6) * g
def organ(notes, d, g=0.08):
    t = tt(d); x = 0
    for n in notes:
        f = midi(n); x = x + sum(np.sin(2 * np.pi * f * h * t) / h for h in (1, 2, 4))
    return fade(x / len(notes), 0.3, 0.5) * g * (1 + 0.2 * np.sin(2 * np.pi * 5.5 * t))
def epiano(n, d=1.6, g=0.16):
    t = tt(d); f = midi(n)
    mod = np.sin(2 * np.pi * f * t) * 1.6 * np.exp(-t * 3)
    return np.sin(2 * np.pi * f * t + mod) * env(len(t), 0.003, 2.2) * g
def mbox(n, d=1.2, g=0.16):
    t = tt(d); f = midi(n)
    x = np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * f * 3.01 * t) * np.exp(-t * 8)
    return x * env(len(t), 0.002, 3.0) * g
def brass(n, d, g=0.12):
    t = tt(d); f = midi(n) * (1 - 0.03 * t / d)
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = sum(np.sin(k * ph) / k ** 0.8 for k in range(1, 7))
    return fade(x, 0.04, 0.3) * g
def heart(g=1.0):
    t = tt(0.5); x = np.zeros(len(t))
    for off, a in [(0, 1), (0.16, 0.7)]:
        tt2 = np.maximum(0, t - off); x += np.sin(2 * np.pi * 55 * tt2) * np.exp(-tt2 * 18) * (t >= off) * a
    return x * 0.6 * g
def tick(g=1.0, hi=False):
    t = tt(0.05); f = 3200 if hi else 2400
    return (np.sin(2 * np.pi * f * t) * 0.6 + rng.standard_normal(len(t)) * 0.4) * np.exp(-t * 140) * 0.22 * g
def riser(d, g=0.12):
    t = tt(d)
    return (rng.standard_normal(len(t)) * 0.4 + np.sin(2 * np.pi * np.cumsum(200 + 1600 * (t / d) ** 2) / SR)) * (t / d) ** 2 * g
def rain(d, g=0.05):
    x = rng.standard_normal(int(d * SR)); k = 6; x = np.convolve(x, np.ones(k) / k, mode="same")
    drops = np.zeros_like(x)
    for _ in range(int(d * 14)):
        i = rng.integers(0, len(x) - 2000); drops[i:i + 600] += np.sin(np.arange(600) * 0.9) * np.exp(-np.arange(600) / 90) * 0.4
    return fade(x + drops, 0.6, 0.8) * g

BEAT = 60 / 96
# ---------- 0 – 2.6 HOOK: boom + racing stopwatch + riser ----------
put(boom(2.0), 0.0, 0.9)
for i in range(16): put(tick(1.0, i % 4 == 0), 0.05 + i * 0.16 * (1 - i * 0.025), 0.9)
put(riser(2.4, 0.1), 0.2)
put(drone(38, 2.6, 0.16), 0.0)
put(anvil(1.4), 1.25)

# ---------- 2.6 – 6.0 WORKSHOP GROOVE (D dorian) ----------
bass = [50, 50, 53, 55, 57, 55, 53, 48]
t0 = 2.62; i = 0; t = t0
while t < 6.0:
    put(guembri(bass[i % 8] - 12, 0.4), t, 0.8)
    put(qraqeb(1.0), t); put(qraqeb(0.6), t + BEAT / 4); put(qraqeb(0.8), t + BEAT / 2); put(qraqeb(0.5), t + 3 * BEAT / 4)
    if i % 2 == 0: put(kick(0.8), t)
    if i % 4 == 2: put(anvil(1.0), t)
    t += BEAT / 2 if i % 2 else BEAT / 2; i += 1
for k, n in enumerate([62, 65, 69, 67, 65, 62]): put(ks(n, 0.5, 0.497, 0.5), 2.9 + k * BEAT * 0.75, 0.35)

# ---------- 6.0 – 9.8 SHOUT: stop + low drone + stabs ----------
put(boom(1.2), 5.95, 0.5)
put(drone(38, 4.0, 0.15), 5.95); put(drone(44, 4.0, 0.07), 5.95)
for k, at in enumerate([6.3, 7.2, 8.1, 8.9]): put(brass(50 + (k % 2), 0.35, 0.08), at)
for k in range(7): put(heart(0.7), 6.5 + k * 0.5)

# ---------- 9.8 – 13.9 ANGER: ten ticks speeding up + heartbeat + throw ----------
put(drone(38, 4.3, 0.18), 9.8); put(drone(39, 4.3, 0.06), 9.8)
tk = 9.9
for k in range(10):
    put(tick(1.2, True), tk, 1.0); put(heart(0.9), tk + 0.02, 0.8)
    tk += 0.32 - k * 0.012
put(boom(1.6), 12.5, 0.8)
put(riser(1.2, 0.08), 12.6)

# ---------- 13.9 – 16.2 TYPING: nervous staccato ----------
for k in range(14):
    put(ks(62 + [0, 3, 1, 5][k % 4], 0.15, 0.49, 0.6), 13.95 + k * 0.155, 0.35)
    if k % 2 == 0: put(kick(0.4), 13.95 + k * 0.155)
put(drone(38, 2.4, 0.1), 13.9)

# ---------- 16.2 – 18.8 CALLS: hollow organ ----------
put(organ([50, 53, 57], 2.7, 0.07), 16.15)
for k in range(5): put(heart(0.6), 16.4 + k * 0.48)

# ---------- 18.8 – 23.5 THE EMPTY WEEK: rain + electric piano ----------
put(rain(4.8, 0.045), 18.75)
for k, (n, at) in enumerate([(62, 18.8), (65, 19.4), (69, 20.0), (67, 20.8), (65, 21.4), (64, 22.0), (62, 22.6)]):
    put(epiano(n, 1.6), at); put(epiano(n - 12, 1.6, 0.1), at)
put(pad([50, 53, 57], 4.8, 0.06), 18.75)

# ---------- 23.5 – 27.3 DRAWER + CONTRACT ----------
for k, n in enumerate([74, 77, 81, 79, 77, 74, 76, 77]): put(mbox(n), 23.5 + k * 0.22, 0.9)
put(riser(1.6, 0.08), 23.7)
put(boom(1.4), 25.26, 0.55)
put(pad([50, 57, 62, 65], 2.1, 0.07), 25.26)
put(brass(62, 0.8, 0.07), 26.4)

# ---------- 27.3 – 30.4 FLASHBACK (warm, sepia) ----------
put(pad([50, 54, 57, 62], 3.2, 0.08, 0.4), 27.3)
for k, n in enumerate([66, 69, 74, 73, 71, 69]): put(ks(n, 0.8, 0.498, 0.4), 27.5 + k * 0.45, 0.4)

# ---------- 30.4 – 33.3 TWIST «بسمية سعيد» ----------
put(riser(1.3, 0.1), 30.4)
put(boom(2.2), 31.75, 1.0)
for k, n in enumerate([62, 61, 60, 58]): put(brass(n, 0.55, 0.1), 31.75 + k * 0.32)
put(drone(38, 1.6, 0.14), 31.75)

# ---------- 33.3 – 40 MESSAGE: count to ten + D major resolve ----------
put(pad([50, 54, 57], 3.0, 0.07, 0.8), 33.3)
for k in range(10): put(tick(0.5, k == 9), 35.9 + k * 0.26, 0.8)
put(pad([50, 54, 57, 62, 66], 4.2, 0.09, 0.3), 35.8)
for k, n in enumerate([62, 66, 69, 74]): put(epiano(n, 2.4, 0.12), 36.0 + k * 0.3)
put(guembri(38, 1.0), 35.85, 0.6); put(guembri(38, 1.4), 38.4, 0.6)
put(mbox(86, 1.6, 0.12), 38.9)

# master: soft limiter + fade out
mus = np.tanh(mus * 1.3) / 1.3
mus[-int(0.8 * SR):] *= np.linspace(1, 0, int(0.8 * SR))
mus = mus / (np.max(np.abs(mus)) + 1e-9) * 0.85
def write(path, x):
    y = np.int16(np.clip(x, -1, 1) * 32767)
    with wave.open(path, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
write(OUT, mus)
if TICK:
    write(TICK, np.concatenate([tick(3.0, True), np.zeros(int(0.05 * SR))]) * 1.2)
print("ok", OUT)
