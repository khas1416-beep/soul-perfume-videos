"""Original score for «الصوت» (40 s), synthesized from scratch (royalty free).
Night-garage gnawa-funk in D dorian at 96 BPM: guembri-style buzzing bass, qraqeb (metal castanets),
a dusty Rhodes (2-op FM) for the café, a 'wah' mocking horn for Rashid's laugh, a music box for the
kid's dream, a heartbeat + reversed-cymbal freeze for the twist, and a warm F-major resolve.
usage: python3 sound.py score.wav"""
import numpy as np, wave, sys
SR = 48000; OUT = sys.argv[1]; T = 40.0
rng = np.random.default_rng(777)
mus = np.zeros(int(T * SR))
def midi(n): return 440 * 2 ** ((n - 69) / 12)
def tt(d): return np.arange(int(d * SR)) / SR
def put(x, at, g=1.0):
    i = int(at * SR); j = min(len(mus), i + len(x))
    if 0 <= i < len(mus): mus[i:j] += x[:j - i] * g
def env(n, a, k):
    x = np.arange(n) / SR; return np.minimum(1, x / max(a, 1e-4)) * np.exp(-k * x)
def fade(x, a=0.05, r=0.2):
    n = len(x); t = np.arange(n) / SR; d = n / SR
    return x * np.minimum(1, t / a) * np.minimum(1, np.maximum(0, d - t) / r)
def lp(x, k=8): return np.convolve(x, np.ones(k) / k, mode="same")
def guembri(n, d=0.35, g=1.0):
    t = tt(d); f = midi(n); ph = 2 * np.pi * f * t
    x = np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.25 * np.sin(3 * ph)
    buzz = np.tanh(4 * np.sin(ph)) * 0.25 * np.exp(-t * 14)
    return (x * env(len(t), 0.004, 6) + buzz) * 0.32 * g
def qraqeb(g=1.0):
    t = tt(0.07); x = rng.standard_normal(len(t)); x = x - lp(x, 6)
    return (x * 0.6 + np.sin(2 * np.pi * 3100 * t) * 0.4) * np.exp(-t * 70) * 0.18 * g
def kick(g=1.0):
    t = tt(0.3); f = 50 + 110 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.001, 12) * 0.7 * g
def snap(g=1.0):
    t = tt(0.15); x = lp(rng.standard_normal(len(t)), 2)
    return (x * 0.7 + np.sin(2 * np.pi * 220 * t) * 0.3) * np.exp(-t * 32) * 0.3 * g
def rhodes(n, d, g=0.06):
    t = tt(d); f = midi(n)
    mod = np.sin(2 * np.pi * f * t) * 1.4 * np.exp(-t * 3)
    x = np.sin(2 * np.pi * f * t + mod) * env(len(t), 0.005, 1.6)
    return fade(x, 0.005, 0.15) * g
def chord(ns, at, d, g=0.05):
    for k, n in enumerate(ns): put(rhodes(n, d, g), at + k * 0.012)
def wah(n, d, g=0.07):
    t = tt(d); f = midi(n) * (1 - 0.06 * (t / d))
    ph = np.cumsum(f) / SR; x = 2 * (ph % 1) - 1
    cut = 3 + 14 * (0.5 + 0.5 * np.sin(2 * np.pi * 5 * t))
    y = np.zeros_like(x); a = 0
    for i in range(len(x)):
        k = cut[i] / 40; a += (x[i] - a) * min(1, k); y[i] = a
    return fade(y, 0.02, 0.08) * g
def mbox(n, g=0.07):
    t = tt(0.9); f = midi(n)
    return (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 4.01 * f * t)) * env(len(t), 0.002, 4) * g
def pad(ns, d, g=0.05, a=0.6):
    t = tt(d); x = 0
    for n in ns:
        f = midi(n); x = x + np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 2.003 * f * t)
    return fade(x / len(ns) * (1 + 0.1 * np.sin(2 * np.pi * 0.4 * t)), a, 0.8) * g
def heart(g=1.0):
    t = tt(0.25); return np.sin(2 * np.pi * 52 * t) * env(len(t), 0.002, 18) * 0.6 * g
def revcym(d=1.0, g=0.12):
    t = tt(d); x = rng.standard_normal(len(t)); x = x - lp(x, 4)
    return x * (t / d) ** 3 * g
