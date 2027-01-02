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
| 27 Des 17:00 | e103 gentong | pancingan video panjang l06 |
| 28 Des 11:30 | e104 paket beo | beo meniru suara yang sering didengar |
| 28 Des 17:00 | e105 toa ngorok | sleep apnea |
| 29 Des 11:30 | e106 timbangan 52 kilo | berat badan naik turun ±2 kg sehari |
| 29 Des 17:00 | e107 alarm motor | tikus bersarang di motor matic, sensor getar alarm |
| 30 Des 11:30 | e108 amplop kunci | (hiburan) |
| 30 Des 17:00 | e109 tahun baru telat | (hangat) |

Data 25 Des: e96 5,2 rb dalam 26 jam (87 suka, 5 komentar); e95 2,3 rb; e97 1,9 rb dalam 20 jam; e98 1 rb dalam 2 jam. Pembanding gaya lama: 1,0-1,8 rb setelah 3-5 hari.

## Video panjang cerita kampung (mulai 27 Des; sejak 2 Jan: Minggu, Rabu, Jumat 19:00 WIB)
- Alasan: video panjang penjelasan kita cuma 300-an views. Cerita kampung panjang channel lain (@lorongsebelas, @konon) 0,7-3,1 juta.
- Satu cerita utuh 1.000-1.200 kata, 8 bagian internal c0..c7, 8-9 menit. Bagian tidak pernah ditampilkan ke penonton.
- Susunan: teka-teki di kalimat pertama; tiap bagian satu petunjuk yang masuk akal; alasan sebenarnya terbuka di sekitar 60%; bagian paling haru di 80%; semua petunjuk kecil dibayar di akhir; baris terakhir lucu atau hangat.
- Tiap video panjang ditemani satu Shorts pancingan di hari yang sama jam 17:00 yang menyisakan satu pertanyaan.
- Tutup lubang logika di naskah (contoh: anaknya menelepon tiap minggu dan bertanya soal surat).
- l06 "meteran Mbah Sumi" (27 Des), l07 "pura-pura buta huruf" (30 Des; data BPS 2025: 2,9% usia 15+ belum melek huruf).
- Alat: `tools/lstill.sh cN t1,t2`, `tools/lrender.sh long/<x>` (antrean /tmp/lq), `tools/lassemble.py long/<x> hasil.mp4 [seed]`. Musik dan efek per bagian di cN/musik.json + sfx.json.

## Suara (25 Des)
- Tetap Puck. Model utama sekarang `gemini-3.8-flash-lite-tts`, cadangan `gemini-3.8-flash-tts`: tidak pernah menolak naskah, bacaannya pas, kuota gratisnya terpisah. Kemiripan suara dengan Puck lama 0,91-0,94, sama dengan kemiripan antar video lama sendiri.
- Gaya WAJIB lewat `speech_metadata.style` (sudah di narrate.py). Kalau ditulis di teks, model membacakannya.
- 3.1 sering menolak (SAFETY) dan kadang menambah kalimat karangan di akhir. Selalu cocokkan kata terakhir ASR dengan naskah.
- Ejaan suku kata ("Khu, sus") tidak tertangkap ASR: waktunya dicek dari gelombang suara.

## Musik (25 Des)
- `cerita.py <ep> <nomor>`: kunci, tempo, melodi dan alat musik berubah per nomor supaya antar video tidak seragam. Efek baru: ngorok, tin, toet, tok, petok, letus; `hujan` di musik.json.

## Alat gambar baru (25 Des)
- `engine3d/barang.js` (`makeBarang(K,C)`): sangkar, timbangan, motor matic, toa, kasur, meja, plang; singkatan `solo`, `ramai`, `di`, `bunyi`, `lama`.
- Tokoh baru: beo, bimo, wulan, mandor, suami, istri. Ayam bisa pakai `kalung:'AYAM'`.
- Hati-hati tulisan di gambar: dua kartu "BA" + "BI" berjejer jadi kata lain. Baca semua teks di satu layar sekaligus.

