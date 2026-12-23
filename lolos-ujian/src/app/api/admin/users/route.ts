import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';

export const dynamic = 'force-static';

// GET /api/admin/users?page=1&q=search
export async function GET(request: NextRequest) {
  if (process.env.NEXT_EXPORT === 'true') {
    return NextResponse.json({ users: [], total: 0 });
  }
  try {
    const admin = createAdminClient();
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const q = searchParams.get('q') || '';
    const pageSize = 20;

    let query = admin
      .from('profiles')
      .select('id, full_name, email, subscription_tier, created_at, target_formation', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range((page - 1) * pageSize, page * pageSize - 1);

    if (q) {
      query = query.or(`full_name.ilike.%${q}%,email.ilike.%${q}%`);
    }

    const { data, count, error } = await query;
    if (error) throw error;

    return NextResponse.json({ users: data || [], total: count || 0, page, pageSize });
  } catch (err) {
    console.error('Admin users error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// PATCH /api/admin/users — update user tier
export async function PATCH(request: NextRequest) {
  try {
    const admin = createAdminClient();
    const { userId, tier } = await request.json();

    const validTiers = ['free', 'pro_cpns', 'vip_all'];
    if (!userId || !validTiers.includes(tier)) {
      return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
    }

    const { error } = await admin
      .from('profiles')
      .update({ subscription_tier: tier })
      .eq('id', userId);

    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Admin users patch error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
