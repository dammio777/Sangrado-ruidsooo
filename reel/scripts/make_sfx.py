"""Synthesised SFX bed for the reel (no samples, no music).
Needle drop at frame 9 and a low vinyl crackle under everything; the crackle
comes forward only during the flip scene (brief §5). Music is added later
(licensed track) on top of this stem."""
import sys, wave
import numpy as np

SR, FPS = 48000, 30
rng = np.random.default_rng(13)

def onepole_lp(x, fc):
    a = np.exp(-2 * np.pi * fc / SR); y = np.empty_like(x); s = 0.0
    for i, v in enumerate(x):
        s = (1 - a) * v + a * s; y[i] = s
    return y

def crackle(n):
    out = np.zeros(n)
    k = rng.poisson(26 * n / SR)
    pos = rng.integers(0, n - 200, k)
    amp = rng.pareto(3.0, k) * 0.08 * rng.choice([-1, 1], k)
    t = np.arange(120)
    for p, a in zip(pos, amp):
        out[p:p + 120] += a * np.exp(-t / 9.0) * np.cos(t * rng.uniform(0.6, 1.6))
    hiss = onepole_lp(rng.standard_normal(n) * 0.02, 2500)
    return out + hiss

def needle(n_total, at):
    out = np.zeros(n_total); n = int(0.45 * SR); t = np.arange(n) / SR
    thump = np.sin(2 * np.pi * 55 * t) * np.exp(-t / 0.09) * 0.9
    click = rng.standard_normal(n) * np.exp(-t / 0.004) * 0.5
    rumble = onepole_lp(rng.standard_normal(n) * 0.15, 180) * np.exp(-t / 0.2)
    out[at:at + n] = (thump + click + rumble)[: n_total - at]
    return out

def thump(n_total, at, gain, f=70, dec=0.06):
    out = np.zeros(n_total); n = int(0.3 * SR); t = np.arange(n) / SR
    x = np.sin(2 * np.pi * f * t) * np.exp(-t / dec) + rng.standard_normal(n) * np.exp(-t / 0.003) * 0.4
    out[at:at + n] = (x * gain)[: n_total - at]
    return out

def swoosh(n_total, at, length, gain):
    out = np.zeros(n_total); n = int(length * SR)
    env = np.sin(np.linspace(0, np.pi, n)) ** 2
    x = onepole_lp(rng.standard_normal(n), 900) * env
    out[at:at + n] = (x * gain)[: n_total - at]
    return out

def make(frames, flip_range, arm_drop, arm_lift, path):
    fr = lambda f: int(f / FPS * SR)
    n = fr(frames)
    bed = crackle(n)
    gain = np.full(n, 10 ** (-38 / 20))          # bed, meant to sit ~30 dB under the music
    f0, f1 = fr(flip_range[0]), fr(flip_range[1])
    ramp = int(0.15 * SR)
    fg = 10 ** (-20 / 20)
    gain[f0:f1] = fg
    gain[f0 - ramp:f0] = np.linspace(gain[0], fg, ramp)
    gain[f1:f1 + ramp] = np.linspace(fg, gain[0], ramp)
    sig = bed * gain + needle(n, fr(9)) * 10 ** (-4 / 20)
    sig += thump(n, fr(arm_drop), 10 ** (-12 / 20))                       # stylus lands
    sig += swoosh(n, fr(flip_range[0] + 10), 1.1, 10 ** (-26 / 20))       # record turned over
    sig += thump(n, fr(arm_lift), 10 ** (-18 / 20), f=120, dec=0.03)      # arm lifts, end of side
    sig[:int(0.01 * SR)] *= np.linspace(0, 1, int(0.01 * SR))
    sig[-int(0.05 * SR):] *= np.linspace(1, 0, int(0.05 * SR))
    peak = np.max(np.abs(sig))
    if peak > 10 ** (-1.5 / 20):
        sig *= 10 ** (-1.5 / 20) / peak
    st = np.stack([sig, np.roll(sig, 7) * 0.96], 1)
    pcm = (np.clip(st, -1, 1) * 32767).astype("<i2")
    with wave.open(path, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    print(path, frames / FPS, "s")

# Event frames follow src/Root.tsx (v2): scene starts + local times.
out = sys.argv[1]
make(1800, (1188, 1260), 36 + 52, 1548 + 202 + 6, f"{out}/sfx-60s.wav")
make(450, (210, 282), 36 + 52, 348 + 52 + 6, f"{out}/sfx-15s.wav")
