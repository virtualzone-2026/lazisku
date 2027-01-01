'use client';

import React, { useState, useEffect } from 'react';
import type { PublicProgram } from '@/lib/program-data';

export default function TotalAccumulationWidget() {
  const [stats, setStats] = useState({
    totalCollected: null as number|null,
    totalDonors: 0,
    totalPrograms: 0,
  });
  const [loading, setLoading] = useState(true);
  const [unavailable,setUnavailable]=useState(false);

  useEffect(() => {
    fetch('/api/programs?v=' + Date.now(), {
      cache: 'no-store',
    })
      .then((res) => res.json())
      .then((json) => {
        if (json.success && Array.isArray(json.data)) {
          // 🚀 KALKULASI KUMULATIF AKUMULASI DANA & DONATUR REAL-TIME
          const calculated = json.data.reduce(
            (acc: {totalCollected:number|null;totalDonors:number}, program: PublicProgram) => {
              const collected = program.collectedRaw;
              const donorCount = Array.isArray(program.donors) ? program.donors.length : 0;
              
              return {
                totalCollected: acc.totalCollected===null||typeof collected!=="number"?null:acc.totalCollected+collected,
                totalDonors: acc.totalDonors + donorCount,
              };
            },
            { totalCollected: 0, totalDonors: 0 } as {totalCollected:number|null;totalDonors:number}
          );

          setStats({
            totalCollected: calculated.totalCollected,
            totalDonors: calculated.totalDonors,
            totalPrograms: json.data.length,
          });
        } else {setUnavailable(true);}
        setLoading(false);
      })
      .catch((err) => {
        console.error('Fetch accumulation statistics error:', err);
        setUnavailable(true);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-8">
        <div className="text-center text-xs text-gray-400 font-bold tracking-widest uppercase animate-pulse">
          MENGAKUMULASIKAN DATA KAMPANYE AMANAH...
        </div>
      </div>
    );
  }

  if(unavailable)return <p className="mx-auto max-w-5xl p-4 text-gray-500 text-center text-sm">Data akumulasi sementara belum tersedia.</p>;

  return (
    // 🚀 FIXED: Lebar disamakan dengan kontainer web utama (max-w-7xl) & padding dioptimalkan
    <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-4">
      
      {/* 🚀 MODERN STYLE: Flat grid dengan sudut siku tajam (rounded-none) & border tipis elegan */}
      <div className="grid grid-cols-1 md:grid-cols-3 border border-gray-100 bg-white rounded-none divide-y md:divide-y-0 md:divide-x divide-gray-100">
        
        {/* KOTAK 1: TOTAL DANA TERKUMPUL */}
        <div className="p-6 md:p-8 flex flex-col items-center justify-center text-center space-y-2 transition-colors hover:bg-gray-50/50">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
            <span>💰</span> TOTAL DANA TERKUMPUL
          </span>
          {stats.totalCollected !== null ? (
            <span className="text-3xl md:text-4xl font-black text-emerald-600 tracking-tight">
              Rp {stats.totalCollected.toLocaleString('id-ID')}
            </span>
          ) : (
            <span className="text-sm md:text-base font-black text-emerald-600 uppercase tracking-wider block py-1">
              Data belum tersedia
            </span>
          )}
          <span className="text-[10px] text-gray-400 font-bold tracking-wide">
            Berdasarkan catatan program
          </span>
        </div>

        {/* KOTAK 2: JUMLAH CATATAN DONASI */}
        <div className="p-6 md:p-8 flex flex-col items-center justify-center text-center space-y-2 transition-colors hover:bg-gray-50/50">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
            <span>🤝</span> JUMLAH CATATAN DONASI
          </span>
          {stats.totalDonors > 0 ? (
            <span className="text-3xl md:text-4xl font-black text-gray-800 tracking-tight">
              {stats.totalDonors.toLocaleString('id-ID')}{' '}
              <span className="text-sm font-bold text-gray-400 uppercase tracking-wider">Transaksi</span>
            </span>
          ) : (
            <span className="text-sm md:text-base font-black text-emerald-600 uppercase tracking-wider block py-1">
              0 transaksi
            </span>
          )}
          <span className="text-[10px] text-gray-400 font-bold tracking-wide">
            Catatan donasi program
          </span>
        </div>

        {/* KOTAK 3: PROGRAM KEBAIKAN AKTIF */}
        <div className="p-6 md:p-8 flex flex-col items-center justify-center text-center space-y-2 transition-colors hover:bg-gray-50/50">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
            <span>📦</span> PROGRAM KEBAIKAN TERDAFTAR
          </span>
          <span className="text-3xl md:text-4xl font-black text-gray-800 tracking-tight">
            {stats.totalPrograms}{' '}
            <span className="text-sm font-bold text-gray-400 uppercase tracking-wider">Campaign</span>
          </span>
          <span className="text-[10px] text-gray-400 font-bold tracking-wide">
            Kemanusiaan, Pendidikan & Ziswaf
          </span>
        </div>

      </div>
    </div>
  );
}