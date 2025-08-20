# explorer_folder

# create db , table and insert data

CREATE DATABASE db_demo;

CREATE TABLE folders (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  parent_id INT REFERENCES folders(id) ON DELETE CASCADE
);

-- Sample data
INSERT INTO folders (name, parent_id) VALUES
('Root A', NULL),
('Root B', NULL),
('Child A1', 1),
('Child A2', 1),
('Child B1', 2),
('SubChild A1-1', 3);

# install & running

- yarn install
- yarn workspace backend dev
- yarn workspace frontend dev
 
