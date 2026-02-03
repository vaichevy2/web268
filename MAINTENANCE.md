# 🔧 MAINTENANCE & BACKUP GUIDE - Website SDN 268

## 📋 Complete Maintenance & Backup Procedures

---

## 🔐 BACKUP PROCEDURES

### ✅ What to Backup

```
Critical Files to Backup:
├── All HTML files (.html)
├── CSS stylesheet (styles.css)
├── JavaScript files (script.js)
├── Images folder (all photos)
├── Database backups (if applicable)
└── Configuration files
```

### 📅 Backup Schedule

```
Recommended Backup Schedule:

Daily:      ❌ Too frequent (unnecessary)
Weekly:     ✅ RECOMMENDED - Every Sunday at 11 PM
Monthly:    ✅ RECOMMENDED - 1st of each month
Quarterly:  ✅ RECOMMENDED - Jan 1, Apr 1, Jul 1, Oct 1
Yearly:     ✅ RECOMMENDED - January 1st

Total Backups to Keep:
- Keep 4 weekly backups (rolling)
- Keep 12 monthly backups (rolling)
- Keep 4 quarterly backups (rolling)
- Keep 2 yearly backups (rolling)
```

### 🔧 How to Backup Using FTP

#### **Option 1: Manual FTP Backup**

**Windows (FileZilla)**
```bash
1. Open FileZilla
2. Connect to FTP server:
   - Host: ftp.yourdomain.com
   - Username: your-username
   - Password: your-password
   - Port: 21

3. Navigate to public_html folder
4. Right-click on wwwroot → Download
5. Select local folder to save
6. Wait for download to complete
7. Verify all files downloaded
```

**Mac/Linux (Terminal)**
```bash
# Connect via SFTP
sftp -r username@yourdomain.com:/public_html/wwwroot ./backups/

# Or using rsync
rsync -avz --delete username@yourdomain.com:/public_html/wwwroot/ ./backups/
```

#### **Option 2: cPanel Backup (If Available)**

```bash
1. Log in to cPanel
2. Go to "Backup" section
3. Click "Download a Full Website Backup"
4. Select date range or specific files
5. Download backup file
6. Save to external drive
```

#### **Option 3: Automated Backup Script**

**PHP Script (backup.php)**
```php
<?php
// Configure these variables
$backupDir = '/home/user/backups/';
$sourcePath = '/home/user/public_html/wwwroot/';
$backupName = 'sdn268_backup_' . date('Y-m-d_H-i-s') . '.zip';

// Create backup
$zip = new ZipArchive();
$zip->open($backupDir . $backupName, ZipArchive::CREATE);

// Add all files
$files = new RecursiveIteratorIterator(
    new RecursiveDirectoryIterator($sourcePath),
    RecursiveIteratorIterator::LEAVES_ONLY
);

foreach ($files as $file) {
    if (!$file->isDir()) {
        $filePath = $file->getRealPath();
        $relativePath = substr($filePath, strlen($sourcePath));
        $zip->addFile($filePath, $relativePath);
    }
}

$zip->close();

// Log backup
$log = date('Y-m-d H:i:s') . " - Backup created: {$backupName}\n";
file_put_contents($backupDir . 'backup.log', $log, FILE_APPEND);

echo "Backup completed: " . $backupName;
?>
```

**Run periodically via cron**
```bash
# Add to crontab (cron job)
# Every Sunday at 11 PM
0 23 * * 0 php /path/to/backup.php
```

#### **Option 4: Git Version Control**

```bash
# Initialize git repository
cd wwwroot/
git init

# Add all files
git add .

# Create commit
git commit -m "Initial website files"

# Push to remote (GitHub, GitLab, Bitbucket)
git remote add origin https://github.com/yourusername/sdn268.git
git push -u origin main

# Now you have version history!
```

### 💾 Backup Storage

```
Recommended Storage Locations:

Primary Backup:
├── External Hard Drive (2-4 TB)
│   ├── Weekly backups
│   ├── Monthly backups
│   └── Quarterly backups
│
Cloud Backup (Redundancy):
├── Google Drive (Free 15GB)
├── Dropbox (Free 2GB)
├── Microsoft OneDrive (Free 5GB)
├── AWS S3 (Paid, reliable)
└── Azure Backup (Paid, enterprise)

Recommended Strategy:
1. Backup to FTP server (daily)
2. Backup to external drive (weekly)
3. Backup to cloud (weekly)
4. Keep 3+ copies in different locations
5. Test restore monthly
```

### ✅ Backup Verification Checklist

After creating backup, verify:
```
- [ ] All HTML files present (6 files)
- [ ] CSS file present (1 file)
- [ ] JavaScript file present (1 file)
- [ ] Images folder and all images present (10+ files)
- [ ] Documentation files present (4+ files)
- [ ] No corrupted files
- [ ] File permissions preserved
- [ ] Timestamps correct
- [ ] Total size reasonable (5-50 MB depending on images)
- [ ] Can extract/restore backup successfully
```

