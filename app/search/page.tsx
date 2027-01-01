'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Loader2, Globe } from 'lucide-react';

function SearchResultsContent() {
  const searchParams = useSearchParams();
  const queryParam = searchParams.get('q') || '';
  return <SearchResults key={queryParam} queryParam={queryParam}/>;
}
type Result={id:string;type:"news"|"program";slug:string;title:string;category?:string};
function SearchResults({queryParam}:{queryParam:string}){
  const [results,setResults]=useState<Result[]>([]);
  const [loading,setLoading]=useState(Boolean(queryParam.trim()));
  const [error,setError]=useState('');
  useEffect(()=>{
    if(!queryParam.trim())return;
    const controller=new AbortController();
    fetch(`/api/search?q=${encodeURIComponent(queryParam)}`,{signal:controller.signal})
      .then(async res=>{const json=await res.json();if(!res.ok||!json.success||!Array.isArray(json.data))throw new Error('Pencarian belum tersedia.');if(!controller.signal.aborted)setResults(json.data);})
      .catch(()=>{if(!controller.signal.aborted)setError('Pencarian belum tersedia. Silakan coba kembali.');})
      .finally(()=>{if(!controller.signal.aborted)setLoading(false);});
    return ()=>controller.abort();
  },[queryParam]);

  return (
    <div className="min-h-screen bg-white pb-20">
      
      {/* ===================================================================
          RESULT CONTAINER AREA (Lebar selaras tegak lurus dengan Header/Footer)
          =================================================================== */}
      <div className="max-w-6xl mx-auto px-4 md:px-16 py-8 space-y-6">
        
        {/* Penanda Statistik Kecepatan Pencarian ala Google */}
        <p className="text-xs text-gray-400 font-normal border-b border-gray-100 pb-3">
          {loading ? (
            <span className="flex items-center gap-1.5">
              <Loader2 className="w-3 h-3 animate-spin text-emerald-600" /> 
              Menghubungkan ke Sanity Cloud...
            </span>
           ) : error ? "Pencarian belum tersedia" : (
            `Sekitar ${results.length} hasil ditemukan untuk pencarian "${queryParam}"`
          )}
        </p>

        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        {/* List Hasil Pencarian ala SERP Google */}
        {!loading && results.length > 0 ? (
          <div className="space-y-7 max-w-3xl">
            {results.map((item) => {
              // Menyesuaikan target routing dengan struktur proyek lazisku.com
              const targetUrl = item.type === 'news' ? `/blog/${encodeURIComponent(item.slug)}` : `/campaign/${encodeURIComponent(item.slug)}`;
              
              // 🚀 FIXED: Menyelaraskan teks URL display tiruan Google ke lazisku.com
              const displayUrl = item.type === 'news' 
                ? `https://www.lazisku.com › blog › ${item.slug}` 
                : `https://www.lazisku.com › campaign › ${item.slug}`;

              return (
                <div key={item.id} className="group flex flex-col space-y-1 text-left">
                  
                  {/* URL Hijau/Abu-abu khas Google (Siku tajam / rounded-none) */}
                  <div className="flex items-center space-x-1.5 text-xs text-gray-500 font-normal truncate max-w-full">
                    <span className="p-0.5 bg-gray-50 border border-gray-100 rounded-none text-gray-400 shrink-0">
                      <Globe className="w-3 h-3" />
                    </span>
                    <span className="truncate">{displayUrl}</span>
                  </div>

                  {/* Judul Biru Google Link */}
                  <Link href={targetUrl} className="text-xl font-medium text-[#1a0dab] group-hover:underline leading-snug tracking-normal block pt-0.5">
                    {item.title}
                  </Link>

                  {/* Deskripsi Snippet Khusus LAZIS Khoiro Ummah */}
                  <p className="text-sm text-[#4d5156] leading-relaxed font-normal pt-0.5 line-clamp-2">
                    {item.type === 'news' 
                      ? `Kabar dan laporan penyaluran berkala dari Tim Media LAZIS Khoiro Ummah mengenai update penanganan program ${item.title}. Simak akuntabilitas selengkapnya...`
                      : `Program kebaikan Ziswaf LAZIS Khoiro Ummah untuk kategori ${item.category || 'Inspirasi'}. Lihat detail program dan laporan penyaluran.`
                    }
                  </p>

                </div>
              );
            })}
          </div>
        ) : null}

        {/* Kondisi Jika Data Kosong */}
        {!loading && !error && results.length === 0 && queryParam.trim() !== '' && (
          <div className="py-8 space-y-3 max-w-2xl text-left">
            <p className="text-base text-gray-800">
              Penelusuran Anda - <strong className="font-semibold">{queryParam}</strong> - tidak cocok dengan dokumen program atau kabar berita apa pun di LAZIS Khoiro Ummah.
            </p>
            <ul className="list-disc pl-6 text-sm text-gray-600 space-y-1 font-normal">
              <li>Pastikan semua kata dieja dengan benar sesuai penulisan program amil.</li>
              <li>Coba kata kunci lain yang lebih umum (misal: &quot;Sumur&quot;, &quot;Santri&quot;, &quot;Sedekah&quot;, &quot;Zakat&quot;).</li>
              <li>Coba kurangi jumlah kata kunci penelusuran.</li>
            </ul>
          </div>
        )}

      </div>
    </div>
  );
}

// Wrapper Suspense demi keamanan hidrasi data build time
export default function SearchPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-gray-400 text-sm font-medium">Mempersiapkan mesin pencari...</div>}>
      <SearchResultsContent />
    </Suspense>
  );
}