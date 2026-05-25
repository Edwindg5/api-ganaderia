-- ==============================================
-- Script SQL para crear la base de datos
-- Ganadería API
-- ==============================================

-- Crear la base de datos si no existe
CREATE DATABASE IF NOT EXISTS ganaderia_db;

-- Usar la base de datos
USE ganaderia_db;

-- ==============================================
-- TABLA: usuarios
-- Almacena la información de los usuarios registrados
-- ==============================================
CREATE TABLE IF NOT EXISTS usuarios (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ==============================================
-- TABLA: animales
-- Almacena los animales de cada usuario
-- ==============================================
CREATE TABLE IF NOT EXISTS animales (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(100) NOT NULL,
  especie VARCHAR(100) NOT NULL,
  peso DECIMAL(8,2) NOT NULL,
  fecha_nacimiento DATE,
  vacunas TEXT,
  usuario_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- ==============================================
-- Índices para mejorar las búsquedas
-- ==============================================

-- Índice para búsquedas rápidas por email
CREATE INDEX idx_usuarios_email ON usuarios(email);

-- Índice para búsquedas rápidas de animales por usuario
CREATE INDEX idx_animales_usuario_id ON animales(usuario_id);

-- ==============================================
-- Datos de prueba (opcional)
-- Descomenta si deseas cargar datos iniciales
-- ==============================================

-- INSERT INTO usuarios (nombre, email, password) VALUES 
-- ('Edwin', 'edwin@gmail.com', '$2b$10$...');  -- Password encriptado con bcrypt

-- Fin del script
