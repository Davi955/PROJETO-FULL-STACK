const mysql = require("mysql2/promise");

const connection = mysql.createPool ({
    host:"localhost",
    user:"root",
    password:"",
    database:"zona_esportiva"
});
module.exports = connection;