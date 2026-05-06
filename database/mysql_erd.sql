-- PawCare AI – MySQL Relational Schema
-- Patent Project: AI-Powered Pet Care Platform
-- Author: Mohammad Shokin

CREATE DATABASE IF NOT EXISTS pawcare;
USE pawcare;

-- Users
CREATE TABLE users (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(100) NOT NULL,
    email       VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    plan        ENUM('Free','Basic','Premium') DEFAULT 'Free',
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
    last_login  DATETIME,
    INDEX idx_email (email)
);

-- Pets
CREATE TABLE pets (
    id           INT AUTO_INCREMENT PRIMARY KEY,
    owner_id     INT NOT NULL,
    name         VARCHAR(80) NOT NULL,
    species      ENUM('Dog','Cat','Bird','Rabbit','Other') NOT NULL,
    breed        VARCHAR(100),
    dob          DATE,
    weight_kg    DECIMAL(5,2),
    color        VARCHAR(60),
    microchip    VARCHAR(50) UNIQUE,
    status       ENUM('healthy','alert','critical') DEFAULT 'healthy',
    health_score TINYINT UNSIGNED DEFAULT 100,
    diet_type    VARCHAR(60),
    calories_day SMALLINT UNSIGNED,
    meals_day    TINYINT UNSIGNED DEFAULT 2,
    created_at   DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_owner (owner_id)
);

-- Health Records
CREATE TABLE health_records (
    id               INT AUTO_INCREMENT PRIMARY KEY,
    pet_id           INT NOT NULL,
    recorded_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    heart_rate_bpm   SMALLINT UNSIGNED,
    temperature_c    DECIMAL(4,1),
    weight_kg        DECIMAL(5,2),
    activity_pct     TINYINT UNSIGNED,
    respiratory_rate TINYINT UNSIGNED,
    notes            TEXT,
    recorded_by      ENUM('sensor','owner','vet') DEFAULT 'owner',
    FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE,
    INDEX idx_pet_time (pet_id, recorded_at DESC)
);

-- Vaccinations
CREATE TABLE vaccinations (
    id               INT AUTO_INCREMENT PRIMARY KEY,
    pet_id           INT NOT NULL,
    vaccine_name     VARCHAR(100) NOT NULL,
    administered_date DATE,
    next_due_date    DATE,
    administered_by  VARCHAR(100),
    batch_number     VARCHAR(60),
    status           ENUM('done','upcoming','overdue') DEFAULT 'upcoming',
    notes            TEXT,
    FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE,
    INDEX idx_pet_vaccine (pet_id),
    INDEX idx_due_date (next_due_date)
);

-- Reminders
CREATE TABLE reminders (
    id           INT AUTO_INCREMENT PRIMARY KEY,
    pet_id       INT NOT NULL,
    owner_id     INT NOT NULL,
    title        VARCHAR(200) NOT NULL,
    type         ENUM('medication','vaccine','checkup','grooming','deworming','diet') NOT NULL,
    scheduled_at DATETIME NOT NULL,
    urgency      ENUM('low','medium','high') DEFAULT 'medium',
    is_done      BOOLEAN DEFAULT FALSE,
    notes        TEXT,
    created_at   DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (pet_id)   REFERENCES pets(id)  ON DELETE CASCADE,
    FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_owner_schedule (owner_id, scheduled_at)
);

-- AI Insights
CREATE TABLE ai_insights (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    pet_id        INT NOT NULL,
    generated_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
    insight_type  ENUM('anomaly','recommendation','alert','forecast') NOT NULL,
    severity      ENUM('info','warning','danger','success') DEFAULT 'info',
    title         VARCHAR(200),
    body          TEXT,
    model_version VARCHAR(20),
    confidence    DECIMAL(4,3),
    acknowledged  BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (pet_id) REFERENCES pets(id) ON DELETE CASCADE,
    INDEX idx_pet_insights (pet_id, generated_at DESC)
);

-- Vet Appointments
CREATE TABLE appointments (
    id             INT AUTO_INCREMENT PRIMARY KEY,
    pet_id         INT NOT NULL,
    owner_id       INT NOT NULL,
    clinic_name    VARCHAR(150) NOT NULL,
    doctor_name    VARCHAR(100),
    appointment_dt DATETIME NOT NULL,
    reason         TEXT,
    status         ENUM('scheduled','completed','cancelled') DEFAULT 'scheduled',
    notes          TEXT,
    created_at     DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (pet_id)   REFERENCES pets(id)  ON DELETE CASCADE,
    FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE
);