---

## 🔄 RESTORE PROCEDURES

### ⚠️ When to Restore

```
Restore when:
✅ Site was hacked/compromised
✅ Files accidentally deleted
✅ Database corrupted
✅ Site attacked/defaced
✅ Major error introduced
✅ Test restore after backup

⚠️ Before restoring:
1. Document current state (screenshots, logs)
2. Identify what needs restoring
3. Notify users if site will be down
4. Test restore on staging first
```

### 🔧 How to Restore Using FTP

#### **Full Site Restore**

```bash
# Using FileZilla

1. Open FileZilla
2. Connect to FTP server
3. Navigate to public_html
4. Delete current wwwroot folder (or rename to backup)
5. Create new wwwroot folder
6. Upload backup files:
   - All HTML files
   - css/ folder with styles.css
   - js/ folder with script.js
   - images/ folder with all images
   - All documentation files

7. Set file permissions:
   - Folders: 755
   - Files: 644
   - .htaccess: 644

8. Test in browser: http://yourdomain.com
9. Check all links and functionality
```

#### **Partial Restore (Specific Files)**

```bash
# Restore only specific files

1. Connect via FTP
2. Delete/rename corrupted files
3. Upload replacement files from backup
4. Test affected functionality
5. Monitor for issues
```

#### **Database Restore (If Applicable)**

```bash
# cPanel - MySQL Database Restore

1. Log in to cPanel
2. Go to "phpMyAdmin"
3. Select database
4. Click "Import"
5. Select backup SQL file
6. Click "Import"
7. Wait for completion
8. Verify data imported correctly
```

**MySQL Command Line**
```bash
# Restore from backup file
mysql -u username -p database_name < backup_file.sql

# Or on server
mysql -u root -p database_name < /path/to/backup.sql
```

### ⏱️ Restore Timeframe

```
Expected restore times:

Small restore (< 10 MB):      5-15 minutes
Medium restore (10-50 MB):   15-45 minutes
Large restore (50-200 MB):   45-120 minutes
Full restore + database:     2-4 hours

During restore:
- Site may be down
- Notify users if needed
- Keep backup process logged
- Test thoroughly after restore
```

---

## 📊 MAINTENANCE SCHEDULE

### 🗓️ Weekly Maintenance (Every Monday)

```bash
✅ Weekly Tasks:

1. Check Website Functionality
   [ ] All pages load
   [ ] All links work
   [ ] Forms submit properly
   [ ] Gallery displays correctly
   [ ] Mobile layout responsive

2. Content Updates
   [ ] Add new news/events if available
   [ ] Update gallery photos
   [ ] Check testimonials
   [ ] Verify contact info

3. Security Check
   [ ] No suspicious files
   [ ] No broken links
   [ ] No console errors (F12)
   [ ] No spam submissions

4. Analytics Review
   [ ] Check traffic
   [ ] Review form submissions
   [ ] Monitor bounce rate
   [ ] Check popular pages

5. Backup
   [ ] Create weekly backup
   [ ] Verify backup integrity
   [ ] Store in safe location
```

### 🗓️ Monthly Maintenance (1st of Month)

```bash
✅ Monthly Tasks (+ Weekly tasks):

1. Performance Review
   [ ] Check page load speed
   [ ] Monitor server resources
   [ ] Review error logs
   [ ] Check for broken images

2. Security Updates
   [ ] Check for software updates
   [ ] Review access logs
   [ ] Check firewall rules
   [ ] Verify SSL certificate validity
   [ ] Review user accounts

3. Content Review
   [ ] Update outdated information
   [ ] Remove expired events
   [ ] Archive old news
   [ ] Verify all photos are current

4. SEO Maintenance
   [ ] Check Google Search Console
   [ ] Review keywords performance
   [ ] Check broken links
   [ ] Verify meta tags
   [ ] Update sitemap if needed

5. User Feedback
   [ ] Review comments
   [ ] Check contact form messages
   [ ] Respond to inquiries
   [ ] Update FAQ if needed

6. Full Backup
   [ ] Create monthly backup
   [ ] Test restore process
   [ ] Verify backup integrity
   [ ] Document in backup log

Time Required: 2-3 hours
```

### 🗓️ Quarterly Maintenance (Every 3 Months)

