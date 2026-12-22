# Strategi Konten @intinyaaje (versi aktif)

STATUS STRATEGI: DISETUJUI USER (29 Okt 2026) — strategi v2
STATUS PILOT BEDAH: DISETUJUI USER (29 Okt 2026) — pilot LPG (p01-lpg-v2): "udah lebih bagus kok"; tayang 29 Okt 18.00
STATUS PRODUKSI: OTOMATIS (31 Okt 14.02, user: "Gausa persetujuan saya lagi langsung jalankan aja otomatisnya" — produksi & penjadwalan berjalan tanpa menunggu persetujuan; perbaikan SUARA ALIR + AREA AMAN berlaku untuk video berikutnya; Bandara/Bawang/Kalimantan versi 29 Okt tetap tayang sesuai jadwal; berhenti hanya bila user bilang "jangan dulu")

SYARAT JADWAL OTOMATIS (6 Nov): rutinitas terjadwal gagal 5–6 Nov karena (1) jaringan environment jadwal memblokir unduhan suara (elevenlabsusercontent.com, api.elevenlabs.io → 403), dan (2) rutinitas push ke branch claude/…, padahal Buffer mengambil video dari branch main. Agar jalan: izinkan host elevenlabsusercontent.com, api.elevenlabs.io, storage.googleapis.com, huggingface.co, raw.githubusercontent.com di pengaturan jaringan jadwal, dan perintah jadwal wajib memuat "Commit dan push langsung ke branch main". Bila unduhan suara tetap terblokir: tulis naskah + BLOCKED.txt, push ke main, laporkan (jangan tayangkan video tanpa suara). e10 HP dicas dibuat manual dari sesi 6 Nov.

Terakhir diperbarui: 29 Okt 2026 sore. Dokumen ini diperbarui setiap minggu dari dua sumber: Shorts yang sedang viral (riset Apify + referensi user) dan data channel @intinyaaje sendiri. Tujuan utama: **channel viral** dengan meniru pola video viral, tetap aman untuk monetisasi.

## Strategi v2 (disetujui user 29 Okt)
- **Topik campur, syarat relate:** sesuatu yang penonton Indonesia alami/lihat minggu ini. Per minggu: 3 bedah benda sehari-hari (rumah, jalan, HP), 2 "kok bisa?" tubuh & kebiasaan, 1 peta/negara dengan sudut Indonesia, 1 mitos Indonesia dibuktikan.
- **Referensi gaya utama: @kitabedah.id** (lihat `intinyaaje-riset-shorts-viral.md`), tapi **tidak sama persis**:
  - jangan pakai topik yang sudah mereka buat (magic com, motor matic, MCB, meteran air, token listrik, panci presto, wajan teflon, dispenser galon, kipas angin, setrika, ban tubeless, sabun cuci piring, kerupuk, gelas tahan panas, helm SNI, botol Corkcicle, power bank, stop kontak, AC inverter);
  - ciri khas kita: ilustrasi vektor datar berwarna (bukan isometrik), wajah user kecil sebagai reaksi, kartu **"INTINYA"** satu kalimat di akhir, gaya warna/subtitle/musik berganti tiap video.
- **Gaya bercerita (user 29 Okt):** narasi harus seperti orang ngobrol/bercerita supaya penonton menonton lama. Acuan: reel panci presto @kitabedah.id. Pilot LPG lolos dan disetujui.
- **Durasi:** maksimal **1 menit** (user 29 Okt), tetap Shorts. Pola referensi ±40 detik / 95–130 kata.
- **Pola viral yang ditiru:** hook di detik pertama dengan bendanya langsung terlihat; satu visual utama yang dijelajahi kamera (dibelah/zoom, hanya bagian yang dibahas diberi warna); tanpa detik diam; setiap gerakan & bunyi jatuh di kata yang diucapkan; frame pertama = objek (karena jadi thumbnail feed).
- **WAJIB: JAWABAN TEGAS, JANGAN NGAMBANG (user 16 Nov, komentar e37 "Jadi inti videonya apa bang??"):** video harus memberi jawaban yang jelas atas pertanyaan di judul/hook. Aturan naskah: (1) kalimat penutup TERAKHIR (atau satu sebelum terakhir) = vonis langsung yang menjawab judul, diawali "Jadi …" dan menyebut kembali kata kunci judul ("Jadi selah dihapus bukan karena pabrik pelit, tapi karena hampir nggak ada yang pakai"); (2) kalau hook memasang dua pihak ("kata orang vs kata X, siapa yang bener?"), penutup WAJIB menyebut siapa yang benar; (3) info tambahan/tips (mis. voltase aki) diletakkan SEBELUM vonis dan dikaitkan ke pertanyaan, jangan jadi kalimat terakhir yang membelokkan topik; (4) jawaban inti di tengah video minimal 3 kalimat, bukan sekilas; (5) cek sebelum render: baca hanya judul + 2 kalimat terakhir — kalau tidak nyambung, tulis ulang. Kartu INTINYA = vonis yang sama.
- **Penutup:** tidak harus pertanyaan. Bergantian loop / punchline / teaser / tips; pertanyaan hanya bila topiknya mengundang cerita. Ajakan komentar di caption/deskripsi ("Benda apa lagi yang mau dibedah?").
- **YouTube-first:** judul pertanyaan pendek, maksimal 1 emoji. Yang diukur tiap minggu: average_view_percentage dan durasi tonton (Windsor), bukan hanya views.
- **Belajar terus + update skill (user 29 Okt):** tiap minggu minimal 3 pelajaran berbasis data + 1 eksperimen terkontrol (ubah satu hal), dibandingkan pada umur video yang sama. Setiap pelajaran yang terbukti langsung ditulis di "Aturan hasil belajar" (berlaku di run berikutnya) DAN diusulkan ke skill intinyaaje-weekly.
- **Produksi otomatis (user 31 Okt):** riset → naskah → suara → video → jadwal berjalan tanpa menunggu persetujuan; tetap kirim laporan + contoh video; kalau user bilang "jangan dulu", berhenti dan hanya perbarui aturan.

### Contoh 7 topik minggu depan (disetujui sebagai arah)
1. Kok kulkas bisa dingin, padahal belakangnya panas? (bedah)
2. Kenapa nguap itu nular? (kok bisa)
3. Kok lampu teras nyala sendiri pas maghrib? (bedah sensor cahaya)
4. Kenapa Indonesia punya 3 zona waktu, padahal Cina yang lebih lebar cuma 1? (peta)
5. ~~Kok gas LPG bau~~ — sudah tayang 29 Okt (pilot)
6. Bener nggak HP dicas semalaman bikin baterai rusak? (mitos)
7. Kok Google Maps tahu jalanan lagi macet? (bedah HP)

## Aturan hasil belajar (WAJIB diikuti setiap run, sama seperti aturan skill)
Format: (tanggal) aturan — bukti. Tambahkan aturan baru di sini setiap kali ada pelajaran yang terbukti atau masukan user, lalu usulkan juga ke skill.
- (6 Nov) **SUARA EKSPRESIF (user: "nada suaranya datar, pertanyaan datar, ngasih tau datar, gak sesuai dibedah"; user membebaskan pilihan suara ElevenLabs).** Diukur: variasi nada referensi presto @kitabedah = simpangan 5,6 semitone / rentang 14,3; Alvar eleven_multilingual_v2 kita cuma 3,0–4,2 / 5,4–8,5 (separuhnya = datar). Uji paragraf yang sama dengan **eleven_v4 + tag emosi**: Senandika 5,2/13,7, Pratama 5,4/14,2, Kimung 4,7/12,2, Alvar v4 5,1/12,6 — semua setara referensi; "Kata pabriknya?" naik 6–7 semitone (v2: 1,4). DISETUJUI USER 6 Nov ("nah gitu dong bagus"). Dipilih **Senandika – Young, Clear and Confident (voice_id eESTQeTcGUli0jYysKtx), model eleven_v4, tanpa voice_settings**, karena transkripnya paling bersih. ATURAN: naskah TTS ditulis di `tts.txt` dengan tag yang berganti mengikuti emosi kalimat ([curious] pembuka, [whispers]/[skeptical] untuk dua suara, [excited] "Siapa yang bener? Kita cari intinya!", [warmly] penjelasan, [chuckles] humor, [serious]/[dramatically] belokan, [confidently] bukti), tanda tanya di pertanyaan ya/tidak ("Kata pabriknya?"), "..." untuk jeda tegang; `script.txt` = teks yang sama TANPA tag (jumlah kata harus sama agar anchor wN tetap). QC suara wajib: `python3 intinyaaje/tools/prosody.py episodes/<id>/voice.mp3` → simpangan nada ≥ 4,8 semitone dan rentang ≥ 12; kalau kurang, ganti take/tag. Biaya v4 ±7 kredit/kata (±950 per take 130 kata). v4 tidak punya speed; durasi 130 kata ±55 dtk.
- (6 Nov) **TOPIK DARI YANG VIRAL** (user: "topiknya jangan buat tabrakan, tapi kamu riset dari yang viral mendapatkan views"). Setiap topik wajib punya bukti viral: ≥1 Shorts Indonesia ≥1 jt views (atau ≥300 rb dalam 30 hari) di kluster yang sama, ditulis di antrean di bawah dan di log.json `viral_bukti`. Tidak boleh sama dengan @kitabedah (48 judul YouTube mereka sudah dicek 6 Nov) atau topik kita sendiri, dan bukan salinan video viralnya: ambil pertanyaannya, sudut + ALUR CERITA sendiri. Data: riset/viral-2026-11-06.txt.

