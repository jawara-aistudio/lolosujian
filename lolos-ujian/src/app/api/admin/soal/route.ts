import { NextRequest, NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';

export const dynamic = 'force-static';

// GET /api/admin/soal?page=1&q=search&category=TWK
export async function GET(request: NextRequest) {
  if (process.env.NEXT_EXPORT === 'true') {
    return NextResponse.json({ questions: [], total: 0 });
  }
  try {
    const admin = createAdminClient();
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const q = searchParams.get('q') || '';
    const category = searchParams.get('category') || '';
    const pageSize = 20;

    let query = admin
      .from('questions')
      .select('id, number, category, sub_category, question_text, created_at', { count: 'exact' })
      .order('number', { ascending: true })
      .range((page - 1) * pageSize, page * pageSize - 1);

    if (q) query = query.ilike('question_text', `%${q}%`);
    if (category) query = query.eq('category', category);

    const { data, count, error } = await query;
    if (error) throw error;

    return NextResponse.json({ questions: data || [], total: count || 0, page, pageSize });
  } catch (err) {
    console.error('Admin soal error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST /api/admin/soal — tambah soal baru
export async function POST(request: NextRequest) {
  try {
    const admin = createAdminClient();
    const body = await request.json();
    const { number, category, sub_category, question_text, options, general_explanation, package_id } = body;

    if (!category || !question_text || !options) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const { data, error } = await admin
      .from('questions')
      .insert({ number, category, sub_category, question_text, options, general_explanation, package_id })
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ question: data });
  } catch (err) {
    console.error('Admin soal post error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// PATCH /api/admin/soal — edit soal
export async function PATCH(request: NextRequest) {
  try {
    const admin = createAdminClient();
    const { id, ...updates } = await request.json();
    if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });

    const { error } = await admin.from('questions').update(updates).eq('id', id);
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Admin soal patch error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// DELETE /api/admin/soal
export async function DELETE(request: NextRequest) {
  try {
    const admin = createAdminClient();
    const { id } = await request.json();
    if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });

    const { error } = await admin.from('questions').delete().eq('id', id);
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Admin soal delete error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
