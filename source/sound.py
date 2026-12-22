"""Makes the soundtrack and every creature sound from scratch, so they are ours to publish.
python3 sound.py  ->  fp/site/audio/*.mp3 and index.json (needs numpy, scipy, ffmpeg)."""
import json, os, subprocess
import numpy as np
from scipy.signal import lfilter, butter, sosfilt, fftconvolve

OUT = '/root/w/fp/site/audio/'
SR = 44100
R = np.random.default_rng(7)

def t_(d): return np.arange(int(d * SR)) / SR
def noise(d): return R.standard_normal(int(d * SR))
def band(x, lo, hi, order=2): return sosfilt(butter(order, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def low(x, f, order=2): return sosfilt(butter(order, f, 'lowpass', fs=SR, output='sos'), x)
def high(x, f, order=2): return sosfilt(butter(order, f, 'highpass', fs=SR, output='sos'), x)
def env(n, a, r):
    e = np.ones(n); a = min(n, int(a * SR)); r = min(n, int(r * SR))
    if a: e[:a] = np.linspace(0, 1, a)
    if r: e[-r:] *= np.linspace(1, 0, r) ** 2
    return e
def norm(x, peak=.9): return x * (peak / (np.abs(x).max() + 1e-9))
def add(buf, x, at):
    i = max(0, int(at * SR)); n = min(len(x), len(buf) - i)
    if n > 0: buf[i:i + n] += x[:n]
def wobble(d, rate, seed_scale=1.0):
    """slow smooth random curve, about -1..1"""
    n = int(d * SR + 1e-6); k = max(2, int(d * rate) + 2)
    return np.interp(np.linspace(0, 1, n), np.linspace(0, 1, k), R.standard_normal(k) * .6 * seed_scale)
def osc(f, shape='saw'):
    ph = np.cumsum(f) / SR % 1
    if shape == 'sine': return np.sin(2 * np.pi * ph)
    if shape == 'tri': return 4 * np.abs(ph - .5) - 1
    return 2 * ph - 1
def reson(x, freqs, bws, gains, block=220):
    """formant filter bank whose centre frequencies move: freqs is (samples, k)"""
    out = np.zeros(len(x))
    for k in range(len(gains)):
        z = np.zeros(2); y = np.zeros(len(x))
        for s in range(0, len(x), block):
            f = min(freqs[s, k], SR * .45); r = np.exp(-np.pi * bws[k] / SR); th = 2 * np.pi * f / SR
            a = [1, -2 * r * np.cos(th), r * r]; b = [(1 - r) * np.sqrt(1 - 2 * r * np.cos(2 * th) + r * r)]
            y[s:s + block], z = lfilter(b, a, x[s:s + block], zi=z)
        out += y * gains[k]
    return out

# ---------------------------------------------------------------- music
NOTE = dict(C=0, D=2, E=4, F=5, G=7, A=9, B=11)
def hz(name):
    n = NOTE[name[0]] + (1 if '#' in name else -1 if 'b' in name[1:] else 0); octave = int(name[-1])
    return 440 * 2 ** ((n + 12 * (octave + 1) - 69) / 12)

def pluck(f, d, bright=.5, damp=.996):
    """plucked string (lute or harp): a burst of noise going round a delay line"""
    p = max(2, int(SR / f - .5)); n = int(d * SR)
    exc = low(R.uniform(-1, 1, p), 1200 + 6000 * bright, 1)
    x = np.zeros(n); x[:p] = exc[:n]
    a = np.zeros(p + 2); a[0] = 1; a[p] = -damp / 2; a[p + 1] = -damp / 2
    y = lfilter([1], a, x)
    body = y + .6 * band(y, 180, 420, 1) + .35 * band(y, 900, 1600, 1)
    return norm(body * env(n, .002, min(.3, d * .4)), 1)

def flute(f, d, breath=.05):
    """wooden recorder: a few harmonics, breath, and a late vibrato"""
    t = t_(d); vib = 1 + .006 * np.sin(2 * np.pi * 5 * t) * np.clip((t - .25) * 3, 0, 1)
    ff = f * vib * (1 - .02 * np.exp(-t * 40)); ph = 2 * np.pi * np.cumsum(ff) / SR
    y = np.sin(ph) + .28 * np.sin(2 * ph) + .12 * np.sin(3 * ph) + .04 * np.sin(4 * ph)
    y += breath * 6 * band(noise(d), f * .9, min(f * 3, 9000), 1)
    return y * env(len(t), .07, .14) * (.9 + .1 * wobble(d, 3))

def drone(f, d, bright=1400):
    """hurdy-gurdy drone: two detuned saws through a low filter, swelling slowly"""
    n = int(d * SR)
    y = osc(np.full(n, f * 1.002)) + osc(np.full(n, f * .998)) + .5 * osc(np.full(n, f * 2.001), 'tri')
    y = low(y, bright, 2); y = y + .5 * band(y, 500, 900, 1)
    return y * env(n, 3, 4) * (.85 + .15 * wobble(d, .4))

def drum(strength=1.0, low_f=82):
    """frame drum"""
    d = .7; t = t_(d); f = low_f * (1 + .5 * np.exp(-t * 30))
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) + .5 * low(noise(d), 700) * np.exp(-t * 45)
    return y * strength

def bell(f, d=5):
    t = t_(d); y = sum(a * np.sin(2 * np.pi * f * m * t + m) * np.exp(-t * k) for m, a, k in ((1, 1, .9), (2.0, .5, 1.3), (2.76, .35, 1.9), (5.4, .18, 3.2), (.5, .4, .6)))
    return y * env(len(t), .004, .5)

def hall(mono_parts, secs=3.2, wet=.3):
    """stereo stone-hall reverb; mono_parts is [(signal, pan -1..1)]"""
    n = len(mono_parts[0][0]); dry = np.zeros((2, n)); send = np.zeros(n)
    for x, pan in mono_parts:
        dry[0] += x * np.sqrt((1 - pan) / 2); dry[1] += x * np.sqrt((1 + pan) / 2); send += x
    t = t_(secs); out = np.zeros((2, n))
    for c in range(2):
        ir = low(noise(secs), 4200) * np.exp(-t * 6.9 / secs) * np.clip(t / .02, 0, 1)
        ir /= np.sqrt((ir ** 2).sum())
        out[c] = dry[c] * (1 - wet) + fftconvolve(send, ir)[:n] * wet * .8
    return out

def phrase(buf, notes, at, beat, voice, gain):
    """notes: 'D5:2 E5:1 -:1' (name:beats)"""
    for tok in notes.split():
        name, b = tok.split(':'); b = float(b)
        if name != '-': add(buf, voice(hz(name), b * beat + .08) * gain, at + R.normal(0, .006))
        at += b * beat
    return at

def procession():
    """D Dorian, slow walking pace: drone, frame drum, lute chords, recorder tune"""
    beat = 60 / 66; bar = 4 * beat; bars = 24; N = int((bars * bar + 6) * SR)
    dr, lu, fl, pc = (np.zeros(N) for _ in range(4))
    add(dr, drone(hz('D2'), bars * bar + 3) * .5 + drone(hz('A2'), bars * bar + 3) * .28, 0)
    chords = dict(Dm='D3 A3 D4 F4', C='C3 G3 C4 E4', G='G2 D3 G3 B3', Am='A2 E3 A3 C4', F='F2 C3 F3 A3')
    prog = 'Dm Dm C Dm Dm G C Dm'.split() + 'F C Dm Am F C Am Dm'.split() + 'Dm Dm C Dm Dm G C Dm'.split()
    for i, ch in enumerate(prog):
        ns = chords[ch].split()
        for j, k in enumerate([0, 1, 2, 3, 2, 1, 3, 2]):
            add(lu, pluck(hz(ns[k]), 1.7, .45) * (.5 if j % 4 else .7), i * bar + j * beat / 2 + R.normal(0, .008))
        if i >= 2:
            for b, s in ((0, 1), (1.5, .35), (2, .6), (3.5, .25)):
                add(pc, drum(s), i * bar + b * beat)
    a = 'D5:2 E5:1 F5:1 G5:1.5 F5:.5 E5:2 C5:1 D5:1 E5:1 C5:1 D5:4 ' 'A4:1 C5:1 D5:2 B4:1.5 C5:.5 D5:2 E5:1 D5:1 C5:1 E5:1 D5:4'
    b = 'A5:2 G5:1 F5:1 E5:2 C5:2 D5:1 F5:1 E5:1 D5:1 E5:4 ' 'F5:1 G5:1 A5:2 G5:1.5 F5:.5 E5:2 C5:1 E5:1 D5:1 C5:1 D5:4'
    phrase(fl, ' '.join(a.split()[:11]), 2 * bar, beat, flute, .3)
    phrase(fl, b, 8 * bar, beat, flute, .3)
    phrase(fl, a, 16 * bar, beat, flute, .3)
    return hall([(dr * .11, 0), (lu * .55, -.35), (fl * .75, .25), (pc * .5, .05)], 3.0, .3)

def lute_alone():
    """A minor, three in a bar: a solo lute over a quiet drone"""
    beat = 60 / 84; bar = 3 * beat; bars = 32; N = int((bars * bar + 6) * SR)
    dr, ba, me = (np.zeros(N) for _ in range(3))
    add(dr, drone(hz('A2'), bars * bar + 3, 700) * .16, 0)
    chords = dict(Am='A2 E3 A3', G='G2 D3 B3', F='F2 C3 A3', E='E2 B2 G#3', C='C3 G3 E4', Dm='D3 A3 F4')
    prog = 'Am G F E Am C G Am'.split() * 2 + 'C G Am E F C Dm E'.split() + 'Am G F E Am C E Am'.split()
    for i, ch in enumerate(prog):
        ns = chords[ch].split()
        for j, k in enumerate([0, 1, 2]):
            add(ba, pluck(hz(ns[k]), 2.2, .35, .997) * (.75 if j == 0 else .42), i * bar + j * beat + R.normal(0, .01))
    A = ['E4:1 A4:1 B4:1', 'B4:2 G4:1', 'A4:1 C5:1 A4:1', 'G#4:2 B4:1', 'C5:1 B4:.5 A4:.5 E4:1', 'G4:2 E5:1', 'D5:1 C5:.5 B4:.5 G4:1', 'A4:3']
    B = ['E5:2 D5:.5 C5:.5', 'B4:1 D5:2', 'C5:1 E5:1 C5:1', 'B4:3', 'A4:1 C5:1 F5:1', 'E5:2 C5:1', 'D5:1 F5:1 A4:1', 'B4:2 G#4:1']
    C = A[:6] + ['B4:1 A4:1 G#4:1', 'A4:3']
    mel = lambda f, d: pluck(f, d + .9, .75, .997)
    for i, m in enumerate(A + A + B + C): phrase(me, m, i * bar, beat, mel, .62 if i >= 4 else 0)
    return hall([(dr * .26, 0), (ba * .55, -.25), (me * .62, .2)], 2.4, .28)

def deep_halls():
    """E Phrygian, no pulse: low drones, far bells and drum, a few harp notes"""
    d = 84; N = int((d + 8) * SR); dr, be, ha, pc, fl = (np.zeros(N) for _ in range(5))
    add(dr, drone(hz('E2'), d, 500) * .5 + drone(hz('B2'), d, 600) * .22, 0)
    add(dr, drone(hz('F2'), 16, 420) * .28, 30); add(dr, drone(hz('F2'), 14, 420) * .25, 62)
    for at, n in ((4, 'E4'), (19, 'B3'), (33, 'F4'), (47, 'E4'), (58, 'C4'), (73, 'E3')):
        add(be, bell(hz(n)) * .4, at)
    for at, notes in ((9, 'E4 G4 B4 C5 B4'), (24, 'E5 D5 B4'), (39, 'F4 A4 C5 E5'), (52, 'B4 C5 B4 G4 F4 E4'), (67, 'E4 B4 E5 F5 E5')):
        for i, n in enumerate(notes.split()): add(ha, pluck(hz(n), 4, .6, .998) * .5, at + i * .62 + R.normal(0, .04))
    for at in (14, 15.1, 43, 44.1, 69, 70.1, 79): add(pc, drum(.8, 55), at)
    phrase(fl, 'B4:3 C5:1 B4:2 G4:4', 30, 1.0, lambda f, d: flute(f, d, .09), .16)
    phrase(fl, 'E5:2 F5:1 E5:3 -:1 D5:1 B4:5', 60, 1.0, lambda f, d: flute(f, d, .09), .14)
    return hall([(dr * .2, 0), (be * .45, .4), (ha * .55, -.3), (pc * .55, 0), (fl * .8, -.1)], 4.5, .45)

# ---------------------------------------------------------------- creature sounds
def rough(x, rate, depth):
    t = np.arange(len(x)) / SR
    return x * (1 - depth * (.5 + .5 * np.sin(2 * np.pi * rate * t + 4 * wobble(len(x) / SR, 9)[:len(x)])))

def voiced(f0, d, formants, bws=(90, 110, 160), gains=(1, .7, .35), breath=.08, jitter=.02):
    n = int(d * SR); f = f0 if np.ndim(f0) else np.full(n, f0)
    f = f * (1 + jitter * wobble(d, 40))
    src = low(osc(f), 3500, 1) + breath * noise(d)
    F = np.tile(np.asarray(formants, float), (n, 1)) if np.ndim(formants[0]) == 0 else formants
    return reson(src, F, bws, gains)

def glide(d, *pts): return np.interp(np.linspace(0, 1, int(d * SR)), np.linspace(0, 1, len(pts)), pts)

def growl(i):
    d = R.uniform(.8, 1.5); f = glide(d, 70, R.uniform(85, 110), 62)
    y = voiced(f, d, (420, 900, 2200), (130, 180, 300), breath=.3, jitter=.12)
    y = rough(y, R.uniform(24, 34), .7) * env(len(y), .12, .35)
    if i % 3 == 2:  # a bark
        y = np.zeros(int(.9 * SR))
        for at in (0, R.uniform(.28, .4)):
            b = voiced(glide(.2, 190, 310, 150), .2, (650, 1300, 2500), breath=.5, jitter=.1) * env(int(.2 * SR), .008, .12)
            add(y, b, at)
    return y
def roar(i):
    d = R.uniform(1.4, 2.1); f = glide(d, 55, R.uniform(100, 135), 90, 48)
    F = np.stack([glide(d, 300, 620, 400), glide(d, 700, 1100, 800), glide(d, 2000, 2400, 2000)], 1)
    y = voiced(f, d, F, (140, 200, 320), breath=.45, jitter=.18); y = np.tanh(norm(y, 2.5))
    return rough(y, 30, .45) * env(len(y), .18, .6)
def hiss(i):
    d = R.uniform(.6, 1.3); y = band(noise(d), R.uniform(2800, 3800), 9000)
    y *= env(len(y), .05 if i % 2 else .25, .4) * (.8 + .2 * wobble(d, 14))
    if i % 3 == 1: y = rough(y, 17, .8)
    return y * .7
def chitter(i):
    y = np.zeros(int(1.2 * SR)); at = 0
    f = R.uniform(1800, 3200)
    while at < R.uniform(.5, 1.0):
        d = .018; c = band(noise(d), f * .8, f * 1.6) + .4 * np.sin(2 * np.pi * f * t_(d))
        add(y, c * np.exp(-t_(d) * 220), at); at += R.uniform(.022, .07) if R.random() < .85 else .14
    return y
def squeak(i):
    y = np.zeros(int(.9 * SR)); at = 0
    for _ in range(R.integers(2, 6)):
        d = R.uniform(.04, .11); f = R.uniform(2600, 4200)
        add(y, osc(glide(d, f, f * 1.35, f * .8), 'sine') * env(int(d * SR), .008, .02), at); at += d + R.uniform(.03, .11)
    return y * .5
def hoot(i):
    y = np.zeros(int(1.6 * SR)); at = 0; f = R.uniform(260, 380)
    for k in range(R.integers(3, 6)):
        d = .17 if k < 3 else .24; up = 1 + k * .12
        add(y, voiced(glide(d, f * up, f * up * 1.7), d, (600, 1100, 2400), breath=.15) * env(int(d * SR), .03, .07), at); at += d + .07
    return y
def screech(i):
    d = R.uniform(.5, 1.0); f = glide(d, 700, R.uniform(1200, 1600), 650)
    y = voiced(f * (1 + .05 * np.sin(2 * np.pi * 28 * t_(d))), d, (1500, 2600, 3800), (200, 300, 400), breath=.25)
    return y * env(len(y), .04, .25) * .7
def squelch(i):
    y = np.zeros(int(1.3 * SR))
    for _ in range(R.integers(4, 9)):
        d = R.uniform(.08, .24); f = R.uniform(220, 1300)
        F = np.stack([glide(d, f, f * R.uniform(.35, 2.6))] * 1, 1)
        b = reson(noise(d) * .3 + osc(glide(d, f * .3, f * .15)), F, (90,), (1,))
        add(y, b * env(len(b), .02, d * .6), R.uniform(0, .9))
    return y
def bubble(i):
    y = np.zeros(int(1.0 * SR))
    for _ in range(R.integers(5, 12)):
        d = R.uniform(.03, .09); f = R.uniform(240, 800)
        add(y, osc(glide(d, f, f * 2.1), 'sine') * env(int(d * SR), .005, d * .7), R.uniform(0, .8))
    return y * .7
def croak(i):
    y = np.zeros(int(1.4 * SR)); f = R.uniform(75, 130); at = 0
    for _ in range(R.integers(1, 4)):
        d = R.uniform(.2, .4)
        b = voiced(glide(d, f, f * 1.25, f * .9), d, (500, 1400, 2300), (100, 150, 250), breath=.1)
        add(y, rough(b, R.uniform(26, 40), .95) * env(len(b), .02, .1), at); at += d + R.uniform(.1, .25)
    return y
def moan(i):
    d = R.uniform(1.4, 2.3); f0 = R.uniform(80, 130); f = glide(d, f0, f0 * 1.15, f0 * .7)
    F = np.stack([glide(d, 350, 700, 300), glide(d, 800, 1150, 750), glide(d, 2300, 2500, 2200)], 1)
    y = voiced(f, d, F, breath=.35, jitter=.07)
    return rough(y, R.uniform(7, 15), .5) * env(len(y), .35, .7)
def rattle(i):
    y = np.zeros(int(1.3 * SR)); at = R.uniform(0, .1)
    while at < R.uniform(.6, 1.1):
        d = .06; f = R.uniform(700, 1900); t = t_(d)
        add(y, (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 2.3 * t) + .8 * high(noise(d), 3000)) * np.exp(-t * 110) * R.uniform(.3, 1), at)
        at += R.uniform(.03, .13)
    return y
