export function normalizePhone(value:unknown):string|null {
 if(typeof value!=='string'||value.length>40||!/^[+\d\s().-]+$/.test(value))return null;
 let digits=value.replace(/\D/g,'');
 if(digits.startsWith('0'))digits='62'+digits.slice(1);
 else if(digits.startsWith('8'))digits='62'+digits;
 return /^628\d{7,12}$/.test(digits)?digits:null;
}
export function parseFundraiserRegistration(value:unknown){
 if(!value||typeof value!=='object'||Array.isArray(value))return null;
 const {name,phone,programId}=value as Record<string,unknown>;
 if(typeof name!=='string'||!name.trim()||name.trim().length>120||typeof programId!=='string'||!/^[-A-Za-z0-9_.]{1,128}$/.test(programId)||programId.startsWith('drafts.')||programId.startsWith('versions.'))return null;
 const formattedPhone=normalizePhone(phone);
 return formattedPhone?{name:name.trim(),phone:formattedPhone,programId}:null;
}
