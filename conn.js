const mysql = require('mysql');

const conn = mysql.createConnection({
        host:"localhost",
        user:"root",
        pass: "",
        database:"org"
});

conn.connect((err)=>{
    if(err) throw err
    console.log("Database Connected");
});

module.exports = conn;
