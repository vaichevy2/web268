# 🚀 QUICK START GUIDE - Website SDN 268

## ⚡ Mulai Dalam 5 Menit

### 1️⃣ Verifikasi File Structure
Pastikan struktur folder sudah benar:

```
c:\xampp\htdocs\SDN268_Website\wwwroot\
├── index.html
├── profil.html
├── kurikulum.html
├── penerimaan.html
├── fasilitas.html
├── kontak.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
└── images/
    └── (photos akan ditambahkan di sini)
```

**Check**: Apakah semua file ada? ✅

### 2️⃣ Jalankan Website Lokal

#### **Opsi A: XAMPP (Recommended)**
```bash
# 1. Buka XAMPP Control Panel
# 2. Start Apache & MySQL
# 3. Buka browser
# 4. Ketik: http://localhost/SDN268_Website/wwwroot/
# 5. Website akan tampil!
```

#### **Opsi B: Python Simple Server**
```bash
# Buka command prompt di folder wwwroot
cd c:\xampp\htdocs\SDN268_Website\wwwroot

# Python 3
python -m http.server 8000

# Kemudian buka: http://localhost:8000
```

#### **Opsi C: Live Server (VS Code)**
```bash
# 1. Install extension "Live Server" di VS Code
# 2. Right-click index.html
# 3. Pilih "Open with Live Server"
# 4. Website akan otomatis terbuka di browser
```

### 3️⃣ Test Website

Buka di browser: **http://localhost/SDN268_Website/wwwroot/**

✅ Checklist Testing:
- [ ] Header muncul dengan benar
- [ ] Menu navigasi berfungsi
- [ ] Tombol hamburger muncul di mobile
- [ ] Gallery image muncul (akan ada placeholder)
- [ ] Form bisa diisi
- [ ] Scroll halus/smooth
- [ ] Tidak ada error di console (F12 → Console)

### 4️⃣ Customize Website

#### **A. Ganti Nama Sekolah**
Find & Replace di semua file HTML:
```
"SDN 268" → "Nama Sekolah Anda"
```

Tempat penggunaan:
- Page title (`<title>`)
- Hero section
- Footer
- Meta description

#### **B. Update Kontak Info**
Edit file: **kontak.html**

```html
<!-- Cari bagian ini -->
<div class="contact-info-item">
    <h3>📍 Alamat</h3>
    <p>Jl. Pendidikan No. 268, Kota</p>
</div>

<!-- Ganti dengan -->
<div class="contact-info-item">
    <h3>📍 Alamat</h3>
    <p>Alamat sekolah Anda yang sebenarnya</p>
</div>
```

Informasi kontak yang perlu diupdate:
- Alamat sekolah
- Nomor telepon
- Email
- Website
- Social media links

#### **C. Tambah Gambar**

1. Siapkan 10 gambar (lihat IMAGES_GUIDE.md)
2. Rename sesuai format:
   - `gallery1.jpg`, `gallery2.jpg`, dst...
   - `teacher1.jpg`, `teacher2.jpg`, dst...

3. Copy ke folder: `c:\xampp\htdocs\SDN268_Website\wwwroot\images\`

4. Refresh website - gambar akan tampil otomatis

#### **D. Update Staff/Teacher Info**

Edit file: **index.html**

```html
<!-- Cari bagian Staff -->
<div class="staff-card">
    <img src="images/teacher1.jpg" alt="Kepala Sekolah">
    <h3>Dr. Budi Hartono</h3>
    <p class="position">Kepala Sekolah</p>
    <!-- Social links, etc -->
</div>
```

Ganti nama dan posisi dengan staff asli.

#### **E. Update Content Lainnya**

Edit masing-masing file HTML untuk:
- Testimonial (lihat `index.html` section testimonials)
- News/Events (lihat `index.html` section news)
- Program akademik (lihat `kurikulum.html`)
- Fasilitas (lihat `fasilitas.html`)
- Persyaratan penerimaan (lihat `penerimaan.html`)

### 5️⃣ Test Responsive Design

Buka website di browser, lalu:

```
Desktop View
└─ F12 (Open DevTools)
└─ Ctrl+Shift+M (Toggle Device Toolbar)
└─ Pilih device:
   ├─ iPhone SE (375px)
   ├─ iPhone 12/13 (390px)
   ├─ iPad (768px)
   ├─ iPad Pro (1024px)
   └─ Desktop (1200px+)
