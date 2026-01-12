# Facebook vs Instagram Search Comparison

A web application that displays Facebook and Instagram search results side by side on mobile resolution, allowing users to compare search results across both platforms simultaneously.

## Features

- 🔍 Search both Facebook and Instagram with a single query
- 📱 Mobile-first responsive design
- 🎨 Side-by-side comparison view
- 🌈 Modern gradient UI with platform-specific branding
- ⚡ Fast and lightweight (vanilla JavaScript, no frameworks)

## Usage

### Quick Start

```bash
# Install dependencies
npm install

# Start the proxy server
npm start
```

Then:
1. Open `http://localhost:3000` in your browser
2. Enter a search term in the search box
3. Click "Search" or press Enter
4. View search results from both platforms side by side

## Technical Details

### Files
- `index.html` - Main HTML structure with search interface and iframe containers
- `styles.css` - Mobile-first responsive CSS with gradient design
- `script.js` - Vanilla JavaScript for search functionality (auto-detects proxy)
- `proxy.js` - Node.js proxy server to bypass X-Frame-Options headers
- `package.json` - Node.js dependencies and scripts

### Mobile Resolution
- Optimized for mobile devices (320px and up)
- Stacks vertically on very small screens (< 600px)
- Side-by-side view on tablets and larger devices
- Fully responsive across all screen sizes

### Important Notes

⚠️ **Iframe Restrictions**: Facebook and Instagram block iframe embedding due to X-Frame-Options security headers. This is a common security practice by social media platforms to prevent clickjacking attacks.

**Solution Implemented:**
✅ This project includes a **local proxy server** (`proxy.js`) that bypasses X-Frame-Options in development. Run `npm start` to use it.

**Other Alternative Solutions:**
- Use browser extensions to bypass X-Frame-Options (development only)
- Open links in new tabs instead of iframes
- Use official APIs (requires authentication)

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Modern mobile browsers

## License

MIT License - See LICENSE file for details

## Development

### Option 1: With Proxy Server (Recommended - Bypasses X-Frame-Options)

The proxy server strips X-Frame-Options headers to allow iframe embedding in development:

```bash
# Install dependencies
npm install

# Start the proxy server
npm start
```

Then navigate to `http://localhost:3000` in your browser. The app will automatically detect the proxy and use it to bypass iframe restrictions.

### Option 2: Static Server (iframes will be blocked)

If you don't need the iframes to work (just testing UI), you can use a simple static server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

**Note:** With this method, Facebook and Instagram will block iframe embedding due to X-Frame-Options headers.

### How the Proxy Works

The Node.js proxy server (`proxy.js`):
1. Serves the static HTML/CSS/JS files
2. Proxies requests to Facebook and Instagram
3. Strips `X-Frame-Options` and `Content-Security-Policy` headers from responses
4. Adds CORS headers to allow embedding

The JavaScript (`script.js`) automatically detects if running on `localhost:3000` and uses proxy URLs accordingly.