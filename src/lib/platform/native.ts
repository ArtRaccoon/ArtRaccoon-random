/** Capacitor is optional at web build time; browser behavior remains fully functional offline. */
const native=()=>Boolean((globalThis as {Capacitor?:{isNativePlatform():boolean}}).Capacitor?.isNativePlatform());
export async function copyText(text:string){if(native()){const {Clipboard}=await import('@capacitor/clipboard');await Clipboard.write({string:text});}else await navigator.clipboard.writeText(text);}
export async function shareText(text:string){if(native()){const {Share}=await import('@capacitor/share');await Share.share({title:'ArtRaccoon prompt',text});}else if(navigator.share)await navigator.share({title:'ArtRaccoon prompt',text});else await copyText(text);}
export async function exportText(name:string,text:string){if(native()){const {Filesystem,Directory,Encoding}=await import('@capacitor/filesystem');await Filesystem.writeFile({path:`ArtRaccoon/${name}`,data:text,directory:Directory.Documents,encoding:Encoding.UTF8,recursive:true});return;} download(name,text,'text/plain');}
export function download(name:string,text:string,mime='application/json'){const url=URL.createObjectURL(new Blob([text],{type:mime}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),0);}
export function readTextFile(file:File):Promise<string>{return file.text();}
