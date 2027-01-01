import {NextResponse} from 'next/server';
import {getNewsDetail} from '@/lib/news';
export const dynamic='force-dynamic';
export async function GET(_request:Request,{params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 try{
  const data=await getNewsDetail(slug);
  if(!data.article)return NextResponse.json({success:false,error:'Artikel tidak ditemukan.'},{status:404});
  return NextResponse.json({success:true,data},{headers:{'Cache-Control':'public, s-maxage=60, stale-while-revalidate=30'}});
 }catch{return NextResponse.json({success:false,error:'Berita belum tersedia.'},{status:503,headers:{'Cache-Control':'no-store'}});}
}
