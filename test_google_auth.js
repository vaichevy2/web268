// Test script for Google Drive API authentication
const { JSDOM } = require('jsdom');

// Create a mock DOM environment
const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>', {
  url: 'http://localhost:3001/dashboard.html',
  pretendToBeVisual: true,
  resources: 'usable'
});

// Set up global window and document
global.window = dom.window;
global.document = dom.window.document;
global.navigator = dom.window.navigator;
global.localStorage = dom.window.localStorage;
global.sessionStorage = dom.window.sessionStorage;

// Mock Google Identity Services
global.google = {
  accounts: {
    oauth2: {
      initTokenClient: function(config) {
        console.log('🔧 Mock token client initialized with config:', config);
        return {
          requestAccessToken: function(options) {
            console.log('🔄 Mock requestAccessToken called with options:', options);
            console.log('📝 This would normally redirect to Google for authentication');
            console.log('✅ In redirect mode, the page would reload after authentication');

            // Simulate redirect mode behavior
            if (config.ux_mode === 'redirect') {
              console.log('🔄 Redirect mode: Page would redirect to Google OAuth');
              console.log('📋 After authentication, user would return to dashboard.html with access token in URL fragment');
            } else {
              console.log('🪟 Popup mode: Would open popup window for authentication');
            }

            // Don't actually call callback since we're not testing real OAuth flow
            return false;
          }
        };
      }
    }
  }
};

// Mock gapi
global.gapi = {
  load: function(api, callback) {
    console.log('🔧 Mock gapi.load called for:', api);
    callback();
  },
  client: {
    init: function(config) {
      console.log('🔧 Mock gapi.client.init called with config:', config);
      return Promise.resolve();
    }
  }
};

// Load the Google Drive API script
console.log('🚀 Testing Google Drive API authentication...');

// Simulate loading the script
const fs = require('fs');
const path = require('path');

try {
  const scriptContent = fs.readFileSync(path.join(__dirname, 'js', 'google-drive-api.js'), 'utf8');

  // Execute the script in our mock environment
  const script = new dom.window.Function(scriptContent);
  script.call(dom.window);

  console.log('✅ Google Drive API script loaded successfully');

  // Test initialization
  console.log('🔍 Testing API initialization...');
  if (typeof dom.window.googleDriveAPI !== 'undefined') {
    console.log('✅ googleDriveAPI instance created');

    // Test basic properties
    const api = dom.window.googleDriveAPI;
    console.log('📋 API properties:');
    console.log('  - CLIENT_ID:', api.CLIENT_ID ? 'Set' : 'Not set');
    console.log('  - FOLDER_ID:', api.FOLDER_ID ? 'Set' : 'Not set');
    console.log('  - isAuthenticated:', api.isAuthenticated);
    console.log('  - accessToken:', api.accessToken ? 'Present' : 'Not present');

    // Test signIn method (should not actually authenticate)
    console.log('🔍 Testing signIn method...');
    const signInResult = api.signIn();
    console.log('📋 signIn result:', signInResult);

    // Test token checking
    console.log('🔍 Testing token checking...');
    api.checkExistingToken();
    console.log('📋 After token check - isAuthenticated:', api.isAuthenticated);

    console.log('✅ Basic API functionality tests completed');

  } else {
    console.error('❌ googleDriveAPI instance not created');
  }

} catch (error) {
  console.error('❌ Error loading or executing Google Drive API script:', error);
}

console.log('🏁 Test completed');
