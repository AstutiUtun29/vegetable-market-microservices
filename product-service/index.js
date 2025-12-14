const express = require('express');
const mysql = require('mysql2');
const app = express();
const PORT = 3001;

// KONEKSI DATABASE
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      // Sesuaikan user phpmyadmin
    password: '',      // Sesuaikan password phpmyadmin
    database: 'db_pasar_sayur'
});

db.connect(err => {
    if (err) console.error('Error koneksi DB:', err);
    else console.log('Terhubung ke Database MySQL');
});

// ENDPOINT GET PRODUCTS (Mengambil dari DB)
app.get('/products', (req, res) => {
    db.query('SELECT * FROM products', (err, results) => {
        if (err) return res.status(500).json(err);
        res.json({
            message: "Data dari Database MySQL",
            data: results
        });
    });
});

app.listen(PORT, () => {
    console.log(`Product Service berjalan di port ${PORT}`);
});