### Antrean topik (bukti viral 6 Nov, sudah dicek tidak tabrakan)
1. ~~Mie instan "ada lilinnya", bahaya?~~ → e11, terjadwal 7 Nov. — mitos makanan. Bukti: "bahaya mie instan buat dimakan" 49 jt; "mie instan di bawah mikroskop" 1,8 jt. Dua suara: kata ibu kos vs kata BPOM/pabrik.
2. ~~HP kecemplung air: masukin beras?~~ → e12, draf 8 Nov. — HP. Bukti: "Pertolongan pertama HP terkena air" 1,7 jt; "atasi HP masuk air" 1,1 jt. Dua suara: kata teman (beras) vs kata pabrik HP.
3. ~~Korek api gas nyala tanpa batu, kok bisa?~~ → e13, draf 9 Nov. — bedah benda. Bukti: "Cara kerja pemantik korek api" 13 jt. Dua suara: kata orang ada baterainya vs isinya kristal yang dipencet.
4. ~~Kenapa mabuk kendaraan~~ → e14, draf 10 Nov.
5. ~~Ban pesawat kok nggak meledak~~ → e18, draf 14 Nov.
6. ~~Mesin jahit ngunci benang~~ → e17, draf 13 Nov.
7. ~~Tabung di tiang listrik~~ → e15, draf 11 Nov.
8. ~~Obat sesudah makan harus kenyang?~~ → e16, draf 12 Nov (bukti "perjalanan obat dalam tubuh" 10 jt; sumber Kemenkes).
9. ~~Pompa sumur mentok 7 meter~~ → e19, draf 15 Nov.
10. ~~Netral motor di tengah~~ → e20, draf 16 Nov (bukti "Motor ini tidak punya gigi netral" 13 jt).
Cadangan berikutnya (cek tabrakan dengan kitabedah dulu): makanan gosong (2,5 jt; hati-hati klaim kesehatan), kenapa motor sport ini dilarang (37 jt), kipas mesin pesawat gede banget (1,6 jt), kenapa mesin pesawat sulit dibuat (5,9 jt), kenapa manusia bisa muntah (1,1 jt). Antrean habis → riset viral baru sebelum batch berikutnya.
- (11 Nov) **GAYA VISUAL WAJIB: ANIMASI BERGERAK SEMI-REALISTIS** (user: "Nah saya suka nih. Udah begini terus semua video"). Tiap episode punya anim.js (adegan canvas, engine/animlib.js) yang menggambarkan kejadian persis sesuai narasi: benda bergerak, api/air/uap/asap partikel, potongan penampang untuk "bedah", kamera zoom/geser, getar saat klimaks. Bukan lagi ilustrasi SVG diam. Contoh acuan: e23-api-minyak.
- (11 Nov) **BATAS BUFFER**: paket gratis = maks 10 post terjadwal untuk seluruh org (dipakai bersama AIVOOMA). Dengan 4 post/hari, sisanya disimpan sebagai DRAF ber-dueAt dan dipindah ke terjadwal tiap hari (user klik "Schedule" di Buffer, atau Claude di sesi). Daftar id draf: riset/buffer-17-23nov.txt.
- (11 Nov) **POSISI TEKS** (user: "atas kiri tulisannya bisa kanan sedikit lagi, caption bisa lebih turun sedikit lagi biar pas sama frame youtube shorts"): watermark @intinyaaje + judul HUD mulai x = 84 px (sebelumnya 44); subtitle capY = 1220 (sebelumnya 1170). Sudah diubah di engine/engine.html dan tools/epbuild.py.
- (11 Nov) **2 VIDEO/HARI DI YOUTUBE DAN FACEBOOK** (user: "jadikan 4 brarti facebooknya juga sama"): slot 11.30 + 17.00 WIB, tiap slot YT + FB = 4 posting/hari. Uji 1 minggu (17–23 Nov), lalu analisis ulang ide sebelum batch berikutnya (user: "gausa banyak2 dulu buat seminggu aja biar bisa di analisa ulang idenya"). Ukur rata-rata views per video & total views/hari vs minggu sebelumnya.
- (11 Nov) **RISET TOPIK = TELITI + VIRAL + ANTITESIS** (user: "risetnya harus yang teliti loh berdasarkan viral dan harus unik, antithesis dari yang biasa general"): ambil benda/pertanyaan dari Shorts viral, sudut kita = kebalikan pendapat umum atau kebalikan video viralnya sendiri (contoh: video 24 jt "Indonesia nggak ada tornado" → kita: puting beliung = tornado kecil). Riset sekali jalan ±48 kata kunci (riset/viral-2026-11-11.txt). Catatan teknis: params `CAMSAhAJ` kini mengembalikan kosong; pakai `EgIQCQ==` lalu urutkan views sendiri.
- (11 Nov) Gemini TTS: model `gemini-3.8-flash-tts` MEMBACA arahan gaya ikut keras-keras → jangan dipakai. Pakai 3.1-flash-tts-preview (utama), cadangan 2.5-flash-preview-tts (aman, ekspresi sedikit lebih rendah). Kata yang salah ucap (mis. "rel" terdengar "rail") bisa diganti ejaannya di `tts.txt` (jumlah kata sama dengan script.txt). Batas aman durasi suara ≤ 58 dtk (±115–125 kata).
- (11 Nov) **SUARA RESMI GANTI: Gemini TTS suara "Puck"** (disetujui user, berlaku untuk SEMUA video mulai sekarang; Senandika/ElevenLabs tidak dipakai lagi karena kredit tidak cukup). Alat: `tools/gemtts/narrate.py <episode_dir>` → voice.mp3 dari script.txt. 1 panggilan per video, TANPA tag emosi (tag ikut terbaca); gaya diatur lewat satu arahan di depan ("Say in Indonesian like an energetic, curious young storyteller…"). Hasil uji e14: st_std 6,93 / range 18 (Senandika 4,93), durasi ±53 dtk. Gratis: 10 permintaan/hari PER MODEL, skrip otomatis pindah model kalau 429. API key di /home/claude/.secrets/gemini_key, TIDAK di repo → sesi baru minta key ke user. Naskah tetap ditulis bertutur + tanda tanya jelas; tts.txt tidak perlu lagi. QC tetap: prosody.py (≥4,5) + medcheck. Dicoba & ditolak: VoxCPM2 (lokal, Apache-2.0) — suara kurang bagus menurut user; OmniVoice/VoiceStudio — lisensi non-komersial.
- (8 Nov) **JADWAL OTOMATIS DIHENTIKAN user** ("gagal melulu, cape"): routine terjadwal gagal karena jaringan lingkungan terjadwal memblokir unduhan ElevenLabs. Mode sekarang: produksi batch MANUAL per sesi (7 video sekaligus), isi Buffer sebagai draf bertanggal, lalu draf dipindah ke terjadwal saat slot kosong (maks 4 terjadwal). Alat baru: tools/epbuild.py (episode.json dari spesifikasi ringkas, label pakai koordinat layar) + episodes/_kit.py (helper SVG). Biaya batch 7 video: ±12.200 kredit (2 take/video). Stiker wajah jangan muncul saat kartu INTINYA (menutupi teks); RAM 7 GB: render maks 2 paralel.
- (6 Nov) **Cara bertutur @kitabedah.id (YouTube @kitabedah, transkrip 3 Shorts: tol truk 288rb, HP dicas di kasur 34rb, matic D/N 322rb; file di riset/kitabedah-2026-11-06/)**. Dibanding e08–e10 kita: mereka 158–171 kata/menit (kita 130–145), rata kalimat 6–8 kata (kita 9–12, maks 21), 19–32 kalimat per video (kita 8–13), 3–8 angka konkret (kita 0–2). Pola naskah mereka: (1) adegan "kamu" yang spesifik ("Tiap malam HP-mu dicas di kasur, nyelip di bawah bantal"); (2) dua suara yang bertentangan ("Kata ibu… / Kata orang… kata dealer…") lalu "Siapa yang benar? Kita bedah." — jawaban DITAHAN, tidak dibocorkan di detik 3; (3) satu ide per kalimat pendek; (4) belokan "Untungnya… / Tapi… / Yang belum tentu pintar: chargernya"; (5) bukti nyata (kasus London/Surabaya, uji 400 charger, Toyota 2021/2023/2026, studi Korea) dan angka diterjemahkan ke rupiah ("Bensin sejuta sebulan, hemat 18.000"); (6) humor kecil ("Hematnya 18.000, ributnya tiga jawaban"); (7) penutup menjawab konflik pembuka ("Ibu bener soal kebiasaannya, lebay soal pasti kebakarannya") atau loop ke kalimat pertama. Durasi mereka sekarang 48–95 dtk. Catatan: topik "HP dicas di kasur/bantal" sudah mereka buat → e10 kita bertabrakan.
- (4 Nov) **Video berhenti 4 Nov karena kredit ElevenLabs habis** (akun lama: sisa 199 dari 38.477; 1 video ±770 kredit). User menyambungkan **akun ElevenLabs baru** dan membebaskan pilihan suara ("terserah kamu yang penting mengalir seperti manusia cerita"). Suara dipakai: **Alvar – Warm, Clear, and Natural (voice_id 8py0rPdIK626Y4I858QV)**, eleven_multilingual_v2, stability 0.5 / similarity 0.8 / style 0.25 / speed 1.0, flow baru `n2PnwgG48Iebonuhjrfq`. Dibanding Ghaisan (vLsH4ENK3zGpAuW1lSh4): Alvar 4,4 kata/frasa & jeda tiap 1,8 dtk (lebih mengalir) vs 3,3 / 1,5. Voice clone "mike indo" (sCK2DyRcOX5lZBTBIF5l) ada di akun LAMA, tidak dipakai lagi. Sebelum produksi: cek kredit cukup (≥ 1.600 per video untuk 2 take); kalau kurang, laporkan ke user dan jangan diam.
- (4 Nov) Engine: HUD/watermark/zoomTag pindah ke y ≥ 340–385 (di bawah ikon atas Shorts), subtitle default capY 1170 dan digeser kiri (tidak kena tombol kanan), stiker wajah di y ±930 kiri. Hasil e08: semua elemen di area aman.
- (31 Okt, masukan user) **SUARA ALIR menggantikan aturan potongan ≤5 kata**: naskah yang dicacah koma/titik + jeda addpause + sambungan take membuat suara tersendat ("gak enak, gak mengalir"). Aturan baru: kalimat utuh ±6–14 kata, koma hanya di tempat berhenti napas, "..." maks 2 kali; SATU rekaman utuh tanpa sambungan dan tanpa jeda tambahan; setelan uji stability 0.5 / similarity 0.8 / style 0.25 / speed 1.0 dengan voice clone "mike indo" yang sudah diperbarui user (cek voice_id baru). voicecheck hanya penanda. Langsung dipakai mulai batch berikutnya (user 31 Okt); hasil dicatat di log.json dan dievaluasi.
- (31 Okt, dari screenshot user di iPhone) **AREA AMAN SHORTS (angka terukur, menggantikan perkiraan)**: video tampil penuh selebar layar mulai dari ujung atas, jadi tertutup: atas y 0–330 (jam, tombol kembali, ikon cari & titik tiga — judul HUD kita di y ±260 tertabrak), kanan x ≥ 880 mulai y ±1120 (like, komentar, save, share, remix), bawah y ≥ 1400 (label "Auto-dubbed", nama channel, judul, views, tombol share). Subtitle kita di y ±1420–1520 tertutup label "Auto-dubbed" dan ikon Save. Aturan: judul HUD mulai y ≥ 350; subtitle (capY) ±1150–1230 dan lebar ≤ 820 px (x 60–880); stiker wajah, label, sfx, gauge di x 60–860, y 350–1350; benda utama di y 380–1100. Wajib cek contact sheet dengan overlay zona ini.
- (31 Okt, dari screenshot user) **YouTube memutar "Auto-dubbed"** pada Short LPG: YouTube membuat sulih suara AI otomatis, jadi penonton (termasuk user) bisa mendengar suara dubbing YouTube, bukan suara mike indo — kemungkinan besar penyebab suara "gak enak". Perbaikan (dilakukan user di YouTube Studio, Claude tidak punya akses): Settings → Upload defaults → Advanced settings → matikan "Allow automatic dubbing"; set bahasa video = Indonesian; untuk video yang sudah tayang buka Studio → Languages lalu hapus/unpublish dub otomatis. Setelah itu dengar ulang sebelum menilai suara.
- (29 Okt) Timing subtitle selalu dari Whisper (asralign.py); render tanpa Whisper dilarang — subtitle cara lama meleset sampai 1,4 dtk.
- (29 Okt) Sambungan kalimat hanya dengan splice2.py (timing Whisper) dan wajib dicek Whisper bahwa semua kata naskah terdengar — splice lama memotong kata "baper".
- (29 Okt) **QC kata pakai Whisper medium (`remake/medcheck.py`)**, bukan hanya small — small tidak mendengar kata isian "Nah," dan "gitu" di take Merinding. Kata isian yang terdengar natural dimasukkan ke naskah (subtitle ikut); yang aneh dipotong (contoh: "atau" di Bandara dipotong).
- (29 Okt) Pertanyaan berbentuk ya/tidak/tag; kalimat tanya direkam ulang 3 take dan dipilih yang nadanya paling naik — pertanyaan kata tanya dari TTS turun di akhir.
- (29 Okt) Hook suara jangan "Kok…?"/"Kenapa…?"; pakai tag "…, kan?" atau pernyataan mengejutkan. Tetap 3 take + qrise: dari 15 take hook "kan?" hasilnya -29% s/d +136%; pilih +20% s/d +70% (terlalu tinggi terdengar dibuat-buat). Menambah koma/kata ("Kamu, pernah merinding juga, kan?") membantu nada naik. Judul HUD di layar boleh tetap "Kok…?".
- (29 Okt) Teks kartu/headline maksimal ±14 karakter per baris; judul HUD ±30 karakter — "YANG MENENTUKAN:" terpotong; "Eropa: 5 negara tanpa bandara" jadi 2 baris.
- (29 Okt) Penutup tidak harus pertanyaan; variasikan loop/punchline/teaser/tips/pertanyaan — permintaan user, akan diukur.
- (29 Okt, DIGANTI 31 Okt oleh SUARA ALIR) **Naskah gaya bercerita:** potongan ≤5 kata dipisah koma/titik, kata lisan sehari-hari, alur sebab-akibat — reel presto 4,4 kata/tarikan napas; video lama kita 6–10.
- (29 Okt) **JANGAN pakai tag `<break time=...>` di naskah TTS** — 2 take uji (2.124 kredit) membuat suara menambah kata sendiri dan durasi melar ke 59 dtk.
- (29 Okt, TIDAK DIPAKAI sejak 31 Okt) **Jeda dirapikan setelah rekaman dengan `addpause.py`**: titik/!/?/… diberi jeda di celah antar kata yang sudah ada; **koma hanya diberi jeda 0,16 dtk bila frasanya > 5 kata** (MAXW=5; Gigi 5,6 → 4,9 kata/frasa); jeda > 0,6 dtk dipangkas. Jeda di setiap koma terlalu putus-putus.
- (29 Okt, sejak 31 Okt hanya penanda) **voicecheck.py wajib lolos** (≤5 kata/frasa, jeda tiap ≤2,5 dtk). Rentang nada hanya penanda (target ≥10 semiton).
- (29 Okt) **Suara versi B** (stability 0.30, similarity 0.8, style 0.5, speaker boost, speed 0.95) diuji di 5 video / 10 take: rentang nada 7,4–8,6 semiton (tidak lebih hidup dari versi A ±8) dan 3 dari 10 take menambah kata isian. Versi B boleh dipakai dengan QC Whisper medium; nada datar belum terpecahkan → eksperimen berikutnya: coba model eleven_v3/v4 dengan tag arah suara pada 1 video uji (perlu izin user).
- (29 Okt) **Subtitle per tarikan napas** (`cap: frasa`/`frasa2`): 2–5 kata yang berganti saat narator berhenti, kata aktif disorot.
- (29 Okt) **Kamera bedah:** selalu beri key penahan satu kata sebelum pindah. Benda utama di 25–63% tinggi layar; label pill dekat tepi kanan pakai `side: "l"`; label & sfx jangan di area subtitle (±1240–1340 px layar).
- (29 Okt) **Gauge pakai `t0`** agar tidak tampil kosong sejak awal video. Badge HUD tetap tampil sampai akhir — pakai hanya bila relevan sepanjang video.
- (29 Okt) Engine `hl.move` [dx,dy,rotasi] untuk menggerakkan bagian ilustrasi (gigi copot, pisau memotong, gigi tumbuh). Gerakan berantai pakai grup bersarang (class berbeda), karena move kedua pada selector yang sama menimpa yang pertama.

