# Panduan Sistem CMS (Content Management System)
## SDN 268 Panyileukan Kota Bandung

### 📋 Daftar Isi
1. [Fitur Utama](#fitur-utama)
2. [Cara Menggunakan](#cara-menggunakan)
3. [Halaman yang Dapat Diedit](#halaman-yang-dapat-diedit)
4. [Backup dan Restore](#backup-dan-restore)
5. [Tips dan Trik](#tips-dan-trik)

---

### ✨ Fitur Utama

#### 1. **Editor Konten Interaktif**
- Edit konten setiap halaman dari dashboard admin
- Pratinjau perubahan secara real-time
- Simpan perubahan dengan satu klik

#### 2. **Sinkronisasi Otomatis**
- Perubahan langsung muncul di halaman publik
- Tidak perlu reload atau restart server
- Konten disimpan di browser (localStorage)

#### 3. **Backup & Restore**
- Export semua konten ke file JSON
- Import backup sebelumnya untuk restore
- Fitur restore dari file lokal

#### 4. **Statistik Perubahan**
- Lacak jumlah edit yang dilakukan
- Lihat halaman mana saja yang sudah diubah
- Dashboard statistik lengkap

---

### 🚀 Cara Menggunakan

#### Langkah 1: Login ke Admin Panel
```
1. Buka footer halaman website manapun
2. Klik link "Admin"
3. Masukkan kredensial:
   - Username: vaichevy
   - Password: Cepi1978
4. Centang "Remember Me" (opsional) untuk diingat
```

#### Langkah 2: Akses Editor Konten
```
1. Dari dashboard, klik "Website Content" di sidebar
2. Atau langsung klik tombol "Edit Halaman [Nama]"
3. Pilih halaman yang ingin diedit
```

#### Langkah 3: Edit Konten
```
1. Form editor akan terbuka dengan field untuk setiap konten
2. Edit text di textarea sesuai kebutuhan
3. Klik tombol "Pratinjau" untuk lihat di halaman asli
4. Klik "Simpan Perubahan" untuk menyimpan
```

#### Langkah 4: Lihat Perubahan
```
1. Buka halaman website di tab baru
2. Refresh halaman (Ctrl+F5 atau Cmd+Shift+R)
3. Konten baru akan otomatis dimuat dari storage
```

---

### 📄 Halaman yang Dapat Diedit

| # | Halaman | Konten Dapat Diedit | Status |
|---|---------|-------|--------|
| 1 | **Halaman Utama** (index.html) | Judul Hero, Subjudul Hero, Misi, Visi | ✅ Aktif |
| 2 | **Halaman Profil** (profil.html) | Misi, Visi, Sambutan Kepala Sekolah | ✅ Aktif |
| 3 | **Halaman Kurikulum** (kurikulum.html) | Pengenalan, Deskripsi Program | ✅ Aktif |
| 4 | **Halaman Penerimaan** (penerimaan.html) | Pengenalan, Persyaratan, Proses | ✅ Aktif |
| 5 | **Halaman Fasilitas** (fasilitas.html) | Pengenalan, Deskripsi Fasilitas | ✅ Aktif |
| 6 | **Halaman Kontak** (kontak.html) | Pengenalan, Informasi Kontak | ✅ Aktif |

---

### 💾 Backup dan Restore

#### Export Backup
```
1. Di "Kelola Konten Website", scroll ke bawah
2. Klik tombol "Backup Data"
3. File JSON akan otomatis diunduh
4. Simpan file di tempat aman
```

**Nama File Backup:**
```
sdn268-backup-YYYY-MM-DD.json
Contoh: sdn268-backup-2026-01-21.json
```

#### Import/Restore Backup
```
1. Di "Kelola Konten Website", scroll ke bawah
2. Klik tombol "Restore Backup"
3. Pilih file .json yang ingin direstore
4. Konfirmasi import
5. Semua konten akan dikembalikan ke state backup
```

---

### 💡 Tips dan Trik

#### ✅ Best Practices

1. **Backup Rutin**
   - Lakukan backup setiap minggu
   - Simpan backup di cloud atau external drive
   - Labeli backup dengan tanggal

2. **Edit dengan Hati-hati**
   - Review text sebelum save
   - Jangan menghapus konten penting tanpa backup
   - Gunakan "Pratinjau" untuk verifikasi

3. **Sinkronisasi Sempurna**
   - Jika konten tidak update, refresh halaman (Ctrl+F5)
   - Hapus browser cache jika perlu
   - Coba di browser berbeda untuk verifikasi

4. **Manage Session**
   - "Remember Me" menyimpan username saja
   - Logout otomatis ketika tutup browser
   - Untuk keamanan maksimal, selalu logout

#### ❌ Hindari

- Jangan edit dengan browser private/incognito
- Jangan delete file CMS (.js) secara manual
- Jangan sharing credentials admin dengan banyak orang
- Jangan edit HTML langsung (gunakan CMS)

---

### 🔧 Struktur Teknis

#### File Sistem CMS
```
/js/
  ├── cms.js          # Core CMS engine
  ├── admin.js        # Authentication system
  └── script.js       # General scripts

/
  ├── dashboard.html  # Admin dashboard
  ├── admin.html      # Admin login
  └── [halaman].html  # Public pages (index, profil, dll)
```

#### Storage Data
```
localStorage keys format: sdn268_cms_[halaman]_[section]
Contoh: sdn268_cms_index_heroTitle

Browser: Chrome, Firefox, Edge, Safari
Kapasitas: ~5-10MB per domain (biasanya cukup)
```

#### Session Management
```
Session Storage Keys:
- adminLoggedIn      # Status login
- adminUsername      # Username yang login
- loginTime          # Waktu login

Local Storage Keys:
- sdn268_cms_*       # Semua konten yang diedit
```

---

### 📞 Troubleshooting

#### Q: Konten tidak tersimpan?
**A:** 
- Periksa browser console (F12 → Console tab)
- Pastikan localStorage tidak diblokir
- Coba browser lain
- Clear cache dan cookies

#### Q: Konten hilang setelah logout?
**A:**
- Konten disimpan di localStorage (persisten)
- Buka halaman dan lihat apakah konten ada
- Cek backup untuk restore jika perlu

#### Q: Tidak bisa login?
**A:**
- Verify username: `vaichevy` (case-sensitive)
- Verify password: `Cepi1978` (case-sensitive)
- Clear cache browser
- Cek console untuk error messages

#### Q: Tombol edit tidak berfungsi?
**A:**
- Reload halaman dashboard
- Periksa javascript console untuk error
- Restart browser
- Pastikan tidak ada extension yang block scripts

---

### 📝 Catatan Penting

1. **Data Storage**: Konten disimpan di browser client, bukan server
2. **Privasi**: Data hanya tersimpan di browser user, tidak dikirim ke server
3. **Skalabilitas**: Sistem ini optimal untuk 1-2 admin
4. **Upgrade Future**: Dapat diperluas ke backend database jika diperlukan

---

### ✍️ Riwayat Versi

| Versi | Tanggal | Fitur |
|-------|---------|-------|
| 1.0 | 21 Jan 2026 | CMS dasar dengan 6 halaman editable |
| 1.1 | - | Backup/Restore (planning) |
| 2.0 | - | Backend integration (future) |

---

**Pertanyaan?** Hubungi administrator sekolah atau developer website.

*Last Updated: 21 Januari 2026*
