# 🥬 Vegetable Market Microservices

Sistem Pasar Sayur Online dengan arsitektur **Microservices** menggunakan Node.js (Express) dan MySQL.

## 📐 Arsitektur

```
┌─────────────────┐
│     Client      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  API Gateway    │ Port 3000
│    (Express)    │
└────────┬────────┘
         │
    ┌────┴────┐
    ▼         ▼
┌───────┐ ┌───────┐
│Product│ │ Order │
│Service│ │Service│
│ :3001 │ │ :3002 │
└───┬───┘ └───┬───┘
    │         │
    └────┬────┘
         ▼
   ┌───────────┐
   │   MySQL   │
   │db_pasar_  │
   │   sayur   │
   └───────────┘
```

## 🛠️ Teknologi

- **Backend:** Node.js + Express.js
- **Database:** MySQL (phpMyAdmin)
- **Proxy:** http-proxy-middleware

## 📦 Struktur Folder

```
vegetable-market-microservices/
├── api-gateway/
│   ├── index.js
│   └── package.json
├── product-service/
│   ├── index.js
│   └── package.json
├── order-service/
│   ├── index.js
│   └── package.json
└── README.md
```

## 🚀 Instalasi

### 1. Setup Database

Buka **phpMyAdmin**, buat database baru `db_pasar_sayur`, lalu jalankan SQL:

```sql
-- Tabel Produk
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_sayur VARCHAR(100),
    harga INT,
    stok INT
);

-- Tabel Order
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT,
    qty INT,
    total_harga INT
);

-- Data Dummy
INSERT INTO products (nama_sayur, harga, stok) VALUES 
    ('Bayam Hijau', 3000, 50), 
    ('Wortel Impor', 15000, 20);
```

### 2. Install Dependencies

Buka 3 terminal dan jalankan di masing-masing folder:

```bash
# Terminal 1 - API Gateway
cd api-gateway
npm install

# Terminal 2 - Product Service
cd product-service
npm install

# Terminal 3 - Order Service
cd order-service
npm install
```

### 3. Jalankan Services

Jalankan di 3 terminal terpisah:

```bash
# Terminal 1
cd api-gateway && node index.js

# Terminal 2
cd product-service && node index.js

# Terminal 3
cd order-service && node index.js
```

## 📡 API Endpoints

### Melalui API Gateway (Port 3000)

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/` | Welcome message |
| GET | `/products/products` | Lihat semua produk |
| GET | `/orders/orders` | Lihat semua pesanan |
| POST | `/orders/orders` | Buat pesanan baru |

### Contoh Request - Buat Pesanan

```bash
curl -X POST http://localhost:3000/orders/orders \
  -H "Content-Type: application/json" \
  -d '{"product_id": 1, "qty": 2, "harga_satuan": 3000}'
```

**Response:**
```json
{
    "message": "Pesanan berhasil dibuat",
    "orderId": 1,
    "total_bayar": 6000
}
```

## 🔧 Konfigurasi Database

Edit kredensial di file `product-service/index.js` dan `order-service/index.js`:

```javascript
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      // Sesuaikan
    password: '',      // Sesuaikan
    database: 'db_pasar_sayur'
});
```

## 📝 Git Commit History

| Tahap | Commit Message |
|-------|----------------|
| 1 | `Inisialisasi Project dan Setup API Gateway` |
| 2 | `Feat: Product Service dengan data dummy` |
| 3 | `Refactor: Hapus dummy data, hubungkan ke MySQL` |
| 4 | `Feat: Menambahkan Order Service` |

## 📄 License

MIT License
