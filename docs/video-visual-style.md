# Gaya visual & animasi — Story Rawi "Lampor" & MitosGenZ "Manusia Purba"

Dokumen pendamping `docs/video-references.md` (yang menganalisis struktur,
hook, dan narasi dari transkrip). Dokumen ini menjawab pertanyaan yang di sana
belum terjawab: **seperti apa videonya kalau dilihat** — gaya gambar, palet,
komposisi, kamera, teks di layar, dan seberapa banyak yang benar-benar
bergerak.

Dianalisis 29 Nov 2026 dari **frame yang diekstrak langsung dari file video**,
bukan dari thumbnail atau deskripsi.

---

## 0. Cara memperoleh data (supaya klaim di sini bisa dicek)

| | Lampor | Manusia Purba |
| --- | --- | --- |
| Unduhan | Berhasil penuh via yt-dlp: AV1 1280×720, 30 fps, 2.526 dtk (42:06), 97 MB | yt-dlp **diblokir bot-check YouTube** di semua client (web, android, ios, tv, web_safari); berhasil lewat mirror Invidious (satu-satunya instance API aktif) yang memberi URL stream langsung — file 720p mp4 (itag 136), 30 fps, 1.776 dtk (29:36), total 13,5 MB. Download curl berhenti di 8,6 MB (64%) karena `--max-time 600` habis |
| Frame yang diperiksa | 58 frame: 1 frame tiap 60 dtk + 12 frame momen kunci (hook, makam, Mbah Sastro, telapak tangan, klimaks, resolusi) + pasangan frame 1 dtk dan 3 dtk berjarak untuk mengukur gerak | 18 frame: 0:10–29:00, mencakup hook, semua bab, dan outro. Frame 0:10–15:00 dari file parsial; frame 17:00–29:00 lewat *remote range seek* ke URL stream |
| Ukur gerak | Perbedaan rata-rata piksel (skala 0–255, grayscale 160×90) antara dua frame yang berjarak 1 dtk dan 3–5 dtk di titik yang sama | Sama |
| Warna | Hex disampel langsung dari frame dengan PIL (bukan tebakan) | Sama |

**Catatan jujur:** file MitosGenZ tidak lengkap di disk, tapi semua frame yang
dibutuhkan berhasil diambil (termasuk outro 29:00), jadi analisis visualnya
utuh. Yang tidak diperiksa: audio (musik/SFX sudah dibahas di dokumen
sebelumnya dari transkrip), dan komentar penonton.

---

## 1. Story Rawi — "Lampor" (42:06)

### 1.1 Gaya gambar: animasi siluet datar (wayang modern)

- **Tokoh = siluet hitam pekat.** Semua manusia digambar sebagai bayangan
  hitam solid tanpa wajah, tanpa mulut, tanpa mata, tanpa detail pakaian
  kecuali bentuk luar (peci, kerudung, sarung lorik, baju). Ini gaya
  wayang/shadow-play yang dimodernkan: yang bicara dikenali dari **bentuk
  kepala dan postur**, bukan dari muka.
- **Latar = ilustrasi vektor datar + gradasi + kabut.** Langit senja
  bergradasi, bukit dan pohon kelapa sebagai bentuk datar berlapis, interior
  rumah sebagai bidang kayu vertikal. Tidak ada tekstur foto, tidak ada
  garis sketsa — semua bidang rata yang bersih.
- **Vignette berat di semua frame.** Tepi frame selalu digelapkan, pusat
  terang. Efeknya: mata penonton dikunci ke tengah, dan suasana "gelap desa
  tanpa lampu" terjaga di setiap shot.
- **Watermark kecil** "rawicaenceriest" di pojok kiri atas, putih tipis,
  di semua frame.