## Keputusan yang sudah dikunci (dari user)
- **Kualitas di atas kecepatan** (29 Okt): subtitle wajib pas, tidak ada kata terpotong, setiap video lolos QC.
- **Suara:** voice clone ElevenLabs "mike indo" (voice_id Pe6wzgEbfCn4z8iMr8oi), eleven_multilingual_v2, setelan versi B atau A (lihat Aturan hasil belajar). Lewat flow node (creative_generate_speech tidak menerima voice_settings).
- **Tempo narasi:** ±120–160 kata/menit; kesan santai dari potongan pendek dan jeda, bukan memperlambat suara.
- **Musik:** orisinal (engine/musicgen.py), 5 suasana: santai, misteri, ceria, penasaran, petualangan; tidak sama dua hari berturut-turut.
- **Motion engine v2**, tanpa progress bar.
- **Gaya campuran (disetujui user 18 Nov, contoh test/t01-pisang):** objek nyata (foto Pixabay dipotong rembg) + animasi kanvas penjelas (kaca pembesar, termometer, pil label), `style.still=true` (tanpa drift kamera), caption `capY 1290`, `capScale 0.85`. User membebaskan: boleh foto ATAU klip video Pixabay (`/api/videos/`), asal benar-benar relevan dengan isi narasi. TANPA kredit Pixabay di deskripsi (user 18 Nov; lisensi Pixabay tidak mewajibkan). Suara tetap Gemini 3.1 Puck (jangan 2.5 kalau bisa dihindari).
- **Anti-monoton:** `style` {theme, cap (frasa/frasa2), trans} + music + jenis penutup tidak sama dua hari berturut-turut.
- **Platform:** YouTube Shorts + Facebook Reels lewat Buffer; tidak Instagram. 1 video/hari 17.00 WIB (29 Okt pengecualian 18.00 atas permintaan user), siklus 7 hari. Judul dibuat saat unggah. Angle tidak diulang dalam 14 hari.

