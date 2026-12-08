"""Original score for «الكروسة» (30 s): gnawa-flavoured groove — guembri-like bass ostinato,
qraqeb (metal castanets) triplets and bendir in A (phrygian dominant); rain bed + lonely bells in the
conflict; a drone when the cart is taken; warm rising strings and a bright major lift at the twist."""
import numpy as np, wave, sys, os
SR = 48000; OUT = sys.argv[1]; T = 30.0
rng = np.random.default_rng(71)
def midi(n): return 440 * 2 ** ((n - 69) / 12)
def env(n, a, k):
    x = np.arange(n) / SR; return np.minimum(1, x / max(a, 1e-4)) * np.exp(-k * x)
def guembri(f, d=0.5):
    t = np.arange(int(d * SR)) / SR
    x = sum(np.sin(2 * np.pi * f * k * t) * (0.9 ** k) / k for k in range(1, 7))
    x += 0.3 * np.sin(2 * np.pi * f * t + 2 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 8))
    return np.tanh(1.6 * x) * env(len(t), 0.004, 5.5)
def qraqeb():
    d = 0.06; n = rng.standard_normal(int(d * SR))
    t = np.arange(len(n)) / SR
    ring = np.sin(2 * np.pi * 3100 * t) * 0.4 + np.sin(2 * np.pi * 4700 * t) * 0.3
    return (np.diff(np.r_[0, n]) * 0.6 + ring) * env(len(n), 0.0005, 60) * 0.35
def bendir():
    d = 0.4; t = np.arange(int(d * SR)) / SR; f = 110 * np.exp(-t * 6) + 70
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.25 * rng.standard_normal(len(t)) * np.exp(-t * 30)) * env(len(t), 0.001, 7)
def bell(f, d=2.2):
    t = np.arange(int(d * SR)) / SR
    return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 3) + 0.25 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 6)) * env(len(t), 0.002, 2.0)
def strings(f, d):
    t = np.arange(int(d * SR)) / SR
    x = sum(np.sin(2 * np.pi * f * (1 + det) * t * k + k) / k for k in (1, 2, 3, 4) for det in (-0.003, 0.003)) * 0.5
    return x * np.minimum(1, t / 0.9) * np.minimum(1, np.maximum(0, (d - t)) / 0.6)
mus = np.zeros(int(T * SR))
def put(x, at, g=1.0):
    i = int(at * SR); j = min(len(mus), i + len(x))
    if 0 <= i < len(mus): mus[i:j] += x[:j - i] * g
BPM = 112; b = 60 / BPM
riff = [45, 45, 52, 48, 46, 45, 43, 45]  # A A E C Bb A G A
# hook + problem: groove 0 – 9.8 (small stop at the slam)
t = 0.0; k = 0
while t < 9.75:
    if not (1.8 < t < 2.05):
        put(guembri(midi(riff[k % 8]), 0.45), t, 0.55)
        for s in range(3): put(qraqeb(), t + s * b / 3, 0.5 if s == 0 else 0.3)
        if k % 2 == 0: put(bendir(), t, 0.6)
    t += b / 1.0 if k % 2 else b / 2; k += 1
for i, n in enumerate([69, 72, 76, 81]): put(bell(midi(n), 1.2), 0.02 + i * 0.09, 0.12)
# conflict: rain bed 9.85–11.1, bells, ticking calendar
rain = rng.standard_normal(int(1.3 * SR)); rain = np.convolve(rain, np.ones(6) / 6, "same") * 0.18
rain *= np.minimum(1, np.arange(len(rain)) / (0.1 * SR)) * np.minimum(1, (len(rain) - np.arange(len(rain))) / (0.15 * SR))
put(rain, 9.85, 1.0)
for i, n in enumerate([69, 72, 71, 69, 76, 74, 72, 71]): put(bell(midi(n)), 9.95 + i * 0.47, 0.16)
for a in (9.9, 11.8): put(strings(midi(45), 2.2), a, 0.05)
# the truck: low drone 13.8–17
t0 = 13.8; d = 3.3; tt = np.arange(int(d * SR)) / SR
drone = (np.sin(2 * np.pi * 55 * tt) + 0.5 * np.sin(2 * np.pi * 58.3 * tt)) * np.minimum(1, tt / 0.3) * np.minimum(1, (d - tt) / 0.6)
put(drone, t0, 0.25)
put(bell(midi(57), 2.5), 15.3, 0.2)
# customers ask: sparse 17–19.9
for i, n in enumerate([64, 67, 69]): put(bell(midi(n), 1.5), 17.2 + i * 0.85, 0.13)
put(strings(midi(52), 2.8), 17.1, 0.05)
# twist: rising strings 19.9–25.7, then bright groove in A major
for a, n in [(19.9, 50), (21.3, 52), (22.6, 57), (24.0, 59)]:
    put(strings(midi(n), 1.8), a, 0.06); put(strings(midi(n + 4), 1.8), a, 0.04)
for i, n in enumerate([81, 85, 88, 93]): put(bell(midi(n), 1.6), 23.3 + i * 0.07, 0.12)
major = [45, 45, 52, 49, 47, 45, 44, 45]
t = 25.75; k = 0
while t < 29.9:
    put(guembri(midi(major[k % 8]), 0.45), t, 0.5)
    for s in range(3): put(qraqeb(), t + s * b / 3, 0.45 if s == 0 else 0.28)
    if k % 2 == 0: put(bendir(), t, 0.55)
    t += b / 1.0 if k % 2 else b / 2; k += 1
for a, ch in [(25.75, [57, 61, 64]), (27.0, [62, 66, 69]), (28.3, [64, 68, 71]), (29.15, [57, 61, 64, 69])]:
    for n in ch: put(strings(midi(n), 1.5), a, 0.035)
mus /= np.abs(mus).max() + 1e-9
fade = np.ones_like(mus); n = int(0.9 * SR); fade[-n:] = np.linspace(1, 0, n)
x = mus * 0.8 * fade
with wave.open(os.path.join(OUT, "score.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
print("ok")
