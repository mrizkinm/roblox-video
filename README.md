# Roblox Shorts 3D

Template Remotion untuk video vertikal 1080 × 1920. Episode contoh **Jam 12 Malam, Semua Benda di Kamar Ikut Hidup!** berdurasi 30 detik pada 30 fps. Model, tekstur, musik, dan efek suara dibuat secara prosedural. Track VO opsional dan kosong di episode contoh.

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

Salin `src/episodes/ep01.json`, ubah datanya, lalu arahkan `--props` ke file baru. JSON dikirim sebagai props langsung ke komposisi. Semua waktu menggunakan detik dan dibulatkan ke frame terdekat. Rentang memakai `start` inklusif dan `end` eksklusif.

| Field | Nilai |
| --- | --- |
| `episodeId`, `fps`, `durationInSeconds` | ID episode, frame per detik, dan durasi komposisi. |
| `shots` | Urutkan dari detik 0 sampai akhir episode tanpa celah. Setiap shot memilih `zone`, `activeProps`, posisi kamera `from` dan `to`, serta target `lookAt`. `fov` dan `timestamp` opsional. |
| `shots[].actor` | Posisi awal `from`, posisi akhir opsional `to`, `yaw` dalam radian, dan `action` berupa `idle`, `walk`, `react`, atau `wave`. Semua vektor memakai urutan `[x, y, z]`. |
| `expressions` | Cue `{ "at": 4, "face": "worried" }`. Wajah bertahan sampai cue berikutnya. Pilihan lain berupa `neutral`, `surprised`, dan `happy`. |
| `subtitles` | Cue `{ "start": 0, "end": 1.2, "text": "Jam", "accent": "12 malam" }`. Teks aksen opsional tampil putih. |
| `audio` | Track opsional `vo`, `bgm`, dan `sfx`. Tiap track berisi cue dengan `src` relatif terhadap `public/`, serta `start`, `end`, `volume` (0–1), dan `loop` yang opsional. |

Zona yang tersedia adalah `bedroom`, `street_mart`, `bridge_village`, dan `recycling_plant`. ID properti adalah `bed`, `fridge`, `shoes`, `toyTrain`, dan `digitalClock`. Masukkan ID ke `activeProps` agar properti melompat dan bergoyang pada shot tersebut.

Jalankan `npm run generate:audio` untuk membuat ulang WAV contoh dan `npm run typecheck` untuk memeriksa TypeScript.