## Video panjang (horizontal) — aturan user 18 Nov
- Satu cerita utuh 8–12 menit, nyambung dari awal sampai akhir, tidak dipaksakan; selesai nonton penonton tahu intinya (vonis "Jadi …" menjawab pertanyaan pembuka). Bukan kompilasi Shorts.
- Anti-copyright: musik HANYA musicgen orisinal (jangan musik Pixabay/YouTube Audio Library yang bisa kena Content ID); visual utama animasi buatan sendiri, Pixabay foto/video hanya pelengkap singkat, catat id klip di sources.txt; tanpa footage berita/dokumenter/foto agensi; tanpa logo/livery maskapai atau merek; naskah orisinal (fakta boleh, kutipan maks 1 kalimat).
- Suara Gemini 3.1 Puck gaya dokumenter, pecah ±200 kata/bagian, dibuat di hari tanpa produksi Shorts.
- Unggah manual lewat YouTube Studio (Buffer tidak bisa video panjang). BA009 (l02) sedang dibuat; pratinjau bab 1–3 disukai user (19 Nov: "Video panjang sudah ok saya suka").
- (19 Nov, user) JANGAN kirim video yang belum selesai ke user — kirim hanya versi utuh yang sudah lolos QC (tes kecil boleh hanya bila user minta).
- (19 Nov, user) Stiker wajah user (assets/faces, ekspresi mengikuti isi kalimat) selalu tampil di samping subtitle sebagai ciri khas — berlaku untuk video panjang; di Shorts juga dipakai lewat `faces`.
- (25 Nov, user) Gaya 3D + foto Pixabay (t04-kursi) disukai. DILARANG memakai kalimat "Kita bedah" (slogan @kitabedah) — slogan kita "Siapa yang bener? Kita cari intinya." + kartu INTINYA. Teks jangan menutupi video: subtitle 40 px di y ±1356 (masih di atas UI YouTube y≥1400), wajah 118 px di kiri subtitle, pill ±30–36 px di area atas (y 430–720), angka/gauge jangan di tengah objek.
- (25 Nov, user) **SEMUA SHORTS SEKARANG GAYA 3D** ("Oke seterusnya boleh dibuat gaya seperti ini semua"). Kartu INTINYA di TENGAH ATAS (user: "taro di tengah atas atau kiri atas supaya tidak menutupi visualnya"): kotak x 150–930, y 350–620 (di bawah UI atas YouTube y<330), 3 baris; saat kartu muncul, kamera 3D digeser turun 150 px (setViewOffset) supaya objek tidak tertutup; wajah tetap tampil di sebelah subtitle. Mesin: `intinyaaje/engine3d/` (kit.js + page.html + render.js + build.py). Episode cukup menulis `scene.js` (adegan 3D/foto/klip per frasa memakai K.T('frasa')), `script.txt`, `voice.mp3`, `words.json`. Render: `python3 -m http.server 8770` di folder intinyaaje, `node engine3d/render.js episodes/<id>`, lalu `python3 engine3d/build.py episodes/<id> <out.mp4> <musik>`.
- (25 Nov, user) **JADWAL SHORTS = seperti batch 17–23 Nov**: 2/hari 11.30 + 17.00 WIB; YouTube lewat Zernio (posts_create, account 6b047980e42dda7fdfc7eec0, schedule_minutes), Facebook Reels lewat Buffer (6acfae1b778b240e2f0a41e7, customScheduled). e38 kursi = 26 Nov 11.30.
- (25 Nov, data) **Hasil 17–23 Nov (views per 25 Nov):** HP kecemplung/beras 14,7 rb, pompa sumur 10,5 rb, minyak wajan disiram air 9,0 rb, kereta mungil 7,7 rb, tornado 6,8 rb, selah 6,6 rb, masinis 5,5 rb; sisanya 1–2,5 rb. Pola pemenang: kebiasaan/tindakan sehari-hari yang salah kaprah ("Siram air?", "Kubur di beras?", "Ganti pompa gede?") dan hal khas Indonesia. Video panjang BA009 (tayang 22 Nov): baru 26 views → video panjang butuh judul/thumbnail lebih kuat + Shorts pancingan yang mengarah ke video panjang.
- (25 Nov, user) **VIDEO PANJANG: topik yang relate Indonesia** ("mungkin topiknya lebih yang relate indonesia aja ya"). Riset 25 Nov (Apify, 120 video 7–20 menit): kisah nyata pesawat di Indonesia paling sering meledak di channel kecil (Gelap Kun 35 rb subs → 1,68 jt; Singkat Padat Gelap 12 rb → 468 rb; PORTERMIND 20 rb → 472 rb dalam 3 hari); bencana (Tsunami Aceh 2,8 jt); "Kenapa Indonesia…" (GeoLogika 3 rb subs → 27 rb/3 hari). Hindari politik (1965/1998). Video panjang ke-2: l03 Garuda GA421 Bengawan Solo (2002).

- (24 Nov, user) **POSTING YOUTUBE PINDAH KE ZERNIO**: semua posting YouTube @intinyaaje sekarang lewat Zernio (akun youtube intinyaaje id 6b047980e42dda7fdfc7eec0; tinychaosland 6b04799558c0732b0b11069a juga ada di Zernio). Buffer TIDAK lagi untuk YouTube intinyaaje — Buffer hanya Facebook Reels (6acfae1b778b240e2f0a41e7). Jadwalkan YT via Zernio posts_create, FB via Buffer.
- (24 Nov, user) Visual @kitabedah sekarang 3D realistis (ruangan, kendaraan, orang, potongan X-ray, gerak lambat). User minta kualitas mendekati itu + Shorts kita pakai gambar. Uji 24 Nov: three.js di Playwright (WebGL llvmpipe) + model & HDRI CC0 Poly Haven (api.polyhaven.com, 522 model) bisa dirender ±1 dtk/frame 1080x1920 (±30 menit/video). Batch berikutnya: 3D bila modelnya ada, foto/klip Pixabay bila tidak; tanpa logo merek.
- (21 Nov, user) BA009 disetujui ("sudah bagus"). Stiker wajah di video panjang DIKECILKAN (±130 px, sebelumnya 190) agar tidak menutupi gambar. Saat kirim video jadi, sertakan juga judul, deskripsi siap salin, dan jam/tanggal upload yang disarankan.
- (19 Nov, user) "Bab" hanya struktur internal — JANGAN tampil di visual (tanpa kartu "BAB n") dan jangan dibuat chapter di deskripsi YouTube; penonton tidak perlu tahu.
- (19 Nov, user) Gambar/klip WAJIB relevan dengan kalimat yang sedang diucapkan; kalau tidak ada klip yang cocok, pakai animasi buatan sendiri, jangan klip asal-asalan.

