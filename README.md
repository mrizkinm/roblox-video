# Serial Dimas

Serial komedi animasi pendek tentang kehidupan sehari-hari di Indonesia, dibuat dengan React, Remotion, React Three Fiber, dan Three.js. Dimas menjadi tokoh utama tetap bersama kakaknya Fikri dan tetangga mereka, Bu Rini.

## Preview drama â€” Aku Dituduh Mencuri Uang Kas!

Set kelas memakai meja dan kursi berbaris menghadap papan. Detail ruangan dan murid latar membantu menjaga suasana sekolah pada preview. Set terkait berada di `src/videos/UangKas/SetDetails.tsx`.

Pilih **AkuDituduhMencuriUangKas** di Remotion Studio. Draft preview yang disetujui ini berdurasi 133,5 detik (4.005 frame, 30 fps), dengan 33 shot pada 1080 Ã— 1920. Storyboard dan petunjuk adegan ada di [STORYBOARD-07.md](STORYBOARD-07.md). Sumber berada di `src/videos/UangKas/`.

Papan tulis menghadap murid dari depan kelas. Alya mengambil Rp50.000 dari amplop untuk rencana membeli obat ibu sepulang sekolah. Saat ketua meminta penghitungan, Alya panik dan menyelipkan sisa amplop ke tas Dimas. Ketua mencari amplop sebelum menemukannya. Dimas dituduh, Alya menyangkal, lalu mengaku secara pribadi kepada guru. Kilas balik memperlihatkan ibu sakit dan Alya menanyakan harga obat di apotek. Guru menengahi dan meluruskan tuduhan. Penutup memakai kamera yang melebar dan fade hangat tanpa tulisan penutup.