def boom(d=1.4):
    t = tt(d); f = 32 + 90 * np.exp(-t * 8)
    return np.tanh(2 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * env(len(t), 0.001, 2.4) * 0.8

B = 60 / 96
# D dorian: D E F G A B C
# --- hook 0–2.9: boom + fast qraqeb + stab
put(boom(), 0.0, 0.9); put(revcym(0.5, 0.08), 0.5)
for i in range(16): put(qraqeb(1.2 if i % 2 == 0 else 0.7), 0.05 + i * B / 4)
chord([50, 53, 57, 62], 0.0, 1.0, 0.07); chord([50, 53, 57, 60], 1.05, 1.6, 0.06)
put(boom(1.0), 1.05, 0.45)
# --- groove 2.9–23
bass = [38, 38, 41, 38, 43, 41, 38, 36]
start = 2.9
for bar in range(int((23.0 - start) / (4 * B)) + 1):
    t0 = start + bar * 4 * B
    if t0 > 23.0: break
    inten = 0.6 if t0 < 11.4 else 0.9
    for st in range(8):
        tt0 = t0 + st * B / 2
        if tt0 > 23.0: break
        put(guembri(bass[st], 0.3, inten), tt0)
        put(qraqeb(0.5 * inten), tt0); put(qraqeb(0.3 * inten), tt0 + B / 4)
    put(kick(inten), t0); put(kick(inten * 0.8), t0 + 2 * B)
    if t0 >= 11.4: put(snap(0.8), t0 + B); put(snap(0.8), t0 + 3 * B)
    ch = [[50, 53, 57, 60], [55, 59, 62, 65], [53, 57, 60, 64], [50, 55, 57, 62]][bar % 4]
    chord(ch, t0, 4 * B * 0.95, 0.04)
# mocking wah for Rashid laughs / lines
for at in (8.0, 8.35, 8.7, 13.4, 13.75, 15.9, 16.3):
    put(wah(62, 0.3), at); put(wah(57, 0.32), at + 0.16)
# year-later lift 19.75: rising pad
put(pad([53, 57, 60, 65], 3.3, 0.05, 0.3), 19.75)
# --- kid 23.0–26.1 : music box over soft pad
put(pad([50, 57, 62], 3.2, 0.04), 23.0)
for k, n in enumerate([74, 77, 81, 79, 77, 74, 72, 74]): put(mbox(n), 23.05 + k * 0.38)
# --- twist 26.1–29.4: tension pulses
put(pad([50, 51, 57], 3.3, 0.05, 0.2), 26.1)
for k in range(8): put(guembri(38, 0.25, 0.8), 26.15 + k * B / 2)
put(revcym(1.0, 0.14), 28.6); put(boom(1.6), 29.5, 0.8)
# --- freeze 29.5–32.3: drone + heartbeat
put(pad([38, 45, 50], 2.9, 0.06, 0.05), 29.5)
for k in range(5): put(heart(1.0), 29.7 + k * 0.6); put(heart(0.6), 29.92 + k * 0.6)
# --- warm 32.3–40: F major resolve, light groove returns
put(pad([53, 57, 60, 65], 7.6, 0.05, 1.0), 32.3)
for k, n in enumerate([65, 69, 72, 77]): put(mbox(n, 0.06), 32.4 + k * 0.25)
t0 = 34.9
for bar in range(3):
    b0 = t0 + bar * 4 * B
    for st in range(8):
        tt0 = b0 + st * B / 2
        if tt0 > 39.2: break
        put(guembri([41, 41, 45, 41, 48, 45, 41, 40][st], 0.3, 0.55), tt0); put(qraqeb(0.3), tt0)
    if b0 < 39: put(kick(0.6), b0)
    chord([[53, 57, 60, 64], [46, 53, 57, 62], [48, 55, 60, 64]][bar], b0, 4 * B * 0.9, 0.04)
chord([53, 57, 60, 65, 69], 39.0, 1.0, 0.05)
# master
mus = np.tanh(mus * 1.1) * 0.8
fl = int(0.6 * SR); mus[-fl:] *= np.linspace(1, 0, fl)
st = np.stack([mus, np.roll(mus, 140)], 1)
w = wave.open(OUT, "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((np.clip(st, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
print("ok", OUT)
