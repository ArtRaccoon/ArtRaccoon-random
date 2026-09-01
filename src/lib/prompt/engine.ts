import { pools, roster, type Pools } from '../../data/content';
export type PoolKey = keyof Pools; export type LockKey = 'character'|PoolKey;
export type EngineState = { characterId:string; selected:Record<PoolKey,string>; heat:number; locks:Partial<Record<LockKey,boolean>>; seed:number };
export type PromptResult = { positive:string; negative:string; tokens:string[] };
const pick=<T,>(items:T[],rng:()=>number)=>items[Math.floor(rng()*items.length)]!;
export const createEngineState=():EngineState=>({characterId:'stefan',selected:Object.fromEntries(Object.entries(pools).map(([key,values])=>[key,values[0]])) as Record<PoolKey,string>,heat:45,locks:{},seed:Date.now()});
export function heatPhrase(heat:number){ return heat>=76?'dramatic tension, bold contrast':heat>=51?'energetic mood, vivid atmosphere':heat>=26?'expressive mood, balanced atmosphere':'quiet mood, gentle atmosphere'; }
export function compose(state:EngineState):PromptResult { const character=roster.find(c=>c.id===state.characterId)??roster[0]!; const s=state.selected; const tokens=[character.defaultLook,s.action,`in ${s.scene}`,s.wardrobe,s.style,s.camera,s.light,heatPhrase(state.heat),s.quality]; return {positive:`${tokens.join(', ')}, masterpiece`,negative:s.negative,tokens}; }
export function randomize(state:EngineState,rng:()=>number=Math.random):EngineState { const selected={...state.selected}; (Object.keys(pools) as PoolKey[]).forEach(key=>{if(!state.locks[key]) selected[key]=pick(pools[key],rng);}); return {...state,characterId:state.locks.character?state.characterId:pick(roster,rng).id,selected,seed:Math.floor(rng()*2**31)}; }
export function isValidState(value:unknown):value is EngineState { if(!value||typeof value!=='object') return false; const v=value as Partial<EngineState>; return typeof v.characterId==='string'&&typeof v.heat==='number'&&!!v.selected&&typeof v.selected==='object'&&(Object.keys(pools) as PoolKey[]).every(k=>typeof v.selected![k]==='string'); }
