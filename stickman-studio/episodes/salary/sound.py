"""Original calm lo-fi score for «نفس الخلصة» (30 s). Dark at the twist, warm at the end."""
import numpy as np, wave, sys, os
SR = 48000; OUT = sys.argv[1]; T = 30.0
rng = np.random.default_rng(11)
t_ = lambda d: np.arange(int(d * SR)) / SR
def env(n, a, d, k=4):
    x = np.arange(n) / SR; return np.minimum(1, x / max(a, 1e-4)) * np.exp(-k * x / max(d, 1e-4))
def midi(n): return 440 * 2 ** ((n - 69) / 12)
def keys(f, d):  # soft electric piano
    t = t_(d); x = np.sin(2*np.pi*f*t) + 0.35*np.sin(2*np.pi*2*f*t)*np.exp(-t*3) + 0.12*np.sin(2*np.pi*3*f*t)*np.exp(-t*5)
    return x * env(len(t), 0.01, d, 1.6)
def kick():
    d = 0.3; t = t_(d); f = 110*np.exp(-t*20)+42; return np.sin(2*np.pi*np.cumsum(f)/SR)*env(len(t),0.001,d,7)
def hat():
    d = 0.05; n = rng.standard_normal(int(d*SR)); return np.diff(np.r_[0,n])*env(len(n),0.0005,d,50)*0.35
def snare():
    d = 0.2; n = rng.standard_normal(int(d*SR)); return n*env(len(n),0.001,d,18)*0.25
def lp(x, c):
    a = np.exp(-2*np.pi*c/SR); y = np.empty_like(x); s = 0.0
    for i in range(len(x)): s = (1-a)*x[i] + a*s; y[i] = s
    return y
mus = np.zeros(int(T*SR))
def put(x, at, g=1.0):
    i = int(at*SR); j = min(len(mus), i+len(x)); mus[i:j] += x[:j-i]*g
BPM = 84; beat = 60/BPM
warm = [[50,53,57,60],[43,47,50,53],[48,52,55,59],[45,48,52,55]]   # Dm7 G7 Cmaj7 Am7
dark = [[45,48,51,55],[44,48,51,54]]                                  # tense
bright = [[48,52,55,59],[53,57,60,64],[50,53,57,60],[43,47,50,55]]
def chords(prog, a, b, g=0.13):
    t = a; k = 0
    while t < b:
        for n in prog[k % len(prog)]: put(keys(midi(n), beat*4), t, g)
        put(keys(midi(prog[k % len(prog)][0]-12), beat*4), t, g*1.2)
        t += beat*4; k += 1
def drums(a, b, full=True):
    t = a; i = 0
    while t < b:
        if i % 4 in (0, 2) or not full: put(kick(), t, 0.5 if i % 4 == 0 else 0.3)
        if full and i % 4 in (1, 3): put(snare(), t, 1)
        put(hat(), t, 1); put(hat(), t + beat/2, 0.6)
        t += beat; i += 1
# hook: single stab + riser feel
put(keys(midi(62), 2.5), 0.0, 0.25); put(keys(midi(57), 2.5), 0.0, 0.2)
chords(warm, 1.9, 17.0); drums(4.3, 17.0)
chords(dark, 17.0, 21.8, 0.15); drums(17.0, 21.8, full=False)
chords(bright, 21.8, 30.0, 0.13); drums(21.8, 26.2)
for i, n in enumerate([62, 66, 69, 74, 78]): put(keys(midi(n), 2.0), 26.3 + i*0.18, 0.12)
mus = lp(mus, 5200); mus /= np.abs(mus).max() + 1e-9
fade = np.ones_like(mus); n = int(1.0*SR); fade[-n:] = np.linspace(1, 0, n)
x = (mus*0.8*fade)
with wave.open(os.path.join(OUT, "score.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype(np.int16).tobytes())
print("ok")
