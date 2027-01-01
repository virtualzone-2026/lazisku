import { NextResponse } from 'next/server';
// The old endpoint accepted arbitrary phone numbers and sent messages without authenticating the caller.
// Do not send notifications until a signed, authenticated workflow is configured.
export async function POST(){
  return NextResponse.json({success:false,message:'Notifikasi otomatis sementara dinonaktifkan.'},{status:503,headers:{'Cache-Control':'no-store'}});
}
