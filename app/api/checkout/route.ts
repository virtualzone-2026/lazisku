import { NextResponse } from 'next/server';
import { PAYMENT_PAUSED_MESSAGE } from '@/lib/payments-paused';
export const dynamic='force-dynamic';
// The former processor is closed. Do not accept donor details or create new orders.
export async function POST(){
  return NextResponse.json({success:false,error:PAYMENT_PAUSED_MESSAGE},{status:503,headers:{'Cache-Control':'no-store'}});
}
