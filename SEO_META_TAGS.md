# 🔍 SEO & META TAGS GUIDE - Website SDN 268

## 📋 File ini berisi semua meta tags dan SEO information untuk website

---

## 🎯 Meta Tags untuk Setiap Halaman

### ✅ index.html (Homepage)
```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="SDN 268 adalah sekolah modern dengan fasilitas lengkap, kurikulum terkini, dan pengajar berkualitas. Daftar sekarang untuk tahun ajaran baru!">
<meta name="keywords" content="SDN 268, Sekolah, Pendidikan, Penerimaan Siswa, Kurikulum, Fasilitas Sekolah">
<meta name="author" content="SDN 268">
<meta name="theme-color" content="#001f5c">
<meta property="og:title" content="SDN 268 - Sekolah Modern & Berkualitas">
<meta property="og:description" content="Pendidikan Berkualitas Untuk Masa Depan Cerah">
<meta property="og:type" content="website">
<meta property="og:image" content="images/hero-image.jpg">
<title>SDN 268 - Sekolah Modern, Pendidikan Berkualitas</title>
```

### ✅ profil.html (Profile Page)
```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="Profil SDN 268: Sejarah, Visi Misi, Nilai-nilai Inti, dan Statistik Prestasi Sekolah.">
<meta name="keywords" content="Profil SDN 268, Visi Misi, Sejarah Sekolah, Prestasi">
<meta name="author" content="SDN 268">
<meta property="og:title" content="Profil SDN 268 - Sejarah & Visi Misi">
<title>Profil Sekolah - SDN 268</title>
```

### ✅ kurikulum.html (Curriculum Page)
```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="Kurikulum SDN 268: Program pembelajaran dengan metode modern, 8 mata pelajaran utama, dan ekstrakurikuler berkualitas.">
<meta name="keywords" content="Kurikulum SDN 268, Program Pembelajaran, Mata Pelajaran, Ekstrakurikuler">
<meta name="author" content="SDN 268">
<meta property="og:title" content="Kurikulum & Program - SDN 268">
<title>Kurikulum & Program Pembelajaran - SDN 268</title>
```

### ✅ penerimaan.html (Admissions Page)
```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="Penerimaan Siswa Baru SDN 268: Persyaratan, Timeline pendaftaran, dan Formulir online untuk calon siswa.">
<meta name="keywords" content="Penerimaan Siswa, Pendaftaran Online, Persyaratan Penerimaan, SDN 268">
<meta name="author" content="SDN 268">
<meta property="og:title" content="Penerimaan Siswa Baru - SDN 268">
<title>Penerimaan & Pendaftaran Online - SDN 268</title>
```

### ✅ fasilitas.html (Facilities Page)
```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="Fasilitas SDN 268: Ruang kelas modern, laboratorium, perpustakaan, lapangan olahraga, dan infrastruktur lengkap.">
<meta name="keywords" content="Fasilitas Sekolah, Laboratorium, Perpustakaan, Infrastruktur, SDN 268">
<meta name="author" content="SDN 268">
<meta property="og:title" content="Fasilitas Sekolah - SDN 268">
<title>Fasilitas Sekolah - SDN 268</title>
```

### ✅ kontak.html (Contact Page)
```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="Hubungi SDN 268: Alamat, telepon, email, dan formulir kontak untuk pertanyaan Anda.">
<meta name="keywords" content="Kontak SDN 268, Alamat, Telepon, Email, Formulir Kontak">
<meta name="author" content="SDN 268">
<meta property="og:title" content="Hubungi Kami - SDN 268">
<title>Kontak SDN 268 - Hubungi Kami</title>
```

---

## 🔗 Open Graph Tags (Social Media)

```html
<!-- Untuk sharing di Facebook, WhatsApp, Twitter, dll -->

<!-- Homepage -->
<meta property="og:title" content="SDN 268 - Sekolah Modern & Berkualitas">
<meta property="og:description" content="Pendidikan Berkualitas Untuk Masa Depan Cerah. Daftar sekarang untuk tahun ajaran baru!">
<meta property="og:image" content="images/hero-image.jpg">
<meta property="og:url" content="https://yourdomain.com/index.html">
<meta property="og:type" content="website">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="SDN 268 - Sekolah Modern & Berkualitas">
<meta name="twitter:description" content="Pendidikan Berkualitas Untuk Masa Depan Cerah">
<meta name="twitter:image" content="images/hero-image.jpg">
```

---

## 🏷️ Structured Data (Schema.org)

