import test from 'node:test';
import assert from 'node:assert/strict';
import type {SanityClient} from '@sanity/client';
import {formatProgram,nonnegative,positiveTarget,progressPercent} from '../lib/program-data';
import {normalizePhone,parseFundraiserRegistration} from '../lib/fundraiser-validation';
import {registerFundraiser} from '../lib/fundraiser-service';
test('missing/zero targets are not replaced by invented goals; progress is finite',()=>{
 assert.equal(positiveTarget(null),null);assert.equal(positiveTarget(0),null);assert.equal(nonnegative(-1),null);assert.equal(nonnegative(NaN),null);
 assert.equal(progressPercent(100,0),0);assert.equal(progressPercent(100,50),100);assert.equal(progressPercent(50,100),50);
 const p=formatProgram({id:'p',slug:'fixture',title:'Fixture',collectedRaw:0,targetAmount:0});
 assert.equal(p.target,'Belum ditetapkan');assert.equal(p.collected,'Rp 0');
});
test('public donation projection never includes private fields or order references, reports preserved',()=>{
 const input={id:'p',slug:'fixture',title:'Fixture',collectedRaw:1500,targetAmount:10000,donors:[{name:'Anonim',amount:1500,date:'2026-12-01',phone:'not-a-real-number',orderId:'fixture-order'}],reports:[{title:'Fixture report',date:'2026-12-01',content:[]}]};
 const p=formatProgram(input);
 assert.deepEqual(p.donors,[{name:'Anonim',amount:1500,date:'2026-12-01'}]);assert.equal(p.reports[0].title,'Fixture report');
});
test('registration accepts valid Indonesian mobile numbers and rejects malformed or draft program data',()=>{
 assert.equal(normalizePhone('081234567890'),'6281234567890');assert.equal(normalizePhone('+62 812-3456-7890'),'6281234567890');
 for(const value of [null,123,'abc','081','+15551234567','081234567890999999999999'])assert.equal(normalizePhone(value),null);
 assert.equal(parseFundraiserRegistration({name:42,phone:'081234567890',programId:'foo'}),null);
 assert.equal(parseFundraiserRegistration({name:'Fiktif',phone:'081234567890',programId:'drafts.foo'}),null);
});
test('registration records supportedPrograms, not obsolete program field, and cannot edit existing profiles',async()=>{
 const created:Record<string,unknown>[]=[];
 let existing=0;
 const client={async fetch(query:string){return query.includes('count(')?existing:{_id:'test-program'}},async createIfNotExists(doc:Record<string,unknown>){created.push(doc);existing=1}} as unknown as SanityClient;
 const body={name:'Fiktif',phone:'081234567890',programId:'test-program'};
 const result=await registerFundraiser(client,body);
 assert.equal(result.status,200);assert.equal(created.length,1);assert.equal(created[0].status,'pending');assert.equal(created[0].program,undefined);
 assert.deepEqual(created[0].supportedPrograms,[{_key:'requested-program',_type:'reference',_ref:'test-program'}]);
 assert.equal(JSON.stringify(result.body).includes('6281234567890'),false);
 await registerFundraiser(client,{...body,name:'Impersonator'});
 assert.equal(created.length,1);
});
test('invalid or missing programs cannot create fundraiser records',async()=>{
 let queries=0,writes=0;
 const client={async fetch(){queries++;return null},async createIfNotExists(){writes++}} as unknown as SanityClient;
 assert.equal((await registerFundraiser(client,{name:42})).status,400);assert.equal(queries,0);
 assert.equal((await registerFundraiser(client,{name:'Fiktif',phone:'081234567890',programId:'missing'})).status,404);
 assert.equal(writes,0);
});

import {safeLink,plainText} from '../lib/news-data';
test('article links allow ordinary web URLs, reject injected schemes, and extract text safely',()=>{
 assert.equal(safeLink('/blog/contoh'),'/blog/contoh');assert.equal(safeLink('https://example.org/test'),'https://example.org/test');
 assert.equal(safeLink('javascript:alert(1)'),null);assert.equal(safeLink('//other.example'),null);
 assert.equal(plainText([{_type:'block',children:[{text:'Artikel '},{text:'fiktif'}]},{_type:'image'}]),'Artikel fiktif');
 assert.equal(plainText([{_type:'block',children:null}]),'');
});