def whisper(i):
    d = R.uniform(2.0, 2.8); n = noise(d); k = int(d * SR)
    F = np.stack([glide(d, *R.uniform(400, 900, 4)), glide(d, *R.uniform(1100, 2400, 4)), glide(d, *R.uniform(2600, 3600, 4))], 1)
    y = reson(n, F, (60, 80, 120), (1, .8, .4))
    f = R.uniform(300, 520); y = y + .25 * norm(osc(glide(d, f, f * 1.3, f * .8) * (1 + .02 * np.sin(2 * np.pi * 5 * t_(d))), 'sine'), np.abs(y).max() + 1e-9)
    return y * env(k, .8, 1.1) * (.7 + .3 * wobble(d, 6))
def grind(i):
    d = R.uniform(.9, 1.6); y = low(noise(d), 500) + .6 * band(noise(d), 900, 2000) * np.clip(wobble(d, 25), 0, None)
    y = rough(y, R.uniform(11, 19), .8) * env(len(y), .2, .35)
    t = t_(.5); add(y, (np.sin(2 * np.pi * 58 * t) + .4 * low(noise(.5), 900)) * np.exp(-t * 11) * 2.5, d - .45)
    return y
def whirr(i):
    d = R.uniform(1.0, 1.6); f = glide(d, 90, R.uniform(220, 420), R.uniform(150, 300), 80)
    y = band(osc(f) + .6 * osc(f * 2.02), 300, 4200) * env(int(d * SR), .15, .3)
    for at in R.uniform(0, d - .1, 5):
        t = t_(.05); add(y, np.sin(2 * np.pi * R.uniform(1500, 3500) * t) * np.exp(-t * 90) * 1.5, at)
    return y
