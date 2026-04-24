const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "shikha", // your password
  database: "student_mgmt_simple",
});

module.exports = pool.promise();
