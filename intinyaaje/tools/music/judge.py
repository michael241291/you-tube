#!/usr/bin/env python3
"""Minta Gemini mendengarkan audio (mp3) dan menilai backsound. Kunci dibaca dari file rahasia, tidak dicetak."""
import sys, json, base64, urllib.request, urllib.error
K=open('/home/claude/.secrets/gemini_key').read().strip()
f=sys.argv[1]; q=sys.argv[2] if len(sys.argv)>2 else ''
data=base64.b64encode(open(f,'rb').read()).decode()
prompt=("You are a strict audio mixing engineer for viral YouTube Shorts. Listen to this audio. "
 "Judge ONLY the background music and sound effects (not the narration content). Answer in Indonesian, short: "
 "1) skor 1-10 kualitas backsound (enak/profesional vs murahan/MIDI), 2) apakah ada bunyi kasar/noise/cempreng, "
 "3) keseimbangan volume musik vs suara, 4) cocok untuk konten fakta/edukasi viral?, 5) 2 saran perbaikan konkret. "+q)
body={"contents":[{"parts":[{"text":prompt},{"inline_data":{"mime_type":"audio/mp3","data":data}}]}]}
for m in ['gemini-3.5-flash','gemini-flash-latest']:
    try:
        r=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent?key={K}',data=json.dumps(body).encode(),headers={'Content-Type':'application/json'})
        j=json.load(urllib.request.urlopen(r,timeout=180));print(m);print(j['candidates'][0]['content']['parts'][0]['text']);break
    except urllib.error.HTTPError as e: print(m,'gagal',e.code,e.read()[:200])
    except Exception as e: print(m,'gagal',str(e)[:120])