def creak(i):
    d = R.uniform(1.0, 1.7); f = glide(d, *R.uniform(18, 70, 5)); n = int(d * SR)
    clicks = (np.diff(np.floor(np.cumsum(f) / SR), prepend=0) > 0).astype(float)
    F = np.stack([glide(d, *R.uniform(500, 900, 3)), glide(d, *R.uniform(1500, 2100, 3))], 1)
    return reson(clicks + .004 * noise(d), F, (45, 70), (1, .6)) * env(n, .1, .3)
def hum(i):
    d = R.uniform(1.6, 2.4); t = t_(d); f = R.choice([330, 392, 440, 523, 587])
    y = sum(np.sin(2 * np.pi * f * m * t + 3 * wobble(d, 1.5)[:len(t)]) * a for m, a in ((1, 1), (1.5, .6), (2.01, .4), (3.02, .15)))
    return y * env(len(t), .6, .9) * (.75 + .25 * np.sin(2 * np.pi * R.uniform(3, 7) * t)) * .4

# ---------------------------------------------------------------- chatter: nonsense speech from vowels and consonants
VOWELS = dict(a=(750, 1150, 2500), e=(500, 1850, 2500), i=(320, 2200, 2900), o=(500, 850, 2400), u=(340, 700, 2300), ae=(660, 1650, 2400), uh=(560, 1350, 2450))
# pitch Hz, formant scale, seconds a syllable, extras
VOICES = dict(
    man=dict(f=118, k=1.0, s=.17), woman=dict(f=215, k=1.17, s=.16), small=dict(f=290, k=1.38, s=.115),
    gruff=dict(f=95, k=.9, s=.17, grit=.45), deep=dict(f=68, k=.72, s=.24, grit=.25), croaky=dict(f=105, k=1.05, s=.16, pulse=31),
    bleat=dict(f=150, k=1.0, s=.18, trem=(9, .09), grit=.35), sibilant=dict(f=130, k=1.1, s=.19, hiss=.9, breath=.5),
    chant=dict(f=104, k=.95, s=.3, flat=True), eerie=dict(f=250, k=1.25, s=.26, trem=(6, .05), double=1.5),
)

