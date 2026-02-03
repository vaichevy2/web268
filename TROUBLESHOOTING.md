# ❓ TROUBLESHOOTING & FAQ - Website SDN 268

## Frequently Asked Questions & Solutions

---

## 🎯 GENERAL QUESTIONS

### Q1: Berapa lama waktu setup website?
**A:** Setup cepat:
- **Lokal (XAMPP)**: 5 menit
- **Upload ke hosting**: 30-60 menit (FTP)
- **Customization**: 2-4 jam (tergantung detail)
- **Total siap live**: 1-2 hari

---

### Q2: Apa saja yang sudah siap di website ini?
**A:** Semuanya sudah siap:
✅ 6 halaman HTML lengkap
✅ CSS responsive design
✅ JavaScript interactive features
✅ Form dengan validasi
✅ Gallery dengan modal viewer
✅ Hamburger menu untuk mobile
✅ Smooth animations
✅ SEO ready
✅ Documentation lengkap
✅ Production-ready

---

### Q3: Perlu coding experience untuk setup?
**A:** **TIDAK PERLU!**
- Website sudah complete & ready to use
- Hanya perlu FTP untuk upload ke server
- Customization bisa dilakukan dengan find & replace di text editor
- Tidak perlu edit code sama sekali

---

### Q4: Bisa deploy sekarang juga?
**A:** **BISA!**
- Upload semua file ke hosting
- Website langsung bisa diakses
- Placeholder gambar akan muncul
- Baru nanti replace dengan foto asli

---

## 🖼️ IMAGE & GALLERY QUESTIONS

### Q5: Gambar harus ukuran berapa?
**A:** Ukuran yang disarankan:
- **Gallery**: 1200x1200px (square)
- **Teachers**: 400x500px (portrait)
- **Format**: JPG atau PNG
- **File size**: 200-500KB per image

Lebih besar/kecil juga bisa, tapi akan di-scale otomatis.

---

### Q6: Gallery image tidak tampil, kenapa?
**A:** Periksa:
1. ✅ Gambar sudah di-upload ke folder `images/`?
2. ✅ Nama file sesuai? (`gallery1.jpg`, `teacher1.jpg`, dst)
3. ✅ Format file benar? (`.jpg`, `.png`, bukan `.jpeg` jika di code)
4. ✅ Refresh browser: **Ctrl+F5** (hard refresh)
5. ✅ Cek console: **F12 → Console** ada error?

**Solusi cepat**: Cari `<img src="images/` di HTML, pastikan path benar.

---

### Q7: Bisa ganti ukuran gallery?
**A:** Bisa! Edit di `styles.css`:
```css
/* Cari: */
.gallery-grid {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
}

/* Ganti minmax(300px, 1fr) dengan ukuran yang diinginkan */
/* 300px = ukuran minimum per item */
/* Semakin kecil = lebih banyak kolom di desktop */
/* Semakin besar = lebih sedikit kolom */
```

---

