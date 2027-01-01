import 'server-only';
import { clientRead } from './sanity';
import { formatProgram } from './program-data';
const projection=`{
   "id":_id,"slug":slug.current,title,category,"image":image.asset->url,collectedRaw,targetAmount,description,
   donors[]{name,amount,date},
   "reports":*[_type=="laporan"&&program._ref==^._id]|order(_createdAt asc){title,date,content}
 }`;
export async function getPrograms(){
 const data=await clientRead.fetch<Parameters<typeof formatProgram>[0][]>(`*[_type=="program"&&defined(slug.current)&&slug.current!=""] | order(_createdAt desc) ${projection}`);
 return data.map(formatProgram);
}
export async function getProgram(slug:string){
 const data=await clientRead.fetch<Parameters<typeof formatProgram>[0][]>(`*[_type=="program"&&slug.current==$slug][0...2]${projection}`,{slug});
 return data.length===1?formatProgram(data[0]):null;
}
