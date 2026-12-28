# Serial Dimas

Serial komedi animasi pendek tentang kehidupan sehari-hari di Indonesia, dibuat dengan React, Remotion, React Three Fiber, dan Three.js. Dimas menjadi tokoh utama tetap bersama kakaknya Fikri dan tetangga mereka, Bu Rini.

## Episode aktif — Telur Naik, Pesanan Udah Masuk!

Episode default berdurasi **72 detik** dengan **17 shot**, dalam format vertikal **1080 × 1920 pada 30 fps**.

Dimas sudah menjanjikan dua belas nasi telur untuk panitia bazar, tetapi harga eceran telur baru naik. Setelah kios seberang kehabisan stok, Dimas dan Bu Tati patungan membeli baki terakhir. Fikri mengejar waktu untuk menyelesaikan pesanan Bu Rini.

Preview mencakup warung telur, kios sembako, lorong bazar, lapak Fikri, dan warga. Kamera memakai detail atas meja untuk harga dan hitungan, tracking saat Dimas mencari telur, serta framing kelompok untuk reaksi dan penutup.

Dialog tampil sebagai subtitle dengan nama pembicara dan efek suara. Rekaman dialog belum tersedia. Nunito dipakai untuk subtitle dan Fredoka untuk papan serta label, dengan font lokal di `public/fonts/`.

Cerita, timing, dan arahan ekspresi tersedia di [STORYBOARD-03.md](STORYBOARD-03.md). Aturan kreatif, animasi, kamera, dan workflow tersedia di [AGENTS.md](AGENTS.md).

## Preview Pintu Dimas Salah Tujuan!

Pilih komposisi **PintuDimasSalahTujuan** di Studio untuk membuka adaptasi [STORYBOARD-04.md](STORYBOARD-04.md). Preview berdurasi **74,5 detik**, terdiri dari **16 shot**, pada 1080 × 1920 dan 30 fps. Timing kamera, subtitle, VO, dan efek suara ada di `src/episodes/pintu-dimas.json`.

Field `narration` berisi rentang waktu, teks narasi Dimas, fase cerita, arahan pembacaan, dan ekspresi tokoh. Dimas membuka dengan “Bayangin kalau pintu kamarmu…” lalu beralih ke pengalamannya dengan “aku”. Studio memutar 18 rekaman ElevenLabs dari `public/audio/pintu-dimas-vo/` sesuai urutan waktu di `audio.vo`. Klip `11.mp3` sampai `18.mp3` mengisi bagian cerita di antara klip awal. Area subtitle menampilkan narasi sesuai rentang setiap klip. Cue dialog adegan memandu animasi karakter.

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