```bash
✅ Quarterly Tasks (+ Weekly + Monthly):

1. Complete Security Audit
   [ ] Penetration testing
   [ ] Code review
   [ ] Database audit
   [ ] Backup verification

2. Performance Optimization
   [ ] Image optimization
   [ ] CSS/JS minification
   [ ] Caching strategy review
   [ ] Database optimization

3. Content Audit
   [ ] Grammar/spelling check
   [ ] Outdated info removal
   [ ] Accuracy verification
   [ ] Link verification

4. Backup Verification
   [ ] Test full restore
   [ ] Verify all backup files
   [ ] Check backup storage
   [ ] Document any issues

5. Team Meeting
   [ ] Review performance metrics
   [ ] Discuss improvements
   [ ] Plan future updates
   [ ] Document decisions

Time Required: 4-6 hours
```

### 🗓️ Annual Maintenance (Yearly)

```bash
✅ Annual Tasks (+ all above):

1. Comprehensive Audit
   [ ] Full security audit
   [ ] Code review
   [ ] Performance analysis
   [ ] Accessibility check
   [ ] SEO audit

2. Strategic Review
   [ ] Website goals review
   [ ] Competitor analysis
   [ ] Traffic analysis
   [ ] Conversion analysis

3. Major Updates
   [ ] Design refresh (if needed)
   [ ] Feature additions
   [ ] Technology upgrades
   [ ] Content overhaul

4. Documentation Update
   [ ] Update all guides
   [ ] Document changes
   [ ] Update procedures
   [ ] Staff training

5. Planning
   [ ] Plan next year improvements
   [ ] Budget allocation
   [ ] Timeline creation
   [ ] Team assignments

Time Required: 8-16 hours
```

---

## 🐛 TROUBLESHOOTING

### ❌ Common Issues & Solutions

#### **1. Website Not Loading**
```
Problem: "Error 404 - Page Not Found"

Solutions:
1. Check if domain is pointing to correct folder
2. Verify files are uploaded correctly
3. Check FTP connection
4. Clear browser cache (Ctrl+Shift+Delete)
5. Try different browser
6. Check internet connection
7. Contact hosting provider if persists

Prevention:
- Verify upload before going live
- Keep backup always
- Test after uploads
```

#### **2. Images Not Displaying**
```
Problem: Broken image icons / 404 errors

Causes:
- Images not uploaded
- Wrong file path
- Wrong file format
- Corrupted image files

Solutions:
1. Check if images folder exists
2. Verify image names match HTML src
3. Check file permissions (644)
4. Re-upload images
5. Verify images not corrupted
6. Check image format support (jpg, png, gif, webp)

Verification:
F12 → Console → Check for 404 errors
```

#### **3. CSS Not Loading**
```
Problem: Website looks broken / no styling

Solutions:
1. Check if css/styles.css file exists
2. Verify path in HTML: href="css/styles.css"
3. Check file permissions (644)
4. Clear browser cache (Ctrl+Shift+Delete)
5. Hard refresh: Ctrl+Shift+F5
6. Check for typos in path

Verification:
F12 → Network tab → Check styles.css status
```

#### **4. JavaScript Not Working**
```
Problem: Gallery modal, forms, menu not working

Solutions:
1. Check browser console (F12 → Console)
2. Verify js/script.js file exists
3. Check path in HTML: src="js/script.js"
4. Clear browser cache
5. Try different browser
6. Check for JavaScript errors in console

Common Errors:
- "Uncaught TypeError" → Check code syntax
- "Cannot find element" → Check element ID/class
- "CORS error" → Check external script sources
```

#### **5. Forms Not Submitting**
```
Problem: Form submit button not working

Frontend Solutions:
1. Check console for errors
2. Verify form has name attribute
3. Check submit button type="submit"
4. Verify form fields have names
5. Check form validation rules

Backend Solutions:
1. Check if form action URL correct
2. Verify backend script exists
3. Check form method (GET/POST)
4. Check backend error logs
5. Test form locally first
```

#### **6. Site is Slow**
```
Problem: Pages take long to load

Causes:
- Large image files
- Too many requests
- Slow server
- Unoptimized code
- Database queries

Solutions:
1. Optimize and compress images (tinypng.com)
2. Minify CSS and JavaScript
3. Enable gzip compression
4. Use CDN for static files
5. Enable browser caching
6. Reduce number of requests
7. Upgrade hosting plan if needed

Tools to Check:
- Google PageSpeed Insights
- GTmetrix
- WebPageTest
```

#### **7. Mobile Layout Broken**
```
Problem: Website doesn't look good on phone

Solutions:
1. Clear browser cache (hard refresh)
2. Check viewport meta tag in HTML:
   <meta name="viewport" content="width=device-width, initial-scale=1.0">
3. Check responsive CSS media queries
4. Test on multiple devices
5. Use browser DevTools responsive mode (F12 → Ctrl+Shift+M)
6. Check CSS Grid/Flexbox implementation

Common Issues:
- Missing viewport meta tag
- Hardcoded fixed widths
- Images not responsive
- Text too small
```

