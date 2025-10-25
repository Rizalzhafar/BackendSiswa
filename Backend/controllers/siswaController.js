const { pool } = require('../config/db');

const Siswa = 'data_siswa'; 

function dbError(res, err) {
  console.error(err);
  return res
    .status(500)
    .json({ error: 'DB_ERROR', detail: err.message });
}

// GET /api/siswa
async function listSiswa(req, res) {
  try {
    const [rows] = await pool.query(
      `SELECT id, kode_siswa, nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa 
      FROM ${Siswa} ORDER BY id DESC`
    );
    res.json(rows);
  } catch (err) {
    dbError(res, err);
  }
}

// GET /api/siswa/:id
async function getSiswa(req, res) {
  try {
    const id = Number(req.params.id);
    const [rows] = await pool.query(
      `SELECT id, kode_siswa, nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa
      FROM ${Siswa} WHERE id = ?`,
      [id]
    );

    if (!rows.length) {
      return res.status(404).json({ error: 'NOT_FOUND' });
    }

    res.json(rows[0]);
  } catch (err) {
    dbError(res, err);
  }
}

// POST /api/siswa
async function createSiswa(req, res) {
  try {
    const {
      kode_siswa,
      nama_siswa,
      alamat_siswa = null,
      tgl_siswa = null,
      jurusan_siswa = null
    } = req.body;

    // validasi basic
    if (!kode_siswa || !nama_siswa) {
      return res.status(400).json({
        error: 'validasi gagal',
        message: 'kode_siswa dan nama_siswa wajib'
      });
    }

    // insert
    const [result] = await pool.query(
      `
      INSERT INTO ${Siswa}
      (kode_siswa, nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa)
      VALUES (?, ?, ?, ?, ?)
      `,
      [kode_siswa, nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa]
    );

    // ambil kembali yang barusan dibuat
    const [rows] = await pool.query(
      `SELECT id, kode_siswa, nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa
      FROM ${Siswa}
      WHERE id = ?`,
      [result.insertId]
    );

    res.status(201).json(rows[0]);
  } catch (err) {
    if (err?.code === 'error duplikasi') {
      return res.status(409).json({
        error: 'kode duplikasi',
        message: 'kode_siswa sudah terdaftar'
      });
    }
    dbError(res, err);
  }
}

// PUT /api/siswa/:id
async function updateSiswa(req, res) {
  try {
    const id = Number(req.params.id);
    const {
      kode_siswa,
      nama_siswa,
      alamat_siswa = null,
      tgl_siswa = null,
      jurusan_siswa = null
    } = req.body;

    // cek apakah data ada
    const [exist] = await pool.query(
      `SELECT id FROM ${Siswa} WHERE id = ?`,
      [id]
    );
    if (!exist.length) {
      return res.status(404).json({ error: 'NOT_FOUND' });
    }

    // update data
    const [result] = await pool.query(
      `UPDATE ${Siswa}
      SET kode_siswa = ?, nama_siswa = ?, alamat_siswa = ?, tgl_siswa = ?, jurusan_siswa = ?
      WHERE id = ?`,
      [kode_siswa, nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa, id]
    );

    if (!result.affectedRows) {
      return res.status(400).json({ error: 'NO_CHANGE' });
    }

    // ambil data setelah update
    const [rows] = await pool.query(
      `SELECT id, kode_siswa, nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa
      FROM ${Siswa}
      WHERE id = ?
      `,
      [id]
    );

    res.json(rows[0]);
  } catch (err) {
    if (err?.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        error: 'DUPLICATE_KODE',
        message: 'kode_siswa sudah terdaftar'
      });
    }
    dbError(res, err);
  }
}

// DELETE /api/siswa/:id
async function deleteSiswa(req, res) {
  try {
    const id = Number(req.params.id);

    const [result] = await pool.query(
      `DELETE FROM ${Siswa} WHERE id = ?`,
      [id]
    );

    if (!result.affectedRows) {
      return res.status(404).json({ error: 'NOT_FOUND' });
    }

    res.json({ success: true });
  } catch (err) {
    dbError(res, err);
  }
}

module.exports = {
  listSiswa,
  getSiswa,
  createSiswa,
  updateSiswa,
  deleteSiswa
};
