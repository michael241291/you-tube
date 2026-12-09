#!/usr/bin/env python3
"""Ganti audio video jadi: suara + backsound (ducking otomatis) + SFX, loudness -14 LUFS.
Pakai: remix.py <episode_dir> <video_in> <video_out> [music_gain]"""
import sys, subprocess
ep, vin, vout = sys.argv[1:4]
g = float(sys.argv[4]) if len(sys.argv) > 4 else 0.30
fc = (f"[1:a]aresample=44100,asplit[v1][v2];"
      f"[2:a]volume={g}[m];[m][v2]sidechaincompress=threshold=0.04:ratio=8:attack=15:release=350[md];"
      f"[3:a]lowpass=f=7500,volume=0.65[sx];"
      f"[v1][md][sx]amix=inputs=3:duration=longest:normalize=0,"
      f"loudnorm=I=-14:TP=-1.0:LRA=9[a]")
cmd = ['ffmpeg', '-v', 'error', '-y', '-i', vin, '-i', f'{ep}/voice.mp3', '-i', f'{ep}/music.wav', '-i', f'{ep}/sfx.wav',
       '-filter_complex', fc, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '44100', '-shortest', vout]
subprocess.run(cmd, check=True)
print('ok', vout)
