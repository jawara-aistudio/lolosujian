import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';

export const dynamic = 'force-static';

export async function GET(request: NextRequest) {
  if (process.env.NEXT_EXPORT === 'true') {
    return NextResponse.json({ results: [], total: 0 });
  }
  try {
    const admin = createAdminClient();
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const pageSize = 20;

    const { data, count, error } = await admin
      .from('exam_attempts')
      .select(`
        id, total_score, twk_score, tiu_score, tkp_score,
        is_passed_all, is_passed_twk, is_passed_tiu, is_passed_tkp,
        created_at, package_id,
        profiles:user_id ( full_name, email )
      `, { count: 'exact' })
      .order('created_at', { ascending: false })
      .range((page - 1) * pageSize, page * pageSize - 1);

    if (error) throw error;
    return NextResponse.json({ results: data || [], total: count || 0, page, pageSize });
  } catch (err) {
    console.error('Admin hasil error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
