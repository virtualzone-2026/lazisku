import { NextResponse } from 'next/server';
import { PRIVATE_STATS_MESSAGE } from '@/lib/payments-paused';
export const dynamic='force-dynamic';
// A phone number is not authentication. Never return donor names, financial history, or a profile.
export async function GET(){
 return NextResponse.json({success:false,message:PRIVATE_STATS_MESSAGE},{status:403,headers:{'Cache-Control':'no-store, private','Referrer-Policy':'no-referrer'}});
}
