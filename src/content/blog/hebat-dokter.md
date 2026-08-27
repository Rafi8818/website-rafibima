---
title: "Di Balik Layar Membuat Hebat Dokter"
description: "Proses membangun tampilan untuk Hebat Dokter, platform kesehatan dengan fitur kalkulator BMI, kalori, hingga tantangan konsistensi sehat."
pubDate: 2026-08-26
tags: ["frontend", "react"]
---

Salah satu proyek yang pernah saya kerjakan adalah **Hebat Dokter**, sebuah platform kesehatan
online. Di proyek ini saya berperan sebagai **Frontend Developer**, mengurus bagian tampilan,
dengan tools yang hampir sama dengan proyek AI yang sedang saya kerjakan sekarang: **React**,
**TypeScript**, dan **Vite**.

## Fitur yang ada di Hebat Dokter

Hebat Dokter dibangun dengan cukup banyak fitur untuk mendukung gaya hidup sehat penggunanya:

- **Layanan kesehatan**: halaman utama yang merangkum layanan yang tersedia di platform.
- **Kalkulator BMI & kalori**: pengguna bisa menghitung *body mass index* dan kebutuhan
  kalori harian langsung dari web.
- **Menu makanan sehat**: rekomendasi menu untuk membantu pengguna menjaga pola makan.
- **Tantangan (challenge) berurutan**: semacam *streak*, jadi pengguna bisa melihat
  konsistensi mereka menjalani gaya hidup sehat, sekaligus jadi ajang pencapaian bersama
  teman atau pengguna lain.
- **Profil dokter terpercaya**: pengguna bisa melihat riwayat dan latar belakang dokter
  sebelum berkonsultasi.
- **Artikel & video kesehatan**: berita seputar kesehatan, plus video dari YouTube
  (misalnya cara diet sehat) dari influencer atau ahli di bidangnya.
- **Event kesehatan**: informasi acara olahraga bareng, lengkap dengan detail tempat dan jam.

## Fokus saya di bagian tampilan

Dengan sebanyak itu fitur, tantangan terbesar di sisi frontend adalah menyusun navigasi dan
tata letak supaya semuanya tetap terasa rapi dan tidak membingungkan pengguna, mulai dari
halaman kalkulator yang butuh input dan hasil instan, sampai halaman tantangan yang perlu
menampilkan progres secara visual.

## Kenapa React + TypeScript + Vite

Kombinasi ini saya pilih karena cocok untuk membangun antarmuka yang banyak berinteraksi dengan
data (hasil kalkulator, progres tantangan, daftar dokter) tanpa perlu setup yang rumit.
TypeScript membantu menjaga struktur data tetap konsisten antar komponen, sementara Vite
membuat proses development terasa cepat saat bolak-balik menyesuaikan tampilan.

## Yang saya bawa ke proyek berikutnya

Pengalaman dari proyek ini yang paling terasa terbawa ke proyek AI yang sedang saya kerjakan
sekarang adalah kebiasaan memikirkan struktur tampilan dari sisi alur pengguna terlebih dahulu,
baru kemudian menyusun komponennya, bukan sekadar sebaliknya.

*(Coba live demo-nya di [Hebat Dokter](https://hebat-dokter-master-n5jwvo.free.laravel.cloud/).)*
