export function nonnegative(value:unknown):number|null {
  return typeof value==='number'&&Number.isFinite(value)&&value>=0?value:null;
}
export function positiveTarget(value:unknown):number|null {
  const n=nonnegative(value);
  return n!==null&&n>0?n:null;
}
export function progressPercent(collected:unknown,target:unknown){
  const numerator=nonnegative(collected),denominator=positiveTarget(target);
  return numerator!==null&&denominator!==null?Math.min(100,Math.max(0,Math.round(numerator/denominator*100))):0;
}
export function rupiah(value:number|null,fallback='Belum tersedia'){
  return value===null?fallback:`Rp ${value.toLocaleString('id-ID')}`;
}
export function textOr(value:unknown,fallback:string){
  return typeof value==='string'&&value.trim()?value.trim():fallback;
}
type CMSProgram = { id:string;slug:string;title:string;category?:unknown;image?:string;collectedRaw?:unknown;targetAmount?:unknown;description?:unknown;donors?:{name?:unknown;amount?:unknown;date?:unknown}[];reports?:{title?:unknown;date?:unknown;content?:unknown}[] };
export function formatProgram(program:CMSProgram) {
  const collectedRaw=nonnegative(program.collectedRaw),targetAmount=positiveTarget(program.targetAmount);
  return {id:program.id,slug:program.slug,title:program.title,category:textOr(program.category,'Kemanusiaan'),image:program.image||'/images/banner-utama.png',
    collected:rupiah(collectedRaw),collectedRaw,target:rupiah(targetAmount,'Belum ditetapkan'),targetAmount,
    description:program.description??null,
    // Explicit public projection. Never send phone numbers, order references, or arbitrary donor fields.
    donors:Array.isArray(program.donors)?program.donors.filter(d=>d && typeof d==="object").map(d=>({name:textOr(d.name,'Hamba Allah'),amount:nonnegative(d.amount),date:textOr(d.date,'')})):[],
    reports:Array.isArray(program.reports)?program.reports.filter(r=>r && typeof r==="object").map(r=>({title:textOr(r.title,'Laporan Penyaluran'),date:textOr(r.date,''),content:r.content??null})):[]};
}

export type PublicProgram=ReturnType<typeof formatProgram>;