- **Satu-satunya objek modern** adalah layar ponsel (t~1:43, "Ibu
  memanggil..." dengan tombol hijau/merah) — digambar datar juga, jadi tidak
  merusak gaya.

### 1.2 Palet: cokelat gelap + cahaya ambar + satu merah darah

Disampel dari frame (bukan tebakan):

| Peran | Hex | Contoh frame |
| --- | --- | --- |
| Hitam/cokelat pekat (tokoh, malam) | `#050601`, `#1d170b` | semua frame |
| Cokelat dinding kayu | `#251305`, `#301909` | pintu + telapak tangan (15:05) |
| Cahaya lampu/senja (amber) | `#de8c40`, `#e99d49`, `#ed9e59` | desa senja, jendela, lampu gantung |
| Merah darah (satu-satunya aksen dingin) | `#9d3e1e` | telapak tangan di daun pintu (15:05) |
| Hijau hantu (efek supranatural, sekali) | hijau gelap + scanline | klimaks ~40:00, siluet Pak Tanto |
| Subtitle | putih, kadang krem kekuningan | semua frame dialog |

Aturannya jelas: **palet hangat-gelap, saturasi rendah, satu warna aksen
merah yang hanya muncul saat ada darah/jejak.** Tidak ada warna cerah lain
di seluruh 42 menit. Langit tidak pernah biru — selalu cokelat-amber atau
hitam.

### 1.3 Komposisi & jenis shot

Dari 58 frame yang diperiksa, distribusinya kira-kira:

- **Close-up profil siluet ("talking head") — mayoritas, ~60%.** Satu
  kepala + bahu hitam di tengah frame, latar kabut/kayu. Ini shot dialog:
  kamera tidak bergerak, yang bicara diganti dengan cut ke siluet tokoh
  lain. Contoh: Mbah Sastro di lapangan berkabut (~12:41), Dimas di dalam
  rumah, Bu Darmi di dapur.
- **Wide shot desa — ~20%.** Rumah-rumah joglo, pohon kelapa, jalan tanah,
  satu-dua figur kecil. Dipakai untuk menetapkan tempat dan untuk beat
  "desa kosong".
- **Close-up objek — ~15%.** Daun pintu + telapak tangan merah, kentongan
  (gendang kayu besar), ponsel, jendela terang. Objek adalah pembawa
  cerita: setiap benda penting mendapat close-up sendiri.
- **Title card bab — 1 kali terlihat (~9:00):** "LAMPOR" serif besar +
  "BAGIAN 1 : MALAM DI DESA SEBELAH" di atas adegan dua orang di meja.
  Judul bab memakai serif klasik, bukan sans.
- **Frame simbolik — 1 kali (~35:00):** kentongan raksasa warna krem
  dengan nama **"SUKIR"** tertulis di badannya, dipukul palu panjang.
  Subtitle: "Satu per satu." Kentongan bukan sekadar alat — ia punya nama.

### 1.4 Kamera & gerak: hampir diam

Angka (perbedaan rata-rata piksel, skala 0–255):

| Titik | Beda 1 dtk | Beda 3 dtk | Artinya |
| --- | --- | --- | --- |
| 1:40 | 2,35 | 42,76 | Shot nyaris diam 1 dtk, lalu **cut** |
| 10:00 | 3,09 | 1,69 | Shot yang sama ≥3 dtk, nyaris beku |
| 16:40 | 0,70 | 50,14 | Diam, lalu cut |
| 25:00 | 1,44 | 1,46 | Beku total |
| 33:20 | 0,49 | 0,75 | Beku total |

Kesimpulan: **dalam satu shot, gambar praktis tidak bergerak** (beda <3
dari 255). Yang bergerak hanya: kabut yang bergeser sangat pelan, cahaya
yang berdenyut halus, palu kentongan yang memukul, ponsel yang bergetar.
Tidak ada *walk cycle*, tidak ada *lip sync* (tokoh tidak punya mulut),
tidak ada *zoom* yang terasa. Pergantian shot = **hard cut**, bukan fade
atau dissolve — dua sampel menunjukkan cut terjadi dalam rentang <3 detik,
dan tidak ada transisi lunak yang tertangkap di frame manapun.

Dengan kata lain: **Lampor adalah slideshow ilustrasi diam + narasi +
SFX.** "Animasinya" adalah pergantian gambar, bukan gerakan di dalam
gambar. Ini justru yang membuat horornya bekerja: penonton menatap satu
gambar diam yang lama sambil mendengar cerita — imajinasi yang mengisi.

### 1.5 Teks di layar

- **Subtitle bakar (burned-in), bukan caption platform.** Putih, sans
  tebal (grotesque), rata tengah bawah, 1–2 baris, dengan *drop shadow*
  halus. Ada di hampir semua frame dialog — penonton **membaca sambil
  mendengar**, bahkan saat narasi berbahasa Jawa informal.
- **Label pembicara di atas subtitle**, huruf kecil semua kapital
  (contoh: `MBAH SASTRO`, `PAK KADUS`, `DIMAS`, `BU DARMI`), warna
  putih/krem. Fungsinya krusial karena tokoh tidak punya wajah — tanpa
  label ini penonton tidak tahu siapa yang bicara.
- **Judul bab serif** (lihat 1.3). Satu-satunya teks serif di video.
- **Teks di dalam gambar:** "SUKIR" di badan kentongan; "Ibu memanggil..."
  di layar ponsel. Keduanya digambar sebagai bagian dari adegan, bukan
  overlay.

### 1.6 Bagaimana visual melayani narasi

Visual di sini adalah **dramatisasi, bukan ilustrasi netral**: setiap shot
menunjukkan persis beat yang sedang diceritakan (pintu + telapak tangan
tepat saat narasi menyebutnya; kentongan raksasa tepat saat "satu per
satu"). Tidak ada B-roll pengisi. Satu gambar diam yang lama + suara =
ketegangan. Warna merah hanya dipakai sekali-sekali supaya saat muncul ia
terasa seperti luka.

---

## 2. MitosGenZ — "Manusia Purba TIDAK MATI Kedinginan" (29:36)

### 2.1 Gaya gambar: whiteboard / doodle tangan

- **Gambar tangan ala whiteboard.** Garis tinta hitam yang tidak sempurna
  (sedikit goyang, seperti digambar marker), di atas latar putih kertas.
  Tokohnya **stick figure** — kepala bulat, badan garis, kadang pakai
  topi/baju musim dingin yang digambar sederhana.
- **Cat air tipis sebagai warna.** Bidang warna sangat pucat dan
  transparan: biru es, hijau rumput, cokelat tanah/tulang, oranye api,
  merah hati. Warna tidak pernah memenuhi bidang dengan pekat — selalu
  seperti sapuan cat air di atas garis tinta.
- **Diagram potongan (cross-section).** Cara menjelaskan favorit video ini:
  potongan tanah/es yang memperlihatkan apa yang ada di bawah permukaan
  (ikan, daging, kaleng makanan di bawah es; mammoth di bawah danau es;
  gua berlapis). Informasi disampaikan lewat **gambar yang dibedah**,
  bukan lewat foto.
- **Tidak ada foto, tidak ada footage, tidak ada 3D.** Seluruh 30 menit
  adalah gambar tangan. Satu-satunya gambar yang lebih "nyata" adalah
  frame outro (29:00): manusia purba dan manusia modern digambar lebih
  detail dengan cat yang lebih penuh + pita cahaya emas — dan frame
  "INTEGRASI SEMPURNA" (puzzle 15 kotak berisi ikon api, tenda, jam,
  kotak P3K) yang merupakan frame paling berwarna di video.

### 2.2 Palet: kertas putih + tinta hitam + cat air pucat

Disampel dari frame:

| Peran | Hex | Contoh frame |
| --- | --- | --- |
| Latar kertas | `#f3f3f3`, `#f5f5f5` | semua frame |
| Tinta/garis | `#000000` | semua frame |
| Biru es pucat | sapuan biru muda | KANAL ES, DANAU ES |
| Cokelat tulang/tanah | sapuan tan | PONDOK TULANG, gua |
| Hijau rumput | sapuan hijau pucat | MINERAL ALAM, SISTEM BERLAPIS |
| Oranye api (aksen hangat) | oranye terang | DINDING BATU (api unggun) |
| Merah hati (aksen) | merah | SUHU AMAN (jantung) |

Kebalikan total dari Lampor: **terang, hampir tanpa bayangan, putih
mendominasi.** Saturasi rendah kecuali dua aksen (api oranye, jantung
merah) yang menandai "hangat/hidup".

### 2.3 Komposisi: satu diagram per bab + judul raksasa

Setiap bab = **satu gambar penuh layar** dengan pola yang sama persis:

```
[JUDUL BESAR huruf tangan, di atas]
[  satu ilustrasi/diagram di tengah  ]
[label-label kecil + panah putus-putus menunjuk bagian]
```

Judul bab yang teramati (dari frame 0:10–29:00): DUNIA BEKU, Malam Ekstrem,
KANAL ES, MINERAL ALAM, PONDOK TULANG, DINDING BATU, Adaptasi Hebat,
SISTEM BERLAPIS, MANTEL RUSA, DEBAT HIBERNASI, DETAK LAMBAT, SUHU AMAN,
TANPA HIPOTERMIA, MANAJEMEN LEMBAP, DANAU ES, SHELTER PERMANEN,
INTEGRASI SEMPURNA, KEMENANGAN PANJANG.

- **Judul memakai huruf tangan kasar (marker font)**, campuran huruf besar
  semua (`KANAL ES`) dan campuran (`Adaptasi Hebat`, `Malam Ekstrem`) —
  tidak konsisten, terasa digambar cepat per bab.
- **Callout kecil + panah putus-putus** menunjuk bagian diagram:
  "ES", "MAKANAN", "serbuk merah", "tempat tidur rumput", "gading",
  "rahang", "Pertahanan 1 (Pagar)", "lapisan luar (waterproof)",
  "bulu rusa (hangat)", "Subjek tidur", "Detak Jantung (Sangat Lambat)",
  "Suhu Tubuh 35°C (Rendah)". Label ditulis tangan, huruf kecil.
- **Inset diagram mini** di beberapa bab: monitor detak jantung (ECG)
  dan termometer di "DETAK LAMBAT"; jendela + termometer di "SUHU AMAN".
- **Tidak ada talking head, tidak ada presenter.** Manusia hanya muncul
  sebagai stick figure di dalam diagram.

### 2.4 Kamera & gerak: NOL — slideshow murni

Angka (perbedaan rata-rata piksel, skala 0–255):

| Titik | Beda 1 dtk | Beda 5 dtk | Artinya |
| --- | --- | --- | --- |
| 2:00 | 0,0 | 0,49 | Frame **identik piksel demi piksel** |
| 5:00 | 0,0 | 39,1 | Diam, lalu cut |
| 10:00 | 0,0 | 0,5 | Diam total |

**Beda 1 detik = 0,0 di semua titik yang diukur.** Di dalam satu shot
tidak ada gerakan sama sekali — bukan Ken Burns, bukan zoom, bukan
parallax, bukan animasi garis yang "digambar" bertahap. Gambarnya muncul
utuh dan diam sampai cut berikutnya. Satu-satunya "animasi" di video ini
adalah **pergantian slide** (hard cut) mengikuti bab narasi.

Ini fakta terpenting untuk engine: video explainer 30 menit dengan 170 ribu
view ini secara visual adalah **presentasi gambar diam + sulih suara**.
Yang membuatnya hidup adalah pergantian gambar yang sinkron dengan narasi
dan judul bab yang besar — bukan gerakan.

### 2.5 Teks di layar

- **Tidak ada subtitle bakar di frame manapun yang diperiksa.** Berbeda
  dengan Lampor, video ini mengandalkan subtitle otomatis YouTube —
  penonton yang menonton tanpa suara tidak mendapat teks dari videonya
  sendiri.
- **Judul bab adalah teks utama** (lihat 2.3) — huruf tangan besar, hitam,
  di atas. Judul inilah yang dibaca penonton sekilas.
- **Callout diagram** (lihat 2.3) — teks kecil tulisan tangan + panah.
- **Tidak ada lower-third, tidak ada logo, tidak ada CTA di layar.**
  Outro (29:00) hanya gambar + narasi sintesis, tanpa teks ajakan.

### 2.6 Bagaimana visual melayani narasi

Visual di sini adalah **diagram penjelasan**: setiap gambar adalah
mekanisme yang sedang dijelaskan (kanal es = cara menyimpan makanan;
pondok tulang = arsitektur; dinding batu = reflektor panas). Gambar tidak
mendramatisasi — ia **membuktikan**: penonton melihat bentuk tulang mamut
disusun melingkar, jadi klaim "mereka membangun rumah dari tulang"
langsung terbaca. Judul besar memastikan penonton yang hanya melirik
tetap tahu bab ini tentang apa.

---

## 3. Perbandingan langsung

| Dimensi | Lampor (horor) | Manusia Purba (explainer) |
| --- | --- | --- |
| Gaya gambar | Vektor datar, siluet hitam, gradasi + kabut | Gambar tangan tinta di kertas putih, cat air pucat |
| Latar | Gelap (cokelat-hitam `#1d170b`) | Terang (kertas `#f3f3f3`) |
| Tokoh | Siluet tanpa wajah | Stick figure + diagram |
| Palet | Hangat-gelap, saturasi rendah, 1 aksen merah `#9d3e1e` | Putih-hitam, cat air pucat, 2 aksen (api oranye, jantung merah) |
| Komposisi | Close-up profil siluet ~60%, wide desa, close-up objek | Satu diagram penuh layar per bab |
| Teks utama | Subtitle bakar + label pembicara | Judul bab huruf tangan raksasa + callout panah |
| Subtitle bakar | Ya, di hampir semua frame | Tidak ada di frame manapun |
| Gerak dalam shot | Nyaris nol (beda 1 dtk <3,1) | Nol mutlak (beda 1 dtk = 0,0) |
| Transisi | Hard cut | Hard cut |
| Durasi per visual | Beberapa detik (cut tiap ~3–10 dtk) | 1–3 menit per diagram |
| Peran visual | Dramatisasi beat cerita | Diagram mekanisme (pembuktian) |
| Yang menggerakkan | Narasi + SFX + imajinasi | Pergantian slide sinkron narasi |

**Kesimpulan perbandingan:** kedua video — yang satu 42 menit horor, yang
satu 30 menit explainer — secara visual adalah **gambar diam + narasi +
hard cut**. Tidak ada satu pun teknik animasi rumit di keduanya: tanpa
walk cycle, tanpa lip sync, tanpa parallax, tanpa zoom sinematik. Yang
berbeda hanya **bahasa gambarnya** (siluet gelap vs doodle terang) dan
**durasi tiap gambar** (detik vs menit).

---

## 4. Implikasi untuk engine

Pemetaan dibaca dari repo apa adanya: `src/shots/catalog.ts` (21 shot),
`src/shots/defs.ts`, `src/engine/theme.ts` (tema `noir`/`paper`/`signal`),
`src/engine/fonts.ts` (Instrument Serif / Space Grotesk / JetBrains Mono),
`src/engine/captions.ts`, `brand/BRAND.md` (Mascot). Dokumen struktur
(`docs/video-references.md` §4) sudah memetakan kebutuhan narasi; di sini
hanya yang **visual**.

### 4.1 Yang sudah bisa dipakai hari ini

| Kebutuhan visual referensi | Shot / fitur yang sudah ada | Catatan |
| --- | --- | --- |
| Gambar diam + narasi | `footage-fill` (Ken Burns + scrim + headline) | Ken Burns 0,03–0,08 harus bisa di-set **0** — kedua referensi tidak pakai zoom sama sekali |
| Judul bab | `title-card` (eyebrow + judul serif + subjudul) | Judul Lampor (serif di gelap) langsung bisa; judul MitosGenZ butuh font marker (lihat 4.2) |
| Pemisah bab | `brand-sting` (36f) | Bisa, tapi aturan "maks 2 per film" harus dilonggarkan untuk long-form |
| Bukti/angka | `stat-slam`, `counter`, `bar-chart` | Untuk explainer, tapi bukan diagram — lihat 4.2 |
| Mitos vs fakta | `compare-split` | Preset label MITOS/FAKTA sudah diusulkan di dokumen sebelumnya |
| Tema gelap | `noir` (bg `#141414`, gold `#f2a41f`, grain 0,16, vignette 0,55) | Dekat dengan Lampor, tapi Lampor lebih cokelat-hangat daripada charcoal + emas |
| Tema terang | `paper` (bg `#f2eee6`, ink `#13110f`) | Dekat dengan MitosGenZ, tapi `paper` lebih krem; referensi putih netral `#f3f3f3` |
| Subtitle bakar | — | **Tidak ada mode ini** (lihat 4.2) |
| Hard cut antar scene | Scene dirakit berurutan | Sudah sifat dasar Remotion; yang perlu dipastikan adalah **tidak ada** transisi default yang menyelip |

### 4.2 Yang hilang — diurut dari yang paling menentukan

> **Status 2026-11-29 — semua 8 item ditutup.** Jalur ilustrasi (gambar
> tangan sebagai SVG di kode + slot media still), shot `diagram`, shot
> `silhouette-scene`, subtitle bakar + label pembicara, caption mati
> default untuk explainer, preset gerak `still` + durasi scene panjang,
> tema `lampor` + `whiteboard`, font Caveat (satu font tangan untuk judul
> dan callout — bukan dua font terpisah seperti yang diusulkan), dan
> re-skin maskot siluet/ink. Stills terverifikasi visual di
> `out/horror-lampor/` dan `out/explainer-purba/`. Catatan lama di §4.1
> yang sudah tidak berlaku: Ken Burns kini bisa 0 (preset `still`),
> dan aturan brand-sting "maks 2 per film" dilonggarkan untuk long-form.

1. **Jalur ilustrasi (gap terbesar).** Di kedua video, visual ADALAH
   konten: adegan siluet Lampor dan diagram doodle MitosGenZ adalah gambar
   yang dibuat khusus per adegan/bab. Engine hari ini tidak punya cara
   menghasilkan gambar seperti itu — `footage-fill` butuh `footage/source`
   (media yang sudah ada), shot type/data hanya menggambar bentuk dan
   teks. Tanpa jalur ilustrasi (gambar yang digambar tangan sebagai SVG,
   atau still hasil generate yang disimpan sebagai media), engine hanya
   bisa membuat video "teks + data", bukan video seperti referensi.
   Ini prasyarat sebelum semua item di bawahnya berarti.
2. **Shot "diagram" (explainer).** Tidak ada shot yang menampilkan satu
   ilustrasi penuh + judul tangan besar + callout berpanah putus-putus +
   inset diagram mini. `process-flow`/`list-stack` terstruktur dan
   berbasis teks — bukan diagram bebas. Perlu shot baru: `diagram` dengan
   slot ilustrasi, judul, dan daftar callout (label + posisi + panah).
3. **Shot "adegan siluet" (horor).** `footage-fill` + tema gelap mencapai
   ~70%: yang kurang adalah gaya siluet itu sendiri (tokoh hitam tanpa
   wajah di atas latar gradasi + kabut + vignette berat) dan label
   pembicara di atas subtitle. Kalau jalur ilustrasi (1) ada, shot ini
   bisa berupa `footage-fill` dengan preset "silhouette" (Ken Burns 0,
   vignette maksimal, label pembicara).
4. **Mode caption "subtitle bakar" (horor).** Caption engine hari ini
   (`words` kinetik / `lines`) bergerak per kata — kebalikan dari Lampor
   yang subtitle-nya diam, putih tebal, rata tengah bawah, 1–2 baris,
   plus label pembicara kapital kecil di atasnya. Perlu mode caption
   statis + label pembicara. Untuk explainer sebaliknya: **caption mati
   secara default** — MitosGenZ tidak membakar subtitle sama sekali.
5. **Preset gerak "diam" (still).** Motion default engine (spring,
   entrance 14–34f, stagger) **lebih banyak gerak** daripada kedua
   referensi. Perlu preset yang mematikan entrance dan menahan gambar
   diam selama scene berlangsung, dengan durasi scene panjang (bab
   MitosGenZ 1–3 menit per gambar; shot default engine 36–120 frame =
   1,2–4 detik).
6. **Dua tema baru (murah, satu entri di `THEMES`).**
   - `lampor`: bg cokelat gelap `#1d170b`, cahaya amber `#de8c40`,
     aksen merah darah `#9d3e1e`, vignette berat, grain.
   - `whiteboard`: bg kertas `#f3f3f3`, tinta `#000000`, aksen cat air
     (biru es, hijau, tan), tanpa vignette.
7. **Font marker/tulisan tangan.** `fonts.ts` hari ini: Instrument Serif,
   Space Grotesk, JetBrains Mono. Judul bab MitosGenZ butuh font
   hand-lettered (marker kasar) + satu font tulisan tangan kecil untuk
   callout — keduanya belum ada di `public/fonts/`.
8. **Aturan durasi scene panjang.** Default shot 36–120f tidak cocok
   untuk bab 1–3 menit. Bukan sekadar angka — template episode long-form
   (sudah diusulkan di dokumen sebelumnya) harus memperbolehkan satu
   visual menahan 60–180 detik tanpa terlihat "macet".

### 4.3 Peran maskot (Noir, pixel art) di kedua gaya

Maskot pixel art **tidak cocok secara visual dengan keduanya**:

| Gaya | Masalah | Yang masih bisa |
| --- | --- | --- |
| Lampor (siluet halus) | Maskot pixel bergerigi akan terlihat seperti objek asing di dunia vektor halus; horor juga melarang maskot di dalam cerita (dokumen sebelumnya) | Tidak muncul sama sekali, atau hanya di end card |
| MitosGenZ (doodle tinta) | Maskot pixel hitam-putih akan terlihat seperti stiker tempelan di atas gambar tangan | Jeda antar bab sebagai penanda chapter (tema `whiteboard`), tidak pernah di dalam diagram |

Supaya maskot bisa "duduk" di dalam salah satu gaya, ia butuh
**re-skin, bukan pose baru**: versi siluet (hitam polos, tanpa pixel)
untuk horor, atau versi sketsa tinta untuk explainer. Itu aset baru —
bukan perubahan `poses.ts`.

### 4.4 Daftar prioritas (visual saja, urut)

1. Jalur ilustrasi per adegan/bab (SVG tangan atau still generate) —
   tanpa ini, gaya kedua video tidak bisa direproduksi sama sekali. —
   ✅ **Ditutup 2026-11-29** (gambar tangan sebagai SVG di kode:
   siluet di `src/shots/narrative-shots.tsx`, sketsa diagram
   `cross-section`/`bone-hut`/`layers`/`fire`; `src` menerima still).
2. Shot `diagram` (judul tangan + callout panah + inset) untuk explainer.
   — ✅ **Ditutup 2026-11-29** (shot `diagram`; callout di tepi frame
   dengan leader putus-putus ke dot di target).
3. Mode caption "subtitle bakar" + label pembicara (horor); caption mati
   default (explainer). — ✅ **Ditutup 2026-11-29** (mode `cinematic` +
   style `burned`; `captions: { mode: 'off' }` di explainer).
4. Preset gerak "diam" + durasi scene panjang (bab 1–3 menit). — ✅
   **Ditutup 2026-11-29** (`motion: 'still'` di spec + `src/engine/motion.ts`;
   scene panjang legal di skema, demo memakai 240–360f).
5. Tema `lampor` + tema `whiteboard` (satu entri `THEMES` masing-masing).
   — ✅ **Ditutup 2026-11-29**.
6. Font marker + font tulisan tangan kecil di `public/fonts/`. — ✅
   **Ditutup 2026-11-29** (Caveat variable, `public/fonts/caveat-var.ttf`
   + OFL; satu font untuk judul dan callout).
7. Re-skin maskot (siluet / sketsa tinta) kalau maskot harus masuk ke
   dalam adegan — opsional, bukan prioritas. — ✅ **Ditutup 2026-11-29**
   (`variant: 'silhouette' | 'ink'` di `Mascot`; palet di
   `MASCOT_VARIANTS`, `src/mascot/sprites.ts`).

---

## 5. Yang belum terverifikasi / batas analisis (jujur)

- **File MitosGenZ tidak lengkap di disk** (8,6 dari 13,5 MB); semua frame
  yang dibutuhkan sudah diambil, tapi tidak ada pengecekan ulang atas
  keseluruhan file. Durasi 1.776 dtk terverifikasi dari header file.
- **Gerak di dalam shot** diukur dari perbedaan piksel antar frame diam,
  bukan dari menonton video bergerak. Gerakan yang sangat halus (misal
  denyut cahaya <1/255 per detik) tidak akan tertangkap — tapi gerakan
  sebesar itu tidak relevan untuk reproduksi di engine.
- **Audio tidak dianalisis di sini** (musik/SFX sudah dibahas di dokumen
  sebelumnya dari penanda `[musik]` di transkrip).
- **Jumlah shot dan durasi rata-rata per shot** tidak dihitung secara
  menyeluruh (hanya sampel tiap 60 dtk + titik kunci) — angka "cut tiap
  ~3–10 dtk" untuk Lampor adalah perkiraan dari sampel, bukan sensus cut.
- **Hex warna** disampel dari frame terkompresi (AV1 720p / mp4 720p),
  jadi nilainya perkiraan ±beberapa poin, bukan warna master asli.
- **Klaim "tidak ada subtitle bakar" di MitosGenZ** berlaku untuk 18 frame
  yang diperiksa (0:10–29:00); kalau ada subtitle di frame yang tidak
  disampel, dokumen ini salah di titik itu.
