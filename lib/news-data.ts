export type NewsItem={id:string;slug:string;title:string;image?:string;imageUrl?:string;category?:string;publishedAt?:string;timeAgo?:string};
export type Article=NewsItem&{caption?:string;alt?:string;content?:unknown;excerpt?:string};
export type SidebarProgram={id:string;slug:string;title:string;collectedRaw?:number;targetAmount?:number};
export type NewsDetail={article:Article|null;allNews:NewsItem[];sidebarCampaigns:SidebarProgram[]};
export function safeLink(value:unknown):string|null{
 if(typeof value!=='string'||!value.trim())return null;
 const url=value.trim();
 if(url.startsWith('/')&&!url.startsWith('//')&&!url.includes('\\'))return url;
 try{const parsed=new URL(url);return parsed.protocol==='https:'||parsed.protocol==='http:'?parsed.href:null;}catch{return null;}
}
export function plainText(value:unknown):string{
 if(typeof value==='string')return value;
 if(!Array.isArray(value))return '';
 return value.flatMap(block=>{
  if(!block||typeof block!=='object'||block._type!=='block'||!Array.isArray(block.children))return [];
  return block.children.map((c:unknown)=>c&&typeof c==='object'&&'text' in c&&typeof c.text==='string'?c.text:'').join('');
 }).join(' ');
}
