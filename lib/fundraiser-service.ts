import type {SanityClient} from '@sanity/client';
import {createHash} from 'node:crypto';
import {parseFundraiserRegistration} from './fundraiser-validation';

export async function registerFundraiser(client:SanityClient,body:unknown){
 const input=parseFundraiserRegistration(body);
 if(!input)return {status:400,body:{success:false,message:'Nama, nomor WhatsApp, atau program tidak valid.'}};
 try{
  const program=await client.fetch<{_id:string}|null>(`*[_type=="program" && _id==$id && defined(slug.current)][0]{_id}`,{id:input.programId});
  if(!program)return {status:404,body:{success:false,message:'Program tidak tersedia.'}};
  const variants=[input.phone,'0'+input.phone.slice(2),'+'+input.phone,input.phone.slice(2)];
  const existing=await client.fetch<number>(`count(*[_type=="fundraiser" && phone in $variants])`,{variants});
  // Never change an existing account based on an unauthenticated form.
  if(existing===0){
   const id='fundraiser.'+createHash('sha256').update(input.phone).digest('hex');
   await client.createIfNotExists({_id:id,_type:'fundraiser',name:input.name,phone:input.phone,
      supportedPrograms:[{_key:'requested-program',_type:'reference',_ref:program._id}],status:'pending',
      totalDanaDihimpun:0,sisaSaldoFee:0,totalTransaksiSukses:0}, {visibility:'sync'});
  }
  // Same response for a known/new phone; do not disclose profiles or send unsolicited messages.
  return {status:200,body:{success:true,message:'Pengajuan diproses oleh pengurus. Jika sudah terdaftar, hubungi pengurus untuk perubahan program.'}};
 }catch{return {status:503,body:{success:false,message:'Pendaftaran sementara belum tersedia.'}};}
}
