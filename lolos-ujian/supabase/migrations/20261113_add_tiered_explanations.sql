-- ====================================================================
-- MIGRASI: DUKUNGAN 3 VERSI PEMBAHASAN ADAPTIF & GAMBAR
-- ====================================================================

ALTER TABLE public.questions 
ADD COLUMN IF NOT EXISTS explanation_basic TEXT,
ADD COLUMN IF NOT EXISTS explanation_medium TEXT,
ADD COLUMN IF NOT EXISTS explanation_advanced TEXT,
ADD COLUMN IF NOT EXISTS image_url TEXT,
ADD COLUMN IF NOT EXISTS explanation_image_url TEXT;

COMMENT ON COLUMN public.questions.explanation_basic IS 'Pembahasan Level Pemula (Fondasi dari nol untuk nilai rendah)';
COMMENT ON COLUMN public.questions.explanation_medium IS 'Pembahasan Level Menengah (Analisis kesalahan & eliminasi opsi)';
COMMENT ON COLUMN public.questions.explanation_advanced IS 'Pembahasan Level Mahir (Trik kilat < 20 detik & pola pikir master)';