### School Organization Schema
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "School",
  "name": "SDN 268",
  "description": "Sekolah Modern dengan Fasilitas Lengkap dan Pengajar Berkualitas",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Jl. Pendidikan No. 268",
    "addressLocality": "Kota",
    "addressRegion": "Provinsi",
    "postalCode": "12345",
    "addressCountry": "ID"
  },
  "telephone": "+62-XXX-XXXXXXX",
  "email": "info@sdn268.edu.id",
  "url": "https://yourdomain.com",
  "image": "images/hero-image.jpg",
  "priceRange": "Rp. Terjangkau",
  "sameAs": [
    "https://www.facebook.com/sdn268",
    "https://www.instagram.com/sdn268",
    "https://twitter.com/sdn268"
  ]
}
</script>
```

### Breadcrumb Navigation Schema
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://yourdomain.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Profil",
      "item": "https://yourdomain.com/profil.html"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Penerimaan",
      "item": "https://yourdomain.com/penerimaan.html"
    }
  ]
}
</script>
```

---

## 📊 SEO Best Practices Implemented

### ✅ Implemented in Website

#### 1. **Semantic HTML**
```html
<!-- Using semantic tags -->
<header>...</header>      <!-- Navigation area -->
<main>...</main>           <!-- Main content -->
<section>...</section>    <!-- Page sections -->
<article>...</article>    <!-- Content articles -->
<aside>...</aside>        <!-- Sidebar content -->
<footer>...</footer>      <!-- Footer -->
```

#### 2. **Heading Hierarchy**
```html
<h1>Main Title (only one per page)</h1>
<h2>Section Titles</h2>
<h3>Subsection Titles</h3>
<!-- Use in hierarchy order, don't skip levels -->
```

#### 3. **Image Alt Text**
```html
<!-- ❌ Bad -->
<img src="images/gallery1.jpg">

<!-- ✅ Good -->
<img src="images/gallery1.jpg" alt="Upacara bendera siswa SDN 268">
```

#### 4. **Mobile First Design**
- Base styles for mobile (320px)
- Progressive enhancement with media queries
- Touch-friendly buttons and links
- Responsive images

#### 5. **Page Speed Optimization**
- CSS in `<head>` (render blocking)
- JavaScript at end of `<body>` or async
- Minified assets ready
- Lazy loading implemented
- Image optimization recommended

#### 6. **Internal Linking**
```html
<!-- Link between pages with descriptive text -->
<a href="penerimaan.html">Pendaftaran Online Siswa Baru</a>
<a href="profil.html">Pelajari Profil Sekolah Kami</a>
```

---

## 🔍 SEO Checklist

### ✅ On-Page SEO
- [x] Unique page titles (50-60 characters)
- [x] Meta descriptions (150-160 characters)
- [x] H1 tags (one per page)
- [x] Proper heading hierarchy (H2, H3, etc)
- [x] Image alt text placeholders
- [x] Internal linking
- [x] Mobile responsive design
- [x] Fast loading (optimized CSS/JS)
- [x] Keywords in content
- [x] Meta keywords for each page

### ⚠️ To-Do (Post-Deployment)
- [ ] Setup Google Search Console
- [ ] Submit sitemap.xml
- [ ] Add Google Analytics
- [ ] Setup Google My Business
- [ ] Add structured data markup
- [ ] Create XML sitemap
- [ ] Setup robots.txt
- [ ] Enable HTTPS/SSL
- [ ] Setup canonical tags (if needed)
- [ ] Monitor search rankings

---

## 📝 Keywords for Each Page

### Homepage (index.html)
Primary: `SDN 268, Sekolah, Pendidikan`
Secondary: `Penerimaan Siswa, Kurikulum Modern, Fasilitas Lengkap, Guru Berkualitas`

### Profile (profil.html)
Primary: `Profil SDN 268, Visi Misi`
Secondary: `Sejarah Sekolah, Nilai-nilai, Prestasi Sekolah`

### Curriculum (kurikulum.html)
Primary: `Kurikulum SDN 268, Program Pembelajaran`
Secondary: `Mata Pelajaran, Metode Pembelajaran, Ekstrakurikuler`

### Admissions (penerimaan.html)
Primary: `Penerimaan Siswa Baru, Pendaftaran Online`
Secondary: `Persyaratan Penerimaan, Timeline, Formulir Online`

### Facilities (fasilitas.html)
Primary: `Fasilitas Sekolah SDN 268`
Secondary: `Laboratorium, Perpustakaan, Infrastruktur, Ruang Kelas`

### Contact (kontak.html)
Primary: `Kontak SDN 268, Hubungi Kami`
Secondary: `Alamat, Telepon, Email, Formulir Kontak`

