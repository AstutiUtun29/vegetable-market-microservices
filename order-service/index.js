const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const app = express();
const PORT = 3002;

app.use(bodyParser.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'db_pasar_sayur'
});

db.connect(err => {
    if (err) console.error('Error koneksi DB:', err);
    else console.log('Terhubung ke Database MySQL');
});

// Membuat Pesanan Baru
app.post('/orders', (req, res) => {
    const { product_id, qty, harga_satuan } = req.body;
    const total = qty * harga_satuan;

    const sql = 'INSERT INTO orders (product_id, qty, total_harga) VALUES (?, ?, ?)';
    db.query(sql, [product_id, qty, total], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({
            message: "Pesanan berhasil dibuat",
            orderId: result.insertId,
            total_bayar: total
        });
    });
});

// Get All Orders
app.get('/orders', (req, res) => {
    db.query('SELECT * FROM orders', (err, results) => {
        if (err) return res.status(500).json(err);
        res.json({
            message: "Data Orders dari Database",
            data: results
        });
    });
});

app.listen(PORT, () => {
    console.log(`Order Service berjalan di port ${PORT}`);
});
