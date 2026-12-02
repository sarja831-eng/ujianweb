const mysql=require('mysql2')

const db = mysql.createConnection({
    host: 'localhost',
    user:'root',
    password:'1234',
    database:'siswa_db',
    dateStrings: true
})

db.connect((err) => {
    if(err) throw err;
    console.log('koneksi database berhasil!!!');
})

module.exports=db