## Aturan anti-pengulangan
1. Tiap video dicatat di log.json: topik, angle, hook, penutup, eksperimen, visual, musik, gaya, judul, durasi, hasil voicecheck.
2. Topik tidak boleh sama dengan yang pernah tayang atau katalog @kitabedah.id.
3. Angle yang sama tidak dipakai lagi dalam 14 hari.
4. Dua video berturut-turut tidak dari pilar yang sama dan tidak sama tema warna, set transisi, musik, atau jenis penutup.

## Judul dan deskripsi
- Judul ≤ 60 karakter, pertanyaan pendek, maksimal 1 emoji.
- Deskripsi: 2–3 kalimat fakta, sumber, kredit foto/peta, "Musik: orisinal @intinyaaje", ajakan komentar, 3–5 tagar.

## Minggu 1 (27 Okt – 3 Nov 2026)
| Tanggal | Topik | Status |
|---|---|---|
| Sel 27 Okt | Oecusse | tayang (gaya lama) |
| Rab 28 Okt | Jari keriput | tayang (gaya lama) |
| Kam 29 Okt 18.00 | Pilot LPG (p01-lpg-v2; oranye, penasaran, punchline) | terjadwal YT+FB (khusus hari ini 18.00, permintaan user) |
| Jum 30 Okt | Gigi susu (e04 v7: bedah gusi; pink, ceria, pertanyaan) | terjadwal 17.00 |
| Sab 31 Okt | Merinding (e05 v8: bedah kulit + kucing; cyan, misteri, punchline) | terjadwal 17.00 |
| Min 1 Nov | Negara tanpa bandara (e06 v7: peta + Vatikan vs Taman Monas; kuning, petualangan, punchline) | draf dueAt 17.00 — dijadwalkan rutinitas harian (batas 4 terjadwal intinyaaje, org penuh 10) |
| Sen 2 Nov | Bawang (e07 v7: bedah sel bawang; ungu, santai, tips) | draf dueAt 17.00 — dijadwalkan rutinitas harian (batas 4 terjadwal intinyaaje) |
| Sel 3 Nov | Kalimantan (e03 v7: peta + Jawa ×6; hijau, penasaran, pertanyaan) | draf dueAt 17.00 |

Biaya suara batch buat ulang 29 Okt: ±7.000 kredit (10 take narasi + 18 take hook/tanya).

## Evaluasi mingguan
1. Windsor (konektor youtube, akun 66967 "Intinya Aje"): views, engaged_views, average_view_duration, average_view_percentage, likes, comments, shares, subscribers_gained per video (data telat 1–3 hari). 29 Okt: 6 subscriber, 2 video, 2.733 views; data per video belum keluar.
2. Shorts viral terbaru di niche fakta/cara kerja/peta/mitos + pantau @kitabedah.id (termasuk voicecheck pada audionya).
3. Bandingkan per pilar, hook, durasi, penutup, gaya, skor voicecheck, dan eksperimen minggu lalu (umur video sama). Minggu ini pertama kali gaya lama (27–28 Okt) vs gaya bedah (29 Okt–3 Nov) bisa dibandingkan.
4. Tulis minimal 3 pelajaran baru + eksperimen minggu depan di Catatan pembelajaran; yang terbukti dipindah ke "Aturan hasil belajar" dan diusulkan ke skill.

## Catatan pembelajaran
- (26 Okt) Riset awal: pemenang Shorts Indonesia memakai satu objek per video, hook di detik pertama, bahasa santai, visual realistis, durasi 17–60 detik.
- (27 Okt) Narasi terlalu cepat/monoton → versi A + jeda "...". Satu musik untuk semua → 5 musik orisinal. Motion → engine v2.
- (27 Okt malam) Tidak mau monoton → gaya per video berganti.
- (28 Okt) Referensi @kitabedah.id → komponen `hud`, `sfx`, `check`, `pill`, subtitle `box`. Apify kena batas bulanan; cadangan IG lewat halaman embed.
- (29 Okt) Referensi @faizbuntoro → `dots`, `bars`, `gauge`, `zoomTag`.
- (29 Okt) Kalimat tanya terdengar datar → take ulang 3x, pilih yang paling naik; penutup ya/tidak. Pitch-shift ditolak.
- (29 Okt siang) Subtitle meleset dan kata "baper" terpotong → Whisper (asralign.py), splice2.py, QC Whisper wajib. Hasil: meleset 0,02–0,05 dtk.
- (29 Okt) Bedah @kitabedah.id: 32 jt+ views IG+TikTok dalam 6 hari; hook "Kok … tahu …?" tentang benda sehari-hari, satu ilustrasi benda dibelah yang dijelajahi kamera, ±40 dtk / 10 beat / 95–130 kata, tanpa detik diam. → dasar strategi v2.
- (29 Okt) User: penutup tidak harus pertanyaan; topik campur asal relate; durasi maksimal 1 menit; jangan buat video sebelum disuruh; Claude harus terus belajar dan setiap pelajaran juga dimasukkan ke skill.
- (29 Okt) User: suara dan subtitle harus seperti orang bercerita (acuan presto). → voicecheck.py + aturan naskah + subtitle per tarikan napas.
- (29 Okt sore) **Pilot LPG** disetujui user; tayang 29 Okt 18.00.
- (31 Okt) User: suara batch 29 Okt tidak mengalir; tampilan tertutup UI Shorts. → SUARA ALIR + AREA AMAN (lihat Aturan hasil belajar). Merinding tetap tayang 31 Okt; Bandara/Bawang/Kalimantan masih draf.
- (29 Okt sore) **Batch buat ulang e03–e07** dengan gaya bedah/peta: 39–43 dtk, 84–106 kata, voicecheck lolos semua (3,0–4,9 kata/frasa, jeda tiap 1,5–1,9 dtk), sinkron rata-rata 0,06 dtk. Ilustrasi baru: rumah panggung + penampang gusi (Gigi), penampang kulit + kucing (Merinding), dapur + sel bawang + kulkas (Bawang); peta dengan pill, bars Vatikan vs Taman Monas (Bandara), perbandingan Jawa ×6 (Kalimantan).

## Aturan aman monetisasi
- Visual buatan sendiri atau berlisensi bebas, kredit di deskripsi. Tanpa logo merek di ilustrasi.
- Naskah orisinal; referensi hanya ditiru gayanya.
- Musik dikomposisi sendiri.
- Suara clone suara user; ditandai konten sintetis di YouTube lewat Buffer.
- Syarat YPP: 1.000 subscriber + 10 juta views Shorts dalam 90 hari.

## Teknis (untuk sesi berikutnya)
- Repo: michael241291/you-tube, folder `intinyaaje/`.
  - `engine/build.py`: render + mixing. Timing subtitle dari `engine/asralign.py` (Whisper). Field: `music`, `musicVol`, `ver`, `style`, `hud`, `sfx`, `check`, `gauge` (anchor "wN"). `python3 build.py <ep_dir> t1,t2,...` = still saja (cepat, untuk cek tata letak).
  - `engine/asralign.py`: faster-whisper "small" + pencocokan ke naskah + koreksi jeda; cache `<audio>.asr.json` (hapus cache bila naskah berubah). Pasang: `NO_PROXY= no_proxy= pip install --break-system-packages faster-whisper`.
  - `engine/addpause.py`: `python3 engine/addpause.py <script.txt> <masuk.mp3> <keluar.mp3>` (env MAXW, default 5).
  - `engine/voicecheck.py`: `python3 engine/voicecheck.py <audio> [--musik]` → LOLOS/BELUM.
  - `engine/splice2.py`: susun voice.mp3 dari `voice_pre_splice.mp3` + take kalimat tanya/hook (pasangan [lama, baru, take]; boleh beda kalimat, naskah episode harus sudah memuat kalimat baru). `engine/qrise.py`: persen kenaikan nada akhir take.
  - `remake/wcheck.py` (Whisper small vs naskah), `remake/medcheck.py` (transkrip Whisper medium — wajib sebelum pilih take), `remake/geturls.py` (unduh hasil ElevenLabs dari transkrip sesi berdasarkan generation_id), `remake/sheet.sh` (contact sheet).
  - Adegan bedah = `type: map` dengan `svgFile` buatan sendiri (contoh episodes/p01-lpg, e04-gigi-atap, e05-merinding, e07-bawang: make_svg.py): `cam` [["wN",cx,cy,w]] + key penahan; `hl` {sel, w, hide|show|color|move:[dx,dy,rot], dur, w1}; `wdots`; `labels` (pill, side:"l"); `arrows` (ang = arah datangnya ekor; 90 = panah menunjuk ke atas); `rings`; `bars` {w,w1,title,y,items:[{label,value,color,w}]}.
  - Peta: `map.svg` di e03/e06 (class .c_ISO3).
