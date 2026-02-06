/**
 * Environment Variables Loader
 * Automatically loads API key from .env or localStorage
 */

const ENV = {
    // Production API key (from .env)
    GEMINI_API_KEY: 'AIzaSyBhNJwNAo4tF8xXGtknRfu17HgEwDwT0Fg',
    
    // App configuration
    APP_NAME: 'AI Teacher - Rajasthan',
    APP_PORT: 8000,
    
    // Features
    ENABLE_VOICE: true,
    ENABLE_AVATAR: true,
    ENABLE_RAG: true,
    
    // Rate limiting
    MAX_REQUESTS_PER_MINUTE: 15,
    MAX_REQUESTS_PER_DAY: 1500,
    
    // Model configuration (priority order)
    MODELS: [
        'gemini-1.5-pro-latest',
        'gemini-1.5-flash-latest',
        'gemini-pro',
        'gemini-1.5-pro',
        'gemini-1.5-flash'
    ],
    
    // Debug mode
    DEBUG: false
};

/**
 * Initialize environment and API key
 */
function initializeEnvironment() {
    console.log('🔧 Initializing environment...');
    
    // Check if API key is in localStorage (user preference)
    let apiKey = localStorage.getItem('GEMINI_API_KEY');
    
    // If not in localStorage, use production key from ENV
    if (!apiKey || apiKey === 'null' || apiKey === 'undefined') {
        console.log('📌 Using production API key from environment');
        apiKey = ENV.GEMINI_API_KEY;
        
        // Save to localStorage for consistency
        localStorage.setItem('GEMINI_API_KEY', apiKey);
        console.log('✅ API key saved to localStorage');
    } else {
        console.log('✅ Using API key from localStorage');
    }
    
    // Verify API key format
    if (!apiKey || !apiKey.startsWith('AIza')) {
        console.error('❌ Invalid API key format!');
        console.log('💡 Expected format: AIza...');
        return false;
    }
    
    console.log('✅ API key validated:', apiKey.substring(0, 10) + '...');
    console.log('✅ Environment initialized successfully!');
    
    return true;
}

/**
 * Get API key (from localStorage or ENV)
 */
function getApiKey() {
    const key = localStorage.getItem('GEMINI_API_KEY') || ENV.GEMINI_API_KEY;
    return key;
}

/**
 * Update API key
 */
function setApiKey(newKey) {
    if (!newKey || !newKey.startsWith('AIza')) {
        console.error('❌ Invalid API key format');
        return false;
    }
    
    localStorage.setItem('GEMINI_API_KEY', newKey);
    console.log('✅ API key updated');
    return true;
}

/**
 * Get environment configuration
 */
function getConfig(key) {
    return ENV[key];
}

/**
 * Check if feature is enabled
 */
function isFeatureEnabled(feature) {
    return ENV['ENABLE_' + feature.toUpperCase()] === true;
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    const initialized = initializeEnvironment();
    
    if (initialized) {
        console.log('🎉 Ready to start AI Teacher!');
    } else {
        console.error('⚠️ Initialization failed. Please check API key.');
    }
});

// Export for use in other scripts
window.ENV = ENV;
window.getApiKey = getApiKey;
window.setApiKey = setApiKey;
window.getConfig = getConfig;
window.isFeatureEnabled = isFeatureEnabled;

console.log('📦 Environment loader module loaded');
