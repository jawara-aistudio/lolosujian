import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';

export const dynamic = 'force-static';

// GET /api/admin/stats — dashboard statistics
export async function GET(request: NextRequest) {
  if (process.env.NEXT_EXPORT === 'true') {
    return NextResponse.json({ totalUsers: 0, totalAttempts: 0, avgScore: 0, tiers: {}, recentActivity: [] });
  }
  try {
    const admin = createAdminClient();

    const [
      { count: totalUsers },
      { count: totalAttempts },
      { data: recentAttempts },
      { data: tierCounts },
    ] = await Promise.all([
      admin.from('profiles').select('*', { count: 'exact', head: true }),
      admin.from('exam_attempts').select('*', { count: 'exact', head: true }),
      admin.from('exam_attempts')
        .select('total_score, created_at')
        .order('created_at', { ascending: false })
        .limit(7),
      admin.from('profiles')
        .select('subscription_tier')
        .not('subscription_tier', 'is', null),
    ]);

    // Count tiers
    const tierMap: Record<string, number> = { free: 0, pro_cpns: 0, vip_all: 0 };
    (tierCounts || []).forEach((p: { subscription_tier: string }) => {
      const t = p.subscription_tier || 'free';
      tierMap[t] = (tierMap[t] || 0) + 1;
    });

    // Avg score
    const avgScore = recentAttempts && recentAttempts.length > 0
      ? Math.round(recentAttempts.reduce((s: number, a: { total_score: number }) => s + (a.total_score || 0), 0) / recentAttempts.length)
      : 0;

    return NextResponse.json({
      totalUsers: totalUsers ?? 0,
      totalAttempts: totalAttempts ?? 0,
      avgScore,
      tiers: tierMap,
      recentActivity: recentAttempts || [],
    });
  } catch (err) {
    console.error('Admin stats error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
