export function isAllowedImageUrl(url: string){
    const base = process.env.SUPABASE_URL;
    return !!base && url.startsWith(`${base}/storage/v1/object/SUPABASE_URL/`);
}