import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const envPath = path.resolve(__dirname, '../.env.local');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf-8');
  envContent.split('\n').forEach(line => {
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
    if (match) {
      process.env[match[1]] = match[2].trim().replace(/^['"]|['"]$/g, '');
    }
  });
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) {
  console.log('Credentials missing');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function check() {
  const { count, error } = await supabase
    .from('questions')
    .select('*', { count: 'exact', head: true })
    .eq('package_id', 'tryout-akbar-01');

  if (error) {
    console.error('Error fetching count:', error);
    return;
  }

  const { data: twk } = await supabase.from('questions').select('id').eq('package_id', 'tryout-akbar-01').eq('subtest', 'TWK');
  const { data: tiu } = await supabase.from('questions').select('id').eq('package_id', 'tryout-akbar-01').eq('subtest', 'TIU');
  const { data: tkp } = await supabase.from('questions').select('id').eq('package_id', 'tryout-akbar-01').eq('subtest', 'TKP');

  const { data: samples } = await supabase
    .from('questions')
    .select('question_number, subtest, topic, question_text, correct_answer')
    .eq('package_id', 'tryout-akbar-01')
    .in('question_number', [1, 31, 66, 110])
    .order('question_number');

  console.log(JSON.stringify({
    packageId: 'tryout-akbar-01',
    totalCount: count,
    twkCount: twk ? twk.length : 0,
    tiuCount: tiu ? tiu.length : 0,
    tkpCount: tkp ? tkp.length : 0,
    samples
  }, null, 2));
}

check().catch(console.error);
