CREATE DATABASE libmanager_db;
USE libmanager_db;

CREATE TABLE livros (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(200) NOT NULL,
    autor VARCHAR(100) NOT NULL,
    ano_publicado INT,
    disponivel BOOLEAN DEFAULT TRUE
);