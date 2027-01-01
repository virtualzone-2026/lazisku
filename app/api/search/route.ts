// app/api/search/route.ts

// 🚀 JURUS SAKTI 1: Paksa Next.js mengabaikan optimasi statis agar lolos "npm run build"
export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { clientRead as sanityClient } from '@/lib/sanity';


export async function GET(request: Request) {
  // Proteksi runtime: Jika projectId kosong saat diakses, berikan respon aman
  if (!sanityClient.config().projectId) {
    return NextResponse.json(
      { success: false, error: 'Sanity Project ID belum terkonfigurasi di Environment Variables.' },
      { status: 500 }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const q = (searchParams.get('q') || '').trim();
    if(q.length>100)return NextResponse.json({success:false,error:'Pencarian terlalu panjang.'},{status:400});

    if (!q.trim()) {
      return NextResponse.json({ success: true, data: [] });
    }

    // ===================================================================
    // 🚀 JURUS SAKTI 2: Logika Kondisional Kategori (String vs Reference)
    // ===================================================================
    // Karena 'program' menggunakan type string biasa, sedangkan 'news' kemungkinan mereferensikan dokumen kategori,
    // kita gunakan fungsi select() atau pengondisian agar tipe datanya tidak bentrok/null.
    const query = `*[(_type == "news" || _type == "program") && defined(slug.current) && title match $keyword][0...40] {
      "id": _id,
      "type": _type,
      "slug": slug.current,
      title,
      "category": select(
        _type == "program" => category,
        _type == "news" => coalesce(category->title, category),
        null
      ),
      publishedAt,
      _createdAt
    }`;

    const keyword=(q.match(/[\p{L}\p{N}]+/gu)||[]).slice(0,8).map(word=>`*${word}*`);
    if(!keyword.length)return NextResponse.json({success:true,data:[]});
    const results = await sanityClient.fetch(query, { keyword });
    return NextResponse.json({ success: true, data: results });
  } catch {
    return NextResponse.json({ success: false, error: 'Pencarian belum tersedia.' }, { status: 503 });
  }
}