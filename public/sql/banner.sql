-- =========================================================================
-- TABEL: BANNER
-- =========================================================================

DROP TABLE IF EXISTS banner;
CREATE TABLE banner (
  id VARCHAR(50) PRIMARY KEY,
  gambar_desktop VARCHAR(255),
  gambar_mobile VARCHAR(255),
  judul VARCHAR(255),
  informasi TEXT,
  cta TEXT
);

INSERT INTO banner ("id", "gambar_desktop", "gambar_mobile", "judul", "informasi", "cta") VALUES ('BNR-0001', 'https://images.unsplash.com/photo-1505159940484-eb2b9f2588e2?q=80&w=1200&h=400&auto=format&fit=crop', 'https://images.unsplash.com/photo-1505159940484-eb2b9f2588e2?q=80&w=800&h=400&auto=format&fit=crop', 'Destinasi / Entitas Spesial Purwakarta', 'Data informasi belum diset', 'Data cta belum diset');
INSERT INTO banner ("id", "gambar_desktop", "gambar_mobile", "judul", "informasi", "cta") VALUES ('BNR-0002', 'https://images.unsplash.com/photo-1543083477-4f785aeafaa9?q=80&w=1200&h=400&auto=format&fit=crop', 'https://images.unsplash.com/photo-1543083477-4f785aeafaa9?q=80&w=800&h=400&auto=format&fit=crop', 'Destinasi / Entitas Spesial Purwakarta', 'Data informasi belum diset', 'Data cta belum diset');
INSERT INTO banner ("id", "gambar_desktop", "gambar_mobile", "judul", "informasi", "cta") VALUES ('BNR-0003', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1200&h=400&auto=format&fit=crop', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&h=400&auto=format&fit=crop', 'Destinasi / Entitas Spesial Purwakarta', 'Data informasi belum diset', 'Data cta belum diset');
