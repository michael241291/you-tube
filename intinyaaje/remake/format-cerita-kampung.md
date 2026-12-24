# Format baru @intinyaaje: CERITA KAMPUNG (riset 22 Des 2026)

Status: dipakai untuk semua slot mulai 23 Des 2026 malam (e95 lalu e96–e102). Aturan di sini mengalahkan aturan naskah dan visual lama kalau bertentangan.

## Kenapa ganti
Data channel 24 Nov–21 Des: Shorts baru mentok 1–4,5 ribu views, engaged/views ±52%, share hanya belasan dari puluhan ribu views.

Bukti bahwa topiknya bukan masalah:

| Topik | Kita | Channel lain |
|---|---|---|
| Es puter ditaburi garam | 3,2 rb (34 dtk) | @kononloh 5,4 jt (89 dtk) |
| Mimisan jangan dongak | 1,2 rb | @KokDilarang 300 rb |
| Pertolongan pertama di rumah | 2–3 rb | @bwertanya 5,1 jt (anak kejang) |

## Channel acuan (semua angka dicek 22 Des)
| Channel | Mulai | Total views | Subscriber |
|---|---|---|---|
| @lorongsebelas | 3 Nov 2026 | 149,6 jt | 285 rb |
| @Jadi_Gini_Ya | 6 Nov 2026 | 98,1 jt | 66 rb |
| @bwertanya | 5 Nov 2026 | 87,7 jt | 49,5 rb |
| @KokDilarang | 12 Nov 2026 | 28,9 jt | 17,9 rb |
| @kononloh | 12 Nov 2026 | 19,4 jt | 20,2 rb |
| @its.owalaah | 9 Nov 2026 | 18,9 jt | 19,2 rb |
| @kampungku4 | 13 Nov 2026 | 7,7 jt | 8,2 rb |

Video teratas: "Kenapa Ada Orang yang Rajin Nyiramin Pohon Mangga Tetangga?" 19,2 jt views, 100 detik.

## Pola yang sama di semua pemenang
1. **Kalimat 1 = kelakuan aneh satu orang**, langsung terlihat di gambar. Contoh pola: orang X selalu melakukan Y, padahal Z.
2. **Tokoh bernama** di tempat yang dikenal: warung, pos ronda, RT, sekolah.
3. **Warga menebak-nebak**, tebakannya lucu dan salah.
4. **Ada yang sok tahu dan melanggar**, lalu kena akibatnya.
5. **Jawaban baru dibuka di 65–75% durasi**, cukup 3–4 kalimat.
6. **Kalimat terakhir = lelucon atau kejutan kecil** yang memanggil balik tebakan warga.
7. Durasi 60–170 detik, bukan 30 detik.
8. Visual sederhana: tokoh 2D garis tebal di latar 3D/kartun, wajah besar, ganti gambar tiap 2–4 detik.

## Aturan naskah kita
- DILARANG pola "Katanya… ada yang bilang… siapa yang bener?". Itu yang bikin terasa AI slop karena dipakai di hampir semua video.
- 190–230 kata, 85–100 detik. Kalimat pendek, bahasa ngobrol.
- Ilmu di dalamnya wajib benar, minimal 2 sumber.
- Cerita wajib asli. Sebelum menulis, cari judul serupa di YouTube. Kalau sudah ada yang mirip, ganti ide (contoh: sendok di gelas teh dibuang karena sudah ada 4 video).
- Tokoh tetap dipakai berulang supaya penonton kenal: Pak Dul (penakut, lucu), Pak RT, Bu Yati (rol rambut, tukang gosip), Bu Darmi, Pak Karyo (tukang), Kuntilanak (bintang tamu).

## Alat
- `engine3d/wayang.js`: tokoh kartun 2D buatan sendiri (`Wy.tokoh({...})`, `c.set({at,ex,talk,hL,hR,pL,pR,walk,sil,...},t)`), 12 ekspresi, properti: ember, senter, sapu, pel, kopi, uang, kaleng, topi, roskam.
- `engine3d/kampung.js`: kampung siang/pagi/malam, rumah setengah jadi, bata, karung, air dituang, lampu jalan.
- `tools/music/cerita.py` + `musik.json`: musik mengendap, lucu, hangat, plus suara jangkrik dan air.
- `tools/gemtts/style_cerita.txt`: gaya suara Puck bercerita.
- `/home/claude/cerita.sh <ep>`: render penuh, ±40 menit untuk 97 detik.
- Kamera `kam(titik, tinggi bidang, azimut, elevasi, naik)`: satu orang 1,3–1,8; dua orang 3,2; ramai 7+. Kepala di bawah label (y > 520 px).

- `engine3d/cerita.js` (`makeCerita(K)`): pemeran `P.darmi/dul/rt/yati/karyo/sumi/kunti/ayam/warga(i)`, lokasi `lok('pos|warung|sumur|lubang|gang|muka|ruang|tembok')`, `mal/sia/pagi/dalam`, `lab`, `teriak`, `rec`, `lensa` (kaca pembesar), `balon` (pikiran), `ember`, `setBanjir`.
- `tools/cekfrasa.py episodes/<ep>`: WAJIB sebelum still. Memastikan semua frasa adegan, musik dan efek ada di words.json (kata berulang seperti "petok-petok" harus ditulis utuh).
- `/home/claude/antri.sh` membaca `/tmp/antri` dan merender berurutan; `/home/claude/rilis.sh <ep> <detik sampul>` membuat sampul, commit, push, cek URL.

## Pelajaran visual (24 Des)
- Tokoh di samping benda besar (sumur, ember): taruh di DEPAN benda (z lebih besar), kamera geser ke arah tokoh, tinggi bidang 3,9–4,4.
- Benda yang diceritakan harus kelihatan di frame 0. Pembuka "semua ember" gagal waktu cuma dua ember yang masuk gambar.
- Bukti cerita wajib digambar: "ada cabenya" harus ada cabe di pipi, bukan cuma wajah kaget.
- Rekaman dan malam: naikkan em tokoh ke ±0,55 dan exposure 1,4, kalau tidak frame pertama nyaris hitam.
- Dinding dan air jangan sewarna. Rumah banjir pakai dinding hijau, air cokelat.
- Bahaya digambar aman: orang di sumur cukup oleng, ledakan cukup bintang kartun, ayam selamat.

## Jadwal cerita pertama
| Slot WIB | Episode | Ilmu |
|---|---|---|
| 23 Des 17:00 | e95 rumah kosong | menyiram cor beton |
| 24 Des 11:30 | e96 jam pos ronda | (hiburan) |
| 24 Des 17:00 | e97 ayam sumur | gas beracun di sumur tua |
| 25 Des 11:30 | e98 bakwan kurang satu | (hiburan) |
| 25 Des 17:00 | e99 kunci pintu banjir | listrik saat banjir, PLN 123 |
| 26 Des 11:30 | e100 ember Jumat | jentik DBD, kuras dan sikat mingguan |
| 26 Des 17:00 | e101 nasi mantul | amilopektin, hoaks beras plastik |
| 27 Des 11:30 | e102 larang lampu | elpiji bocor |

Data awal e95: 1,8 rb views dalam ±14 jam; video lama 1–1,3 rb setelah lebih lama.

## Cara menilai
Bandingkan setelah 3 dan 7 hari: views, engaged/views, share, subscriber. Kalau 5 video cerita pertama tidak mengalahkan rata-rata lama (±2 ribu), evaluasi lagi sebelum lanjut.