## Status 25 Des malam
- Terjadwal semua: Shorts e103-e109 (27 Des 17:00 s.d. 30 Des 17:00, YouTube + Facebook), video panjang l06 (27 Des 19:00) dan l07 (30 Des 19:00). Berikutnya: Shorts mulai 31 Des 11:30, video panjang Minggu 3 Jan.
- Data 25 Des 19:53 WIB: e96 6,3 rb (32 jam), e98 2,7 rb (8 jam), e95 2,3 rb, e97 2,3 rb, e99 1,4 rb (3 jam).
- `tools/tambal.sh <ep-dir> <video> "a-b"`: render ulang beberapa detik saja lalu disambung, suara tetap.
- Orang duduk/jongkok: badan jangan ditenggelamkan ke lantai (terlihat terpotong). Pakai `duduk:1` di tepi bangku, atau kamera didekatkan sampai kakinya di luar layar.

## Pelajaran 29 Des: 20 detik pertama yang menentukan
- Data 28 Des 19:47 WIB: e99 kunci pintu 7,7 rb; e96 jam ronda 6,8 rb; e103 gentong 4,0 rb; e98 bakwan 3,7 rb; e101 nasi 2,7 rb; e97 ayam 2,7 rb; e95 2,4 rb; e102 2,1 rb; e100 ember 1,9 rb. Rata-rata ±3,8 rb, gaya lama 1,0-1,4 rb. l06 1,6 rb dalam 24 jam. Subscriber 189 jadi 226 (23-28 Des).
- Retensi di detik ke-20: e96 0,90; e97/e98/e101 0,86-0,87; e99 0,80; e95 0,74; e100 0,57. Setelah detik ke-30 kurvanya datar dan di atas 75-90% video sejenis. Jadi yang diperbaiki pembukanya, bukan tengahnya.
- Pembuka yang menang: SATU keanehan, lalu percobaan yang gagal berulang dengan angka jelas (dikunci satu, dikunci dua, tetap hilang). Pembuka yang kalah: menyebut daftar kejadian.
- e110-e117 dan l08 sudah pakai pola ini. Bandingkan retensi detik ke-20 setelah tayang.
- Facebook tiga Reels terakhir cuma 215-327 tayangan, sebabnya belum diketahui. Pantau.

## Jadwal 31 Des - 3 Jan
| Slot WIB | Episode | Ilmu |
|---|---|---|
| 31 Des 11:30 | e110 sandal | (hiburan) |
| 31 Des 17:00 | e111 petasan | petasan gagal meletus jangan didekati |
| 1 Jan 11:30 | e112 surat gorengan | (hiburan) |
| 1 Jan 17:00 | e113 pecah kaca | genset di dalam rumah, gas CO |
| 2 Jan 11:30 | e114 tokek | arti suara tokek |
| 2 Jan 17:00 | e115 pisang | jalan bolong tertutup air |
| 3 Jan 11:30 | e116 HP Pak RT | WhatsApp perangkat tertaut |
| 3 Jan 17:00 | e117 nasi pos | pancingan l08 |
| 3 Jan 19:00 | l08 nasi bungkus di pos ronda | (panjang) |

## Alat baru 29 Des
- `engine3d/set.js` `makeSet(K)`: semua alat + latar siap pakai (G/Gm gang, Te/Tm teras, Ps/Pg/Pm pos, Wr warung, Mk/Mm muka rumah, Rs/Rm ruang).
- `engine3d/barang2.js`: sandal, nasi bungkus, perahu kertas, kaleng perahu, pisang, genset, mobil bak, gerobak sol, komputer, layar chat, kertas.
- `long/l08-nasi-pos/lib.js`: `pos(BG,'ada'|'miring'|'rapi'|'')`, `lihat`, `ngumpet` (pagar), `jam`, `tong`, dan `uji(S, t=>menit)` supaya jam dinding cocok dengan cerita.
- Ekspresi yang tidak ada bikin muka kosong. Menangis = `haru`. Sekarang konsol memberi peringatan.
- Kaki close-up: y tokoh .06, kamera y .10, kemiringan .14.

