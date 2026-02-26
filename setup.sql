-- Create the database
CREATE DATABASE IF NOT EXISTS mobistore_db;

-- Create a dedicated user for Mobistore
-- Replace 'mobistore_pass' with a stronger password if desired
CREATE USER IF NOT EXISTS 'mobistore_user'@'localhost' IDENTIFIED BY 'mobistore_pass';

-- Grant all privileges on the mobistore_db database to the new user
GRANT ALL PRIVILEGES ON mobistore_db.* TO 'mobistore_user'@'localhost';

-- Apply changes
FLUSH PRIVILEGES;
