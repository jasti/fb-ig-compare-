// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const comparisonContainer = document.getElementById('comparisonContainer');
const instructions = document.getElementById('instructions');
const facebookFrame = document.getElementById('facebookFrame');
const instagramFrame = document.getElementById('instagramFrame');

// Detect if running on local proxy server
const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
const useProxy = isLocalhost && window.location.port === '3000';

// Search function
function performSearch() {
    const searchTerm = searchInput.value.trim();

    if (!searchTerm) {
        alert('Please enter a search term');
        return;
    }

    // Encode the search term for URL
    const encodedTerm = encodeURIComponent(searchTerm);

    // Construct search URLs
    let facebookSearchUrl, instagramSearchUrl;

    if (useProxy) {
        // Use local proxy to bypass X-Frame-Options
        facebookSearchUrl = `/proxy/facebook/search/top/?q=${encodedTerm}`;
        instagramSearchUrl = `/proxy/instagram/explore/tags/${encodedTerm}/`;
        console.log('✓ Using local proxy server to bypass X-Frame-Options');
    } else {
        // Direct URLs (will be blocked by X-Frame-Options)
        facebookSearchUrl = `https://m.facebook.com/search/top/?q=${encodedTerm}`;
        instagramSearchUrl = `https://www.instagram.com/explore/tags/${encodedTerm}/`;
        console.warn('⚠️  Direct URLs will be blocked. Run "npm start" to use the proxy server.');
    }

    // Set iframe sources
    facebookFrame.src = facebookSearchUrl;
    instagramFrame.src = instagramSearchUrl;

    // Show comparison container and hide instructions
    comparisonContainer.classList.add('active');
    instructions.classList.add('hidden');

    // Add loading animation
    facebookFrame.parentElement.classList.add('loading');
    instagramFrame.parentElement.classList.add('loading');

    // Remove loading animation after iframes load
    facebookFrame.addEventListener('load', () => {
        facebookFrame.parentElement.classList.remove('loading');
    }, { once: true });

    instagramFrame.addEventListener('load', () => {
        instagramFrame.parentElement.classList.remove('loading');
    }, { once: true });
}

// Event listeners
searchBtn.addEventListener('click', performSearch);

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        performSearch();
    }
});

// Focus on input when page loads
window.addEventListener('load', () => {
    searchInput.focus();
});

// Handle iframe errors
facebookFrame.addEventListener('error', () => {
    console.error('Error loading Facebook search');
});

instagramFrame.addEventListener('error', () => {
    console.error('Error loading Instagram search');
});

// Note about iframe restrictions
console.log('Note: Some social media platforms may restrict iframe embedding due to X-Frame-Options headers.');
console.log('If iframes are blocked, consider using a proxy or alternative display method.');
