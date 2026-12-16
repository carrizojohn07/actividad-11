import mysql from 'mysql2/promise';

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '1234',
    database: 'escuela',
    dateStrings: true,
    connectionLimit: 10
});

pool.getConnection()
    .then(connection => {
        console.log('conectado a la base escuela');
        connection.release();
    })
    .catch(error => {
        console.error('error de conexion:', error.message);
    });

export default pool;
