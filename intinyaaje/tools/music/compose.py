#!/usr/bin/env python3
"""Backsound orisinal v2 per episode (semua not & suara dibuat di sini -> aman Content ID).
- Aransemen FluidR3_GM (MIT) berlapis + drum sintesis (kick/clap/hat) + sub 808
- Disinkronkan ke narasi (words.json): hit detik 0 -> groove -> riser & drop di slogan
  -> jeda dramatis sebelum "Jadi" -> resolusi tenang di kartu INTINYA
- Mastering pedalboard: HPF, dip ~3 kHz (ruang untuk suara), kompresor, reverb, limiter
- SFX kontekstual dari <ep>/sfx.json: [["jenis","frasa",offset,gain], ...]
  jenis: boom, whoosh, whoosh_dn, ding, zap, splash, thunder, hiss, click, clank, pop, explode
Pakai: compose.py <episode_dir> <mood: tegang|penasaran|sains> [seed]
"""
import sys, json, os, subprocess, random, tempfile
import numpy as np
import mido
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from pedalboard import Pedalboard, HighpassFilter, PeakFilter, Compressor, Reverb, Limiter, LowShelfFilter, Chorus

SR = 44100
SF2 = '/usr/share/sounds/sf2/FluidR3_GM.sf2'
MOODS = {
 'tegang':    dict(bpm=140, root=50, prog=[(0,'m'),(-4,'M'),(3,'M'),(-2,'M')], layers=[(48,52),(89,40),(4,44)], arp=46, bass=38, step=0.25, trap=True),
 'penasaran': dict(bpm=100, root=57, prog=[(0,'m'),(-4,'M'),(3,'M'),(-2,'M')], layers=[(48,50),(4,50),(89,34)], arp=45, bass=33, step=0.5, trap=False),
 'sains':     dict(bpm=116, root=55, prog=[(0,'M'),(-5,'M'),(-3,'m'),(-7,'M')], layers=[(48,48),(4,52),(88,34)], arp=11, bass=38, step=0.5, trap=False),
}
R = np.random.default_rng(7)

def bp(x, lo, hi, order=2):
    return sosfilt(butter(order, [lo, hi], btype='band', fs=SR, output='sos'), x)
def lp(x, f, order=2):
    return sosfilt(butter(order, f, btype='low', fs=SR, output='sos'), x)
def hp(x, f, order=2):
    return sosfilt(butter(order, f, btype='high', fs=SR, output='sos'), x)
def T(d): return np.arange(int(d * SR)) / SR

# ---------- drum & SFX sintesis
def kick():
    t = T(0.45); f = 48 + 110 * np.exp(-t * 28)
    return np.tanh(2.2 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7)) * 0.9 + hp(R.standard_normal(len(t)), 3000) * np.exp(-t * 200) * 0.15
def clap():
    t = T(0.35); n = bp(R.standard_normal(len(t)), 900, 5000)
    env = np.exp(-t * 18) + sum(np.exp(-np.maximum(0, t - d) * 120) * (t >= d) for d in (0.0, 0.012, 0.024)) * 0.6
    return n * env * 0.5
def hat(open_=False):
    t = T(0.25 if open_ else 0.06); n = hp(R.standard_normal(len(t)), 7000, 4)
    return n * np.exp(-t * (12 if open_ else 70)) * 0.35
def sub(f, d):
    t = T(d); return np.sin(2 * np.pi * f * t) * np.exp(-t * 2.5) * np.minimum(1, t * 300) * 0.55
def boom(d=1.4):
    t = T(d); f = 32 + 75 * np.exp(-t * 9)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.4)
    return np.tanh(1.8 * (x + lp(R.standard_normal(len(t)), 300) * np.exp(-t * 14) * 0.8))
def whoosh(d=0.55, up=True):
    t = T(d); nz = R.standard_normal(len(t)); y = np.zeros_like(nz); L = len(nz); seg = 32
    for i in range(seg):
        a, b = i * L // seg, (i + 1) * L // seg; k = i / seg if up else 1 - i / seg
        fc = 300 + 5000 * k ** 2
        y[a:b] = bp(nz, max(80, fc * 0.3), min(18000, fc * 3.0))[a:b]
    y *= np.sin(np.pi * t / d) ** 2; y /= np.abs(y).max() + 1e-6
    pan = np.linspace(-0.7, 0.7, L) if up else np.linspace(0.7, -0.7, L)
    return np.stack([y * (1 - pan) / 2, y * (1 + pan) / 2], 1) * 1.3
def riser(d):
    t = T(d); f = 200 * 2 ** (3 * t / d)
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.2 + np.sin(2 * np.pi * np.cumsum(f * 1.5) / SR) * 0.1
    nz = whoosh(d, True)[:, 0] * 0.6; L = min(len(tone), len(nz))
    return (tone[:L] + nz[:L]) * (t[:L] / d) ** 2.5