Preview memakai subtitle, gerak mulut rancangan, dan efek suara pembuka. VO serta musik final belum tersedia untuk cerita ini. Composition lama tetap tersedia. Jalankan `npm.cmd start -- --port=3128 --no-open` untuk membuka Studio di [localhost:3128](http://localhost:3128). Belum ada ekspor MP4 untuk draft ini.

## Episode aktif â€” Telur Naik, Pesanan Udah Masuk!

Episode default berdurasi **72 detik** dengan **17 shot**, dalam format vertikal **1080 Ã— 1920 pada 30 fps**.

Dimas sudah menjanjikan dua belas nasi telur untuk panitia bazar, tetapi harga eceran telur baru naik. Setelah kios seberang kehabisan stok, Dimas dan Bu Tati patungan membeli baki terakhir. Fikri mengejar waktu untuk menyelesaikan pesanan Bu Rini.

Preview mencakup warung telur, kios sembako, lorong bazar, lapak Fikri, dan warga. Kamera memakai detail atas meja untuk harga dan hitungan, tracking saat Dimas mencari telur, serta framing kelompok untuk reaksi dan penutup.

Dialog tampil sebagai subtitle dengan nama pembicara dan efek suara. Rekaman dialog belum tersedia. Nunito dipakai untuk subtitle dan Fredoka untuk papan serta label, dengan font lokal di `public/fonts/`.

Cerita, timing, dan arahan ekspresi tersedia di [STORYBOARD-03.md](STORYBOARD-03.md). Aturan kreatif, animasi, kamera, dan workflow tersedia di [AGENTS.md](AGENTS.md).

## Preview Pintu Dimas Salah Tujuan! â€” V2 (pacing & ekspresi)

Pilih komposisi **PintuDimasSalahTujuan** di Remotion Studio untuk versi terbaru [STORYBOARD-04.md](STORYBOARD-04.md). Preview **64,43 detik (1.933 frame), 16 shot utama**, 1080 Ã— 1920 pada 30 fps. Terdapat tambahan insert kamera reaksi di beberapa shot. Versi lama 74,5 detik tersedia sebagai **PintuDimasOriginal** untuk pembanding visual, bukan untuk ekspor karena pemetaan VO lama tidak sesuai isi beberapa rekaman.

Konfigurasi terbaru: `src/episodes/pintu-dimas-paced.json`. Semua 18 VO ElevenLabs asli dipertahankan; pemetaan file 04â€“10 dikoreksi berdasarkan transkripsi lokal. Salinan WAV pitch-preserving berada di `public/audio/pintu-dimas-vo-paced/` (tempo 1,045â€“1,12x, jeda dipadatkan). Subtitle 44 frasa pendek mengikuti timing transkripsi, terpisah dari cue ekspresi narasi. Perbedaan emosi di wajah, gesture tangan bebas, anggukan, dan kamera reaksi diperjelas; gerakan mulut karakter dialog mempertahankan bentuk emosi, bukan lip-sync fonem. SFX awal tetap. BGM aktif untuk review: Soft Minimal, harmoni electric piano lembut, bass yang jarang, dan tekstur perkusi tipis tanpa kick/snare atau melodi dominan. Track: public/audio/pintu-dimas-bgm-minimal.wav, volume 0,25; generator scripts/generate-pintu-dimas-bgm-alternatives.mjs minimal. Musik disusun orisinal menggunakan instrumen GM lokal. Playful Acoustic, Funky Cartoon, Sneaky Snitch, dan BGM sintetis lama disimpan sebagai alternatif tidak aktif. Belum ekspor final.

Framing kamera V2 menggunakan medium close-up yang lebih longgar pada reaksi biasa, dengan ruang untuk rambut, bahu, tangan dan properti. Angle Bu Rini dan shot jendela diberi ruang tambahan; close-up akhir tetap sedikit lebih rapat untuk plot twist. Timing shot, VO, SFX, dan caption tidak berubah.

Caption narator V2 rata tengah pada canvas 1080 x 1920: margin bawah 21,9% (~420 px), kiri dan kanan sama 18,5% (~200 px), ukuran teks 52 px dengan kotak mengikuti lebar teks. Posisi ini lebih rendah sesuai review pengguna dan tetap memberi ruang UI; bukan jaminan terhadap semua overlay Shorts, Reels, atau TikTok, terutama Reels ads. Komposisi pembanding tetap memakai posisi sebelumnya.

Script `scripts/retime-pintu-dimas.mjs` dapat membangkitkan salinan pacing dengan argumen path FFmpeg dan FFprobe, lalu `scripts/caption-pintu-dimas.mjs` menerima folder JSON transkripsi token untuk menyimpan subtitle. Gunakan hasil yang sekarang untuk preview. Jangan jalankan ulang pembangkitan tanpa mempertimbangkan penyesuaian timeline manual di kemudian hari.

## Preview drama - Aku Pura-Pura Nggak Kenal Kakakku

Composition **AkuPuraPuraNggakKenalKakakku** berdurasi 93,73 detik (2.812 frame), 21 shot pada 1080 x 1920 / 30 fps. Storyboard v9 ada di [STORYBOARD-05.md](STORYBOARD-05.md). Implementasi berada di `src/videos/BrotherDrama/`. Preview memakai VO draft, BGM piano original, dan efek suara yang mengikuti gerakan properti. Fikri membuka cooler dan menawarkan es setelah penyangkalan Dimas. Pada hari berikutnya, Rafi menerima es dari Fikri sebelum Dimas datang. Belum ada ekspor MP4 final.

## Preview drama - Kakakku Menghapus Suara Terakhir Ibu

Pilih **KakakkuMenghapusSuaraTerakhirIbu** di Remotion Studio. Draft 104 detik (3.120 frame, 22 shot) tersedia di src/videos/SuaraIbu/. Alur dan status audio ada di [STORYBOARD-08.md](STORYBOARD-08.md). Preview memakai subtitle, efek suara, dan musik instrumental dari library proyek. VO baru belum tersedia. Belum ada ekspor MP4.

## Preview drama - Temanku Menghapus Namaku dari Lomba

Pilih **TemankuMenghapusNamakuDariLomba** di Remotion Studio. Draf [storyboard 09](STORYBOARD-09.md) berdurasi 2 menit 22 detik, dengan 39 shot utama pada 1080 × 1920, 30 fps. Sumber ada di `src/videos/Lomba/`. Tinjau label pengunci pada 01:10, demo yang macet pada 01:16, rekaman asli pada 01:33, pengakuan Bima pada 01:45, dan koreksi nama pada 02:12.

Preview memakai subtitle, musik dari `public/audio/father-drama/score.wav`, dan efek suara yang dapat dibuat ulang dengan `node scripts/generate-lomba-foley.mjs`. Dialog belum direkam. Belum ada ekspor MP4.

## Menjalankan preview

Gunakan Node.js dan npm, lalu jalankan dari folder proyek.

```sh
npm ci
npm start
```

Di PowerShell, gunakan ekstensi `.cmd` jika eksekusi skrip npm dibatasi.

```powershell
npm.cmd start -- --port=3128 --no-open
```

Buka alamat Studio dari terminal dan pilih **RobloxShortsEpisode**. Untuk port contoh di atas, buka [localhost:3128](http://localhost:3128). Jika port terpakai, pilih port lain atau hilangkan argumen port.

## Struktur proyek

| File atau folder | Fungsi |
| --- | --- |
| `src/Root.tsx` | Mendaftarkan komposisi dan metadata durasi. |
| `src/episodes/ep01.json` | Episode default, timing shot, kamera, subtitle, ekspresi, dan cue audio. |
| `src/RobloxShortsScene.tsx` | Menggabungkan scene 3D, subtitle, dan audio. |
| `src/components/EggMarketStory.tsx` | Koreografi episode telur, ekspresi, perpindahan tokoh, dan kontak properti. |
| `src/components/EggMarketSet.tsx` | Warung, kios, telur, papan harga, kemasan makanan, dan peralatan masak. |
| `src/episodes/tasnya-ketuker.json` | Konfigurasi episode bazar sebelumnya. |
| `src/components/BazaarPeople.tsx` | Model manusia, wajah, kaki, dan lengan. |
| `src/components/BazaarCast.ts` | Identitas pemeran dan fungsi pose serta pegangan. |
| `src/components/BagHandling.ts` | Gerakan ambil, letak, dan serah tas. |
| `src/components/BazaarSet.tsx` | Set bazar, lapak, tas, es, dan properti. |
| `src/components/CameraRig.tsx` | Kamera dan target pandang per shot. |
| `src/components/Shapes.tsx` | Geometri dasar dan tekstur tulisan. |
| `src/components/VideoFonts.tsx` | Memuat font lokal sebelum menampilkan scene. |
| `public/fonts/` | Font dan lisensi Nunito serta Fredoka. |
| `public/audio/` | Efek suara dan musik contoh yang tersedia. |
| `out/` | Hasil pengecekan frame dan keluaran lokal yang diabaikan Git. |

## Mengubah episode

Semua waktu di JSON memakai detik dan dibulatkan ke frame terdekat. Rentang memakai `start` inklusif dan `end` eksklusif. Shot harus berurutan dan menutup seluruh durasi.

| Field | Penggunaan |
| --- | --- |
| `episodeId`, `fps`, `durationInSeconds` | Identitas dan metadata episode. |
| `story` | `egg-market` mengaktifkan koreografi Telur Naik, Pesanan Udah Masuk! |
| `shots` | ID, timing, zona, posisi kamera `from` dan `to`, serta target `lookAt`. |
| `shots[].lookAtTo` | Target akhir opsional untuk pergerakan pandang kamera. |
| `shots[].fov` | Sudut pandang kamera dalam derajat. |
| `expressions` | Cue `at` dan `face`, dengan pilihan `neutral`, `happy`, `surprised`, atau `worried`. |
| `subtitles` | Cue `start`, `end`, `speaker`, dan `text`. |
| `editBeats` | Cue aksen edit dengan `at` dalam detik, `style` berupa `punch`, `hit`, atau `whip`, dan `label` opsional. |
| `audio` | Track opsional `vo`, `bgm`, dan `sfx`. Path `src` relatif terhadap `public/`. Cue dapat memiliki `start`, `end`, `volume`, dan `loop`. |

Koreografi mengikuti ID shot dalam komponen cerita. Perubahan kamera dan subtitle dapat dilakukan lewat JSON. Untuk cerita atau aksi baru, sesuaikan komponen koreografi beserta JSON-nya.

Komponen cerita sebelumnya masih tersedia. Gunakan `--props=./src/episodes/tasnya-ketuker.json` untuk memuat Tasnya Ketuker! dalam komposisi yang sama.

## Pemeriksaan

```powershell
npm.cmd run typecheck
git diff --check
```

Cocokkan timing dengan storyboard dan periksa cue dialog serta file audio. Periksa frame awal dan akhir shot, arah pandang, perubahan kamera, serta kontak tangan dengan properti. Untuk perubahan animasi, periksa rangkaian frame agar kecepatan dan pergantian pegangan terbaca.

## Ekspor saat diminta

Alur kerja saat ini berfokus pada preview Studio. Saat ekspor MP4 diminta, jalankan perintah berikut.

```powershell
npm.cmd run render
```

Perintah ini mengekspor komposisi default dengan props dari `src/episodes/ep01.json` ke `out/ep01.mp4`.


## Drama Aku Pura-Pura Nggak Kenal Kakakku

Composition AkuPuraPuraNggakKenalKakakku menggunakan aktor dan koreografi terpisah pada src/videos/BrotherDrama. Motion.ts mengatur putaran badan sebelum berjalan, arah langkah mengikuti lintasan, dan gestur berdasarkan emosi. Actor.tsx mempertahankan desain karakter dengan ayunan lengan berlawanan dengan langkah serta gerakan tubuh dan kepala. VO draft dan word boundary sudah tersedia; gerak mulut mengikuti waktu kata (bukan lip-sync fonem). Pace v9: 93,73 detik, 21 shot. Gerak pengambilan dan penyerahan es diperjelas, termasuk kemasan tiga es dan kedatangan Rafi. VO v8 tetap digunakan. Draft Pintu Dimas tidak berubah.

## Storyboard drama berikutnya

- [Aku Benci Dibangunkan Ayah Setiap Pagi](STORYBOARD-06.md) - composition `AkuBenciDibangunkanAyahSetiapPagi`, 22 shot, 104 detik (3.120 frame), revisi v6 memperjelas kepulangan, ketukan pintu, dan pemutaran pesan sarapan; v5 payoff alarm pagi berikutnya; v4 callback Iya, Yah dan kursi kosong; v3 jalur kasur dan gerak lebih luwes; v2 (jalur pintu, plafon, teras, batuk, pneumonia, pesan akhir). Preview visual, caption, BGM dan foley tersedia; belum VO final.
- [Aturan produksi drama dan komedi](docs/DRAMA_PRODUCTION_RULES.md) - acuan pace, motion, ekspresi, kontinuitas, caption, audio, dan workflow.