## Pelajaran 1 Jan 2027: situasi sosial menang
- Data 1 Jan 19:51 WIB: e108 amplop kunci 27,5 rb (terbaik sepanjang channel, banyak ditonton ulang; detik terakhir masih 0,69); e99 7,8 rb; e96 6,8 rb; e103 4,7 rb; e98 3,7 rb; e109 3,1 rb; e111 2,7 rb; e110 1,9 rb; e112 1,8 rb (8 jam). Subscriber 259, tambah sekitar 8 per hari.
- e108 menang karena situasinya dikenal semua orang (kondangan), bendanya misterius, dan akhirnya lucu sekaligus bikin malu. Cerita baru condong ke kondangan, arisan, utang, tetangga, tupperware.
- Video panjang: l06 meteran 3,7 rb views, sekitar 102 jam tonton, rata-rata 4,5 dari 9 menit. l07 buta huruf 151 views (masih terlalu sedikit buat dinilai).
- Syarat iklan YouTube untuk pendaftar baru mulai 1 Feb 2027: 1.000 subscriber + 8.000 jam tonton setahun, atau 20 juta views Shorts 90 hari. Tahap awal tetap 500 subscriber + 3.000 jam atau 3 juta views Shorts. Jalur jam tonton lewat video panjang lebih masuk akal.
- Video panjang naik jadi 3 per minggu (2 Jan): Minggu, Rabu, Jumat 19:00 WIB. Shorts tetap 2 per hari.

## Jadwal 4 - 6 Jan
| Slot WIB | Episode | Ilmu |
|---|---|---|
| 4 Jan 11:30 | e118 arisan | (hiburan) |
| 4 Jan 17:00 | e119 ditagih | kontak darurat bukan penjamin (SEOJK 19/2023, OJK 157) |
| 5 Jan 11:30 | e120 salah kondangan | (hiburan) |
| 5 Jan 17:00 | e121 tagihan air | uji kloset bocor pakai pewarna 15 menit |
| 6 Jan 11:30 | e122 kotak makan | (hiburan) |
| 6 Jan 17:00 | e123 amplop 41 | pancingan l09 |
| 6 Jan 19:00 | l09 amplop kunci | (panjang) |

Semua sudah terjadwal (dicek 2 Jan pagi). Berikutnya: Shorts mulai 7 Jan 11:30, video panjang Jumat 8 Jan 19:00 lalu Minggu 10 Jan 19:00.

## Video panjang di Facebook (mulai 3 Jan)
- Diuji 2 Jan: Buffer menerima video 8 menit, 156-232 MB, lewat URL media.zernio.com. Jadwalkan dengan metadata facebook type `post` (bukan reel), 20:00 WIB di hari yang sama.
- l08 terjadwal 3 Jan 20:00. l09 masih DRAF di Buffer (id 6b388a775491fab350897c10, 6 Jan 20:00) karena batas 10 antrean: ubah ke terjadwal begitu ada slot kosong (edit_post saveToDraft false, customScheduled).
- Setelah l08 tayang: cek muncul utuh dan mendatar, lalu bandingkan tayangannya dengan Shorts.

