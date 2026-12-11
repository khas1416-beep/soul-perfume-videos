"""Original score for «الخدمة» (40 s), synthesized from scratch (royalty free).
Lo-fi street boom-bap in A minor at 88 BPM: dusty kick/snare with vinyl crackle, a plucked oud-like
Karplus-Strong riff, a scooter 'engine' drone that rises with the overwork, a ticking clock for the long
days, a calm bendir + warm pad for the barber, a sub-drop and reversed swell for the reveal, a sepia
music-box arpeggio for the flashback and a hopeful C-major lift for the message.
usage: python3 sound.py score.wav"""
import numpy as np, wave, sys
SR = 48000; OUT = sys.argv[1]; T = 40.0
rng = np.random.default_rng(4242)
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

def kick(g=1.0):
    t = tt(0.35); f = 45 + 120 * np.exp(-t * 28)
    return np.tanh(1.6 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * env(len(t), 0.001, 9) * 0.75 * g
def snare(g=1.0):
    t = tt(0.22); x = lp(rng.standard_normal(len(t)), 3)
    return (x * 0.6 + np.sin(2 * np.pi * 190 * t) * 0.4) * np.exp(-t * 22) * 0.38 * g
def hat(g=1.0):
    t = tt(0.05); x = rng.standard_normal(len(t)); x = x - lp(x, 3)
    return x * np.exp(-t * 90) * 0.1 * g
def oud(n, d=0.6, g=0.16):
    """Karplus-Strong pluck"""
    f = midi(n); N = int(SR / f); buf = rng.uniform(-1, 1, N); out = np.zeros(int(d * SR))
    for i in range(len(out)):
        v = buf[i % N]; out[i] = v
        buf[i % N] = 0.497 * (v + buf[(i + 1) % N])
    return fade(out, 0.002, 0.1) * g
def pad(ns, d, g=0.05, a=0.6):
    t = tt(d); x = 0
    for n in ns:
        f = midi(n); x = x + np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2.002 * f * t) + 0.15 * np.sin(2 * np.pi * 0.998 * f * t)
    return fade(x / len(ns) * (1 + 0.08 * np.sin(2 * np.pi * 0.3 * t)), a, 0.8) * g
def engine(d, f0, f1, g=0.05):
    t = tt(d); f = f0 + (f1 - f0) * t / d
    ph = np.cumsum(f) / SR; x = 2 * (ph % 1) - 1
    return fade(lp(x, 30) * (0.7 + 0.3 * np.sin(2 * np.pi * 9 * t)), 0.2, 0.3) * g
def tick(g=1.0):
    t = tt(0.03); return np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 200) * 0.12 * g
def bendir(g=1.0):
    t = tt(0.4); f = 70 + 40 * np.exp(-t * 20)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.002, 7)
    buzz = lp(rng.standard_normal(len(t)), 5) * np.exp(-t * 9) * 0.3
    return (x + buzz) * 0.35 * g
def mbox(n, g=0.06):
    t = tt(1.0); f = midi(n)
    return (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 4.02 * f * t)) * env(len(t), 0.002, 3.5) * g
def subdrop(d=1.6):
    t = tt(d); f = 90 * np.exp(-t * 2.2) + 28
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.003, 1.6) * 0.8
def swell(d=1.0, g=0.12):
    t = tt(d); x = rng.standard_normal(len(t)); x = x - lp(x, 5)
    return x * (t / d) ** 3 * g
def crackle(d, g=0.02):
    x = np.zeros(int(d * SR)); idx = rng.integers(0, len(x), int(d * 40)); x[idx] = rng.uniform(-1, 1, len(idx))
    return lp(x, 2) * g * 6 + lp(rng.standard_normal(len(x)), 40) * g * 0.3

