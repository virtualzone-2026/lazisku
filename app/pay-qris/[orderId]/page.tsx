import { redirect } from 'next/navigation';
export default async function PayQrisPage({params}:{params:Promise<{orderId:string}>}){
 const {orderId}=await params;
 // This legacy page referenced a different Sanity project/recipient and a missing QR image.
 // Never fetch or render old payment instructions.
 const suffix=/^INV-[A-Z0-9-]{1,100}$/.test(orderId)?`?order_id=${encodeURIComponent(orderId)}`:'';
 redirect('/thank-you'+suffix);
}
