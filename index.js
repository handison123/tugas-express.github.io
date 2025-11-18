const express = require('express');
const mysql = require('mysql2');
const app = express();

app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Password@123',
  database: 'rental_mobil'
});

db.connect(err => {
  if (err) {
    console.error('Gagal konek ke database:', err);
  } else {
    console.log('Terhubung ke database rental_mobil');
  }
});

app.get('/mobil', (req, res) => {
  db.query('SELECT * FROM mobil', (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

app.post('/mobil', (req, res) => {
  const { nama, tahun_keluaran, warna } = req.body;

  if (!nama || !tahun_keluaran || !warna) {
    return res.status(400).json({ message: "Semua field harus diisi!" });
  }

  db.query(
    'INSERT INTO mobil (nama, tahun_keluaran, warna) VALUES (?, ?, ?)',
    [nama, tahun_keluaran, warna],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Gagal menambahkan mobil" });
      }

      res.json({
        message: 'Data mobil berhasil ditambahkan',
        id: result.insertId
      });
    }
  );
});

app.get('/mobil/:id', (req, res) => {
  db.query('SELECT * FROM mobil WHERE id = ?', [req.params.id], (err, result) => {
    if (err) throw err;

    if (result.length === 0) {
      return res.status(404).json({ message: "Mobil tidak ditemukan" });
    }

    res.json(result[0]);
  });
});

app.put('/mobil/:id', (req, res) => {
  const { nama, tahun_keluaran, warna } = req.body;

  db.query(
    'UPDATE mobil SET nama=?, tahun_keluaran=?, warna=? WHERE id=?',
    [nama, tahun_keluaran, warna, req.params.id],
    err => {
      if (err) throw err;
      res.json({ message: 'Data mobil berhasil diperbarui' });
    }
  );
});

app.delete('/mobil/:id', (req, res) => {
  db.query('DELETE FROM mobil WHERE id = ?', [req.params.id], err => {
    if (err) throw err;
    res.json({ message: 'Data mobil berhasil dihapus' });
  });
});

app.listen(3000, () => console.log('Server berjalan di port 3000'));
