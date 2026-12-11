"""Original score for «حرف واحد» (40 s), synthesized from scratch (royalty free).
Gnawa-flavoured groove in D at 100 BPM with a triplet feel: qraqeb (metal castanets), a buzzy guembri-like
bass pluck, hand claps; a 'tape-stop' when Younes quits on Thursday; a breathy ney-like flute and frame drum
for the grandmother's nights; water-drop plinks that become the rhythm of the stone; a sub hit for the
letter; warm strings and a qanun-like arpeggio for 'حرف بحرف'; and a bright D-major lift for the message.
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
def hp(x, k=4): return x - lp(x, k)

def ks(n, d=0.6, g=0.15, bright=0.5, buzz=0.0):
    """Karplus-Strong pluck; buzz adds a guembri-like rattle"""
    f = midi(n); N = max(2, int(SR / f)); buf = rng.uniform(-1, 1, N); out = np.zeros(int(d * SR))
    a = 0.5 * (0.98 + 0.02 * bright)
    for i in range(len(out)):
        v = buf[i % N]; out[i] = v
        buf[i % N] = a * (v + buf[(i + 1) % N])
    if buzz: out = np.tanh(out * (1 + buzz * 4)) * 0.7
    return fade(out, 0.002, 0.08) * g
def qraqeb(g=1.0):
    t = tt(0.07); x = hp(rng.standard_normal(len(t)), 3)
    ring = np.sin(2 * np.pi * 5200 * t) * 0.3 + np.sin(2 * np.pi * 7300 * t) * 0.2
    return (x * 0.7 + ring) * np.exp(-t * 70) * 0.13 * g
def clap(g=1.0):
    t = tt(0.16); x = lp(rng.standard_normal(len(t)), 2)
    e = np.exp(-t * 30) + 0.6 * np.exp(-np.maximum(0, t - 0.012) * 45) * (t > 0.012)
    return x * e * 0.16 * g
def kick(g=1.0):
    t = tt(0.32); f = 48 + 110 * np.exp(-t * 30)
    return np.tanh(1.4 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * env(len(t), 0.001, 10) * 0.6 * g
def tbel(g=1.0):
    """frame drum"""
    t = tt(0.45); f = 85 + 30 * np.exp(-t * 18)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.002, 6) + lp(rng.standard_normal(len(t)), 6) * np.exp(-t * 14) * 0.25) * 0.32 * g
def drop(n=86, g=0.12):
    t = tt(0.35); f = midi(n) * (1 + 0.6 * np.exp(-t * 40))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.001, 14) * g
def ney(n, d, g=0.06):
    t = tt(d); f = midi(n) * (1 + 0.006 * np.sin(2 * np.pi * 5.2 * t) * np.minimum(1, t / 0.4))
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) + 0.25 * np.sin(2 * ph) + 0.08 * np.sin(3 * ph)
    br = lp(rng.standard_normal(len(t)), 12) * 0.35
    return fade(x + br, 0.12, 0.25) * g
def strings(ns, d, g=0.05, a=0.8):
    t = tt(d); x = 0
    for n in ns:
        for det in (0.997, 1.0, 1.003):
            ph = 2 * np.pi * midi(n) * det * t
            x = x + (2 * ((ph / (2 * np.pi)) % 1) - 1)
    x = lp(x / (3 * len(ns)), 18)
    return fade(x, a, 0.9) * g
def drone(n, d, g=0.04):
    t = tt(d); f = midi(n)
    return fade(np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * 1.5 * f * t), 0.5, 0.6) * g
def subhit(d=1.6):
    t = tt(d); f = 80 * np.exp(-t * 2.4) + 30
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.003, 1.8) * 0.8
def swell(d=1.0, g=0.12):
    t = tt(d); x = hp(rng.standard_normal(len(t)), 5)
    return x * (t / d) ** 3 * g

B = 60 / 100           # beat
TR = B / 3             # triplet
D = 50                 # D3

# ---- 0–2.3 hook
put(subhit(1.3), 0.0, 0.8); put(kick(1.3), 0.0); put(clap(1.2), 0.0)
for i in range(9): put(qraqeb(1.2 - i * 0.08), 0.05 + i * TR)
put(swell(1.0, 0.1), 0.25)
put(kick(1.2), 1.2); put(clap(1.2), 1.2)
for i, n in enumerate([74, 72, 70, 69]): put(ks(n, 0.4, 0.12), 1.25 + i * 0.13)
put(swell(0.8, 0.1), 1.5)

# ---- 2.3–7.05 gnawa groove (upbeat Monday energy)
riff = [D, D, D + 3, D + 5, D, D + 7, D + 5, D + 3]
def groove(t0, t1, inten=1.0, bass=True, claps=True):
    tb = t0; k = 0
    while tb < t1:
        # qraqeb: triplet pattern ta-ka-tak
        for s in range(3):
            put(qraqeb(inten * (1.0 if s == 0 else 0.55)), tb + s * TR)
        if k % 2 == 0: put(kick(0.8 * inten), tb)
        elif claps: put(clap(0.8 * inten), tb)
        if bass: put(ks(riff[k % 8] - 12, B * 0.95, 0.22 * inten, buzz=0.5), tb + (TR * 2 if k % 4 == 3 else 0))
        tb += B; k += 1
groove(2.3, 7.05, 1.0)
for i, n in enumerate([62, 65, 67, 69, 72, 69]): put(ks(n + 12, 0.35, 0.07), 2.4 + i * 0.37)
put(drone(D, 4.8, 0.03), 2.3)

# ---- 7.05–8.82 Thursday: tape stop then slump
for i in range(8):
    put(ks(riff[i % 8] - 12 - i, 0.3, 0.18, buzz=0.4), 7.05 + i * 0.12 * (1 + i * 0.12))
put(subhit(1.0), 8.1, 0.5); put(clap(0.8), 8.1)
put(drone(D - 1, 1.6, 0.03), 7.2)

# ---- 8.82–11.28 road: light groove, no claps
groove(8.82, 11.28, 0.65, bass=True, claps=False)
for i, n in enumerate([69, 72, 74, 77, 74, 72, 69]): put(ks(n, 0.4, 0.06, bright=1), 8.95 + i * 0.33)

# ---- 11.28–22.3 night with the grandmother: drone + ney + tbel
put(drone(D - 12, 11.0, 0.05), 11.28)
put(strings([D, D + 7], 11.0, 0.02, 1.5), 11.28)
tb = 11.28
while tb < 22.2:
    put(tbel(0.8), tb); put(tbel(0.4), tb + TR * 2)
    tb += B * 2
melody = [(74, 0.9), (72, 0.45), (70, 0.45), (69, 1.2), (70, 0.6), (72, 0.9), (69, 1.5),
          (67, 0.6), (69, 0.6), (70, 0.9), (69, 1.5), (65, 0.6), (67, 1.6)]
tm = 11.45
for n, d in melody:
    put(ney(n, d * 1.05, 0.055), tm); tm += d
    if tm > 22.0: break
for i in range(6): put(drop(88 - (i % 3) * 3, 0.05), 12.0 + i * 1.6)

# ---- 22.3–25.65 the drip becomes the rhythm
period = 0.9
for i in range(4):
    put(drop(86, 0.16), 22.3 + period * 0.88 + i * period)
put(drone(D - 12, 3.4, 0.05), 22.3)
put(strings([D + 3, D + 7, D + 10], 3.4, 0.03, 1.0), 22.3)
put(swell(1.0, 0.1), 24.65)

# ---- 25.65–29.68 a year later: hopeful pluck, then the twist hit
groove(25.65, 27.3, 0.5, bass=False, claps=False)
for i, n in enumerate([62, 66, 69, 74]): put(ks(n + 12, 0.5, 0.08, bright=1), 25.75 + i * 0.3)
put(subhit(1.8), 27.33, 1.0); put(kick(1.4), 27.33); put(clap(1.2), 27.33)
put(strings([D, D + 4, D + 7, D + 12], 2.3, 0.05, 0.05), 27.35)

# ---- 29.68–35.45 the letter: warm strings + qanun arpeggio
put(strings([D, D + 4, D + 7], 3.0, 0.06, 0.6), 29.68)
put(strings([D - 2, D + 2, D + 5], 2.9, 0.06, 0.6), 32.55)
arp = [74, 78, 81, 86, 81, 78, 74, 78, 81, 85, 81, 78, 72, 76, 79, 84, 79, 76]
for i, n in enumerate(arp): put(ks(n, 0.5, 0.06, bright=1), 29.75 + i * 0.31)
for i in range(3): put(drop(86, 0.08), 33.0 + i * 0.9)
put(subhit(1.2), 34.1, 0.5); put(swell(0.6, 0.08), 34.9)

# ---- 35.45–40 message: bright D-major groove
riff = [D, D + 4, D + 7, D + 9, D + 7, D + 4, D + 2, D + 4]
groove(35.45, 39.6, 0.85)
put(strings([D, D + 4, D + 7, D + 12], 4.5, 0.05, 0.5), 35.45)
for i, n in enumerate([74, 78, 81, 86, 81, 78, 81, 86, 90]): put(ks(n, 0.45, 0.07, bright=1), 35.6 + i * 0.42)
put(kick(1.0), 39.6); put(clap(1.0), 39.6); put(ks(74, 1.0, 0.1), 39.6); put(ks(62, 1.0, 0.12, buzz=0.4), 39.6)

mus *= np.minimum(1, np.maximum(0, (T - np.arange(len(mus)) / SR) / 0.4))
mus = mus / (np.max(np.abs(mus)) + 1e-9) * 0.8
pcm = (np.clip(mus, -1, 1) * 32767).astype(np.int16)
with wave.open(OUT, "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print("wrote", OUT, len(pcm) / SR)
