import Link from 'next/link';
import { PAYMENT_PAUSED_MESSAGE, OLD_PAYMENT_NOTICE } from '@/lib/payments-paused';
export default function PaymentPausedNotice({historical=false}:{historical?:boolean}){
  return <section className="border border-amber-200 bg-amber-50 p-4 text-left space-y-3 text-amber-950" role="status">
    <h2 className="font-bold text-sm">Pembayaran online sementara tidak tersedia</h2>
    <p className="text-xs leading-relaxed">{PAYMENT_PAUSED_MESSAGE}</p>
    {historical&&<p className="text-xs font-medium">{OLD_PAYMENT_NOTICE}</p>}
    <Link href="/bantuan" className="inline-block text-xs font-semibold underline">Pusat bantuan Lazisku</Link>
  </section>;
}
