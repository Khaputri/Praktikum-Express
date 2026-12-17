
const bagianTamu = document.querySelector("#bagian-tamu");
const bagianMasuk = document.querySelector("#bagian-masuk");
const statusEl = document.querySelector("#status");

// ---------- Pesan di halaman ----------
function tampilStatus(teks, sukses) {
  statusEl.textContent = teks;
  statusEl.className = "status " + (sukses ? "sukses" : "gagal");
}

function bersihkanGalat() {
  document.querySelectorAll(".galat").forEach(function (el) {
    el.textContent = "";
  });
}

function tampilGalat(prefiks, detail) {
  for (const field in detail) {
    const el = document.querySelector("#galat-" + prefiks + "-" + field);
    if (el) el.textContent = detail[field];
  }
}

// ---------- Satu fungsi untuk semua request ke API ----------
async function kirim(url, method, data) {
  const opsi = { method: method, headers: {} };
  if (data) {
    opsi.headers["Content-Type"] = "application/json";
    opsi.body = JSON.stringify(data);
  }
  let res;
  try {
    res = await fetch(url, opsi);
  } catch (err) {
    return { ok: false, status: 0, isi: { error: "Server tidak dapat dihubungi" } };
  }
  const isi = res.status === 204 ? null : await res.json();
  return { ok: res.ok, status: res.status, isi: isi };
}

// ---------- Tampilan menyesuaikan status login ----------
function tampilkanSesuaiLogin(pengguna) {
  if (pengguna) {
    document.querySelector("#nama-pengguna").textContent = pengguna.username;
    bagianTamu.hidden = true;
    bagianMasuk.hidden = false;
  } else {
    bagianTamu.hidden = false;
    bagianMasuk.hidden = true;
  }
}

async function periksaLogin() {
  const hasil = await kirim("/api/saya", "GET");
  if (hasil.status === 0) tampilStatus(hasil.isi.error, false);
  tampilkanSesuaiLogin(hasil.ok ? hasil.isi : null);
}

// ---------- Daftar ----------
const formDaftar = document.querySelector("#form-daftar");
formDaftar.addEventListener("submit", async function (event) {
  event.preventDefault();
  bersihkanGalat();
  const hasil = await kirim("/api/register", "POST", {
    username: document.querySelector("#daftar-username").value,
    password: document.querySelector("#daftar-password").value,
  });
  if (hasil.ok) {
    tampilStatus("Pendaftaran berhasil. Silakan masuk.", true);
    formDaftar.reset();
  } else {
    tampilStatus(hasil.isi.error, false);
    if (hasil.isi.detail) tampilGalat("daftar", hasil.isi.detail);
  }
});

// ---------- Masuk ----------
const formMasuk = document.querySelector("#form-masuk");
formMasuk.addEventListener("submit", async function (event) {
  event.preventDefault();
  bersihkanGalat();
  const hasil = await kirim("/api/login", "POST", {
    username: document.querySelector("#masuk-username").value,
    password: document.querySelector("#masuk-password").value,
  });
  if (hasil.ok) {
    tampilStatus("Berhasil masuk", true);
    formMasuk.reset();
    tampilkanSesuaiLogin(hasil.isi);
  } else {
    tampilStatus(hasil.isi.error, false);
  }
});

// ---------- Keluar ----------
document.querySelector("#btn-keluar").addEventListener("click", async function () {
  const hasil = await kirim("/api/logout", "POST");
  if (hasil.ok) {
    tampilStatus("Berhasil keluar", true);
    tampilkanSesuaiLogin(null);
  } else {
    tampilStatus(hasil.isi.error, false);
  }
});

periksaLogin();
