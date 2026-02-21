-- initial migration: users table (simple)
CREATE TABLE IF NOT EXISTS users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(320) UNIQUE,
  password_hash VARCHAR(255),
  role ENUM('candidate','admin','assessor') DEFAULT 'candidate',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
