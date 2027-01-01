import Link from 'next/link';
import type {Metadata} from 'next';
import PaymentPausedNotice from '@/components/PaymentPausedNotice';
export const metadata:Metadata={title:'Pemeriksaan Status Donasi',robots:{index:false,follow:false}};
export default async function ThankYouPage({searchParams}:{searchParams:Promise<{order_id?:string|string[];id?:string|string[]}>}){
 const params=await searchParams;
 const input=params.order_id??params.id;
 const order=typeof input==='string'&&/^INV-[A-Z0-9-]{1,100}$/.test(input)?input:null;
 return <main className="min-h-screen bg-gray-50 px-4 py-12"><div className="max-w-lg mx-auto bg-white border p-6 space-y-4">
  <h1 className="text-2xl font-bold">Pembayaran belum terkonfirmasi</h1>
  <p className="text-sm">Tautan ini bukan bukti bahwa dana telah diterima.</p>
  {order&&<p className="text-xs break-all text-gray-500">No. pesanan: {order}</p>}
  <PaymentPausedNotice historical/>
  <Link href="/" className="text-emerald-700 text-sm underline">Kembali ke beranda</Link>
 </div></main>;
}
