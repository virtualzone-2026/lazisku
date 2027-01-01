import {redirect} from 'next/navigation';
export default async function LegacyNews({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 redirect('/blog/'+encodeURIComponent(slug));
}
