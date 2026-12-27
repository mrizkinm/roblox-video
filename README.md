# Serial Dimas

Serial komedi animasi pendek tentang kehidupan sehari-hari di Indonesia, dibuat dengan React, Remotion, React Three Fiber, dan Three.js. Dimas menjadi tokoh utama tetap bersama kakaknya Fikri dan tetangga mereka, Bu Rini.

## Episode 1 — Tasnya Ketuker!

Episode default berdurasi **88 detik** dengan **14 shot**, dalam format vertikal **1080 × 1920 pada 30 fps**.

Dua tas kain berisi es dan kupon undian tertukar di bazar RT. Dimas mencari Bu Rini melewati pos tari dan panggung, lalu mengakui kesalahannya sebelum mengembalikan kedua titipan. Penjepit kuning menandai tas es dan biru menandai tas kupon.

Preview mencakup bazar pagi terang, lapak es, pos tari, lorong, panggung, penari cilik, dan warga. Kamera memakai sudut depan, diagonal, detail atas meja, tracking, dan pandangan dari panggung. Model manusia prosedural mengikuti ciri desain karakter yang disepakati.

Dialog tampil sebagai subtitle dengan nama pembicara dan efek suara. Rekaman dialog belum tersedia. Nunito dipakai untuk subtitle dan Fredoka untuk papan serta label, dengan font lokal di `public/fonts/`.

Cerita dan timing tersedia di [STORYBOARD-02.md](STORYBOARD-02.md). Aturan kreatif, animasi, kamera, dan workflow tersedia di [AGENTS.md](AGENTS.md).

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
| `src/components/BagMixupStory.tsx` | Koreografi Tasnya Ketuker!, perpindahan tokoh, dan tas. |
| `src/components/BagMixupVenues.tsx` | Panggung, pos tari, kupon, mikrofon, dan properti pendukung. |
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
| `story` | `bag-mixup` mengaktifkan koreografi Tasnya Ketuker! |
| `shots` | ID, timing, zona, posisi kamera `from` dan `to`, serta target `lookAt`. |
| `shots[].lookAtTo` | Target akhir opsional untuk pergerakan pandang kamera. |
| `shots[].fov` | Sudut pandang kamera dalam derajat. |
| `expressions` | Cue `at` dan `face`, dengan pilihan `neutral`, `happy`, `surprised`, atau `worried`. |
| `subtitles` | Cue `start`, `end`, `speaker`, dan `text`. |
| `audio` | Track opsional `vo`, `bgm`, dan `sfx`. Path `src` relatif terhadap `public/`. Cue dapat memiliki `start`, `end`, `volume`, dan `loop`. |

Koreografi mengikuti ID shot dalam komponen cerita. Perubahan kamera dan subtitle dapat dilakukan lewat JSON. Untuk cerita atau aksi baru, sesuaikan komponen koreografi beserta JSON-nya.

Komponen cerita sebelumnya tersedia melalui `bazaar-orders` dan `battery-delivery`. Set bawaan mendukung zona `bedroom`, `street_mart`, `bridge_village`, `recycling_plant`, dan `guard_post`. Konfigurasi default saat ini memakai `bag-mixup`.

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
