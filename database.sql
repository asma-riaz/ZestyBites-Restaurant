CREATE DATABASE IF NOT EXISTS zestybites
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE zestybites;

CREATE TABLE IF NOT EXISTS reservations (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(120)          NOT NULL,
    age         VARCHAR(10)           DEFAULT NULL,
    email       VARCHAR(180)          NOT NULL,
    phone       VARCHAR(30)           DEFAULT NULL,
    gender      ENUM('Male','Female') NOT NULL,
    guests      VARCHAR(50)           DEFAULT NULL,
    occasion    VARCHAR(80)           DEFAULT NULL,
    prefs       VARCHAR(255)          DEFAULT NULL COMMENT 'Comma-separated dietary preferences',
    msg         TEXT                  DEFAULT NULL,
    created_at  DATETIME              NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email   (email),
    INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO reservations (name, age, email, phone, gender, guests, occasion, prefs, msg, created_at) VALUES
('Ayesha Siddiqui', '26', 'ayesha@gmail.com',       '+92 300 1234567', 'Female', '3 — 4 guests',        'Birthday',       'Extra Spicy, No Restrictions', 'Please arrange a birthday cake surprise!',                    '2026-06-20 22:30:00'),
('Hamza Malik',     '31', 'hamza.malik@outlook.com', NULL,              'Male',   '1 — 2 guests',        'Casual Dinner',  'No Restrictions',              NULL,                                                         '2026-06-21 19:15:00'),
('Sana Tariq',      '28', 'sana.t@live.com',         '+92 321 9876543', 'Female', '5 — 8 guests',        'Anniversary',    'Vegetarian, Gluten-Free',      'We have a gluten allergy in the group, please ensure all dishes are safe.', '2026-06-22 13:00:00'),
('Bilal Ahmed',     '45', 'bilal.ahmed@corp.pk',     '+92 333 5556677', 'Male',   '9 — 15 guests',       'Business Lunch', 'No Restrictions',              'Corporate team lunch, please arrange a private section if possible.',        '2026-06-23 12:00:00'),
('Fatima Zahra',    '23', 'fatima.z@yahoo.com',      NULL,              'Female', 'Private Event (16+)', 'Wedding / Event','Vegetarian, Extra Spicy',      'Bridal shower for 20 people, need full menu.',                '2026-06-24 15:45:00'),
('Usman Khan',      '35', 'usman.k@hotmail.com',     '+92 312 4447788', 'Male',   '1 — 2 guests',        'Casual Dinner',  'Extra Spicy',                  NULL,                                                         '2026-06-25 20:20:00'),
('Zara Hussain',    '29', 'zara.h@gmail.com',        '+92 345 0001122', 'Female', '3 — 4 guests',        'Birthday',       'Gluten-Free, No Restrictions', 'One guest has a severe gluten intolerance.',                  '2026-06-26 18:00:00'),
('Ali Raza',        '40', 'ali.raza@pk.com',         NULL,              'Male',   '5 — 8 guests',        'Anniversary',    'No Restrictions',              '25th wedding anniversary, please have flowers on the table.', '2026-06-26 19:30:00');

-- SELECT * FROM reservations ORDER BY created_at DESC;
