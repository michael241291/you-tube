# Karakter manusia buatan sendiri (22 Des 2026)

Permintaan user: visual jangan Roblox lagi, pakai orang; dan jangan pakai pihak luar, semua dibuat Claude sendiri.
Gaya resmi baru: manusia 3D bergaya film animasi (bukan foto asli). Contoh acuan: **e92 v5** (banjir + MCB, tayang 25 Des 17.00).

## Alat
- `engine3d/human/build_human.py`: memahat badan, kepala, rambut, baju dari nol. Hasil `*.bin` tidak masuk repo, jadi sesi baru WAJIB jalankan `python3 engine3d/human/build_human.py` (±7 detik) sebelum render.
- `engine3d/human.js`: `const Hm=await makeHumans(K); const p=Hm.person({...}); const obj=add(p.g)`.
  - Pilihan: `g:'f'|'m'`, `skin:'sawo'|'langsat'|'gelap'`, `hair:'long'|'bun'|'short'|'hijab'`, `top:'daster'|'tshirt'|'kemeja'`, `topPat:'polos'|'batik'|'garis'|'kotak'`, `bottom:'pants'|'shorts'|'rok'`, `shoe:'sandal'|'shoe'`, `beard`, `height` (1.17 cocok dengan set rumah).
  - Gerak: `rest()`, `walk(t,k)`, `arm('L'|'R',[luar,atas,depan],[lengan bawah])`, `reach(sisi,[x,y,z dunia],arah siku,0..1)`, `leg`, `look`, `lean`, `gaze`, `talk`, `expr`. Akhiri tiap frame dengan `update(t)`.
  - Ekspresi: normal, senang, senyum, kaget, takut, marah, tidur, bingung, sakit, lega, serius.
- `engine3d/rumah.js`: set rumah Indonesia (kursi jati, gorden, jam, lemari, kipas, meteran prabayar + MCB, stop kontak, TV, HP, tangga, sandal jepit, ember, air banjir).
- Cahaya: ACES + lampu sorot depan-samping (intensitas ±20 malam) + tepi dingin. Salin fungsi `cahaya()` dan `malam()` dari e92.

## Aturan
- `look(pos,target,f)`: 960/f piksel per meter. Kepala harus mulai di y ≥ 700 px supaya tidak tertutup teks atas.
- Teks besar di dinding terang pakai garis tepi gelap (`big()` di e92).
- Selalu ada minimal satu close-up wajah saat momen puncak.
- Tangan harus benar-benar menyentuh benda (pakai `reach`), dan cek gambarnya aman untuk topik bahaya.
- Render ±27 menit per video (blocky 7–15 menit), jadi 2 video/hari = ±1 jam render.
- Belum ada: set jalan, warung, dan motor yang setara. Buat dulu sebelum topik luar rumah.
- Ukur: engaged_views/views e92 dibanding video blocky, dicek setelah 27 Des.
