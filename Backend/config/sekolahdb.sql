-- schema untuk ujian / latihan
-- satu tabel utama: data_siswa

CREATE DATABASE IF NOT EXISTS sekolah;
USE sekolah;

DROP TABLE IF EXISTS data_siswa;
CREATE TABLE data_siswa (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kode_siswa VARCHAR(30) NOT NULL UNIQUE,
  nama_siswa VARCHAR(120) NOT NULL,
  alamat_siswa VARCHAR(255),
  tgl_siswa DATE,
  jurusan_siswa VARCHAR(100)
);
