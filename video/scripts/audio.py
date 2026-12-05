"""Banda sonora guía, original (sintetizada aquí, sin muestras ni licencias de terceros).
Ritmo champeta/salsa choke a 112,5 BPM (1 pulso = 16 cuadros a 30 fps), clave 3-2,
chisporroteo de plancha en la escena 0 (−18 dB), "slap" en cada sticker principal (−20 dB),
pasa-bajos de 1 s al caer la noche y corte seco en el último pulso.
Uso: python3 scripts/audio.py  → public/mix30.wav, public/mix12.wav (luego loudnorm a −14 LUFS).
Si se usa música de la biblioteca de Instagram, se apaga la capa `music` y se dejan los efectos.
"""
import numpy as np, wave, sys, os
from scipy.signal import butter, lfilter, sosfilt

SR = 48000
FPS = 30
BEAT_F = 16  # cuadros por pulso → 112,5 BPM
rng = np.random.default_rng(7)
f2s = lambda f: int(round(f / FPS * SR))

def env(n, a=0.002, d=0.2):
    t = np.arange(n) / SR
    e = np.minimum(1, t / a) * np.exp(-t / d)
    return e

def kick():
    n = int(0.35 * SR); t = np.arange(n) / SR
    f = 45 + 95 * np.exp(-t * 28)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.001, 0.16) * 0.95

def snare():
    n = int(0.22 * SR); t = np.arange(n) / SR
    noise = rng.standard_normal(n)
    sos = butter(2, [1400, 7000], 'bandpass', fs=SR, output='sos')
    body = np.sin(2 * np.pi * 190 * t) * env(n, 0.001, 0.05) * 0.5
    return (sosfilt(sos, noise) * env(n, 0.001, 0.07) * 0.6 + body)

def shaker(acc=1.0):
    n = int(0.06 * SR)
    sos = butter(2, 6000, 'highpass', fs=SR, output='sos')
    return sosfilt(sos, rng.standard_normal(n)) * env(n, 0.004, 0.018) * 0.16 * acc

def clave():
    n = int(0.12 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 2500 * t) * 0.6 + np.sin(2 * np.pi * 1700 * t) * 0.4) * env(n, 0.0005, 0.03) * 0.28

def bass(freq, dur):
    n = int(dur * SR); t = np.arange(n) / SR
    w = np.sin(2 * np.pi * freq * t) + 0.25 * np.sin(2 * np.pi * 2 * freq * t) + 0.1 * np.sin(2 * np.pi * 3 * freq * t)
    return w * env(n, 0.004, dur * 0.6) * 0.42

def stab(freqs, dur=0.18):
    n = int(dur * SR); t = np.arange(n) / SR
    w = sum(np.sign(np.sin(2 * np.pi * f * t)) * 0.3 + np.sin(2 * np.pi * f * t) for f in freqs)
    sos = butter(2, 2600, 'lowpass', fs=SR, output='sos')
    return sosfilt(sos, w) * env(n, 0.003, 0.07) * 0.11

def sizzle(n):
    sos = butter(2, [2500, 9000], 'bandpass', fs=SR, output='sos')
    crackle = (rng.random(n) > 0.9965) * rng.standard_normal(n) * 3
    base = rng.standard_normal(n) * 0.35
    return sosfilt(sos, base + crackle)

def slap():
    n = int(0.16 * SR); t = np.arange(n) / SR
    thump = np.sin(2 * np.pi * (90 + 160 * np.exp(-t * 40)) * t) * env(n, 0.0005, 0.05)
    sos = butter(2, 1800, 'highpass', fs=SR, output='sos')
    snap = sosfilt(sos, rng.standard_normal(n)) * env(n, 0.0003, 0.012)
    return thump * 0.8 + snap * 0.6

def place(buf, clip, at, gain=1.0):
    if at >= len(buf): return
    end = min(len(buf), at + len(clip)); buf[at:end] += clip[: end - at] * gain

