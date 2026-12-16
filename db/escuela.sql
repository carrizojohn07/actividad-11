-- Base de datos propia: escuela
-- Compatible con MySQL 8 / MariaDB / phpMyAdmin

DROP DATABASE IF EXISTS escuela;

CREATE DATABASE escuela
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_general_ci;

USE escuela;

CREATE TABLE alumnos (
  id_alumno   INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nombre      VARCHAR(60)  NOT NULL,
  apellido    VARCHAR(60)  NOT NULL,
  dni         VARCHAR(15)  NOT NULL,
  email       VARCHAR(120) NULL,
  curso       VARCHAR(10)  NOT NULL,
  fecha_nac   DATE         NULL,
  creado_en   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_alumno),
  UNIQUE KEY uq_alumnos_dni (dni)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO alumnos (nombre, apellido, dni, email, curso, fecha_nac) VALUES
('Sofia',   'Ramirez',  '47111222', 'sofia.ramirez@mail.com',  '5A', '2008-03-14'),
('Tomas',   'Acosta',   '46333444', 'tomas.acosta@mail.com',   '5B', '2008-07-02'),
('Valentina','Medina',  '48555666', NULL,                      '4A', '2009-11-25'),
('Bruno',   'Sosa',     '47777888', 'bruno.sosa@mail.com',     '6A', '2007-01-30');
