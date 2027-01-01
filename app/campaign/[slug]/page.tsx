// app/campaign/[slug]/page.tsx
import { Metadata } from 'next';
import CampaignDetailClient from '@/components/CampaignDetailClient';
import { getProgram } from '@/lib/programs';
import { notFound } from 'next/navigation';
import { clientRead as serverMetadataClient } from '@/lib/sanity';

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ ref?: string }>;
}

export const dynamic = 'force-dynamic';

// 🚀 BYPASS CLIENT: Menggunakan token tulis/baca rahasia agar kebal dari delay cache/CDN Sanity

// ===================================================================
// 🚀 DYNAMIC METADATA: Murni query server-to-server (Anti-Timeout / Kebal 404)
// ===================================================================
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  
  let siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.lazisku.com';
  if (!siteUrl.includes('www.')) {
    siteUrl = siteUrl.replace('https://', 'https://www.');
  }
  
  let campaignTitle = 'Program Donasi | LAZIS Khoiro Ummah';
  let campaignDesc = 'Informasi program kebaikan LAZIS Khoiro Ummah.';
  let imageUrl = '';

  try {
    // Tembak langsung ke Sanity master server, tangkap semua variasi field gambar (mainImage, image, banner, dll)
    const query = `*[(_type == "program" || _type == "campaign") && slug.current == $slug][0] {
      title,
      description,
      "mainImageUrl": mainImage.asset->url,
      "imageUrl": image.asset->url,
      "thumbnailUrl": thumbnail.asset->url,
      "bannerUrl": banner.asset->url
    }`;
    
    const found = await serverMetadataClient.fetch(query, { slug });
    
    if (found) {
      if (found.title) campaignTitle = found.title;
      
      // LOGIC PARSING DESKRIPSI
      if (found.description) {
        if (typeof found.description === 'string') {
          campaignDesc = found.description.slice(0, 140) + '...';
        } else if (Array.isArray(found.description)) {
          const plainText = found.description
            .filter((block: { _type?:string;children?:{text?:string}[] }) => block._type === 'block' && Array.isArray(block.children))
            .map((block: {children:{text?:string}[]}) => block.children.map(child=>child.text||'').join(''))
            .join(' ');
          if (plainText) campaignDesc = plainText.slice(0, 140) + '...';
        }
      }

      // Pilih gambar mana pun yang sukses terisi dari CMS Sanity
      const finalSanityImage = found.mainImageUrl || found.imageUrl || found.thumbnailUrl || found.bannerUrl;
      if (finalSanityImage) {
        imageUrl = `${finalSanityImage}?format=jpg&w=1200&h=630&fit=crop`;
      }
    }
  } catch (error) {
    console.error('🔥 Direct server metadata query failed:', error);
  }

  // ABSOLUTE JAMINAN: Jika database kosong/eror, paksa pakai gambar asset blog yang terbukti sukses lolos WhatsApp
  if (!imageUrl) {
    imageUrl = '/images/banner-utama.png';
  }

  return {
    title: campaignTitle,
    description: campaignDesc,
    alternates: {
      canonical: `${siteUrl}/campaign/${slug}`,
    },
    openGraph: {
      title: campaignTitle,
      description: campaignDesc,
      url: `${siteUrl}/campaign/${slug}`,
      siteName: 'LAZIS Khoiro Ummah',
      locale: 'id_ID',
      type: 'article', // Tetap gunakan tipe artikel karena terbukti sukses meloloskan halaman berita
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          type: 'image/png',
          alt: campaignTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: campaignTitle,
      description: campaignDesc,
      images: [imageUrl],
    },
  };
}

// ===================================================================
// 🖥️ SERVER COMPONENT ENTRY
// ===================================================================
export default async function CampaignPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { ref } = await searchParams;

  let program;
  try{program=await getProgram(slug);}catch{return <p role="alert" className="text-center py-20">Program belum dapat dimuat. Silakan coba kembali.</p>;}
  if(!program)notFound();
  return <CampaignDetailClient key={slug} program={program} referral={ref || null} />;
}