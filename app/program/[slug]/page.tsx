import { redirect } from 'next/navigation';
export default async function LegacyProgram({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 redirect('/campaign/'+encodeURIComponent(slug));
}