- Alur suara: naskah gaya bercerita → 2 take narasi → Whisper medium (tanpa kata tambahan) + voicecheck → `voice_pre_splice.mp3`; hook/kalimat tanya 3 take → qrise.py → splice2.py → addpause.py → voicecheck.py (wajib lolos) → build.
- QC wajib: Whisper medium audio akhir vs naskah; selisih timing < 0,1 dtk rata-rata; contact sheet tanpa teks terpotong dan kamera tidak melayang; durasi ≤ 60 dtk.
- Buffer: ganti video = `ver` baru, push, edit_post YT + FB dengan metadata lama; draf → terjadwal = payload lengkap + saveToDraft false + mode customScheduled + dueAt; ubah dueAt draf = saveToDraft true + mode customScheduled + dueAt. Maks 4 posting intinyaaje terjadwal (YT+FB dihitung terpisah; org gratis maks 10 termasuk AIVOOMA). Org 6acfacf801a85ecc6480964d; YouTube 6acfad5b778b240e2f0a3a75 (kategori 27); Facebook 6acfae1b778b240e2f0a41e7 (reel).
- Video di-host lewat raw.githubusercontent.com.

- (25 Nov, user) **JANGAN KIRIM VIDEO KE CHAT LAGI** ("gausa kirim kesini lagi langsung jadwalin aja di zernio"). Setelah lolos QC: Shorts → YouTube via Zernio + FB via Buffer; video panjang → YouTube via Zernio (posts_create_post lewat call_tool: platformSpecificData title/visibility/categoryId 27/madeForKids false/containsSyntheticMedia true, media_items.thumbnail = thumbnail.jpg). File >100 MB: media_get_media_presigned_url → curl PUT → publicUrl (GitHub Release diblokir di sesi ini). Laporan ke user cukup 1 pesan singkat bahasa Indonesia berisi daftar jadwal; update pakai bahasa Indonesia, jangan campur Inggris.
- (26 Nov, data) Kuota Gemini TTS ±10–12 panggilan sukses/hari; naskah video panjang sering kena SAFETY (dipecah otomatis, tetap makan kuota). Video panjang ±12 menit makan ±25 panggilan → selesai dalam 2 hari kuota. Satu Shorts = 1 panggilan.
- (27 Nov, user) **STOP TOPIK PESAWAT untuk batch berikutnya** ("niche ny jangan soal kapal terbang deh. Ga relate sama orang indonesia. Gak grass root gitu"). Fokus keseharian orang Indonesia (grass root): motor, rumah, HP, dapur, warung, listrik/PLN, gas LPG, kebiasaan sehari-hari. Selaras dengan data pemenang 17–23 Nov (HP-beras, pompa sumur, minyak wajan).
- (27 Nov) Apify free plan bulan ini habis ($5) → riset viral sementara dari arsip riset + data channel sendiri.
- (5 Des, user setuju "ambil yang terbaik") **STRATEGI HYBRID SHORTS + VIDEO PANJANG**:
  - Alur A: topik video panjang diambil dari pola Shorts yang menang (bukan topik baru). Pemenang s/d 4 Des: pompa sumur 10,5K, punuk 747 9,1K, minyak wajan 9K, tornado 8,9K, kereta mungil 7,7K. Video panjang pesawat (Garuda 154 views, Qantas 32 views) gagal karena tidak divalidasi Shorts & tidak ada corong.
  - Alur B: tiap video panjang dipecah jadi ±3 Shorts pancingan (naskah sendiri ±50 dtk, ada kalimat "Empat salah kaprah lain di rumah ada di video lengkapnya di channel ini" sebelum vonis "Jadi …"). Tautkan Shorts ke video panjang lewat fitur Related Video di YouTube Studio (manual oleh user).
  - Rasio Shorts ±60% pola terbukti (bahaya/salah kaprah di rumah, "kenapa di Indonesia kok…", motor/kereta) : 40% angle baru. Nilai Shorts setelah 7 hari, bukan 1–3 hari.
  - Ritme: 1 video panjang/minggu (akhir pekan, 19.00 WIB) + ±10 Shorts/minggu (3 di antaranya pancingan). Hari produksi video panjang cukup 1 Shorts karena kuota suara.
  - Karakter seragam: video panjang pakai mesin 3D yang sama (engine3d, mode landscape `LAND=1`), kartu INTINYA, wajah + subtitle, suara Puck, slogan, vonis "Jadi …" di akhir tiap bab.
  - Monetisasi (cek 4 Des): YPP penuh = 1.000 subscriber + 4.000 jam tayang video panjang/12 bln ATAU 10 jt views Shorts/90 hari; jam tayang Shorts tidak dihitung. Mulai 1 Feb 2027 naik jadi 8.000 jam / 20 jt views → jam tayang video panjang jadi jalur utama.
- (5 Des) Teknis video panjang 3D: bab = folder sendiri di long/<id>/cN (script.txt, voice.mp3, words.json, scene.js), pustaka objek bersama long/<id>/lib.js. Render `LAND=1 node engine3d/render.js long/<id>/cN`, encode per bab lalu HAPUS frame (/tmp/encL.sh: audio apad whole_dur = jumlah frame/30; jangan pakai filter_complex apad + -shortest, bikin disk penuh). Frame 1920x1080 ±0,6 MB/frame → kuota disk sesi cepat habis, hapus `episodes/*/fr` lama sebelum render panjang.
- (5 Des) Catatan l04: format daftar "5 salah kaprah" dipakai karena diambil dari pola Shorts pemenang; nomor "SALAH KAPRAH #n" di layar adalah isi daftar, bukan kartu "BAB". Sesuai aturan 19 Nov, deskripsi YouTube TANPA timestamp/chapter (sempat ditulis lalu dihapus sebelum tayang). Kalau user lebih suka satu cerita utuh (aturan 18 Nov "bukan kompilasi"), video panjang berikutnya kembali ke format satu cerita.
- (9 Des, data) **BUG JUDUL YOUTUBE**: sejak 26 Nov semua Shorts yang dijadwalkan lewat Zernio `posts_create` tayang dengan judul = potongan kalimat pertama deskripsi (mis. "HP sudah dicabut, kepala charger dibiarkan nyolok berhari-hari. Katanya…"), karena parameter `title` di posts_create TIDAK dipakai sebagai judul YouTube. 20 Shorts (26 Nov–7 Des, kecuali punuk 747) sudah diganti judulnya lewat `posts_update_post_metadata` (9 Des). ATURAN: jadwalkan YouTube lewat call_tool `posts_create_post` dengan `platforms[0].platformSpecificData.title` = judul pendek + emoji (atau baris pertama content = judul).
- (9 Des, data Windsor) Retensi batch grass-root 3D jauh di bawah pemenang: pemenang 74–103% (pompa sumur 103%, kereta 93%, 747 81%, minyak 78%) vs batch 28 Nov–5 Des 33–73% (kaos 34%, bawang 45%, bunga es 46%, elpiji 48%). Views mentok 1–1,9 rb. Dugaan: format "kata orang… ada juga… siapa yang bener" monoton, detik pertama pelan (foto diam), topik terlalu biasa, + judul rusak. Usulan ke user: 1 Shorts/hari lebih tajam, gilir 4 jenis hook, detik 0–1 aksi, topik "aneh tapi tiap hari dilihat"/"kebiasaan yang bahaya/rugi", video panjang ditahan.
- (9 Des, user: "jangan kurangi jumlah posting, jalanin yang terbaik, biar viral") **FORMAT BARU SHORTS (mulai e59)** — tetap 2 Shorts/hari 11:30 & 17:00 WIB:
  - Durasi 30–35 dtk (±80–95 kata), bukan 55–65 dtk. Suara Gemini Puck dengan GEM_STYLE cepat & punchy (env GEM_STYLE di narrate.py).
  - Kalimat 1 = kejadian/bahaya/rugi yang nyata (mis. "Gas elpiji bocor, kamu nyalain lampu. Satu klik itu bisa bikin dapur meledak."), bukan "Kata orang…". Konflik dua pihak tetap ada (kata orang vs kata montir/bengkel), slogan "Siapa yang bener? Kita cari intinya!" di detik ±7–9, vonis "Jadi …" + kartu INTINYA tetap.
  - Detik 0: HOOK teks besar 2 baris (kit.hook, `hook:{lines,t1}` di scene.js, tanpa fade-in) + aksi langsung (ledakan, stang seher bengkok, orang kesetrum) atau klip Pixabay video asli (petir, hujan di jalan, panci sayur) 0–2,6 dtk.
  - Topik: bahaya/rugi sehari-hari + musiman (musim hujan Desember: banjir, petir, ban licin). Tanpa topik pesawat.
  - Judul YouTube: pertanyaan pendek + emoji lewat `posts_create_post` platformSpecificData.title.
  - Batch pertama: e59 gas bocor/saklar, e60 motor banjir diselah, e61 HP narik petir, e62 tarik orang kesetrum, e63 ban dikempesin pas hujan, e64 makanan panas masuk kulkas.
