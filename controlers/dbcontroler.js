const db=require ('../db.js');

exports.addSiswa=(req,res)=>{
    const {nama,alamatsiswa,tgllahirsiswa,jurusansiswa}= req.body;
   
    db.query(
        'insert into datasiswa(nama,alamatsiswa,tgllahirsiswa,jurusansiswa)values(?,?,?,?)',
        [nama,alamatsiswa,tgllahirsiswa,jurusansiswa],
        
        (err,result) =>{
            if (err) return res.status(400).json({error:err.message});
            res.json({message: 'Siswa berhasil ditambahkan', id: result.insertId});
        }
    )
}

exports.getSemuaSiswa = (req,res)=>{
    db.query(
        'select * from datasiswa',
        (err,result) =>{
            if (err) return res.status(400).json({error:err.message});
            res.json(result);
        }
    )
}

exports.getSiswaById = (req,res)=>{
    const {kode_siswa} = req.params
    db.query(
        'select * from datasiswa where kode_siswa=?', [kode_siswa],
                (err,result) =>{
            if (err) return res.status(400).json({error:err.message});
            if (result.length === 0) return res. status(404).json({message: 'siswa tidak ditemukan'});
            res.json(result[0])
        }
    );
};

exports.updatesiswa = (req, res) => {
  const { kode_siswa } = req.params;
  const { nama, alamatsiswa,tgllahirsiswa,jurusansiswa } = req.body;

    db.query(
        'UPDATE datasiswa SET nama=?, alamatsiswa=?, tgllahirsiswa=?, jurusansiswa=? WHERE kode_siswa=?',
    [nama, alamatsiswa, tgllahirsiswa, jurusansiswa, kode_siswa],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'siswa berhasil diupdate' });
    }
  );
};


exports.deletesiswa = (req, res) => {
    const {kode_siswa}=req.params
    
    db.query(
        'delete from datasiswa where kode_siswa=?',
        [kode_siswa],
        (err,result)=>{
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'siswa berhasil dihapus' });
 
        }
    )
}