def speech(v, i):
    base = v['f'] * R.uniform(.92, 1.1); k = v['k']; mood = i % 3  # statement, question, exclamation
    count = int(R.integers(4, 10)); sylls = []
    for _ in range(count):
        sylls.append((R.choice(['', 'b', 'd', 'g', 'm', 'n', 'l', 'w', 'y', 's', 't', 'k', 'z']), R.choice(list(VOWELS)), v['s'] * R.uniform(.75, 1.35), R.random() < .14))
    total = sum(s[2] + (.16 if s[3] else 0) for s in sylls) + .2
    n = int(total * SR); F = np.tile(np.array(VOWELS['uh'], float) * k, (n, 1)); f0 = np.full(n, float(base)); amp = np.zeros(n); burst = np.zeros(n)
    at = .03; prev = np.array(VOWELS['uh'], float) * k
    for j, (c, vow, d, gap) in enumerate(sylls):
        a = int(at * SR); m = int(d * SR); target = np.array(VOWELS[vow], float) * k
        start = dict(w=(300, 600, 2200), y=(280, 2300, 3000), l=(350, 1200, 2600), m=(280, 1000, 2200), n=(280, 1500, 2400)).get(c)
        start = np.array(start, float) * k if start is not None else (prev + target) / 2
        g = min(m, int(.06 * SR))
        F[a:a + g] = start + (target - start) * np.linspace(0, 1, g)[:, None]; F[a + g:a + m] = target; F[a + m:] = target; prev = target
        x = j / max(1, count - 1)
        if not v.get('flat'):
            pitch = base * (1 + .22 * R.uniform(-1, 1)) * (1 - .12 * x)
            if mood == 1 and j == count - 1: pitch = base * 1.45
            if mood == 2: pitch *= 1.18 - .2 * x
        else: pitch = base * (1.12 if j % 5 == 3 else 1)
        f0[a:a + m] = np.linspace(pitch * 1.04, pitch * (1.2 if mood == 1 and j == count - 1 else .93), m)[:len(f0[a:a + m])]
        e = env(m, .025, .05) * R.uniform(.7, 1)
        if c in ('m', 'n'): e[:int(.04 * SR)] *= .45
        if c in ('b', 'd', 'g', 't', 'k'):
            e[:int(.028 * SR)] *= .05
            lo = dict(b=(300, 1500), d=(2500, 6000), g=(1200, 3000), t=(3500, 8000), k=(1500, 4000))[c]
            add(burst, band(noise(.022), *lo) * np.linspace(1, 0, int(.022 * SR)) * .25, at + .018)
        if c in ('s', 'z'):
            add(burst, band(noise(.07), 4000, 9000) * env(int(.07 * SR), .02, .03) * .12, at); e[:int(.05 * SR)] *= .25
        amp[a:a + m] = e
        at += d + (.16 if gap else 0)
    amp = low(amp, 60, 1)
    if 'trem' in v: f0 = f0 * (1 + v['trem'][1] * np.sin(2 * np.pi * v['trem'][0] * t_(total)[:n]))
    f0 = low(f0 - base, 25, 1) + base
    src = low(osc(f0 * (1 + .012 * wobble(total, 30))), 3200, 1) + v.get('breath', .06) * noise(total)[:n]
    if 'double' in v: src = src + .5 * low(osc(f0 * v['double']), 3000, 1)
    y = reson(src, F, (80, 100, 150), (1, .75, .4)) * amp
    if 'grit' in v: y = rough(y, 42, v['grit'])
    if 'pulse' in v: y = rough(y, v['pulse'], .85)
    y = norm(y, 1) + norm(burst, .35 if burst.any() else 0)
    if 'hiss' in v: y = y + band(noise(total)[:n], 4500, 9000) * np.clip(wobble(total, 9), 0, None)[:n] * v['hiss'] * .25 * low(amp, 8, 1)
    return y

