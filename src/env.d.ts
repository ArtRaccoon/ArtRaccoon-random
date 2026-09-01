declare module '*.css';
declare module '@capacitor/clipboard' { export const Clipboard:{write(a:{string:string}):Promise<void>}; }
declare module '@capacitor/share' { export const Share:{share(a:{title:string;text:string}):Promise<unknown>}; }
declare module '@capacitor/filesystem' { export enum Directory { Documents='DOCUMENTS' } export enum Encoding { UTF8='utf8' } export const Filesystem:{writeFile(a:{path:string;data:string;directory:Directory;encoding:Encoding;recursive?:boolean}):Promise<unknown>}; }
