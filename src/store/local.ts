import { createEngineState, isValidState, type EngineState } from '../lib/prompt/engine';
export type Preset={id:string; name:string; state:EngineState; createdAt:string}; export type HistoryItem={id:string; positive:string; negative:string; createdAt:string};
export type AppData={version:1; engine:EngineState; presets:Preset[]; history:HistoryItem[]}; const KEY='artraccoon.standalone.v2';
export const fresh=():AppData=>({version:1,engine:createEngineState(),presets:[],history:[]});
export function load():AppData {try{const parsed=JSON.parse(localStorage.getItem(KEY)??'null'); if(parsed?.version===1&&isValidState(parsed.engine)&&Array.isArray(parsed.presets)&&Array.isArray(parsed.history))return parsed as AppData;}catch{} return fresh();}
export function persist(data:AppData){try{localStorage.setItem(KEY,JSON.stringify(data));return true;}catch{return false;}}
export function importData(raw:string):AppData { const data=JSON.parse(raw); if(data?.version!==1||!isValidState(data.engine)||!Array.isArray(data.presets)||!Array.isArray(data.history))throw new Error('Это не резервная копия ArtRaccoon.'); return data as AppData; }
export const backup=(data:AppData)=>JSON.stringify(data,null,2);
