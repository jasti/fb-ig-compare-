# Facebook vs Instagram Search Comparison

A web application that displays Facebook and Instagram search results side by side on mobile resolution, allowing users to compare search results across both platforms simultaneously.

## Features

- 🔍 Search both Facebook and Instagram with a single query
- 📱 Mobile-first responsive design
- 🎨 Side-by-side comparison view
- 🌈 Modern gradient UI with platform-specific branding
- ⚡ Fast and lightweight (vanilla JavaScript, no frameworks)

## Usage

1. Open `index.html` in a web browser
2. Enter a search term in the search box
3. Click "Search" or press Enter
4. View search results from both platforms side by side

## Technical Details

### Files
- `index.html` - Main HTML structure with search interface and iframe containers
- `styles.css` - Mobile-first responsive CSS with gradient design
- `script.js` - Vanilla JavaScript for search functionality

### Mobile Resolution
- Optimized for mobile devices (320px and up)
- Stacks vertically on very small screens (< 600px)
- Side-by-side view on tablets and larger devices
- Fully responsive across all screen sizes

### Important Notes

⚠️ **Iframe Restrictions**: Facebook and Instagram may block iframe embedding due to X-Frame-Options security headers. This is a common security practice by social media platforms to prevent clickjacking attacks.

**Alternative Solutions:**
- Use browser extensions to bypass X-Frame-Options (development only)
- Open links in new tabs instead of iframes
- Use official APIs (requires authentication)
- Use a backend proxy server to fetch and display content

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Modern mobile browsers

## License

MIT License - See LICENSE file for details

## Development

This is a static web application requiring no build process or dependencies. Simply open `index.html` in a browser to run.

To host locally with a development server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000` in your browser.