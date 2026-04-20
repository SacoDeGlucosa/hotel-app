codigo utilizado para inicar la base de datos en MySQL Workbench:

CREATE DATABASE hotel;
USE hotel;

-- Tabla de Usuarios
CREATE TABLE IF NOT EXISTS usuarios (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100),
    fecha_nacimiento DATE,
    correo VARCHAR(100) UNIQUE NOT NULL,
    contraseña VARCHAR(255) NOT NULL,
    rol ENUM('huesped', 'recepcionista', 'administrador') DEFAULT 'huesped',
    codigo_2fa VARCHAR(6),
    verificado BOOLEAN DEFAULT FALSE
);

-- Tabla de habitaciones
CREATE TABLE IF NOT EXISTS habitaciones (
    id_habitacion INT AUTO_INCREMENT PRIMARY KEY,
    numero VARCHAR(10) NOT NULL,
    tipo VARCHAR(50) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    estado VARCHAR(20) DEFAULT 'disponible',
    descripcion TEXT
);

-- Tabla de reservas
CREATE TABLE IF NOT EXISTS reservas (
    id_reserva INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT,
    id_habitacion INT,
    fecha_inicio DATE NOT NULL,
    fecha_fin DATE NOT NULL,
    estado VARCHAR(20) DEFAULT 'confirmada',
    FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario),
    FOREIGN KEY (id_habitacion) REFERENCES habitaciones(id_habitacion)
);

-- Insertar habitaciones
INSERT INTO habitaciones (numero, tipo, precio, estado, descripcion) VALUES
(1,'estandar',120000,'libre','Habitación estándar'),
(2,'estandar',120000,'libre','Habitación estándar'),
(3,'estandar',120000,'libre','Habitación estándar'),
(4,'estandar',120000,'libre','Habitación estándar'),
(5,'estandar',120000,'libre','Habitación estándar'),
(6,'estandar',120000,'libre','Habitación estándar'),
(7,'estandar',120000,'libre','Habitación estándar'),
(8,'estandar',120000,'libre','Habitación estándar'),
(9,'estandar',120000,'libre','Habitación estándar'),
(10,'estandar',120000,'libre','Habitación estándar'),
(11,'estandar',120000,'libre','Habitación estándar'),
(12,'estandar',120000,'libre','Habitación estándar'),
(13,'suite',250000,'libre','Suite de lujo'),
(14,'suite',250000,'libre','Suite de lujo'),
(15,'suite',250000,'libre','Suite de lujo'),
(16,'suite',250000,'libre','Suite de lujo'),
(17,'suite',250000,'libre','Suite de lujo'),
(18,'suite',250000,'libre','Suite de lujo'),
(19,'familiar',180000,'libre','Habitación familiar'),
(20,'familiar',180000,'libre','Habitación familiar'),
(21,'familiar',180000,'libre','Habitación familiar'),
(22,'familiar',180000,'libre','Habitación familiar'),
(23,'familiar',180000,'libre','Habitación familiar'),
(24,'familiar',180000,'libre','Habitación familiar');

SELECT * FROM habitaciones;

