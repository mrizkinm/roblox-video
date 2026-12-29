# Panduan produksi video

Panduan ini berlaku untuk seluruh proyek. Ikuti arahan terbaru pengguna jika keputusan kreatif atau cakupan pekerjaan berubah.

## Arah serial dan karakter

- Buat komedi atau drama emosional tentang kehidupan sehari-hari di Indonesia, dengan Dimas sebagai tokoh utama tetap.
- Seluruh pemeran adalah manusia. Gunakan situasi yang akrab seperti bazar RT, titip belanja, grup WhatsApp warga, paket, dan antrean.
- Pertahankan desain yang disepakati. Dimas anak laki-laki berambut pendek dengan poni menyamping, jaket ungu muda, sepatu putih, dan spidol di saku. Fikri adalah kakaknya, memakai kaus hijau mint dan celemek dengan pin es stik. Bu Rini memakai kemeja koral dan membawa HP bertali pergelangan serta tas kain.
- Pak Dedi, Bu Tati, anak-anak, dan warga menjadi pemeran pendukung sesuai kebutuhan cerita.

## Cerita dan ritme

- Buka dengan hook visual yang langsung memperkenalkan kejadian atau potensi masalah.
- Tunjukkan tujuan tokoh, penyebab masalah, akibatnya, usaha memperbaiki, dan penyelesaian. Konflik perlu memengaruhi kepentingan tokoh.
- Bangun humor dari tindakan, salah paham yang masuk akal, dan reaksi. Hubungkan lelucon penutup dengan petunjuk atau kejadian sebelumnya.
- Beri waktu untuk membaca petunjuk dan melihat reaksi. Pangkas jeda kosong dan perjalanan yang tidak menambah informasi.
- Sesuaikan durasi dengan cerita; jangan memaksakan jumlah shot atau tempo VO. Untuk drama, ikuti aturan terbaru di `docs/DRAMA_PRODUCTION_RULES.md`.
- Saat diminta mengembangkan cerita, kerjakan storyboard. Saat diminta membuat preview, implementasikan storyboard yang disepakati di Remotion.
- Sinkronkan storyboard, konfigurasi episode, dan README ketika implementasi mengubah cerita atau durasi.

## Visual dan kamera

- Gunakan pagi atau siang yang terang, warna hangat, dan cahaya isi agar wajah tetap terbaca di bawah kanopi.
- Pertahankan desain 3D bergaya kotak dengan sudut lembut sesuai gambar konsep yang disepakati.
- Frame kelompok perlu memperlihatkan tokoh, properti penting, dan reaksi lawan bicara. Sisakan ruang gerak dan area subtitle.
- Variasikan kamera berdasarkan informasi adegan, termasuk wide untuk geografi, diagonal untuk interaksi, detail atas untuk properti, dan tracking untuk perjalanan.
- Kenalkan tujuan dan jalur sebelum mengikuti tokoh. Pertahankan arah gerak dan hubungan antar lokasi.
- Isi lingkungan dengan warga dalam beberapa kedalaman. Mereka dapat berbelanja, mengobrol, menoleh, atau memberi jalan sambil menjaga aksi utama tetap terbaca.
- Gunakan Nunito untuk subtitle dan Fredoka untuk papan serta label. Simpan font dan lisensinya di `public/fonts/` dan tunggu pemuatan font sebelum membuat tekstur tulisan.

## Gerakan dan kontak properti

- Buat animasi deterministik berdasarkan frame Remotion agar seek langsung ke bagian timeline menghasilkan pose yang benar.
- Kecepatan jalan mengikuti jarak dan skala tokoh. Setelah tiba, tokoh berhenti dan bereaksi. Hindari merentangkan perjalanan pendek sepanjang shot.
- Selaraskan langkah kaki, ayunan tangan, gerak badan, dan putaran arah. Tangan yang membawa barang harus stabil.
- Batasi panjang lengan dan jangkauan. Pindahkan badan agar target bisa diraih. Periksa tangan yang saling menembus, badan yang masuk meja, dan karakter yang bertabrakan.
- Tangan harus mencapai pegangan sebelum barang diangkat. Saat meletakkan, barang menyentuh permukaan sebelum tangan melepas.
- Saat menyerahkan tas, gunakan pegangan terpisah bagi pemberi dan penerima, dengan interval kontak bersama sebelum kepemilikan berpindah.
- Selama dibawa, properti mengikuti tangan. Periksa kontinuitas ketika berganti pemegang, diletakkan, atau berpindah shot.
- Arah pandang mengikuti lawan bicara atau barang yang diraih. Gunakan kedipan, anggukan, kemiringan kepala, dan ekspresi sesuai beat cerita.

## Workflow dan verifikasi

- Komposisi utama adalah `RobloxShortsEpisode`, berukuran 1080 × 1920 pada 30 fps. Episode default berasal dari `src/episodes/ep01.json`.
- Pertahankan identitas teknis komposisi agar perintah dan pemanggil yang ada terus bekerja. Setiap cerita baru menggunakan composition terpisah dalam project yang sama; pertahankan draft lama.
- Jalankan `npm.cmd start` untuk preview di PowerShell. Port dapat dipilih dengan `npm.cmd start -- --port=3128 --no-open`.
- Preferensi pengguna saat ini adalah preview Remotion. Ekspor MP4 dilakukan ketika diminta.
- Jalankan `npm.cmd run typecheck` dan `git diff --check` setelah mengubah kode.
- Cocokkan timing shot dengan storyboard, kontinuitas timeline, cue dialog, dan keberadaan file audio.
- Periksa sampel frame pada perubahan kamera dan momen kontak penting. Untuk perubahan gerak, periksa frame berurutan dan kecepatan perpindahan.
- PNG diagnostik dan bundle sementara boleh dibuat di `out/`. Laporkan pemeriksaan yang benar-benar dilakukan dan keterbatasan yang masih ada.
- Preview saat ini memakai subtitle dan efek suara. Rekaman dialog serta lip-sync hanya boleh dinyatakan tersedia setelah benar-benar dibuat dan diperiksa.
