// Test script for SQLite gallery functionality
// This tests the modified loadHomeGalleryPhotos function logic

// Mock browser environment
global.window = {
    sqliteDB: null,
    CMS_DB: null,
    googleDriveAPI: null,
    realtimeGallerySync: null
};

global.localStorage = {
    data: {},
    getItem: function(key) {
        return this.data[key] || null;
    },
    setItem: function(key, value) {
        this.data[key] = value;
    },
    removeItem: function(key) {
        delete this.data[key];
    }
};

global.console = {
    log: (...args) => console.log('[TEST]', ...args),
    error: (...args) => console.error('[TEST ERROR]', ...args),
    warn: (...args) => console.warn('[TEST WARN]', ...args)
};

// Mock GalleryManager
global.GalleryManager = {
    getAllPhotos: async function() {
        return [];
    }
};

// Load the SQLite database module
const SQLiteDB = require('./js/sqlite-db.js');

// Test function to simulate the gallery loading logic
async function testGalleryLoading() {
    console.log('🧪 Starting gallery loading test...');

    try {
        // Initialize SQLite DB
        const sqliteDB = new SQLiteDB();
        await sqliteDB.init();
        global.window.sqliteDB = sqliteDB;

        console.log('✅ SQLite DB initialized');

        // Test 1: Check if we can query gallery submissions
        console.log('📄 Testing SQLite query for gallery submissions...');

        const gallerySubmissions = await sqliteDB.getSubmissionsByPage('dashboard', 'gallery_upload');
        console.log(`📊 Found ${gallerySubmissions.length} gallery submissions in SQLite`);

        // Test 2: Filter for "kegiatan sekolah" category
        const kegiatanSekolahPhotos = gallerySubmissions
            .map(submission => submission.data)
            .filter(photo => photo && photo.category === 'Kegiatan Sekolah');

        console.log(`🎯 Found ${kegiatanSekolahPhotos.length} photos with "kegiatan sekolah" category`);

        // Test 3: Show sample data structure
        if (kegiatanSekolahPhotos.length > 0) {
            console.log('📋 Sample photo data structure:');
            console.log(JSON.stringify(kegiatanSekolahPhotos[0], null, 2));
        }

        // Test 4: Test fallback to localStorage
        console.log('💾 Testing localStorage fallback...');
        const galleryData = localStorage.getItem('gallery_photos');
        if (galleryData) {
            const allPhotos = JSON.parse(galleryData);
            const localKegiatanSekolahPhotos = allPhotos.filter(photo => photo.category === 'Kegiatan Sekolah');
            console.log(`📦 Found ${localKegiatanSekolahPhotos.length} "kegiatan sekolah" photos in localStorage`);
        } else {
            console.log('📦 No gallery photos in localStorage');
        }

        console.log('✅ Gallery loading test completed successfully');

        return {
            sqlitePhotos: kegiatanSekolahPhotos.length,
            totalSubmissions: gallerySubmissions.length
        };

    } catch (error) {
        console.error('❌ Gallery loading test failed:', error);
        throw error;
    }
}

// Run the test
if (require.main === module) {
    testGalleryLoading()
        .then(result => {
            console.log('🎉 Test results:', result);
            process.exit(0);
        })
        .catch(error => {
            console.error('💥 Test failed:', error);
            process.exit(1);
        });
}

module.exports = { testGalleryLoading };
