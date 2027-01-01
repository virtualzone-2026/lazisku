import { NextResponse } from 'next/server';
import { getPrograms } from '@/lib/programs';
export const dynamic='force-dynamic';
export async function GET(){
 try{return NextResponse.json({success:true,data:await getPrograms()},{headers:{'Cache-Control':'public, s-maxage=60, stale-while-revalidate=30'}});}
 catch{return NextResponse.json({success:false,error:'Data program belum tersedia.'},{status:503,headers:{'Cache-Control':'no-store'}});}
}
