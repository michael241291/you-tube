#!/usr/bin/env python3
"""A/B: Gemini mendengar dua versi audio dan memilih backsound yang lebih bagus."""
import sys, json, base64, urllib.request, urllib.error
K=open('/home/claude/.secrets/gemini_key').read().strip()
A,B=sys.argv[1],sys.argv[2]
enc=lambda f:base64.b64encode(open(f,'rb').read()).decode()
p=("You are a strict audio mixing engineer for viral YouTube Shorts in Indonesia. Two versions of the same narrated video follow: AUDIO A then AUDIO B. "
   "Same narration, different background music + sound effects. Compare ONLY music and SFX: quality, professionalism, energy/retention, "
   "how well the music follows the story (hits, drops, pauses), clarity of the voice. Answer in Indonesian, short: pemenang (A/B), skor A dan B (1-10), "
   "3 alasan, dan 2 saran untuk versi pemenang.")
body={"contents":[{"parts":[{"text":p},{"text":"AUDIO A:"},{"inline_data":{"mime_type":"audio/mp3","data":enc(A)}},{"text":"AUDIO B:"},{"inline_data":{"mime_type":"audio/mp3","data":enc(B)}}]}]}
for m in ['gemini-3.5-flash','gemini-flash-latest']:
    try:
        r=urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent?key={K}',data=json.dumps(body).encode(),headers={'Content-Type':'application/json'})
        print(json.load(urllib.request.urlopen(r,timeout=240))['candidates'][0]['content']['parts'][0]['text']);break
    except urllib.error.HTTPError as e: print(m,'gagal',e.code,e.read()[:200])
