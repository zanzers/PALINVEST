export function isAllowedImageUrl(url: string){
    const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
    return !!base && url.startsWith(`${base}/storage/v1/object/public/`);
}