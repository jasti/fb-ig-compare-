const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Enable CORS for all routes
app.use(cors());

// Serve static files
app.use(express.static(path.join(__dirname)));

// Proxy configuration for Facebook
app.use('/proxy/facebook', createProxyMiddleware({
  target: 'https://m.facebook.com',
  changeOrigin: true,
  pathRewrite: {
    '^/proxy/facebook': ''
  },
  onProxyRes: function (proxyRes, req, res) {
    // Remove X-Frame-Options to allow iframe embedding
    delete proxyRes.headers['x-frame-options'];
    delete proxyRes.headers['content-security-policy'];
    delete proxyRes.headers['content-security-policy-report-only'];

    // Add headers to allow embedding
    proxyRes.headers['Access-Control-Allow-Origin'] = '*';
  },
  followRedirects: true,
  secure: false
}));

// Proxy configuration for Instagram
app.use('/proxy/instagram', createProxyMiddleware({
  target: 'https://www.instagram.com',
  changeOrigin: true,
  pathRewrite: {
    '^/proxy/instagram': ''
  },
  onProxyRes: function (proxyRes, req, res) {
    // Remove X-Frame-Options to allow iframe embedding
    delete proxyRes.headers['x-frame-options'];
    delete proxyRes.headers['content-security-policy'];
    delete proxyRes.headers['content-security-policy-report-only'];

    // Add headers to allow embedding
    proxyRes.headers['Access-Control-Allow-Origin'] = '*';
  },
  followRedirects: true,
  secure: false
}));

// Serve index.html for root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log('🚀 Facebook vs Instagram Search Comparison Server');
  console.log('='.repeat(50));
  console.log(`✓ Server running at: http://localhost:${PORT}`);
  console.log(`✓ Proxy for Facebook: http://localhost:${PORT}/proxy/facebook`);
  console.log(`✓ Proxy for Instagram: http://localhost:${PORT}/proxy/instagram`);
  console.log('='.repeat(50));
  console.log('\n📱 Open http://localhost:3000 in your browser to use the app\n');
});
