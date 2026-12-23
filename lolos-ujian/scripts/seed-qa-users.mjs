import { createClient } from '@supabase/supabase-js';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const envLocalPath = resolve(__dirname, '../.env.local');
if (fs.existsSync(envLocalPath)) {
  if (typeof process.loadEnvFile === 'function') {
    process.loadEnvFile(envLocalPath);
  }
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error('❌ Supabase credentials belum lengkap di .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const QA_USERS = [
  {
    email: 'qa.free@lolosujian.com',
    password: 'LolosUjian2026!',
    user_metadata: {
      full_name: 'Ahmad Jamaluddin (QA Free)',
      target_formation: 'Kemenkumham - Penjaga Tahanan',
      participant_number: '2400010091',
    },
    tier: 'free',
  },
  {
    email: 'qa.pro@lolosujian.com',
    password: 'LolosUjian2026!',
    user_metadata: {
      full_name: 'Citra Lestari, S.Kom (QA Pro)',
      target_formation: 'Kementerian Keuangan - Analis Kebijakan',
      participant_number: '2400010888',
    },
    tier: 'pro_cpns',
  },
  {
    email: 'admin@lolosujian.com',
    password: 'AdminLolos2026!',
    user_metadata: {
      full_name: 'Administrator QA & QC',
      target_formation: 'BKN Pusat - Analis SDM Aparatur',
      participant_number: '9900010001',
    },
    tier: 'vip_all',
  },
];

async function seedQaUsers() {
  console.log('🚀 Memulai pendaftaran akun QA & QC ke Supabase Auth...');

  for (const u of QA_USERS) {
    try {
      // 1. Create or verify user in auth.users
      const { data, error } = await supabase.auth.admin.createUser({
        email: u.email,
        password: u.password,
        email_confirm: true,
        user_metadata: u.user_metadata,
      });

      if (error) {
        if (error.message.includes('already registered')) {
          console.log(`ℹ️ User ${u.email} sudah terdaftar di Supabase.`);
        } else {
          console.warn(`⚠️ Gagal buat user ${u.email}:`, error.message);
        }
      } else {
        console.log(`✅ Berhasil membuat akun QA: ${u.email}`);
      }

      // 2. Upsert profile if profiles table exists
      if (data?.user) {
        try {
          await supabase.from('profiles').upsert({
            id: data.user.id,
            full_name: u.user_metadata.full_name,
            target_formation: u.user_metadata.target_formation,
            tier: u.tier,
            updated_at: new Date().toISOString(),
          });
        } catch {
          // Table might not exist or schema differs
        }
      }
    } catch (err) {
      console.warn(`Error seeding ${u.email}:`, err.message);
    }
  }

  console.log('\n🎉 Selesai! Akun contoh untuk QC & QA siap digunakan.');
}

seedQaUsers();
