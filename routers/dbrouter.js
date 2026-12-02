const express = require('express');
const router = express.Router();
const siswacontroler = require('../controlers/dbcontroler.js');

router.post('/', siswacontroler.addSiswa);
router.get('/', siswacontroler.getSemuaSiswa);
router.get('/:kode_siswa', siswacontroler.getSiswaById);
router.put('/:kode_siswa',siswacontroler.updatesiswa);
router.delete('/:kode_siswa', siswacontroler.deletesiswa);


module.exports=router