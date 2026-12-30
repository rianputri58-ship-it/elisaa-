# A Little Universe Called Elisa

## Edit
- Foto: taruh di `assets/images/` dengan nama `elisa-01.jpg` sampai `elisa-12.jpg`. Foto 01 juga jadi potret utama. Orientasi diatur di `js/config.js`.
- Musik: `assets/audio/background.m4a` (pakai musik yang boleh kamu gunakan).
- Pesan, caption, tanda tangan: `js/config.js`. Teks judul tiap bab: `index.html`.
- Warna: bagian `:root` di `css/style.css`.

## Preview
Buka folder di VS Code, klik dua kali `index.html` (butuh internet untuk font, Three.js, GSAP), atau pakai ekstensi Live Server.

## Deploy ke Vercel
1. Buat repository di GitHub, upload **isi** folder ini (index.html harus di paling luar).
2. Di vercel.com pilih Add New > Project, import repository, Framework "Other", Deploy.
Alternatif: buka terminal di folder ini lalu jalankan `npx vercel` (perlu Node.js).

## Masalah umum
- Foto tidak muncul: cek nama file. Huruf besar/kecil berpengaruh: `Elisa-01.JPG` tidak sama dengan `elisa-01.jpg`.
- Muncul "Musik belum ada": file musik belum ada atau namanya beda.
- Perubahan tidak terlihat: refresh dengan Ctrl+F5.
