
const express = require('express');
const router = express.Router();

const pemesananController =
    require('../controllers/pemesanan.controller');

const authMiddleware =
    require('../middlewares/auth.middleware');

const {
    pemesananValidation,
    editPemesananValidation,
    idPemesananValidation
} = require('../validations/pemesanan.validation');

// Semua route pemesanan wajib login
router.use(authMiddleware);

// =========================
// RIWAYAT PEMESANAN
// =========================
router.get(
    '/',
    pemesananController.getAll
);

// =========================
// BUAT PEMESANAN
// =========================
router.post(
    '/',
    pemesananValidation,
    pemesananController.create
);

// =========================
// DETAIL BERDASARKAN KODE
// Contoh: MKS-94C5FD864593
// =========================
router.get(
    '/kode/:kode',
    pemesananController.getByKode
);

// =========================
// DETAIL BERDASARKAN UUID
// =========================
router.get(
    '/:id',
    idPemesananValidation,
    pemesananController.getById
);

// =========================
// EDIT PEMESANAN
// =========================
router.put(
    '/:id',
    idPemesananValidation,
    editPemesananValidation,
    pemesananController.update
);

// =========================
// BATAL PEMESANAN
// =========================
router.patch(
    '/:id/batal',
    idPemesananValidation,
    pemesananController.cancel
);

module.exports = router;