def finish(x):
    x = high(x, 45, 1); x = norm(x, 1)
    f = int(.006 * SR); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    # even out loudness between families without clipping
    return x * min(.95, .2 / (np.sqrt(np.mean(x[np.abs(x) > .02] ** 2)) + 1e-9))

def mp3(path, data, rate):
    ch = 1 if data.ndim == 1 else data.shape[0]
    pcm = (np.clip(data.T, -1, 1) * 32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', str(ch), '-i', '-', '-ar', str(rate), '-c:a', 'libmp3lame', '-b:a', '96k' if ch == 2 else '48k', path], input=pcm, check=True)

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    index = dict(music=[], fx={})
    for name, make in (('procession', procession), ('lute', lute_alone), ('halls', deep_halls)):
        y = make(); y = norm(y, .85)
        y[:, -SR * 3:] *= np.linspace(1, 0, SR * 3)
        mp3(OUT + f'music-{name}.mp3', y, 44100); index['music'].append(f'music-{name}.mp3')
        print(name, round(y.shape[1] / SR), 's')
    fams = [(f.__name__, f, 5) for f in (growl, roar, hiss, chitter, squeak, hoot, screech, squelch, bubble, croak, moan, rattle, whisper, grind, whirr, creak, hum)]
    fams += [('say-' + k, (lambda v: lambda i: speech(v, i))(v), 8) for k, v in VOICES.items()]
    for name, make, count in fams:
        clips = [finish(make(i)) for i in range(count)]
        gap = np.zeros(int(.15 * SR)); at = .15; slots = []; parts = [gap]
        for c in clips:
            slots.append([round(at, 3), round(len(c) / SR, 3)]); parts += [c, gap]; at += (len(c) + len(gap)) / SR
        mp3(OUT + name + '.mp3', np.concatenate(parts), 32000)
        index['fx'][name] = slots
    json.dump(index, open(OUT + 'index.json', 'w'), separators=(',', ':'))
    print(sum(os.path.getsize(OUT + f) for f in os.listdir(OUT)) // 1024, 'KB')