#### **8. Database Connection Error**
```
Problem: "Error connecting to database"

Solutions:
1. Check database credentials
2. Verify database server running
3. Check host/port correct
4. Test connection manually
5. Check firewall rules
6. Review database error logs

If using PHP:
- Check mysqli_connect_error()
- Verify database user has privileges
- Check database name correct
```

#### **9. SSL/HTTPS Issues**
```
Problem: "Not secure" warning in browser

Solutions:
1. Install SSL certificate (request from hosting)
2. Wait for certificate to propagate (up to 24 hours)
3. Clear browser cache
4. Update all links from http to https
5. Check for mixed content (http in https page)
6. Force HTTPS redirect:

.htaccess redirect:
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

#### **10. File Permission Issues**
```
Problem: "Permission Denied" errors

FTP File Permissions:
- Folders: 755 (rwxr-xr-x)
- Files: 644 (rw-r--r--)
- Executable: 755

FileZilla:
1. Right-click file/folder
2. Select "File permissions"
3. Set accordingly
4. Apply recursively if needed

cPanel:
1. Go to File Manager
2. Select file/folder
3. Click "Change Permissions"
4. Set correct permissions
```

---

## 📋 MAINTENANCE CHECKLIST

### Weekly Checklist
```
Every Monday:
□ Website loads correctly
□ All pages functional
□ All links working
□ Forms working
□ Gallery functional
□ Mobile layout responsive
□ No console errors
□ Check form submissions
□ Create backup
□ Review traffic

Time: 20-30 minutes
```

### Monthly Checklist
```
1st of each month (+ weekly):
□ All weekly checks
□ Performance review
□ Security check
□ Content updates
□ Analytics review
□ SEO check
□ Update content
□ Monthly backup
□ Test restore
□ Team review

Time: 2-3 hours
```

### Quarterly Checklist
```
Every 3 months (+ all above):
□ All previous checks
□ Complete security audit
□ Performance optimization
□ Backup testing
□ Image optimization
□ Code review
□ Database check
□ Full backup
□ Documentation update

Time: 4-6 hours
```

### Annual Checklist
```
Once per year (+ all above):
□ All previous checks
□ Comprehensive audit
□ Design refresh review
□ Feature review
□ Technology upgrades
□ Documentation complete
□ Annual backup
□ Planning for next year
□ Staff training

Time: 8-16 hours
```

---

## 📊 MAINTENANCE LOG

### Template for Maintenance Log

```
Date: ________
Time: ________
Performed By: ________

Maintenance Type:
☐ Weekly  ☐ Monthly  ☐ Quarterly  ☐ Annual

Issues Found:
1. _________________________
2. _________________________
3. _________________________

Issues Fixed:
1. _________________________
2. _________________________
3. _________________________

Actions Taken:
1. _________________________
2. _________________________
3. _________________________

Backups Created:
☐ Yes  ☐ No
Backup Name: _________________________
Backup Location: _________________________
Verified: ☐ Yes  ☐ No

Performance Metrics:
Page Load Time: ____________ ms
Uptime: ____________ %
Errors: ____________

Notes:
_________________________________
_________________________________
_________________________________

Next Scheduled Maintenance: ________________
```

---

## 🎯 MAINTENANCE COST ESTIMATION

```
Annual Maintenance Budget:

Hosting:              $50-200/month = $600-2400/year
Domain:              $10-15/year
SSL Certificate:     Free (Let's Encrypt) or $50-100/year
Backup Storage:      $0-100/year (Cloud storage)
CDN (Optional):      $0-100/year
Monitoring (Optional): $10-50/month = $120-600/year
Professional Help:   $500-2000/year (if outsourced)

Total: $1200-5500/year (for professional setup)
```

---

## 💡 MAINTENANCE BEST PRACTICES

```
✅ DO:
- Create regular backups (weekly minimum)
- Test restore procedures regularly
- Monitor website performance
- Update content regularly
- Keep software updated
- Monitor security
- Document all changes
- Have disaster recovery plan
- Use version control (Git)
- Test changes before deploying

❌ DON'T:
- Skip backups
- Ignore security warnings
- Leave outdated content
- Ignore error messages
- Make untested changes to production
- Ignore software updates
- Forget to document changes
- Leave sensitive data in open
- Overwrite files without backup
- Ignore user feedback
```

---

## 📞 SUPPORT CONTACTS

When you need help:

### Technical Support
- **Hosting Provider**: [Contact info]
- **Domain Registrar**: [Contact info]
- **Emergency Support**: [Phone/Email]

### Documentation
- See: **README.md**
- See: **IMPLEMENTATION_GUIDE.md**
- See: **QUICK_START.md**
- See: **SEO_META_TAGS.md**

---

**Created**: [Current Date]
**Version**: 1.0
**Last Updated**: [Current Date]
**Status**: Ready for Implementation ✅
