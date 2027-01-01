// Public content configuration only. Keep all credentials out of Studio/client bundles.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim() || '61d8vnuq';
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || 'production';