def ding():
    t = T(1.6)
    return sum(np.sin(2 * np.pi * f * t) * g * np.exp(-t * k) for f, g, k in [(1318.5, .6, 3), (2637, .2, 5), (1975.5, .28, 4)]) * np.minimum(1, t * 500)
def zap(d=0.6):
    t = T(d); buzz = np.sign(np.sin(2 * np.pi * 100 * t)) * 0.3 + np.sin(2 * np.pi * 50 * t) * 0.2
    crack = hp(R.standard_normal(len(t)), 2500) * (R.random(len(t)) < 0.02).astype(float) * 3
    sw = np.sin(2 * np.pi * np.cumsum(1800 + 1200 * np.sin(t * 60)) / SR) * 0.15
    return np.tanh((buzz + crack + sw) * np.exp(-t * 2) * 1.5) * 0.7
def splash(d=0.9):
    t = T(d); nz = bp(R.standard_normal(len(t)), 400, 6000)
    bub = sum(np.sin(2 * np.pi * (600 + 900 * R.random()) * t) * np.exp(-np.maximum(0, t - s) * 40) * (t > s) for s in R.random(10) * d * 0.7) * 0.08
    return (nz * np.exp(-t * 6) * np.minimum(1, t * 80) + bub) * 0.7
def thunder(d=2.6):
    t = T(d); crack = hp(R.standard_normal(len(t)), 1500) * np.exp(-t * 25) * 0.8
    rum = lp(R.standard_normal(len(t)), 120, 4) * 6 * np.exp(-t * 1.2) * (0.6 + 0.4 * np.sin(t * 9))
    return np.tanh(crack + rum)
def hiss(d=1.4):
    t = T(d); return hp(R.standard_normal(len(t)), 5000) * np.minimum(1, t * 6) * np.minimum(1, (d - t) * 6) * 0.35
def click():
    t = T(0.05); return np.sin(2 * np.pi * 2500 * t) * np.exp(-t * 300) * 0.8 + hp(R.standard_normal(len(t)), 4000) * np.exp(-t * 400) * 0.4
def clank():
    t = T(1.0); return sum(np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, k in [(523, 6), (1187, 9), (2215, 14), (3407, 20)]) * 0.35 * np.minimum(1, t * 800) + boom(1.0) * 0.3
def pop():
    t = T(0.12); f = 900 * np.exp(-t * 30) + 300
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 35) * 0.6
def explode():
    t = T(2.2); nz = lp(R.standard_normal(len(t)), 900, 2) * 3
    return np.tanh((nz * np.exp(-t * 2.2) + boom(2.2) * 1.2) * 1.2)
def ngorok(d=1.9):
    # dengkur: gergaji rendah + getar + desis, tarik lalu hembus
    t = T(d); f = 58 + 16 * np.sin(np.pi * np.clip(t / 1.1, 0, 1)); ph = np.cumsum(f) / SR; saw = 2 * (ph % 1) - 1
    rattle = .55 + .45 * np.sign(np.sin(2 * np.pi * 23 * t + 2 * np.sin(2 * np.pi * 3 * t)))
    tarik = np.clip(t / .12, 0, 1) * np.clip((1.05 - t) / .10, 0, 1); hembus = np.clip((t - 1.2) / .1, 0, 1) * np.clip((d - t) / .3, 0, 1)
    x = bp(saw * rattle + .14 * R.standard_normal(len(t)), 90, 1500) * tarik + bp(R.standard_normal(len(t)), 500, 2600) * hembus * .22
    return np.tanh(x * 3) * .55
def tin(d=.22):
    t = T(d); x = sum(np.sign(np.sin(2 * np.pi * f * t)) * g for f, g in ((1046, .3), (1318, .25))); return lp(x, 5000) * np.minimum(1, t * 200) * np.minimum(1, (d - t) * 60) * .6
def toet(d=.75):
    t = T(d); f = 392 * (1 + .012 * np.sin(2 * np.pi * 7 * t)) * (1 - .10 * np.exp(-t * 22)); ph = np.cumsum(f) / SR
    return lp(2 * (ph % 1) - 1, 3200) * np.minimum(1, t * 40) * np.minimum(1, (d - t) * 14) * .5
def tok():
    t = T(.16); return (np.sin(2 * np.pi * 210 * t) * np.exp(-t * 38) + hp(R.standard_normal(len(t)), 1800) * np.exp(-t * 220) * .4) * .9
def petok():
    y = []
    for f0, d in ((620, .09), (680, .09), (900, .26)):
        t = T(d); f = f0 * (1 + .25 * np.sin(np.pi * t / d)); ph = np.cumsum(f) / SR; y += [bp(2 * (ph % 1) - 1, 500, 3800) * np.sin(np.pi * t / d) * .7, np.zeros(int(.05 * SR))]
    return np.concatenate(y)
