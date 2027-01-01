import 'server-only';
import {clientRead} from './sanity';
import type { NewsDetail } from './news-data';
export async function getNewsDetail(slug:string):Promise<NewsDetail>{
 return clientRead.fetch<NewsDetail>(`{
 "article":*[_type=="news"&&slug.current==$slug][0]{
  "id":_id,title,"slug":slug.current,"imageUrl":image.asset->url,"caption":image.caption,"alt":image.alt,
  publishedAt,"category":coalesce(category->title,category,"Kabar Terbaru"),excerpt,
  content[]{...,asset->{url},markDefs[]{...,_type=="reference"=>{"slug":@->slug.current}}}
 },
 "allNews":*[_type=="news"&&slug.current!=$slug&&defined(slug.current)]|order(publishedAt desc)[0...6]{
  "id":_id,title,"slug":slug.current,"imageUrl":image.asset->url,publishedAt,"category":coalesce(category->title,category,"Kabar Terbaru")
 },
 "sidebarCampaigns":*[_type=="program"&&defined(slug.current)]|order(_createdAt desc)[0...3]{"id":_id,"slug":slug.current,title,collectedRaw,targetAmount}
 }`,{slug});
}
