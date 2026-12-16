# Actividad 11 - API REST CRUD de alumnos (Node + Express + MySQL)

## Pasos
1. Levantar MySQL: `sudo systemctl start mysql`
2. Crear la base: `mysql -u root -p < db/escuela.sql`
3. Poner tu usuario/contraseña de MySQL en `config/conexion.js`
4. `npm install` y después `npm run dev`

## Endpoints (http://localhost:3000)
| Método | Ruta | Descripción |
|---|---|---|
| GET | /alumnos | Lista todos  |
| GET | /alumnos/:id | Un alumno |
| POST | /alumnos | Crea (obligatorios: nombre, apellido, dni, curso) |
| PUT | /alumnos/:id | Modifica los campos enviados |
| DELETE | /alumnos/:id | Elimina |

Ejemplo de body para POST:
```json
{ "nombre": "Lucia", "apellido": "Torres", "dni": "47999000", "curso": "5A", "email": "lucia@mail.com", "fecha_nac": "2008-05-10" }
```
