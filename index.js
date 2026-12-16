import express from 'express';
import pool from './config/conexion.js';

const app = express();
const port = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('API REST de alumnos con MySQL');
});

// Listar todos los alumnos
app.get('/alumnos', async (req, res) => {
    const sql = 'SELECT * FROM alumnos ORDER BY apellido, nombre';
    try {
        const [filas] = await pool.query(sql);
        res.json(filas);
    } catch (error) {
        console.error('error al listar:', error);
        res.status(500).send('error, no se pudo realizar la consulta');
    }
});

// Buscar un alumno por id
app.get('/alumnos/:id', async (req, res) => {
    const id = req.params.id;
    const sql = 'SELECT * FROM alumnos WHERE id_alumno = ?';
    try {
        const [filas] = await pool.query(sql, [id]);
        if (filas.length === 0) {
            return res.status(404).send('alumno no encontrado');
        }
        res.json(filas[0]);
    } catch (error) {
        console.error('error al buscar:', error);
        res.status(500).send('error, no se pudo realizar la consulta');
    }
});

// Crear un alumno
app.post('/alumnos', async (req, res) => {
    const alumno = req.body;
    const sql = 'INSERT INTO alumnos SET ?';
    try {
        const [resultado] = await pool.query(sql, [alumno]);
        res.status(201).send(`alumno creado con id ${resultado.insertId}`);
    } catch (error) {
        console.error('error al crear:', error);
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).send('ya existe un alumno con ese dni');
        }
        res.status(500).send('error, no se pudo crear el alumno');
    }
});

// Modificar un alumno
app.put('/alumnos/:id', async (req, res) => {
    const id = req.params.id;
    const alumno = req.body;
    const sql = 'UPDATE alumnos SET ? WHERE id_alumno = ?';
    try {
        const [resultado] = await pool.query(sql, [alumno, id]);
        if (resultado.affectedRows === 0) {
            return res.status(404).send('alumno no encontrado');
        }
        res.send('alumno modificado');
    } catch (error) {
        console.error('error al modificar:', error);
        res.status(500).send('error, no se pudo modificar el alumno');
    }
});

// Eliminar un alumno
app.delete('/alumnos/:id', async (req, res) => {
    const id = req.params.id;
    const sql = 'DELETE FROM alumnos WHERE id_alumno = ?';
    try {
        const [resultado] = await pool.query(sql, [id]);
        if (resultado.affectedRows === 0) {
            return res.status(404).send('alumno no encontrado');
        }
        res.status(204).send();
    } catch (error) {
        console.error('error al eliminar:', error);
        res.status(500).send('error, no se pudo eliminar el alumno');
    }
});

app.use((req, res) => {
    res.status(404).send('la pagina no existe');
});

app.listen(port, () => {
    console.log(`servidor escuchando en http://localhost:${port}`);
});