```

Pastikan layout menyesuaikan dengan sempurna di setiap ukuran.

### 6️⃣ Test Semua Fitur

#### **Navigation**
- [ ] Klik Home → back to top
- [ ] Klik Profil → ke halaman profil
- [ ] Klik Kurikulum → ke halaman kurikulum
- [ ] Klik Penerimaan → ke halaman penerimaan
- [ ] Klik Fasilitas → ke halaman fasilitas
- [ ] Klik Kontak → ke halaman kontak
- [ ] Hamburger menu muncul di mobile

#### **Forms**
- [ ] Contact form: isi dan submit
- [ ] Error message muncul jika email salah format
- [ ] Admission form: isi semua required field
- [ ] Success message muncul setelah submit

#### **Gallery**
- [ ] Hover di gallery image → overlay muncul
- [ ] Klik image → modal popup
- [ ] Klik arrow atau keyboard arrow → next image
- [ ] Press ESC atau klik X → close modal

#### **Mobile Menu**
- [ ] Click hamburger icon di mobile
- [ ] Menu muncul
- [ ] Click menu item → close menu
- [ ] Click outside → close menu

#### **Scroll**
- [ ] Scroll smooth (bukan jump)
- [ ] Active link highlight saat scroll
- [ ] Scroll animations (fade-in effect pada cards)

### 7️⃣ Common Issues & Solutions

#### **❌ Gambar tidak tampil**
```
Solusi:
1. Pastikan gambar di folder: images/
2. Nama file harus: gallery1.jpg, teacher1.jpg, dst
3. Refresh browser (Ctrl+F5 hard refresh)
4. Check console (F12) untuk error
```

#### **❌ CSS tidak loading**
```
Solusi:
1. Cek path di HTML: <link rel="stylesheet" href="css/styles.css">
2. Pastikan file styles.css ada di folder css/
3. Refresh browser
4. Clear browser cache (Ctrl+Shift+Delete)
```

#### **❌ JavaScript tidak bekerja (menu, gallery, form)**
```
Solusi:
1. Check console for errors: F12 → Console
2. Pastikan file ada: js/script.js
3. Check path di HTML: <script src="js/script.js"></script>
4. Refresh dan try again
```

#### **❌ Website lambat**
```
Solusi:
1. Optimize gambar (use tinypng.com)
2. Check image size (ukuran < 500KB per image)
3. Clear browser cache
4. Disable browser extensions
5. Try different browser
```

#### **❌ Mobile layout tidak benar**
```
Solusi:
1. Clear cache: Ctrl+Shift+Delete
2. F12 → Toggle device toolbar → Ctrl+Shift+M
3. Resize window
4. Check breakpoints in CSS (768px, 1200px)
```

### 8️⃣ Ready for Production?

Sebelum upload ke server live, pastikan:

```bash
✅ Checklist Pre-Production:
- [ ] Semua file tersedia (6 HTML + CSS + JS)
- [ ] Semua gambar sudah di-upload
- [ ] Semua konten sudah di-update
- [ ] Semua link bekerja
- [ ] Forms sudah tested
- [ ] Responsive design tested di multiple devices
- [ ] No console errors
- [ ] No broken images
- [ ] Contact form backend ready (jika diperlukan)
- [ ] SSL certificate ready (jika diperlukan)
- [ ] Domain sudah configured
- [ ] Backup sudah dibuat
```

### 9️⃣ Upload ke Server (Hosting)

1. **Siapkan FTP Client** (FileZilla, WinSCP, dll)

2. **Connect ke hosting provider**
   ```
   Host: ftp.example.com
   Username: username Anda
   Password: password Anda
   Port: 21 (or 22 for SFTP)
   ```

3. **Upload file structure**
   ```
   Local                    Remote
   wwwroot/
   ├── index.html          → public_html/
   ├── profil.html         → public_html/
   ├── css/styles.css      → public_html/css/
   ├── js/script.js        → public_html/js/
   └── images/*.jpg        → public_html/images/
   ```

4. **Verify di browser**
   - Buka: http://yourdomain.com
   - Pastikan website tampil dengan benar

5. **Setup SSL** (HTTPS)
   - Minta SSL certificate ke hosting provider
   - Update http → https di semua link
   - Setup 301 redirect dari http → https

### 🔟 Maintenance Tips

#### **Regular Updates**
- Update gallery dengan foto terbaru
- Update news/events section
- Check dan reply contact form submissions
- Monitor website analytics

#### **Security**
- Keep software updated
- Regular backups
- Monitor for malware
- Use strong passwords

#### **Performance**
- Monitor page speed
- Optimize images regularly
- Check for broken links monthly
- Update content monthly

---

## 📝 File Struktur Reference

```
wwwroot/
│
├── 📄 index.html (Homepage - MAIN PAGE)
├── 📄 profil.html (School Profile)
├── 📄 kurikulum.html (Curriculum)
├── 📄 penerimaan.html (Admissions)
├── 📄 fasilitas.html (Facilities)
├── 📄 kontak.html (Contact)
│
├── 📁 css/
│   └── 📄 styles.css (All styling)
│
├── 📁 js/
│   └── 📄 script.js (All interactive features)
│
├── 📁 images/
│   ├── gallery1.jpg (Gallery)
│   ├── gallery2.jpg
│   ├── teacher1.jpg (Staff photos)
│   ├── teacher2.jpg
│   └── ... (more images)
│
├── 📄 README.md (Feature documentation)
├── 📄 IMPLEMENTATION_GUIDE.md (Developer guide)
├── 📄 IMAGES_GUIDE.md (Image setup)
├── 📄 CHECKLIST.md (Complete checklist)
└── 📄 QUICK_START.md (This file!)
```

---

## 🆘 Help & Support

### Dokumentasi
- **README.md** - Feature documentation
- **IMPLEMENTATION_GUIDE.md** - Detailed implementation guide
- **IMAGES_GUIDE.md** - Image setup guide
- **CHECKLIST.md** - Complete checklist

### Online Resources
- HTML: https://www.w3schools.com/html/
- CSS: https://www.w3schools.com/css/
- JavaScript: https://www.w3schools.com/js/
- Responsive Design: https://www.w3schools.com/css/css_rwd_intro.asp

### Useful Tools
- Browser DevTools: F12 (inspect, console, responsive)
- Image Optimization: https://tinypng.com
- Placeholder Images: https://via.placeholder.com
- Color Picker: https://htmlcolorcodes.com/color-picker/

---

## ✨ Done!

Sekarang website Anda siap untuk:
1. **Local testing** - Test di komputer lokal
2. **Customization** - Update dengan data sekolah
3. **Production** - Upload ke web hosting

**Selamat! Website SDN 268 Anda sudah siap! 🎉**

---

**Created**: [Current Date]
**Version**: 1.0
**Status**: Ready to Use ✅
