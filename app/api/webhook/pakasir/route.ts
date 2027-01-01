import { NextResponse } from 'next/server';
export const dynamic='force-dynamic';
// Closed processor. No historical record may be mutated via the obsolete unauthenticated callback.
export async function POST(){
  return NextResponse.json({success:false,message:'Webhook Pakasir tidak tersedia.'},{status:410,headers:{'Cache-Control':'no-store'}});
}
