-- ====================================================================
-- SKEMA DATABASE SUPABASE: LOLOS UJIAN (MULTI-PLATFORM & FREEMIUM)
-- ====================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. TABEL PROFIL PENGGUNA (Otomatis sinkron dengan Supabase Auth)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT,
    avatar_url TEXT,
    phone_number TEXT,
    target_formation TEXT DEFAULT 'Kemenkumham - Penjaga Tahanan',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. TABEL SUBSCRIPTION & TIERING FREEMIUM
CREATE TABLE IF NOT EXISTS public.subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    tier TEXT NOT NULL DEFAULT 'free' CHECK (tier IN ('free', 'pro_cpns', 'vip_all')),
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'expired', 'cancelled')),
    payment_channel TEXT DEFAULT 'free', -- 'midtrans', 'google_play', 'apple_iap', 'free'
    payment_ref TEXT,
    expires_at TIMESTAMPTZ, -- NULL = Lifetime / Active indefinitely
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. TABEL MODUL UJIAN (CPNS, UTBK, BUMN, STAN)
CREATE TABLE IF NOT EXISTS public.exam_modules (
    id TEXT PRIMARY KEY, -- 'cpns', 'utbk', 'bumn', 'stan'
    name TEXT NOT NULL,
    description TEXT,
    scoring_engine TEXT NOT NULL DEFAULT 'bkn_skd',
    passing_grade_rules JSONB DEFAULT '{}'::jsonb,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. TABEL PAKET SIMULASI TRYOUT CAT
CREATE TABLE IF NOT EXISTS public.exam_packages (
    id TEXT PRIMARY KEY, -- 'tryout-akbar-01', 'tryout-prediksi-a'
    module_id TEXT NOT NULL REFERENCES public.exam_modules(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    subtitle TEXT,
    total_questions INT NOT NULL DEFAULT 110,
    duration_minutes INT NOT NULL DEFAULT 100,
    difficulty TEXT DEFAULT 'Standar BKN',
    required_tier TEXT NOT NULL DEFAULT 'free' CHECK (required_tier IN ('free', 'pro', 'vip')),
    total_participants INT DEFAULT 0,
    passing_rate TEXT DEFAULT '25%',
    is_published BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. TABEL BANK SOAL CAT
CREATE TABLE IF NOT EXISTS public.questions (
    id BIGSERIAL PRIMARY KEY,
    package_id TEXT NOT NULL REFERENCES public.exam_packages(id) ON DELETE CASCADE,
    question_number INT NOT NULL,
    subtest TEXT NOT NULL CHECK (subtest IN ('TWK', 'TIU', 'TKP')),
    topic TEXT NOT NULL,
    question_text TEXT NOT NULL,
    image_url TEXT, -- Opsional: URL gambar stimulus
    options JSONB NOT NULL, -- Array: [{ key: 'A', text: '...', score: 5, imageUrl?: '...' }]
    correct_answer TEXT NOT NULL,
    explanation TEXT NOT NULL, -- Menyimpan JSON 3 versi pembahasan { basic, medium, advanced } atau teks umum
    explanation_basic TEXT, -- Versi 1: Fondasi Pemula (Nilai Rendah)
    explanation_medium TEXT, -- Versi 2: Standar Menengah (Nilai Sedang)
    explanation_advanced TEXT, -- Versi 3: Shortcut Master (Nilai Tinggi)
    explanation_image_url TEXT, -- Opsional: gambar pembahasan
    tips TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. TABEL MATERI & RINGKASAN TEORI
CREATE TABLE IF NOT EXISTS public.materials (
    id TEXT PRIMARY KEY,
    module_id TEXT NOT NULL REFERENCES public.exam_modules(id) ON DELETE CASCADE,
    category TEXT NOT NULL CHECK (category IN ('TWK', 'TIU', 'TKP')),
    title TEXT NOT NULL,
    summary TEXT,
    content_markdown TEXT NOT NULL,
    read_time_minutes INT DEFAULT 5,
    required_tier TEXT NOT NULL DEFAULT 'free' CHECK (required_tier IN ('free', 'pro', 'vip')),
    tags TEXT[] DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. TABEL RIWAYAT UJIAN & ANALISIS SKOR PESERTA
CREATE TABLE IF NOT EXISTS public.exam_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    package_id TEXT NOT NULL REFERENCES public.exam_packages(id) ON DELETE CASCADE,
    twk_score INT NOT NULL DEFAULT 0,
    tiu_score INT NOT NULL DEFAULT 0,
    tkp_score INT NOT NULL DEFAULT 0,
    total_score INT NOT NULL DEFAULT 0,
    is_passed_twk BOOLEAN DEFAULT FALSE,
    is_passed_tiu BOOLEAN DEFAULT FALSE,
    is_passed_tkp BOOLEAN DEFAULT FALSE,
    is_passed_all BOOLEAN DEFAULT FALSE,
    answers JSONB DEFAULT '{}'::jsonb,
    time_spent_per_question JSONB DEFAULT '{}'::jsonb, -- Untuk AI Time-Diagnostic Heatmap
    remaining_seconds INT DEFAULT 0,
    completed_at TIMESTAMPTZ DEFAULT NOW()
);

-- ====================================================================
-- TRIGGERS: OTOMATIS BUAT PROFIL & FREE SUBSCRIPTION KETIKA USER DAFTAR
-- ====================================================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    -- 1. Buat Profil Pengguna
    INSERT INTO public.profiles (id, full_name, avatar_url)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
        NEW.raw_user_meta_data->>'avatar_url'
    );

    -- 2. Buat Langganan Default: Free Tier
    INSERT INTO public.subscriptions (user_id, tier, status)
    VALUES (NEW.id, 'free', 'active');

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Pasang Trigger ke tabel auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ====================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_attempts ENABLE ROW LEVEL SECURITY;

-- Policy Profiles: Pengguna bisa membaca & mengedit profilnya sendiri
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Policy Subscriptions: Pengguna bisa melihat status langganannya
CREATE POLICY "Users can view own subscription" ON public.subscriptions FOR SELECT USING (auth.uid() = user_id);

-- Policy Konten Publik: Siapapun (termasuk anonim) bisa melihat modul & paket yang dipublish
CREATE POLICY "Public read exam modules" ON public.exam_modules FOR SELECT USING (is_active = true);
CREATE POLICY "Public read exam packages" ON public.exam_packages FOR SELECT USING (is_published = true);
CREATE POLICY "Public read questions" ON public.questions FOR SELECT USING (true);
CREATE POLICY "Public read materials" ON public.materials FOR SELECT USING (true);

-- Policy Attempts: Pengguna hanya bisa melihat & memasukkan riwayat ujian miliknya sendiri
CREATE POLICY "Users can view own attempts" ON public.exam_attempts FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own attempts" ON public.exam_attempts FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Leaderboard Publik: Mengizinkan query ranking global
CREATE POLICY "Public leaderboard view" ON public.exam_attempts FOR SELECT USING (true);
