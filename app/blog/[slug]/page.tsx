import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import BlogDetailClient from '@/components/BlogDetailClient';
import {getNewsDetail} from '@/lib/news';
import {plainText} from '@/lib/news-data';
export const dynamic='force-dynamic';
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params;
 const url='https://www.lazisku.com/blog/'+encodeURIComponent(slug);
 let data;
 try{data=await getNewsDetail(slug);}catch{return {title:'Kabar Berita | LAZIS Khoiro Ummah'};}
 if(!data.article)return {title:'Artikel tidak ditemukan',robots:{index:false,follow:false}};
 const a=data.article;
 const description=(a.excerpt||plainText(a.content)).slice(0,150)||'Kabar berita LAZIS Khoiro Ummah.';
 const image=a.imageUrl||'https://www.lazisku.com/images/banner-utama.png';
 return {title:a.title,description,alternates:{canonical:url},openGraph:{title:a.title,description,url,siteName:'LAZIS Khoiro Ummah',locale:'id_ID',type:'article',images:[image]},twitter:{card:'summary_large_image',title:a.title,description,images:[image]}};
}
export default async function BlogPage({params}:Props){
 const {slug}=await params;
 let data;
 try{data=await getNewsDetail(slug);}catch{return <p role="alert" className="py-20 text-center text-gray-600">Artikel belum dapat dimuat. Silakan coba kembali.</p>;}
 if(!data.article)notFound();
 return <BlogDetailClient key={slug} slug={slug} data={{...data,article:data.article}}/>;
}
