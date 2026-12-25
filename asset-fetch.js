export async function fetchAsset(url){const r=await fetch(url);if(!r.ok)throw new Error(url);return r;}
