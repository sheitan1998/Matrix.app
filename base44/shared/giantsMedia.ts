import { createApiCache } from './apiCache.ts';
import { parseModDetails } from './farmingModDetails.ts';


const {getCached,setCached}=createApiCache(100);
export const MAX_GIANTS_IMAGE_BYTES=5*1024*1024;
export const MAX_GIANTS_ZIP_BYTES=2*1024*1024*1024;
export const GIANTS_CDN_HOSTS=['cdn25','cdn26','cdn27','cdn40','cdn45'];

export function allowedGiantsUrl(value){
  const url=new URL(value);
  const path=decodeURIComponent(url.pathname);
  if(url.protocol!=='https:'||url.username||url.password||url.port||!/^cdn\d{1,3}\.giants-software\.com$/i.test(url.hostname)||!/^\/modHub\/storage\/\d{8}\/[a-zA-Z0-9_.()-]+$/.test(url.pathname)||path.includes('..')||path.includes('\\'))
    throw new Error('Adresse GIANTS non autorisée.');
  return url;
}

export async function fetchGiants(url,{range,ifRange,timeout=20000}={}){
  let target=allowedGiantsUrl(url);
  for(let i=0;i<3;i++){
    const response=await fetch(target,{
      headers:{'User-Agent':'Mozilla/5.0',Referer:'https://www.farming-simulator.com/',Accept:'*/*',...(range?{Range:range}:{}),...(ifRange?{'If-Range':ifRange}:{})},
      redirect:'manual',
      signal:AbortSignal.timeout(timeout)
    });
    if(![301,302,303,307,308].includes(response.status))return response;
    const next=response.headers.get('location');
    await response.body?.cancel();
    if(!next)throw new Error('Redirection GIANTS invalide.');
    target=allowedGiantsUrl(new URL(next,target).href);
  }
  throw new Error('Trop de redirections GIANTS.');
}

export async function getGiantsMod(modId){
  const id=String(modId);
  if(!/^\d{1,10}$/.test(id))throw new Error('Identifiant du mod invalide.');
  const cached=getCached(id,3600000);
  if(cached)return cached;
  const response=await fetch(`https://www.farming-simulator.com/mod.php?mod_id=${id}&title=fs2025&lang=en`,{
    headers:{'User-Agent':'Mozilla/5.0',Accept:'text/html',Referer:'https://www.farming-simulator.com/'},
    signal:AbortSignal.timeout(15000)
  });
  if(!response.ok)throw new Error('Le ModHub ne répond pas.');
  const mod=parseModDetails(await response.text(),id);
  if(mod.title==='Mod FS25')throw new Error('Ce mod est introuvable sur le ModHub.');
  setCached(id,mod);
  return mod;
}