### Q8: Gimana cara optimize gambar biar loading cepat?
**A:** Gunakan:
1. **TinyPNG** (https://tinypng.com) - Best for JPEG
2. **ImageOptim** (Mac) atau **FileOptimizer** (Windows)
3. **Adobe Lightroom** - untuk batch resize
4. **Photoshop** - Export → Web (legacy)

Target: **150-300KB per image** untuk web.

---

## 📱 MOBILE & RESPONSIVE QUESTIONS

### Q9: Website tidak responsive di mobile, kenapa?
**A:** Cek:
1. ✅ Viewport meta tag ada di `<head>`?
   ```html
   <meta name="viewport" content="width=device-width, initial-scale=1.0">
   ```
2. ✅ CSS file linked dengan benar?
3. ✅ Refresh browser (hard refresh)
4. ✅ Test di browser DevTools: **F12 → Ctrl+Shift+M**

---

### Q10: Hamburger menu tidak muncul di mobile?
**A:** Solusi:
1. ✅ Clear cache (Ctrl+Shift+Delete)
2. ✅ Hard refresh (Ctrl+Shift+F5)
3. ✅ Check console untuk JavaScript error: **F12 → Console**
4. ✅ Pastikan `js/script.js` file ada
5. ✅ Cek di HTML apakah script linked:
   ```html
   <script src="js/script.js"></script>
   ```

---

### Q11: Layout berantakan di tablet
**A:** Kemungkinan:
- CSS media query tidak tercakup
- Pastikan CSS file lengkap (ada @media queries)
- Check file size: `styles.css` harus ~1000 lines
- Copy ulang CSS dari guide lengkap

---

## 🔧 CUSTOMIZATION QUESTIONS

### Q12: Gimana cara ganti warna website?
**A:** Edit di `styles.css`:
```css
/* Cari :root { ... } di bagian atas */
:root {
    --primary-color: #001f5c;      /* Ganti warna biru */
    --secondary-color: #ffc107;    /* Ganti warna kuning */
    --text-color: #333333;         /* Ganti warna text */
    /* dst... */
}
```

Semua warna akan berubah otomatis.

---

### Q13: Gimana cara ganti font?
**A:** Edit di `styles.css`:
```css
body {
    font-family: 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif;
    /* Tambah font favorit di awal, browser akan pilih yang tersedia */
}
```

Opsi font bagus:
- **Modern**: 'Inter', 'Poppins', 'Montserrat'
- **Profesional**: 'Segoe UI', 'Roboto', 'Georgia'
- **Playful**: 'Comic Sans MS', 'Trebuchet MS' (gunakan hati-hati)

---

### Q14: Gimana cara ubah konten (text)?
**A:** Edit di HTML files:
1. Buka file dengan text editor (VS Code, Notepad++)
2. **Find & Replace**: Ctrl+H
3. Cari text yang mau diganti
4. Replace dengan text baru
5. Save file
6. Upload ulang ke server

**Contoh**:
```html
<!-- Sebelum -->
<h1>Selamat Datang di SDN 268</h1>

<!-- Sesudah -->
<h1>Selamat Datang di SMA Maju Jaya</h1>
```

---

### Q15: Bisa tambah halaman baru?
**A:** Bisa! Langkah-langkah:
1. Copy file `index.html`
2. Rename jadi `namahalaman.html`
3. Edit content sesuai kebutuhan
4. Pastikan link di navbar sudah ditambah:
   ```html
   <li><a href="namahalaman.html">Nama Halaman</a></li>
   ```
5. Upload ke server

---

## 📋 FORM & VALIDATION QUESTIONS

### Q16: Form validation tidak bekerja?
**A:** Check:
1. ✅ JavaScript file `js/script.js` ada
2. ✅ Script linked di HTML (sebelum closing `</body>`)
3. ✅ Console ada error? (F12 → Console)
4. ✅ Form element memiliki class `form-group`?
5. ✅ Input memiliki `name` attribute?

---

### Q17: Gimana setup email untuk form submission?
**A:** Ada 3 opsi:

**Opsi 1: FormSubmit.co (GRATIS)**
```html
<!-- Edit form action: -->
<form method="POST" action="https://formsubmit.co/email@sekolah.com">
    <input type="email" name="email" required>
    <input type="text" name="nama" required>
    <textarea name="pesan" required></textarea>
    <button type="submit">Kirim</button>
</form>
```

**Opsi 2: Getform (GRATIS)**
- Daftar di https://getform.io
- Copy form action dari dashboard
- Paste ke HTML form
- Form submissions akan dikirim ke email

**Opsi 3: Custom PHP Backend**
```php
<?php
if ($_POST) {
    $to = "email@sekolah.com";
    $subject = "Form Submission";
    $message = "Name: " . $_POST['nama'] . "\n";
    $message .= "Email: " . $_POST['email'] . "\n";
    $message .= "Message: " . $_POST['pesan'];
    
    mail($to, $subject, $message);
    echo "Terima kasih, pesan sudah dikirim!";
}
?>
```

---

### Q18: Validasi email tidak work?
**A:** Email harus format: `user@domain.com`
- Cek regex di `script.js`
- Test di browser console:
  ```javascript
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test("email@test.com")  // true
  ```

---

## 🔒 SECURITY QUESTIONS

### Q19: Website aman dari hacking?
**A:** Website HTML/CSS/JS basic tidak bisa di-hack untuk data theft, tapi:
- ✅ Pastikan HTTPS (SSL) aktif di server
- ✅ Jangan upload sensitive data
- ✅ Form submissions pakai HTTPS
- ✅ Regular backups dibuat
- ✅ Update CMS jika menggunakan backend

---

### Q20: Bisa disable JavaScript?
**A:** Tidak disarankan karena:
- Gallery modal tidak akan work
- Mobile menu tidak akan work
- Form validation tidak akan work
- Scroll animations tidak akan jalan

Jika perlu disable JS karena security:
- Hapus semua interactive features
- Pastikan form masih bisa diakses (basic HTML form)
- Test functionality dengan JS disabled

---

## ⚡ PERFORMANCE QUESTIONS

### Q21: Website loading lambat, gimana?
**A:** Tips optimization:
1. ✅ **Compress gambar** (TinyPNG.com)
2. ✅ **Minimize CSS/JS** (minify)
3. ✅ **Enable gzip** di server
4. ✅ **Use CDN** untuk static files
5. ✅ **Lazy load images**
6. ✅ **Reduce HTTP requests**
7. ✅ **Cache browser**

Tools untuk check:
- Google PageSpeed: https://pagespeed.web.dev
- GTmetrix: https://gtmetrix.com
- WebPageTest: https://www.webpagetest.org

---

### Q22: Berapa ideal Page Load Time?
**A:** Target:
- **Excellent**: < 1 second
- **Good**: < 3 seconds
- **Acceptable**: < 5 seconds
- **Slow**: > 5 seconds

Untuk website sederhana: target **< 2 seconds**.

---

## 🌐 HOSTING & DEPLOYMENT QUESTIONS

### Q23: Hosting mana yang bagus?
**A:** Rekomendasi untuk website sekolah:
- **Budget**: Niagahoster, Rumahweb (Rp 50-150k/bulan)
- **Quality**: DomaiNesia, Hostinger (Rp 100-300k/bulan)
- **Enterprise**: SiteGround, Bluehost (Rp 500k+/bulan)

Syarat minimum:
- Disk space: 1-5 GB
- Bandwidth: Unlimited atau 50 GB+
- Email hosting: Included
- SSL certificate: Free/included
- Uptime guarantee: 99.5%+

---

### Q24: Gimana cara upload website?
**A:** Langkah-langkah:
1. **Get FTP credentials** dari hosting provider
2. **Download FTP client** (FileZilla)
3. **Connect** ke FTP server
4. **Upload** folder structure:
   ```
   wwwroot/
   ├── *.html files
   ├── css/styles.css
   ├── js/script.js
   └── images/*.jpg
   ```
5. **Set permissions**: Folders 755, Files 644
6. **Test** di browser

---

### Q25: Website sudah live, tapi tidak di-index Google?
**A:** Solusi:
1. ✅ Submit ke Google Search Console
2. ✅ Add sitemap.xml
3. ✅ Add meta tags di semua halaman
4. ✅ Add internal links
5. ✅ Wait 1-4 weeks untuk indexing
6. ✅ Create backlinks

---

## 🔍 SEO QUESTIONS

### Q26: Website sudah SEO-friendly?
**A:** **YA! Sudah lengkap:**
✅ Semantic HTML
✅ Mobile responsive
✅ Fast loading optimized
✅ Meta tags included
✅ Internal linking structure
✅ Heading hierarchy
✅ Image alt text ready
✅ Accessible

Tinggal:
- Add real content
- Build backlinks
- Monitor in Search Console

---

### Q27: Gimana cara rank di Google?
**A:** Formula: Content + Links + User Experience
1. **Quality content** - Tulis artikel bagus
2. **Keywords** - Research dan gunakan keywords relevan
3. **Backlinks** - Dapatkan link dari website lain
4. **Mobile friendly** - Website responsive (sudah!)
5. **Fast loading** - Optimize images (lihat Q21)
6. **Fresh content** - Update regularly
7. **Social signals** - Share di social media

Timeframe: **3-6 bulan** untuk hasil terlihat.

---

## 🆘 ERROR MESSAGES

### "404 Not Found"
```
Penyebab: File tidak ketemu
Solusi:
1. Check path yang benar di HTML
2. Verify file ada di server
3. Cek capitalization (Index.html ≠ index.html)
4. Test dengan simple HTML file dulu
```

---

### "CSS/JS not loading"
```
Penyebab: File tidak ditemukan atau path salah
Solusi:
1. Check di Network tab (F12 → Network)
2. Verify path relatif benar
3. Check file permissions (644)
4. Reload page (Ctrl+Shift+F5)
```

---

### "Form not submitting"
```
Penyebab: JavaScript error atau backend tidak ready
Solusi:
1. Check console (F12 → Console)
2. Verify form action attribute
3. Check backend script
4. Test form locally dulu
```

---

### "Mobile layout broken"
```
Penyebab: CSS media query issue atau missing viewport tag
Solusi:
1. Check viewport meta tag
2. Test di DevTools responsive mode (Ctrl+Shift+M)
3. Check CSS breakpoints
4. Hard refresh (Ctrl+Shift+F5)
```

---

### "Permission Denied"
```
Penyebab: File permissions salah
Solusi:
1. Set folders ke 755
2. Set files ke 644
3. Use FTP client to change permissions
4. Or contact hosting provider
```

---

## 📞 WHEN TO CONTACT SUPPORT

Contact hosting provider jika:
- ✅ Can't upload files via FTP
- ✅ Database connection errors
- ✅ 500 Internal Server Error
- ✅ Can't install SSL certificate
- ✅ Email not working
- ✅ Server down/unreachable
- ✅ Permission issues

Contact website developer jika:
- ✅ Need custom features
- ✅ Backend integration needed
- ✅ Code modifications required
- ✅ Performance optimization
- ✅ Security concerns

---

## 📚 HELPFUL RESOURCES

### Documentation Files
- **README.md** - Feature overview
- **IMPLEMENTATION_GUIDE.md** - Setup guide
- **QUICK_START.md** - 5-minute setup
- **SEO_META_TAGS.md** - SEO info
- **MAINTENANCE.md** - Maintenance procedures
- **CHECKLIST.md** - Complete checklist

### Online Resources
- **HTML/CSS**: https://www.w3schools.com/
- **JavaScript**: https://developer.mozilla.org/
- **Hosting Help**: Contact your provider
- **Domain Issues**: Contact registrar
- **SEO**: https://developers.google.com/search

### Tools
- **Code Editor**: VS Code (free)
- **FTP Client**: FileZilla (free)
- **Image Optimizer**: TinyPNG (free)
- **Browser DevTools**: F12 (built-in)

---

## 🎯 QUICK FIXES CHEAT SHEET

| Problem | Quick Fix |
|---------|-----------|
| Images not showing | Check folder path in HTML |
| CSS not loading | Clear cache (Ctrl+Shift+Delete) |
| Menu not working | Check JavaScript file |
| Form errors | Check console (F12) |
| Website slow | Compress images |
| Mobile broken | Refresh with Ctrl+Shift+F5 |
| 404 error | Check file name capitalization |
| Permission error | Set folder to 755, file to 644 |
| SSL error | Request certificate from hosting |
| Email not working | Ask hosting provider to setup |

---

## 💡 PRO TIPS

1. **Always backup before editing**
   - Save copy of original files
   - Create version history (use Git)

2. **Test locally first**
   - Use XAMPP before uploading
   - Test all functionality locally

3. **Use DevTools effectively**
   - F12 for debugging
   - Console tab untuk error messages
   - Network tab untuk file loading
   - Responsive mode (Ctrl+Shift+M)

4. **Keep documentation**
   - Document all changes
   - Keep backups
   - Note custom modifications

5. **Regular monitoring**
   - Check analytics monthly
   - Monitor page speed
   - Review error logs
   - Check uptime

---

## 📝 FINAL CHECKLIST

Sebelum "go live":
- [ ] Semua files sudah siap
- [ ] Semua links tested
- [ ] Forms tested locally
- [ ] Images prepared
- [ ] Responsiveness tested
- [ ] Console no errors
- [ ] Backup created
- [ ] Content updated
- [ ] SSL ready
- [ ] Domain configured

---

**Created**: [Current Date]
**Version**: 1.0
**Last Updated**: [Current Date]
**Status**: Complete ✅

**Got questions?** Check the relevant .md file or search this document!