def db(x): return 10 ** (x / 20)

# Progresión La menor – Fa – Do – Sol (Am F C G), bajo sincopado tipo champeta
ROOTS = [110.0, 87.31, 65.41 * 2, 98.0]
CHORDS = [[220, 261.6, 329.6], [174.6, 220, 261.6], [261.6, 329.6, 392], [196, 246.9, 293.7]]

def music(total_f, offset_f):
    n = f2s(total_f); m = np.zeros(n)
    beat_s = BEAT_F / FPS
    b = 0
    while True:
        t0 = offset_f + b * BEAT_F
        if t0 >= total_f: break
        at = f2s(t0); bar, pos = divmod(b, 4); ch = bar % 4
        place(m, kick(), at, 1.0 if pos in (0, 2) else 0.0)
        if pos in (1, 3): place(m, snare(), at, 0.8)
        for s in range(4):  # semicorcheas de shaker
            place(m, shaker(1.0 if s == 2 else 0.6), at + int(s * beat_s / 4 * SR))
        # clave 3-2 sobre dos compases
        two = bar % 2; clv = {0: [0, 1.5, 3], 1: [1, 2]}[two]
        for c in clv:
            if pos <= c < pos + 1: place(m, clave(), at + int((c - pos) * beat_s * SR))
        # bajo: 0, 1.5, 2, 3.5
        for bb in (0, 1.5, 2, 3.5):
            if pos <= bb < pos + 1:
                f = ROOTS[ch] * (2 if bb == 3.5 else 1)
                place(m, bass(f, beat_s * 0.7), at + int((bb - pos) * beat_s * SR))
        # stabs a contratiempo
        place(m, stab(CHORDS[ch]), at + int(0.5 * beat_s * SR))
        b += 1
    return m

def lowpass_sweep(x, a, b):
    """Pasa-bajos que baja a ~400 Hz y vuelve entre las muestras a..b."""
    seg = x[a:b].copy(); n = len(seg)
    out = np.zeros(n); y = 0.0
    fc = 400 + (9000 - 400) * (np.abs(np.linspace(-1, 1, n)) ** 1.5)
    alpha = 1 - np.exp(-2 * np.pi * fc / SR)
    for i in range(n):
        y += alpha[i] * (seg[i] - y); out[i] = y
    x[a:b] = out
    return x

def write(path, mono):
    st = np.stack([mono, mono], 1)
    st = np.clip(st, -1, 1)
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((st * 32767).astype('<i2').tobytes())

def build(total_f, offset_f, slaps, night=None, sizzle_f=(0, 30)):
    mus = music(total_f, offset_f) * db(-6)
    if night: mus = lowpass_sweep(mus, f2s(night[0]), f2s(night[1]))
    fx = np.zeros_like(mus)
    a, b = f2s(sizzle_f[0]), f2s(sizzle_f[1] + 40)
    z = sizzle(b - a) * np.concatenate([np.ones(f2s(sizzle_f[1]) - a), np.linspace(1, 0, b - f2s(sizzle_f[1]))])
    fx[a:b] += z * db(-18) * 2.2
    for s in slaps: place(fx, slap(), f2s(s), db(-20) * 3)
    mix = mus + fx
    # corte seco al final (sin cola)
    return mix / (np.max(np.abs(mix)) + 1e-9) * 0.8

out = os.path.join(os.path.dirname(__file__), '..', 'public')
# 30 s: pulsos en 4 + 16k → el corte final (900) cae en pulso. Slaps: escena 0 (C 10), escena 3 (stickers), escena 8 (C 0).
S3 = 276; S8 = 740
write(os.path.join(out, 'mix30.wav'), build(900, 4, [10, S3 + 16, S3 + 22, S3 + 28, S3 + 34, S8], night=(474, 504)))
# 12 s: pulsos en 8 + 16k → 360 cae en pulso.
write(os.path.join(out, 'mix12.wav'), build(360, 8, [10, 232]))
print('ok')
