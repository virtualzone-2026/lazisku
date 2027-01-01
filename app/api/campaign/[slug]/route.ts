// app/api/campaign/[slug]/route.ts
import { NextResponse } from 'next/server';
import { clientRead as client } from '@/lib/sanity';

export const dynamic = 'force-dynamic';


export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;

    // 🚀 FIXED: Menarik semua kemungkinan nama field gambar di Sanity Studio kamu
    const query = `*[(_type == "program" || _type == "campaign") && slug.current == $slug][0] {
      title,
      description,
      "mainImageUrl": mainImage.asset->url,
      "imageUrl": image.asset->url,
      "thumbnailUrl": thumbnail.asset->url,
      "bannerUrl": banner.asset->url
    }`;

    const data = await client.fetch(query, { slug });

    if (!data) {
      return NextResponse.json({ success: false, message: 'Campaign tidak ditemukan' }, { status: 404 });
    }

    // 🚀 MASTER LOGIC: Pilih gambar mana pun yang tersedia dari database Sanity kamu
    const finalImageUrl = data.mainImageUrl || data.imageUrl || data.thumbnailUrl || data.bannerUrl || null;

    return NextResponse.json({ 
      success: true, 
      data: {
        title: data.title,
        description: data.description,
        imageUrl: finalImageUrl // Mengembalikan string URL gambar murni yang valid
      }
    });
  } catch {
    return NextResponse.json({ success: false, error: 'Data program belum dapat dimuat.' }, { status: 503 });
  }
}