- (9 Des, user: "suara & jumlah posting jangan diganti, backsound bisa lebih bagus; kalau ada yang lebih bagus nggak masalah") **BACKSOUND v2** (berlaku mulai e60):
  - Musik orisinal BARU per video (tools/music/compose.py, FluidR3_GM + drum sintesis + mastering pedalboard), tetap tanpa musik pihak ketiga (aman Content ID). Mood: tegang (bahaya), penasaran (mitos), sains.
  - Sinkron narasi: boom di detik 0 → groove → drum berhenti saat "Siapa yang bener?" + riser → drop di "intinya" → jeda sunyi 0,4 dtk sebelum "Jadi" → resolusi tenang di kartu.
  - SFX kontekstual per video di <ep>/sfx.json (zap, splash, thunder, clank, click, pop…), SFX di-lowpass 7,5 kHz agar tidak cempreng.
  - Mix: tools/music/remix.py → ducking sidechain, loudness -14 LUFS (standar YouTube). Langkah produksi: render → build.py → compose.py → remix.py → upload -v2.mp4.
  - QC dengar: tools/music/judge.py (Gemini menilai backsound). Skor rata-rata v2 8,3 vs musik lama 7,5 pada e60. A/B langsung Gemini bias urutan → jangan dipakai.
  - Lyria (musik AI Google) tidak tersedia di free tier (limit 0); MusicGen Meta lisensi non-komersial → tidak dipakai.
- (9 Des) Deskripsi YouTube: tambah 1 pertanyaan pancingan komentar sebelum tagar (dari panduan user).
- (9 Des, user kirim analisis kompetitor: Kok Bisa?, Cari Tahu Ya, NontonYuk, InfoEkspress, PANITIA HARI KIAMAT) diterapkan:
  - Konflik ≤5 dtk (sudah). WAJIB "rantai masalah": setelah jawaban utama, tambah lapisan kedua ("Masalahnya belum selesai…", "Tapi tunggu dulu…", "Belum selesai…") supaya jawaban tidak habis di detik 25.
  - Topik taruhan tinggi: bahaya/rugi nyata, kontradiksi logika, kebiasaan lokal yang keliru. Hindari trivia tanpa dampak.
  - Animasi orisinal = keunggulan (aman dari reused content). Klip Pixabay maksimal 2–3 dtk dan tidak di setiap video.
  - Durasi 30–35 dtk, ending nyambung ke kalimat pembuka (loop).
  - Deskripsi: sumber resmi + pertanyaan pancingan komentar.
- (9 Des) Optimasi channel: 6 playlist tema dibuat (ID di log.json "playlists"); semua Shorts + 3 video panjang dimasukkan, bahasa video & metadata diset "id". Thumbnail kustom berhasil (channel terverifikasi) → video panjang l02/l03/l04 dipasang thumbnail. Shorts baru: subtitle .srt (tools/srt.py) + cover (frame 1,2 dtk berisi hook) + playlistId lewat posts_create_post. Komentar dibalas manual (penjadwalan otomatis harian ditolak izin; jalankan saat sesi aktif).
- Buffer paket gratis: maksimal 10 postingan terjadwal → jadwalkan FB maksimal ±5 hari ke depan.

## Gaya visual "blocky" (9 Des, tiru visual Shorts s-RvcDSOwF0)
- Karakter kotak ala Roblox dari `engine3d/blocky.js` (makeBlocky): kepala kubus + wajah 2D ekspresif (kaget/marah/takut/bingung/sakit/bersin), anggota badan kotak.
- Lingkungan cerah dan ramai: langit gradasi, rumah warna-warni, kerumunan, properti kotak. Tone mapping Neutral biar warna tidak pucat.
- Kamera dekat setinggi dada–kepala, cut cepat, kepala jangan terpotong (faktor jarak ≥1.8).
- Caption `capStyle:'bold'` (captionsBold): putih tebal ber-outline hitam, kata aktif kuning, 2 baris maks, di bawah tengah. Hook 2 baris besar di detik 0.
- WAJIB (user 9 Des): stiker wajah user tetap tampil KECIL (96 px) di kiri subtitle — ciri khas, jangan dihilangkan.
- Pertama dipakai di e70 (v3). Batch berikutnya pakai gaya ini.
- (12 Des, user setelah komentar FB di e63 ban kempes) **TOPIK YANG AHLINYA BEDA PENDAPAT = VONIS BERNUANSA.** Sebelum menulis naskah, cari minimal 2 sumber ahli/resmi yang berbeda (termasuk media otomotif/kesehatan Indonesia). Kalau para ahli sepakat (panduan resmi NHS/WHO/Kemenkes/ESDM/pabrikan), vonis boleh tegas. Kalau beda pendapat, vonis "Jadi …" wajib menyebut batas amannya (contoh: "ikuti standar pabrik, paling jauh kurangi 2–3 psi, jangan sampai kempes"), jangan hitam-putih. Lebih baik pilih topik yang konsensusnya jelas. Video yang sudah tayang tidak perlu dikoreksi.
- (15 Des, data Windsor 20 Nov–15 Des) **ARAH TOPIK DIGESER KE "KOK BISA"**: 5 Shorts terbaik semuanya rasa penasaran soal hal unik Indonesia yang dilihat tiap hari (punuk 747 9,2 rb, masinis 5,6 rb, tornado 5,3 rb, kereta mungil 3,6 rb, bulan siang 3,2 rb). Format bahaya/mitos 9–12 Des mentok 1,1–3,3 rb (rata-rata ±1,9 rb), rata tonton 20–30 dtk dari ±33 dtk. Mulai e77: ±70% "kok bisa/kenapa" benda & kebiasaan sehari-hari Indonesia + 30% bahaya yang benar-benar mengejutkan. Topik WAJIB punya Shorts Indonesia ≥1 jt views di kluster sama (riset innertube 15 Des: es puter garam 4,8 jt, pelat kereta 29 jt, pahit sikat gigi 17 jt, koin gerigi 8,1 jt, nasgor gerobak 6,6 jt, gembok 4,2 jt). Satu fakta "nggak nyangka" per video yang enak diceritakan ulang. Target YPP: 10 jt views Shorts/90 hari.
- (15 Des) Video panjang l05 "Kenapa kereta kita mentok 120 km/jam, Whoosh bisa 350?" — satu cerita utuh dari pola Shorts pemenang (kereta/masinis), gaya blocky landscape, 8 bab (long/l05-kereta-lambat). Jadwal Min 20 Des 19.00 WIB.
- (16 Des, user: "yang penting km jangan kayak ai slop ya") **ANTI AI-SLOP, WAJIB tiap video:** (1) fakta min. 2 sumber, tanpa angka karangan; (2) naskah tidak bertemplat — pembuka digilir (kejadian/pertanyaan/angka mengejutkan), kalimat sambung "Tapi tunggu dulu/Belum selesai" TIDAK boleh di semua video, tiap video punya 1 fakta spesifik yang tak terduga; (3) tiap adegan harus menggambarkan kalimat yang sedang diucapkan, tanpa adegan pengisi; contact sheet QC: objek utama tak terlihat / karakter terpotong / efek (api, air) tak kelihatan = perbaiki dulu, jangan dijadwalkan; (4) suara dicek per kata (Whisper), salah ucap = rekam ulang; (5) sudut pandang khas Indonesia + wajah user + slogan, bukan konten generik.
- (18 Des, user tanya soal YouTube tidak memonetisasi AI yang monoton → "Terapkan yang terbaik, yang penting views naik") **ATURAN ANTI-TEMPLATE (kebijakan YPP "inauthentic content", diperjelas Juli 2026: konten AI bertemplat generik yang terkesan produksi massal tidak dimonetisasi; reviewer menilai CHANNEL secara keseluruhan).** Mulai e83:
  (1) **5 format digilir**, dua video berturut-turut tidak boleh sama: A "Kok bisa?" (penjelasan + vonis), B "Uji coba" (eksperimen/perbandingan di depan kamera blocky, hasil diumumkan), C "Balas komentar" (komentar penonton asli dijadikan topik, ditampilkan di layar), D "Angka mengejutkan" (dibuka angka, lalu dibongkar), E "Cerita kejadian" (kronologi singkat satu kejadian nyata).
  (2) Penutup digilir: kartu INTINYA hanya di ±1 dari 2 video; slogan "Siapa yang bener? Kita cari intinya!" tetap ada (ciri channel) tapi posisinya boleh di pembuka/penutup; kata "Jadi…" tidak wajib.
  (3) Panjang divariasikan 25–50 dtk, mood musik & palet adegan berbeda per video.
  (4) Video panjang rutin (target 1/minggu) sebagai bukti riset mendalam.
  (5) Label konten sintetis selalu dicentang. Kalau user kirim rekaman suara/wajah asli, sisipkan di pembuka.
