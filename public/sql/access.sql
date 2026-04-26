DROP TABLE IF EXISTS access;

CREATE TABLE access (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nama VARCHAR(150),
  email VARCHAR(150),
  username VARCHAR(150),
  password VARCHAR(150),
  hak_akses TEXT
);

INSERT INTO access (id, nama, email, username, password, hak_akses) VALUES
(1, 'Alvareza', 'halo.alvareza@gmail.com', 'owner', '123', '{}');
