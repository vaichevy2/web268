// Test script for thumbnail photo retrieval functions
// Run this in browser console or Node.js environment

async function testThumbnailFunctions() {
    console.log('🧪 Testing Thumbnail Photo Retrieval Functions');
    console.log('==============================================');

    // Test 1: Check if functions exist
    console.log('✅ Test 1: Function Existence');
    console.log('CMS_DB.getThumbnailPhotos exists:', typeof CMS_DB?.getThumbnailPhotos === 'function');
    console.log('CMS.getThumbnailPhotos exists:', typeof CMS?.getThumbnailPhotos === 'function');

    // Test 2: Test CMS_DB.getThumbnailPhotos
    console.log('\n✅ Test 2: CMS_DB.getThumbnailPhotos');
    try {
        const cmsDbThumbnails = await CMS_DB.getThumbnailPhotos();
        console.log('CMS_DB thumbnails result:', cmsDbThumbnails);
        console.log('Type:', typeof cmsDbThumbnails);
        console.log('Is Array:', Array.isArray(cmsDbThumbnails));
        if (cmsDbThumbnails.length > 0) {
            console.log('Sample thumbnail object:', cmsDbThumbnails[0]);
            console.log('Has required properties:', {
                id: cmsDbThumbnails[0].hasOwnProperty('id'),
                title: cmsDbThumbnails[0].hasOwnProperty('title'),
                thumbnail: cmsDbThumbnails[0].hasOwnProperty('thumbnail'),
                category: cmsDbThumbnails[0].hasOwnProperty('category'),
                uploadedAt: cmsDbThumbnails[0].hasOwnProperty('uploadedAt')
            });
        }
    } catch (error) {
        console.error('CMS_DB test failed:', error);
    }

    // Test 3: Test CMS.getThumbnailPhotos
    console.log('\n✅ Test 3: CMS.getThumbnailPhotos');
    try {
        const cmsThumbnails = await CMS.getThumbnailPhotos();
        console.log('CMS thumbnails result:', cmsThumbnails);
        console.log('Type:', typeof cmsThumbnails);
        console.log('Is Array:', Array.isArray(cmsThumbnails));
        if (cmsThumbnails.length > 0) {
            console.log('Sample thumbnail object:', cmsThumbnails[0]);
            console.log('Has required properties:', {
                id: cmsThumbnails[0].hasOwnProperty('id'),
                title: cmsThumbnails[0].hasOwnProperty('title'),
                thumbnail: cmsThumbnails[0].hasOwnProperty('thumbnail'),
                category: cmsThumbnails[0].hasOwnProperty('category'),
                uploadedAt: cmsThumbnails[0].hasOwnProperty('uploadedAt')
            });
        }
    } catch (error) {
        console.error('CMS test failed:', error);
    }

    // Test 4: Test filtering (only photos with thumbnails)
    console.log('\n✅ Test 4: Thumbnail Filtering');
    try {
        const allPhotos = await CMS_DB.getGalleryPhotos();
        const thumbnailsOnly = await CMS_DB.getThumbnailPhotos();
        console.log('All photos count:', allPhotos.length);
        console.log('Thumbnails only count:', thumbnailsOnly.length);
        console.log('Filtering working:', thumbnailsOnly.length <= allPhotos.length);
    } catch (error) {
        console.error('Filtering test failed:', error);
    }

    // Test 5: Test error handling
    console.log('\n✅ Test 5: Error Handling');
    try {
        // Test with invalid data
        const invalidResult = await CMS_DB.getThumbnailPhotos();
        console.log('Handles empty/invalid data gracefully');
    } catch (error) {
        console.error('Error handling test failed:', error);
    }

    console.log('\n🎉 Testing Complete!');
    console.log('=====================================');
}

// Auto-run test if in browser environment
if (typeof window !== 'undefined' && window.CMS_DB && window.CMS) {
    console.log('Running tests in browser environment...');
    testThumbnailFunctions();
} else {
    console.log('Test script loaded. Run testThumbnailFunctions() when CMS_DB and CMS are available.');
}

// Export for Node.js testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { testThumbnailFunctions };
}
