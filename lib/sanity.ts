import 'server-only';
import { createClient } from '@sanity/client';
import { projectId, dataset } from './sanity-config';

const config={projectId,dataset,apiVersion:'2024-01-01',perspective:'published' as const,timeout:10000,maxRetries:1};
export const clientPublik=createClient({...config,useCdn:true});
export const clientRead=createClient({...config,useCdn:false});
export const clientInternal=createClient({...config,useCdn:false,token:process.env.SANITY_API_WRITE_TOKEN?.trim()||undefined});

// Never write to the production dataset from a Preview deployment.
export function writeConfigured(){
  return Boolean(process.env.SANITY_API_WRITE_TOKEN?.trim()) && !(process.env.VERCEL_ENV==='preview' && dataset==='production');
}