def letus():
    t = T(1.3); return lp(R.standard_normal(len(t)), 1800) * np.exp(-t * 7) * 1.1 + hp(R.standard_normal(len(t)), 5000) * (R.random(len(t)) < .012) * np.exp(-t * 2.2) * 2.4
SFX = dict(ngorok=ngorok, tin=tin, toet=toet, tok=tok, petok=petok, letus=letus, boom=boom, whoosh=lambda: whoosh(0.5, True), whoosh_dn=lambda: whoosh(0.45, False), ding=ding, zap=zap, splash=splash,
           thunder=thunder, hiss=hiss, click=click, clank=clank, pop=pop, explode=explode)

def words(ep):
    return [(x[0].lower().strip('.,!?:;"'), x[1], x[2]) for x in json.load(open(os.path.join(ep, 'words.json')))]
def find(w, phrase, after=0.0):
    ps = [p.replace('-', '') for p in phrase.lower().split()]
    for i in range(len(w) - len(ps) + 1):
        if w[i][1] >= after and all(w[i + j][0].replace('-', '').startswith(ps[j]) for j in range(len(ps))):
            return w[i][1]
    return None

def fluid(events, programs, END):
    mid = mido.MidiFile(ticks_per_beat=480); tempo = mido.bpm2tempo(120)
    for ch, prog in programs.items():
        t = mido.MidiTrack(); mid.tracks.append(t)
        if ch != 9: t.append(mido.Message('program_change', channel=ch, program=prog, time=0))
        es = sorted([e for e in events if e[2] == ch], key=lambda e: (e[0], 0 if e[1] == 'off' else 1)); last = 0
        for s, kind, _, n, vel in es:
            tk = int(round(mido.second2tick(s, 480, tempo)))
            t.append(mido.Message('note_on' if kind == 'on' else 'note_off', channel=ch, note=int(max(0, min(127, n))), velocity=int(max(1, min(127, vel))) if kind == 'on' else 0, time=max(0, tk - last))); last = tk
    d = tempfile.mkdtemp(); mp, wv = d + '/m.mid', d + '/m.wav'; mid.save(mp)
    subprocess.run(['fluidsynth', '-ni', '-g', '0.7', '-r', str(SR), '-F', wv, SF2, mp], check=True, capture_output=True)
    _, a = wavfile.read(wv); a = a.astype(np.float32) / 32768
    if a.ndim == 1: a = np.stack([a, a], 1)
    n = int(END * SR); return a[:n] if len(a) >= n else np.pad(a, ((0, n - len(a)), (0, 0)))

