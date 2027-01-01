import { NextResponse } from 'next/server';
import { clientInternal,writeConfigured } from '@/lib/sanity';
import { registerFundraiser } from '@/lib/fundraiser-service';
export async function POST(request:Request){
 const origin=request.headers.get('origin');
 if(origin&&origin!==new URL(request.url).origin)return NextResponse.json({success:false,message:'Permintaan tidak valid.'},{status:403});
 if(!writeConfigured())return NextResponse.json({success:false,message:'Pendaftaran sementara belum tersedia. Hubungi pengurus.'},{status:503});
 const result=await registerFundraiser(clientInternal,await request.json().catch(()=>null));
 return NextResponse.json(result.body,{status:result.status,headers:{'Cache-Control':'no-store'}});
}
