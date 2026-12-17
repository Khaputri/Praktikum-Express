const express = require("express");
const app = express();
const PORT = 3000;

// Middleware logger buatan sendiri
app.use(function (req, res, next) {
  console.log(req.method + " " + req.url);
  next();
});

app.use(express.json());

// Data awal (disimpan di memori, hilang saat server dimatikan)
const mahasiswa = [
  { nim: "2301001", nama: "Sari Wulandari", prodi: "Sains Data" },
  { nim: "2301002", nama: "Budi Santoso", prodi: "Sains Data" },
  { nim: "2302001", nama: "Dewi Lestari", prodi: "Informatika" },
  { nim: "2302002", nama: "Andi Pratama", prodi: "Sistem Informasi" },
];

// GET semua data (+ tantangan: filter prodi)
app.get("/api/mahasiswa", function (req, res) {
  const prodi = req.query.prodi;
  if (prodi) {
    const hasil = mahasiswa.filter(function (m) {
      return m.prodi.toLowerCase() === prodi.toLowerCase();
    });
    return res.json(hasil);
  }
  res.json(mahasiswa);
});

// GET satu data berdasarkan NIM
app.get("/api/mahasiswa/:nim", function (req, res) {
  const data = mahasiswa.find(function (m) {
    return m.nim === req.params.nim;
  });
  if (!data) {
    return res.status(404).json({ error: "Mahasiswa dengan NIM tersebut tidak ditemukan" });
  }
  res.json(data);
});

// POST tambah data
app.post("/api/mahasiswa", function (req, res) {
  const body = req.body || {};
  const nim = body.nim;
  const nama = body.nama;
  const prodi = body.prodi || "Sains Data";

  if (!nim || !nama) {
    return res.status(400).json({ error: "Field 'nim' dan 'nama' wajib diisi" });
  }

  // Tantangan: tolak NIM duplikat
  const sudahAda = mahasiswa.some(function (m) {
    return m.nim === String(nim);
  });
  if (sudahAda) {
    return res.status(409).json({ error: "NIM sudah terdaftar" });
  }

  const baru = { nim: String(nim), nama: nama, prodi: prodi };
  mahasiswa.push(baru);
  res.status(201).json(baru);
});

app.listen(PORT, function () {
  console.log("Server berjalan di http://localhost:" + PORT);
});