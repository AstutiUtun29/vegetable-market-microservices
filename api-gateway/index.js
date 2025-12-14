const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Selamat Datang di API Gateway Pasar Sayur!');
});

// Routing ke Product Service (Port 3001)
app.use('/products', createProxyMiddleware({ target: 'http://localhost:3001', changeOrigin: true }));

// Routing ke Order Service (Port 3002)
app.use('/orders', createProxyMiddleware({ target: 'http://localhost:3002', changeOrigin: true }));

app.listen(PORT, () => {
    console.log(`API Gateway berjalan di http://localhost:${PORT}`);
});