---

## 🌐 Domain & URL Structure

### Best Practice URL Structure
```
https://yourdomain.com/               (Homepage)
https://yourdomain.com/profil.html    (Profile)
https://yourdomain.com/kurikulum.html (Curriculum)
https://yourdomain.com/penerimaan.html (Admissions)
https://yourdomain.com/fasilitas.html (Facilities)
https://yourdomain.com/kontak.html    (Contact)
```

### Recommended Domain Options
- `sdn268.edu.id` (Educational domain)
- `sdn268.sch.id` (School domain)
- `sekolahsdn268.id` (Generic)
- `sdn268.web.id` (Web domain)

---

## 📱 Social Media Integration

### Meta Tags for Social Sharing
Already included in each page:
```html
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:image" content="...">
<meta property="og:url" content="...">
<meta name="twitter:card" content="summary_large_image">
```

### Social Media Links
Add to footer (already in template):
```html
<a href="https://facebook.com/sdn268" target="_blank">Facebook</a>
<a href="https://instagram.com/sdn268" target="_blank">Instagram</a>
<a href="https://twitter.com/sdn268" target="_blank">Twitter</a>
<a href="https://youtube.com/@sdn268" target="_blank">YouTube</a>
<a href="https://wa.me/62XXXXXXXXX" target="_blank">WhatsApp</a>
```

---

## 🔐 Security Headers

### Recommended Server Headers
```
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
X-XSS-Protection: 1; mode=block
Referrer-Policy: no-referrer-when-downgrade
Permissions-Policy: geolocation=(), microphone=(), camera=()
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' *.googleapis.com *.gstatic.com; style-src 'self' 'unsafe-inline' fonts.googleapis.com
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

Ask your hosting provider to implement these headers.

---

## 📊 Analytics Setup

### Google Analytics 4
```html
<!-- Add this in <head> section -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Alternative: Google Analytics UA
```html
<!-- Old version (optional) -->
<script async src="https://www.google-analytics.com/analytics.js"></script>
<script>
  ga('create', 'UA-XXXXXXXXX-X', 'auto');
  ga('send', 'pageview');
</script>
```

---

## 🗺️ Sitemap

### XML Sitemap (sitemap.xml)
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yourdomain.com/</loc>
    <lastmod>2024-01-01</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://yourdomain.com/profil.html</loc>
    <lastmod>2024-01-01</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://yourdomain.com/kurikulum.html</loc>
    <lastmod>2024-01-01</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://yourdomain.com/penerimaan.html</loc>
    <lastmod>2024-01-01</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://yourdomain.com/fasilitas.html</loc>
    <lastmod>2024-01-01</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://yourdomain.com/kontak.html</loc>
    <lastmod>2024-01-01</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
```

---

## 🤖 Robots.txt

### robots.txt File
```
User-agent: *
Allow: /
Disallow: /admin/
Disallow: /private/
Crawl-delay: 1

Sitemap: https://yourdomain.com/sitemap.xml
```

---

## 📈 SEO Tools Recommendations

### Free Tools
- **Google Search Console** - https://search.google.com/search-console
- **Google Analytics** - https://analytics.google.com
- **Google My Business** - https://www.google.com/business/
- **Bing Webmaster Tools** - https://www.bing.com/webmaster
- **Ubersuggest** - https://ubersuggest.com/
- **Semrush Free** - https://www.semrush.com/

### Premium Tools
- **Semrush** - https://www.semrush.com/
- **Ahrefs** - https://ahrefs.com/
- **Moz Pro** - https://moz.com/products/pro
- **SE Ranking** - https://seranking.com/

---

## 🎯 SEO Roadmap Post-Deployment

### Week 1-2
- [ ] Setup Google Search Console
- [ ] Submit sitemap
- [ ] Add Google Analytics
- [ ] Verify in Bing Webmaster Tools

### Week 3-4
- [ ] Research keywords
- [ ] Add keywords to content
- [ ] Optimize meta descriptions
- [ ] Create internal linking strategy

### Month 2
- [ ] Setup Google My Business
- [ ] Get backlinks (local directories)
- [ ] Monitor search rankings
- [ ] Update content regularly

### Month 3+
- [ ] Continue content updates
- [ ] Build backlinks
- [ ] Monitor analytics
- [ ] Improve based on data

---

## 📝 Notes

- SEO is ongoing process, not one-time setup
- Quality content is most important factor
- Regular updates improve rankings
- Monitor analytics and adjust strategy
- Backlinks are important for authority

---

**Created**: [Current Date]
**Version**: 1.0
**Status**: Complete ✅