B = 60 / 88
# --- hook 0–2.2: hit + falling oud + engine stall
put(subdrop(1.2), 0.0, 0.7); put(kick(1.3), 0.0)
for i, n in enumerate([81, 79, 76, 74, 72, 69, 67, 64]): put(oud(n, 0.5, 0.14), 0.05 + i * 0.12)
put(pad([57, 60, 64], 2.2, 0.05, 0.05), 0.0)
put(kick(1.2), 1.05); put(snare(1.2), 1.05); put(swell(0.8, 0.08), 1.4)
# --- main groove 2.2–26
riff = [57, 60, 64, 62, 60, 57, 55, 57]
bass = [45, 45, 41, 41, 43, 43, 40, 40]
t0 = 2.2; bar = 0
while t0 < 26.0:
    inten = 0.7 if t0 < 10.3 else (1.0 if t0 < 14.3 else 0.55)
    for b in range(4):
        tb = t0 + b * B
        if tb >= 26.0: break
        if 14.3 <= tb < 23.75:
            put(bendir(0.9 if b % 2 == 0 else 0.5), tb)
        else:
            put(kick(inten), tb) if b in (0, 2) else put(snare(inten), tb)
            if b == 2: put(kick(0.6 * inten), tb + B / 2)
        for h in range(2): put(hat(inten * (1 if h == 0 else 0.6)), tb + h * B / 2)
        put(oud(riff[(bar * 4 + b) % 8], B * 0.9, 0.13 * (0.8 if 14.3 <= tb < 23.75 else 1)), tb + (B / 2 if b % 2 else 0))
    put(fade(np.sin(2 * np.pi * midi(bass[bar % 8]) * tt(4 * B)) * 0.12, 0.02, 0.2), t0)
    bar += 1; t0 += 4 * B
put(crackle(26.0, 0.02), 0.0)
put(engine(2.7, 70, 95, 0.05), 2.2)
put(engine(2.5, 85, 150, 0.06), 10.3)
for i in range(int(4.0 / 0.25)): put(tick(1.0), 10.3 + i * 0.25)
put(pad([53, 57, 60, 64], 9.5, 0.05, 1.0), 14.3)
put(swell(1.0, 0.1), 25.1)
# --- reveal 26.1: sub drop + stab, then tense pulse
put(subdrop(1.8), 26.1, 1.0); put(kick(1.4), 26.1)
put(pad([45, 48, 51, 57], 1.4, 0.08, 0.01), 26.1)
for i in range(int(5.4 / (B / 2))):
    tb = 27.4 + i * B / 2
    if tb > 31.4: break
    put(kick(0.55), tb) if i % 2 == 0 else put(hat(1.2), tb)
    put(oud([57, 58, 57, 61][i % 4], B * 0.45, 0.1), tb)
put(pad([45, 52, 57], 4.0, 0.04, 0.5), 27.4)
# --- sepia flashback 31.55–35.6: music box
arp = [69, 72, 76, 74, 72, 76, 79, 77, 76, 72, 74, 71]
for i, n in enumerate(arp): put(mbox(n, 0.06), 31.6 + i * 0.33)
put(pad([57, 60, 64], 4.0, 0.035, 0.4), 31.55)
put(crackle(4.0, 0.03), 31.55)
# --- message 35.6–40: hopeful C major lift
put(swell(0.6, 0.08), 35.0)
put(pad([48, 55, 60, 64], 4.4, 0.06, 0.4), 35.6)
for i, n in enumerate([60, 64, 67, 72, 67, 64, 60, 64, 67, 71, 72]):
    put(oud(n, 0.6, 0.11), 35.7 + i * 0.36)
for b in range(6): put(kick(0.7), 35.65 + b * B) if b % 2 == 0 else put(snare(0.6), 35.65 + b * B)
put(mbox(84, 0.07), 39.35)

mus *= np.minimum(1, np.maximum(0, (T - np.arange(len(mus)) / SR) / 0.5))
mus = mus / (np.max(np.abs(mus)) + 1e-9) * 0.8
pcm = (np.clip(mus, -1, 1) * 32767).astype(np.int16)
with wave.open(OUT, "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print("wrote", OUT, len(pcm) / SR)
