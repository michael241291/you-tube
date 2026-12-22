# Format baru @intinyaaje: CERITA KAMPUNG (riset 22 Des 2026)

Status: percobaan. Video pertama e95 "rumah kosong". Aturan di sini mengalahkan aturan naskah dan visual lama kalau bertentangan.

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

## Cara menilai
Bandingkan setelah 3 dan 7 hari: views, engaged/views, share, subscriber. Kalau 5 video cerita pertama tidak mengalahkan rata-rata lama (±2 ribu), evaluasi lagi sebelum lanjut.
