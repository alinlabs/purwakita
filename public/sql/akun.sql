-- =========================================================================
-- TABEL: AKUN
-- =========================================================================

DROP TABLE IF EXISTS akun;
CREATE TABLE akun (
  id VARCHAR(50) PRIMARY KEY,
  nama_lengkap VARCHAR(255),
  jenis_kelamin VARCHAR(20) CHECK(jenis_kelamin IN ('Laki-laki', 'Perempuan')),
  tanggal_lahir DATE,
  tempat_lahir VARCHAR(100),
  foto VARCHAR(255),
  username VARCHAR(100),
  email VARCHAR(255),
  nomor_telepon VARCHAR(20),
  password VARCHAR(255),
  jalan VARCHAR(255),
  rt VARCHAR(10),
  rw VARCHAR(10),
  desa VARCHAR(100),
  kecamatan VARCHAR(100),
  kota VARCHAR(100),
  provinsi VARCHAR(100),
  kode_pos VARCHAR(20),
  negara VARCHAR(100),
  dibuat_pada TIMESTAMP,
  diperbarui_pada TIMESTAMP
);

-- =========================================================================
-- SEED: AKUN
-- =========================================================================

DELETE FROM akun;

INSERT INTO akun ("id", "nama_lengkap", "jenis_kelamin", "tanggal_lahir", "tempat_lahir", "foto", "username", "email", "nomor_telepon", "password", "jalan", "rt", "rw", "desa", "kecamatan", "kota", "provinsi", "kode_pos", "negara", "dibuat_pada", "diperbarui_pada")
VALUES ('AKN-0001', 'Budi Santoso', 'Laki-laki', '1990-01-01', 'Purwakarta', 'https://randomuser.me/api/portraits/men/32.jpg', 'user_akn-0001', 'user_akn-0001@example.com', '081234567890', 'hashedpassword123', 'Jl. Veteran No. 1', '001', '002', 'Purwakarta', 'Purwakarta', 'Purwakarta', 'Jawa Barat', '41115', 'Indonesia', '2026-04-20 00:00:00', '2026-04-20 00:00:00');

INSERT INTO akun ("id", "nama_lengkap", "jenis_kelamin", "tanggal_lahir", "tempat_lahir", "foto", "username", "email", "nomor_telepon", "password", "jalan", "rt", "rw", "desa", "kecamatan", "kota", "provinsi", "kode_pos", "negara", "dibuat_pada", "diperbarui_pada")
VALUES ('AKN-0002', 'Siti Aminah', 'Perempuan', '1990-01-01', 'Purwakarta', 'https://randomuser.me/api/portraits/women/44.jpg', 'user_akn-0002', 'user_akn-0002@example.com', '081234567891', 'hashedpassword123', 'Jl. Veteran No. 1', '001', '002', 'Purwakarta', 'Purwakarta', 'Purwakarta', 'Jawa Barat', '41115', 'Indonesia', '2026-04-20 00:00:00', '2026-04-20 00:00:00');

INSERT INTO akun ("id", "nama_lengkap", "jenis_kelamin", "tanggal_lahir", "tempat_lahir", "foto", "username", "email", "nomor_telepon", "password", "jalan", "rt", "rw", "desa", "kecamatan", "kota", "provinsi", "kode_pos", "negara", "dibuat_pada", "diperbarui_pada")
VALUES ('AKN-0003', 'Ahmad Dani', 'Laki-laki', '1990-01-01', 'Purwakarta', 'https://randomuser.me/api/portraits/men/85.jpg', 'user_akn-0003', 'user_akn-0003@example.com', '081234567892', 'hashedpassword123', 'Jl. Veteran No. 1', '001', '002', 'Purwakarta', 'Purwakarta', 'Purwakarta', 'Jawa Barat', '41115', 'Indonesia', '2026-04-20 00:00:00', '2026-04-20 00:00:00');

INSERT INTO akun ("id", "nama_lengkap", "jenis_kelamin", "tanggal_lahir", "tempat_lahir", "foto", "username", "email", "nomor_telepon", "password", "jalan", "rt", "rw", "desa", "kecamatan", "kota", "provinsi", "kode_pos", "negara", "dibuat_pada", "diperbarui_pada")
VALUES ('AKN-0004', 'Dewi Lestari', 'Perempuan', '1990-01-01', 'Purwakarta', 'https://randomuser.me/api/portraits/women/68.jpg', 'user_akn-0004', 'user_akn-0004@example.com', '081234567893', 'hashedpassword123', 'Jl. Veteran No. 1', '001', '002', 'Purwakarta', 'Purwakarta', 'Purwakarta', 'Jawa Barat', '41115', 'Indonesia', '2026-04-20 00:00:00', '2026-04-20 00:00:00');

INSERT INTO akun ("id", "nama_lengkap", "jenis_kelamin", "tanggal_lahir", "tempat_lahir", "foto", "username", "email", "nomor_telepon", "password", "jalan", "rt", "rw", "desa", "kecamatan", "kota", "provinsi", "kode_pos", "negara", "dibuat_pada", "diperbarui_pada")
VALUES ('AKN-0005', 'Komunitas Fotografi', 'Laki-laki', '1990-01-01', 'Purwakarta', 'https://images.unsplash.com/photo-1516815231560-8f41ec531527?q=80&w=150&auto=format&fit=crop', 'user_akn-0005', 'user_akn-0005@example.com', '081234567894', 'hashedpassword123', 'Jl. Veteran No. 1', '001', '002', 'Purwakarta', 'Purwakarta', 'Purwakarta', 'Jawa Barat', '41115', 'Indonesia', '2026-04-20 00:00:00', '2026-04-20 00:00:00');
