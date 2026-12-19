
const { pool } = require('../config/database');

const Pemesanan = {

    // =========================
    // RIWAYAT PEMESANAN
    // =========================
    async findAll(idUser) {
        const result = await pool.query(
            `SELECT
                p.id_pemesanan,
                p.kode_pemesanan,
                p.id_user,
                p.id_jadwal,
                j.tanggal,
                j.jam_mulai,
                j.jam_selesai,
                p.status,
                p.total_harga,
                p.catatan,
                p.created_at,
                p.updated_at
             FROM pemesanan p
             JOIN jadwal j
                ON p.id_jadwal = j.id_jadwal
             WHERE p.id_user = $1
             ORDER BY p.created_at DESC`,
            [idUser]
        );

        return result.rows;
    },

    // =========================
    // DETAIL BERDASARKAN UUID
    // =========================
    async findById(idUser, idPemesanan) {
        const result = await pool.query(
            `SELECT
                p.id_pemesanan,
                p.kode_pemesanan,
                p.id_user,
                p.id_jadwal,
                j.tanggal,
                j.jam_mulai,
                j.jam_selesai,
                p.status,
                p.total_harga,
                p.catatan,
                p.created_at,
                p.updated_at
             FROM pemesanan p
             JOIN jadwal j
                ON p.id_jadwal = j.id_jadwal
             WHERE p.id_pemesanan = $1
             AND p.id_user = $2`,
            [idPemesanan, idUser]
        );

        return result.rows[0];
    },

    // =========================
    // DETAIL BERDASARKAN KODE
    // =========================
    async findByKode(idUser, kode) {
        const result = await pool.query(
            `SELECT
                p.id_pemesanan,
                p.kode_pemesanan,
                p.id_user,
                p.id_jadwal,
                j.tanggal,
                j.jam_mulai,
                j.jam_selesai,
                p.status,
                p.total_harga,
                p.catatan,
                p.created_at,
                p.updated_at
             FROM pemesanan p
             JOIN jadwal j
                ON p.id_jadwal = j.id_jadwal
             WHERE p.kode_pemesanan = $1
             AND p.id_user = $2`,
            [kode, idUser]
        );

        return result.rows[0];
    }
};

module.exports = Pemesanan;
