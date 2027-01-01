import type { MetadataRoute } from 'next';
import { clientRead } from '@/lib/sanity';
export const dynamic='force-dynamic';
const BASE_URL='https://www.lazisku.com';
const pages=['','/program','/blog','/tentang-kami','/kontak','/bantuan','/kalkulator','/peta-situs','/kebijakan-privasi','/syarat-ketentuan'];
export default async function sitemap():Promise<MetadataRoute.Sitemap>{
 const staticRoutes:MetadataRoute.Sitemap=pages.map(path=>({url:BASE_URL+path}));
 try{
  const docs=await clientRead.fetch<{_type:string;slug:string;_updatedAt?:string}[]>(`*[_type in ["program","news"] && defined(slug.current) && slug.current!=""]{_type,"slug":slug.current,_updatedAt}`);
  const dynamicRoutes:MetadataRoute.Sitemap=docs.map(d=>({url:`${BASE_URL}/${d._type==='program'?'campaign':'blog'}/${encodeURIComponent(d.slug)}`,lastModified:d._updatedAt&&Number.isFinite(Date.parse(d._updatedAt))?d._updatedAt:undefined}));
  return [...staticRoutes,...dynamicRoutes];
 }catch{return staticRoutes;}
}