- (18 Des) Batch pertama aturan anti-template e83–e88 (21–23 Des): e83 C balas komentar "Heimlich" (tanpa kartu), e84 B uji hitung rice cooker warm, e85 D angka 15/30 cm banjir (tanpa kartu), e86 A aspal bolong, e87 E cerita Krakatau 1883 (tanpa kartu), e88 A hitung jarak petir. Data Windsor 9–18 Des: bahaya praktis musim hujan tetap kuat (neduh flyover 4,5 rb, kesetrum 3,3 rb, motor banjir 2,9 rb) → campur dengan kok-bisa. Pelajaran QC: show() di engine itu eksklusif (adegan harus memanggil satu show dengan semua objek); kamera portrait butuh jarak ±2× lebih jauh dari perkiraan. Komentar penonton dibalas lewat Zernio.
- (20 Des, user: "yang penting ceritanya nyambung ya jangan ai slop") **ATURAN HOOK & CERITA (mulai e89).** Data 20 Nov–17 Des: views/hari datar 2,5–5 rb; engaged views cuma ±50% dari views (setengah penonton swipe di detik awal), padahal yang bertahan nonton 60–85%. Jadi:
  (1) Detik 0–1.5 = KEJADIAN yang bergerak (orang tersedak, mobil hanyut, petir), bukan adegan diam/judul; suara mulai di detik 0; pertanyaan besar di layar.
  (2) Cerita harus nyambung satu alur: satu tokoh/situasi dari awal sampai akhir (masalah → kenapa → jawaban), bukan potongan fakta lepas. Tiap kalimat narasi = adegan yang menunjukkan hal itu.
  (3) KPI utama: rasio engaged_views/views per video (target 65–70%), dicek mingguan via Windsor.
  (4) Topik: bahaya sehari-hari musim hujan + "hoaks dibongkar" (telur palsu, beras plastik, dll.) dengan sumber jelas; jangan menyebarkan konspirasi.
  (5) Kalau user kirim rekaman suara asli 2–3 dtk, pakai sebagai pembuka.
- (20 Des, user izinkan riset inspirasi lewat browser) **INSPIRASI VISUAL dari Shorts animasi 3D teratas (Zack D. Films dkk., 10–33 jt views):**
  (1) Subjek MEMENUHI layar: close-up wajah/tangan/bagian tubuh, bukan tokoh kecil di adegan lebar. Wide shot hanya sesekali untuk konteks.
  (2) Ekspresi berlebihan & jelas: kaget, sakit, nangis, keringat — penonton paham emosinya dalam 0,5 detik.
  (3) Latar bersih (gradien polos teal/biru) saat menjelaskan, supaya subjek menonjol; latar ramai hanya untuk adegan kejadian.
  (4) Tunjukkan "bagian dalam" yang biasanya tak terlihat (tenggorokan, mesin, lapisan aspal) sebagai close-up.
  (5) Potongan cepat: ganti shot tiap ±1,5–2,5 dtk, kamera selalu sedikit bergerak.
  (6) Subtitle putih sederhana di tengah-bawah; teks layar (pill) seperlunya.
  Penerapan di engine blocky: kamera jauh lebih dekat untuk shot inti, B.studio() latar gradien, wajah blocky lebih besar + tetes keringat/air mata, mode FX aktif.

## UPGRADE VISUAL v2 (20 Des, batch e89–e94)
- `props.js`: `studio(top,bot)` latar gradien, `podium()`, `carPro()` mobil detail, `chibi(p,1.3)` kepala besar, `drops()` keringat/percikan. Scene return `fx:true` → bloom + grading.
- GTAO DIMATIKAN: bikin latar gradien belang gelap. Bloom saja.
- Objek skala 0 + bloom = kotak hitam (NaN). Sembunyikan pakai `visible=false`, skala min 0.01 (helper `sv()`).
- `B.day()`/`B.night()` me-reset `S.background` → panggil `PR.studio()`/set warna SESUDAHNYA.
- `pill(s,x,y,…)` vs helper `P(s,y,…)` — jangan campur argumen (pernah bikin teks raksasa hitam).
- Kamera portrait: close-up 1 orang f≈2.2–2.5 (vektor ±1 m); kabin/potongan lebar 2.6 m perlu jarak ±5–6 m; jangan taruh karakter di antara kamera & objek penting.
- Cutaway (kabin mobil, potongan tanah) lebih jelas daripada model utuh untuk "lihat bagian dalam".
- Fakta wajib dicek ulang sebelum TTS: e91 detail UI/IPB & "metode beda" diverifikasi Republika 26–28 Mei 2015.
- Cek QC whisper klip pendek kalau kata kunci terdengar aneh (e93 "matang", e92 "nyalain" → naskah diubah lalu TTS ulang).

## KARAKTER HIDUP v3 (21 Des)
- Scene return `life:true` → tiap frame `blocky.life(t)`: kedip (tiap ±3,6 dtk), napas (skala y ±1,2%), mantul squash-stretch saat ekspresi ganti, lompat kecil saat 'kaget', kepala miring pelan (lebih miring saat 'bingung').
- Kamera: dorong pelan 7% per adegan + goyang tangan halus (page.html). Adegan yang tak boleh bergerak: `noPush:true`.
- Hati-hati: dorongan 7% memotong benda di tepi kalau shot sudah pas-pasan (e91 tabung lab) → beri ruang lebih atau `noPush`.
- Seperempat bawah layar (y ≥ 1400) tertutup UI Shorts, jadi area kosong di bawah bukan masalah.
- Batch e89–e94 dirender ulang jadi -v3 dan media di Zernio + Buffer sudah diganti.

## ATURAN BARU (22 Des, setelah audit batch e89–e94)
- KESELAMATAN: untuk topik bahaya, cek GAMBARNYA juga, bukan cuma naskah. e92 v3 memperlihatkan Ani mematikan MCB sambil berdiri di air, padahal CDC & ESFI melarang (jangan sentuh MCB dengan tangan basah / berdiri di air). v4: MCB hanya kalau tangan, kaki, lantai kering; kalau sudah dikepung air → menjauh, telepon PLN 123.
- DILARANG angka hiasan karangan di layar (e94 v3 punya likes/share palsu). Semua angka di layar harus bersumber.
- `B.room` default ada di z=-20! Wajib `B.room.position.set(0,0,0)` kalau dipakai, kalau tidak rumahnya jadi miniatur melayang.
- Malam di dalam rumah: `S.environmentIntensity≈0.34` + PointLight hangat; jangan andalkan B.night() saja.
- Wajah harus di bawah tumpukan pill (y>720) dan di atas subtitle (y<1200): naikkan target `look()` ±0.4.
- Contoh kualitas acuan: e92 v4 (ruang berperabot, air bergelombang, barang hanyut) dan e94 v4 (900 batu kolom, pohon instanced, pegunungan).
- Data 8–19 Des: rata-rata ±3.730 views/hari, engaged/views 52%. Topik teratas: neduh di flyover, nolong orang kesetrum, es puter, motor habis banjir → perbanyak "refleks salah yang bahaya".