## Alat baru 2 Jan
- `engine3d/set2.js` `makeSet2(K)`: set.js + pelaminan (N), kotak amplop, kursi kondangan, kunci 2D/lensa, amplop, lemari banyak pintu (`pintu(n)`), gudang balai (`Gd`), kamar mandi (`Km_`), meteran air, kloset, kotak makan, hiasan dinding (`hias`).
- `long/l09-amplop-kunci/lib.js`: `dekat`, `pin`, `coba`, `kunciMasuk`, `duit`, `kamarKosong`.
- `tools/waktu.py <dir> .4 .85`: detik contoh per adegan untuk still. `tools/rr.sh`: render yang lanjut sendiri kalau browser mati.
- MEMORI 8 GB: `align.py` butuh 3 GB. Jangan jalankan bareng dua render + still. Render yang browsernya mati dulu tetap jadi video beku (kejadian di e118), makanya QC 36 gambar wajib.
- Duduk di kursi: tokoh z harus 0,4 di depan kursi, kalau kurang dudukan kursinya memotong perut.
- Baju putih polos (#fffaf0) silau di layar lebar, pakai #f1e4cd.

## Cara menilai
Bandingkan setelah 3 dan 7 hari: views, engaged/views, share, subscriber. Kalau 5 video cerita pertama tidak mengalahkan rata-rata lama (±2 ribu), evaluasi lagi sebelum lanjut.

## Analisa peluang 2 Jan 2027
Angka (Zernio/YouTube Analytics, hanya penonton yang login; 31 Des ke atas masih bisa direvisi):
- Umur 13-17: 30% (20 Nov-22 Des) jadi 42,5% (sejak 23 Des). Perempuan 38% jadi 56,5%. l06: 49% umur 13-17, 76% perempuan. e99: 48% dan 68%. Cerita ronda (e96) kebalikannya: 65% laki-laki.
- Nilai tengah views Shorts: 1.541 (18 video lama) jadi 2.682 (17 video cerita). Slot 17:00 (2.731) di atas 11:30 (2.020), tapi sampelnya baru 8-9 video per slot.
- 10-30 Des: 123.947 views, 15 share, 15 komentar, 1.175 suka. Orang menonton, tapi tidak mengirim ke siapa pun.
- Malaysia turun dari ±13% jadi ±4% views.
- Pencarian YouTube "cerita sekolah animasi lucu" sebulan terakhir: Refaditziy "Nilai 20 Ngumpet di Dasar Tas" 13,0 jt dalam 19 hari (43 detik, 698 rb subscriber); Dhot Design "Terompet Tahun Lama" 10 bagian, tiap bagian 8,9-14,7 jt (24,3 jt subscriber); Animasi Zuko 6,2 jt dari channel 23 rb subscriber.
- Video cerita Ramadan berbahasa Indonesia sebulan terakhir hampir kosong (paling tinggi 70 rb). Belum tentu kosong nanti: orang baru mulai upload mendekati puasa.
- Yang BELUM dicek: 7 channel cerita kampung lain (pengambilan datanya tidak diizinkan), sumber trafik, rasio ditonton/digeser.

Keputusan:
1. Cerita sekolah: 1 dari tiap 3 Shorts mulai 4 Jan. Kelas Bu Tini di SMP Tunas Kampung (Ucup, Doni, Sari, Putri). Jangan pakai nama Bimo di sekolah (Animasi Kita punya Bimo). Nilai jelek disembunyikan, ulangan dadakan, utang kantin sudah dipakai channel lain.
2. Tokoh perempuan jadi pemeran utama lebih sering (Sari, Putri, Wulan, Bu Tini, Bu Darmi), bukan cuma Pak Dul dan Pak RT.
3. Setiap naskah harus lolos satu tes: "video ini bakal dikirim ke siapa, dan dia bakal bilang apa?" Kalau tidak ada jawabannya, ganti ide.
4. Cerita bersambung pendek 2-3 Shorts yang masing-masing tetap selesai sendiri, diuji setelah 7 Jan.
5. Ramadan 1448 H diperkirakan mulai 8 Feb 2027 (pemerintah menunggu sidang isbat): stok cerita tarawih, sahur, takjil, mudik mulai dibuat akhir Januari. Cerita pertama tayang sekitar 1 Feb.
6. Ukur: sesudah 48 jam bandingkan e124/e125 dengan nilai tengah 2.682, share, komentar, umur, dan retensi detik ke-20.

Jadwal baru: e124 jawab bakso Sen 4 Jan 17:00, e125 minta dihukum Sel 5 Jan 17:00. e119 (nagih utang) geser ke Kam 7 Jan 11:30, e121 (meteran air) ke Kam 7 Jan 17:00.

## Alat sekolah (2 Jan)
- `engine3d/set3.js` `makeSet3(K)`: KD (kelas, papan tulis, `kelasD().papan.tulis(f)`), KB (kelas belakang), `bangku()` + `kelas(Cs,bk,p,t,{kol,dx,naik})`, Lp (lapangan), Pr (pagar + SD), Gb(buka,...) gerbang, tokoh `S3.ucup/doni/sari/putri/tini/adik/sd(i)/murid(i)`. Pola baju `seragam` + `rok`; properti `tas`, `tempat`, `lipat`.
- Tangan melambai: x tangan ±250 supaya keluar dari kepala. Satu orang: cy kamera ±1,0 supaya mulut tidak ketutup subtitle.
- `LANJUT=1 bash tools/cerita.sh <ep>` melanjutkan render yang terputus.

## Status 2 Jan siang
- YouTube terjadwal: e124 4 Jan 17:00 (6b389631598acb863a7bcb24), e125 5 Jan 17:00 (6b3896ce09f55cf87183ef13), e119 7 Jan 11:30, e121 7 Jan 17:00. Jadi Shorts yang masih kosong mulai Jumat 8 Jan 11:30.
- Facebook: e124 dan e125 terjadwal. Masih DRAF karena batas 10 antrean, ubah ke terjadwal begitu ada slot: l09 6b388a775491fab350897c10 (6 Jan 20:00), e119 6b383b844ded4d9c91384ecb (7 Jan 11:30), e121 6b3829365491fab350639881 (7 Jan 17:00).
