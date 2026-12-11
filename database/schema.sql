SET NAMES utf8mb4;
CREATE DATABASE IF NOT EXISTS embedded_lab
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE embedded_lab;

DROP TABLE IF EXISTS components;
DROP TABLE IF EXISTS projects;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE projects (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE components (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  project_id INT UNSIGNED NULL,
  name VARCHAR(100) NOT NULL,
  allocated BOOLEAN NOT NULL DEFAULT FALSE,
  type ENUM('Sensor', 'Actuator', 'Display', 'Microcontroller') NOT NULL DEFAULT 'Sensor',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_components_user
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_components_project
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE SET NULL,
  INDEX idx_components_user (user_id)
);

INSERT INTO projects (nume) VALUES ('Obstacle Rover'), ('Smart Meter'), ('Telemetry Node');

INSERT INTO users (id, nume, email, parola_hash) VALUES
  (1, 'Ana Demo', 'ana@embeddedlab.local', '$2b$10$O.yRreToN37VcjQa3lhnCOITO8b1/4hWKemC/baTxBhAelMYfsNJm'),
  (2, 'Bogdan Demo', 'bogdan@embeddedlab.local', '$2b$10$O.yRreToN37VcjQa3lhnCOITO8b1/4hWKemC/baTxBhAelMYfsNJm');

-- Piese separate pe utilizatori (user 1 vs user 2)
INSERT INTO components (user_id, project_id, name, allocated, type) VALUES
  (1, 1, 'Ultrasonic Sensor HC-SR04', FALSE, 'Sensor'),
  (1, 1, 'OLED SSD1306', TRUE, 'Display'),
  (1, 2, 'ESP32 DevKit v1', FALSE, 'Microcontroller'),
  (2, 2, 'Servo Motor SG90', FALSE, 'Actuator'),
  (2, NULL, 'DHT22 Temperature Sensor', FALSE, 'Sensor');