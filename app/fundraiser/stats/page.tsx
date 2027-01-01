import Link from 'next/link';
import type {Metadata} from 'next';
import { PRIVATE_STATS_MESSAGE } from '@/lib/payments-paused';
export const metadata:Metadata={title:'Performa Afiliasi',robots:{index:false,follow:false}};
export default function FundraiserStatsPage(){
 return <div className="min-h-screen bg-gray-50 py-12 px-4"><main className="max-w-md mx-auto bg-white border p-6 space-y-4">
 <h1 className="font-black text-gray-800 uppercase tracking-wider">Performa Afiliasi</h1>
 <p className="text-sm text-gray-600">{PRIVATE_STATS_MESSAGE} Pengecekan menggunakan nomor telepon saja dinonaktifkan untuk melindungi data.</p>
 <Link href="/bantuan" className="text-sm text-emerald-700 underline">Hubungi pengurus Lazisku</Link>
 <div><Link href="/program" className="text-sm underline">Lihat program kebaikan</Link></div>
 </main></div>;
}