def compose(ep, mood, seed=1):
    rnd = random.Random(seed); M = MOODS[mood]
    END = float(json.load(open(os.path.join(ep, 'meta.json')))['END']); w = words(ep)
    tSiapa = find(w, 'siapa yang') or END * 0.25
    tInt = find(w, 'intinya', tSiapa) or tSiapa + 1.5
    tJadi = find(w, 'jadi', END * 0.5) or END * 0.75
    beat = 60 / M['bpm']; bar = 4 * beat; nb = int(END / bar) + 2
    drop0, drop1 = tSiapa - 0.1, tInt + 0.3
    brk0 = tJadi - 0.4
    ev = []
    def note(ch, n, t0, d, v):
        if 0 <= t0 < END: ev.append((t0, 'on', ch, n, v)); ev.append((min(END, t0 + d), 'off', ch, n, 0))
    for b in range(nb):
        t0 = b * bar; r, q = M['prog'][b % 4]; root = M['root'] + r
        ch3 = [root, root + (3 if q == 'm' else 4), root + 7]; calm = t0 >= tJadi - bar * 0.5
        voic = [ch3[0] - 12, ch3[1], ch3[2], ch3[0] + 12]
        for li, (prog, vel) in enumerate(M['layers']):
            if prog == 4:
                for s in ([0, 1.5, 2.5] if not calm else [0]):
                    for nn in ch3: note(2 + li, nn + 12, t0 + s * beat, beat * (0.4 if not calm else 3.5), vel)
            else:
                for nn in voic: note(2 + li, nn, t0, bar * 0.99, vel - (0 if calm else 6))
        pat = [ch3[0] + 12, ch3[1] + 12, ch3[2] + 12, ch3[0] + 24, ch3[2] + 12, ch3[1] + 12]; s = 0; k = 0
        while s < 4 - 1e-6:
            if not (M['trap'] and rnd.random() < 0.2):
                note(1, pat[k % 6], t0 + s * beat, M['step'] * beat * 0.7, 66 + rnd.randint(-6, 6) - (12 if calm else 0))
            s += M['step']; k += 1
        if not calm and not (drop0 <= t0 < drop1):
            for s in ([0, 1.75, 2.5] if M['trap'] else [0, 1.5, 2, 3.5]):
                note(0, root - 24, t0 + s * beat, 0.35 * beat, 92)
    progs = {0: M['bass'], 1: M['arp']}
    for li, (prog, _) in enumerate(M['layers']): progs[2 + li] = prog
    mus = fluid(ev, progs, END)
    n = int(END * SR); dr = np.zeros((n, 2), np.float32)
    def put(t0, x, g=1.0, pan=0.0):
        i0 = int(t0 * SR); L = min(len(x), n - i0)
        if L <= 0 or i0 < 0: return
        dr[i0:i0 + L, 0] += g * x[:L] * (1 - pan); dr[i0:i0 + L, 1] += g * x[:L] * (1 + pan)
    K, CL, H, HO = kick(), clap(), hat(), hat(True)
    for b in range(nb):
        t0 = b * bar; r, _ = M['prog'][b % 4]; f = 440 * 2 ** ((M['root'] + r - 36 - 69) / 12)
        for i in range(16):
            tt = t0 + i * beat / 4
            if tt >= brk0 or drop0 <= tt < drop1: continue
            if M['trap']:
                if i in (0, 10): put(tt, K, 0.9); put(tt, sub(f, 0.9), 0.9)
                if i == 8: put(tt, CL, 0.8)
                put(tt, H, 0.5 if i % 2 == 0 else 0.3, 0.25)
                if b % 2 == 1 and i >= 13: put(tt + beat / 8, H, 0.25, 0.25)
            else:
                if i in (0, 8) or (i == 11 and b % 2): put(tt, K, 0.8); put(tt, sub(f, 0.5), 0.5)
                if i in (4, 12): put(tt, CL, 0.6)
                if i % 2 == 0: put(tt, HO if i == 14 and b % 2 else H, 0.4 if i % 4 == 2 else 0.25, -0.2)
    for k in range(4): put(tInt + 0.3 - (4 - k) * beat / 4, CL, 0.3 + k * 0.12)
    a = (mus * 0.9 + dr * 0.8).astype(np.float32)
    board = Pedalboard([HighpassFilter(35), LowShelfFilter(cutoff_frequency_hz=120, gain_db=2.0),
                        PeakFilter(cutoff_frequency_hz=3200, gain_db=-3.5, q=0.8), Chorus(rate_hz=0.4, depth=0.15, mix=0.15),
                        Compressor(threshold_db=-16, ratio=3, attack_ms=10, release_ms=120),
                        Reverb(room_size=0.35, wet_level=0.12, dry_level=0.9, width=1.0), Limiter(threshold_db=-1.5)])
    a = board(a.T.copy(), SR).T
    i0, i1 = int(brk0 * SR), int((tJadi + 0.02) * SR); fade = int(0.06 * SR)
    a[i0:i0 + fade] *= np.linspace(1, 0.08, fade)[:, None]; a[i0 + fade:i1] *= 0.08
    fo = int(0.9 * SR); a[-fo:] *= np.linspace(1, 0, fo)[:, None]
    a /= max(1e-6, np.abs(a).max()) / 0.9
    wavfile.write(os.path.join(ep, 'music.wav'), SR, (a * 32767).astype(np.int16))
    s = np.zeros((n, 2), np.float32)
    def add(t0, x, g):
        if t0 is None: return
        i0 = int(max(0, t0) * SR); L = min(len(x), n - i0)
        if L > 0: s[i0:i0 + L] += g * (np.stack([x[:L], x[:L]], 1) if x.ndim == 1 else x[:L])
    add(0.0, boom(), 0.5)
    add(tSiapa - 0.45, whoosh(0.5, True), 0.45)
    ri = max(0.6, tInt + 0.3 - tSiapa); add(tInt + 0.3 - ri, riser(ri), 0.3)
    add(tInt + 0.28, boom(0.9), 0.35)
    add(tJadi - 0.45, whoosh(0.45, False), 0.35)
    add(tJadi + 0.02, ding(), 0.3)
    cf = os.path.join(ep, 'sfx.json')
    if os.path.exists(cf):
        for kind, phrase, off, g in json.load(open(cf)):
            t = find(w, phrase)
            if t is None: print('SFX frasa tidak ketemu:', phrase); continue
            add(t + off, SFX[kind](), g)
    s = np.tanh(s)
    wavfile.write(os.path.join(ep, 'sfx.wav'), SR, (s * 32767).astype(np.int16))
    return dict(END=END, tSiapa=tSiapa, tInt=tInt, tJadi=tJadi)

if __name__ == '__main__':
    ep, mood = sys.argv[1], sys.argv[2]
    print(compose(ep, mood, int(sys.argv[3]) if len(sys.argv) > 3 else 1))
