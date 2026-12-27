# Roblox Shorts 3D

Template Remotion untuk video vertikal 1080 × 1920. Preview Episode 1 di Studio adalah **Tasnya Ketuker!**, animatik 88 detik dengan 14 shot pada 30 fps. Dialog tampil sebagai subtitle dengan efek suara. Naskah dan arahan kamera tersedia di [storyboard](STORYBOARD-02.md).

## Preview dan render

```sh
npm ci
npm start
```

Pilih komposisi **RobloxShortsEpisode** di Remotion Studio. Untuk membuat MP4:

```sh
npx remotion render src/index.ts RobloxShortsEpisode out/ep01.mp4 --props=./src/episodes/ep01.json
```

## Membuat episode

Salin `src/episodes/ep01.json`, ubah datanya, lalu arahkan `--props` ke file baru. JSON dikirim sebagai props langsung ke komposisi. Semua waktu menggunakan detik dan dibulatkan ke frame terdekat. Rentang memakai `start` inklusif dan `end` eksklusif. Field `story: "bag-mixup"` mengaktifkan set bazar, pos tari, panggung, dan koreografi berdasarkan ID shot. Hapus field tersebut untuk memakai properti bawaan zona saat membuat cerita baru. Pilihan `"bazaar-orders"` dan `"battery-delivery"` tersedia untuk konfigurasi animatik sebelumnya.

| Field | Nilai |
| --- | --- |
| `episodeId`, `fps`, `durationInSeconds` | ID episode, frame per detik, dan durasi komposisi. |
| `shots` | Urutkan dari detik 0 sampai akhir episode tanpa celah. Setiap shot memilih `zone`, `activeProps`, posisi kamera `from` dan `to`, serta target `lookAt`. `lookAtTo`, `fov`, dan `timestamp` opsional. |
| `shots[].actor` | Posisi awal `from`, posisi akhir opsional `to`, `yaw` dalam radian, dan `action` berupa `idle`, `walk`, `react`, `wave`, atau `reach`. Gunakan `null` untuk menyembunyikan karakter bawaan. Semua vektor memakai urutan `[x, y, z]`. |
| `expressions` | Cue `{ "at": 4, "face": "worried" }`. Wajah bertahan sampai cue berikutnya. Pilihan lain berupa `neutral`, `surprised`, dan `happy`. |
| `subtitles` | Cue `{ "start": 0, "end": 1.2, "text": "Mas, titip satu, ya.", "speaker": "Bu Rini" }`. Nama pembicara opsional. |
| `audio` | Track opsional `vo`, `bgm`, dan `sfx`. Tiap track berisi cue dengan `src` relatif terhadap `public/`, serta `start`, `end`, `volume` (0–1), dan `loop` yang opsional. |

Zona yang tersedia adalah `bedroom`, `street_mart`, `bridge_village`, `recycling_plant`, dan `guard_post`. ID properti bawaan adalah `bed`, `fridge`, `shoes`, `toyTrain`, dan `digitalClock`. Masukkan ID ke `activeProps` agar properti bawaan melompat dan bergoyang pada shot tersebut.

Jalankan `npm run generate:audio` untuk membuat ulang WAV contoh dan `npm run typecheck` untuk memeriksa TypeScript.
