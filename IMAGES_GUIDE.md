<!-- Image Placeholder Generator Instructions -->

## 📸 Panduan Gambar & Placeholder

Website SDN 268 membutuhkan gambar-gambar berikut untuk terlihat sempurna:

### Gallery Images (untuk index.html - 6 gambar)
1. **images/gallery1.jpg** - Upacara Bendera (1200x1200px)
2. **images/gallery2.jpg** - Kegiatan Belajar (1200x1200px)
3. **images/gallery3.jpg** - Olahraga Siswa (1200x1200px)
4. **images/gallery4.jpg** - Ekstrakurikuler (1200x1200px)
5. **images/gallery5.jpg** - Acara Sekolah (1200x1200px)
6. **images/gallery6.jpg** - Perayaan (1200x1200px)

### Teacher Photos (untuk index.html & profil.html - 4 gambar)
1. **images/teacher1.jpg** - Kepala Sekolah (400x500px)
2. **images/teacher2.jpg** - Guru Matematika (400x500px)
3. **images/teacher3.jpg** - Guru Bahasa (400x500px)
4. **images/teacher4.jpg** - Guru IPA (400x500px)

### Hero Section Background
- Sudah ada gradient built-in, tidak perlu gambar terpisah

## 🎨 Menggunakan Placeholder Gambar

### Opsi 1: Menggunakan Placeholder Service
Ubah di HTML untuk sementara:
```html
<img src="https://via.placeholder.com/1200x1200?text=Gallery+1" alt="Upacara Bendera">
```

### Opsi 2: Membuat Placeholder Lokal
Gunakan Python atau tool online untuk membuat placeholder:
```python
# Dengan Python PIL
from PIL import Image, ImageDraw, ImageFont

# Buat gambar
img = Image.new('RGB', (1200, 1200), color='#001f5c')
draw = ImageDraw.Draw(img)
draw.text((600, 600), "Gallery Image 1", fill="white")
img.save('gallery1.jpg')
```

### Opsi 3: Menggunakan Gambar Dummy
Cari gambar gratis dari:
- Unsplash: https://unsplash.com
- Pexels: https://pexels.com
- Pixabay: https://pixabay.com

Cari dengan keyword:
- "school" - untuk gallery
- "teacher" - untuk staff photos
- "education" - untuk kegiatan belajar
- "sports" - untuk olahraga
- "events" - untuk acara sekolah

## 📋 Checklist Gambar

### Gallery Section
- [ ] gallery1.jpg - Upacara Bendera
- [ ] gallery2.jpg - Kegiatan Belajar
- [ ] gallery3.jpg - Olahraga Siswa
- [ ] gallery4.jpg - Ekstrakurikuler
- [ ] gallery5.jpg - Acara Sekolah
- [ ] gallery6.jpg - Perayaan

### Teacher Section
- [ ] teacher1.jpg - Kepala Sekolah (Dr. Budi Hartono)
- [ ] teacher2.jpg - Guru Matematika (Ibu Susi Suryani)
- [ ] teacher3.jpg - Guru Bahasa Indonesia (Bapak Hari Santoso)
- [ ] teacher4.jpg - Guru IPA (Ibu Maya Wijaya)

## 🖼️ Spesifikasi Gambar

### Ukuran File
- Gallery: 1200x1200px (Square)
- Teachers: 400x500px (Portrait)
- Format: JPG atau PNG
- Ukuran file: 200-500KB per gambar

### Kompresi Gambar
Untuk optimasi, gunakan:
- TinyPNG: https://tinypng.com
- ImageOptim (Mac): https://imageoptim.com
- FileZilla atau tool lain untuk upload

### Optimasi untuk Web
```css
/* Sudah ada di styles.css */
img {
    width: 100%;
    height: auto;
    object-fit: cover;
    display: block;
}
```

## 🔗 Linking Images

Cara menempatkan gambar di folder yang benar:
```
wwwroot/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
└── images/
    ├── gallery1.jpg
    ├── gallery2.jpg
    ├── gallery3.jpg
    ├── gallery4.jpg
    ├── gallery5.jpg
    ├── gallery6.jpg
    ├── teacher1.jpg
    ├── teacher2.jpg
    ├── teacher3.jpg
    └── teacher4.jpg
```

## 📝 Langkah-Langkah Implementasi

1. **Buat folder images**
   ```bash
   mkdir images
   cd images
   ```

2. **Download atau ambil gambar**
   - Dari Unsplash, Pexels, atau sumber lain
   - Atau gunakan placeholder generator

3. **Rename sesuai format**
   ```
   gallery1.jpg
   gallery2.jpg
   dst...
   ```

4. **Upload ke folder images**
   ```bash
   cp /path/to/images/* ./images/
   ```

5. **Test di browser**
   - Buka http://localhost/SDN268_Website/wwwroot/
   - Cek apakah semua gambar tampil

## ⚡ Quick Placeholder Generator

Untuk testing cepat, gunakan URL ini sebagai temporary:

```html
<!-- Gallery Images -->
<img src="https://via.placeholder.com/1200x1200/001f5c/ffc107?text=Upacara+Bendera" alt="Upacara Bendera">
<img src="https://via.placeholder.com/1200x1200/001f5c/ffc107?text=Kegiatan+Belajar" alt="Kegiatan Belajar">
<!-- dst... -->

<!-- Teacher Photos -->
<img src="https://via.placeholder.com/400x500/001f5c/ffc107?text=Kepala+Sekolah" alt="Kepala Sekolah">
<!-- dst... -->
```

## 🎯 Tips Memilih Gambar

✅ **Pilih gambar yang:**
- Jelas dan tajam (high resolution)
- Relevan dengan aktivitas sekolah
- Menampilkan keberagaman siswa
- Menampilkan fasilitas modern
- Profesional dan positif
- Tersenyum dan ceria (untuk guru)

❌ **Hindari gambar yang:**
- Buram atau low resolution
- Sensitif atau kontroversial
- Mengandung identitas pribadi tanpa izin
- Terlalu gelap atau terang
- Memiliki watermark terlihat

## 📸 Rekomendasi Sumber Gambar

| Website | Lisensi | Kualitas |
|---------|---------|----------|
| Unsplash | CC0 | ⭐⭐⭐⭐⭐ |
| Pexels | CC0 | ⭐⭐⭐⭐ |
| Pixabay | CC0 | ⭐⭐⭐⭐ |
| Freepik | Freemium | ⭐⭐⭐⭐ |
| Shutterstock | Bayar | ⭐⭐⭐⭐⭐ |

## 🚀 Deployment Checklist

Sebelum go live, pastikan:
- [ ] Semua gambar sudah di-upload
- [ ] Ukuran gambar sudah dioptimasi
- [ ] File path sudah benar
- [ ] Tested di semua browser
- [ ] Loading time acceptable
- [ ] SEO alt text sudah lengkap

---

**Note**: Website sudah siap digunakan dengan atau tanpa gambar. Jika belum ada gambar, browser akan menampilkan placeholder default.
