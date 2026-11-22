import { findLab } from "./catalogue.ts";
import { FIELDS } from "./fields.ts";

export const EXPERIMENTS_KEY = "electracore.experiments.v1";
export interface SavedExperiment {
  modelVersion: 1;
  courseSlug: string;
  lessonId: string;
  values: Record<string, number>;
  alternate: boolean;
  switch2: boolean;
  overloaded: boolean;
  drawingView: "equipment" | "diagram";
  prediction: string;
  savedAt: string;
}
interface StorageLike { getItem(key:string):string|null; setItem(key:string,value:string):void; }
type Store = { version: 1; records: Record<string, unknown> };
type ReadResult = { ok: true; saved: SavedExperiment | null } | { ok: false; message: string };
const object = (value: unknown): value is Record<string, unknown> => !!value && typeof value === "object" && !Array.isArray(value);

function readStore(storage: StorageLike): Store {
  const raw = storage.getItem(EXPERIMENTS_KEY);
  if (!raw) return { version: 1, records: {} };
  let parsed: unknown;
  try { parsed = JSON.parse(raw); } catch { throw new Error("Saved lab data cannot be read. It has been left unchanged."); }
  if (!object(parsed) || parsed.version !== 1 || !object(parsed.records)) throw new Error("This saved-data format is unsupported. It has been left unchanged.");
  return { version: 1, records: parsed.records };
}
function validRecord(value:unknown,slug:string): value is SavedExperiment {
  const lab=findLab(slug);
  if(!lab||!object(value)||value.modelVersion!==1||value.courseSlug!==slug||value.lessonId!==lab.lesson||!object(value.values))return false;
  const values=value.values;
  if(Object.keys(values).length!==FIELDS[lab.kind].length||!FIELDS[lab.kind].every(f=>typeof values[f.key]==="number"&&Number.isFinite(values[f.key])&&Number(values[f.key])>=f.min&&Number(values[f.key])<=f.max))return false;
  return typeof value.alternate==="boolean"&&typeof value.switch2==="boolean"&&typeof value.overloaded==="boolean"
    &&(value.drawingView==="equipment"||value.drawingView==="diagram")&&typeof value.prediction==="string"&&value.prediction.length<=2000
    &&typeof value.savedAt==="string"&&!Number.isNaN(Date.parse(value.savedAt));
}
function message(error:unknown){return error instanceof Error && /left unchanged/.test(error.message)?error.message:"Browser storage is unavailable or full. Your current experiment still works; no save was confirmed.";}

export function loadSavedExperiment(storage:StorageLike,slug:string):ReadResult {
  try {
    if(!findLab(slug))return {ok:false,message:"Unknown lab."};
    const record=readStore(storage).records[slug];
    if(record===undefined)return {ok:true,saved:null};
    if(!validRecord(record,slug))return {ok:false,message:"This saved experiment is invalid or from a different model version. It has been left unchanged."};
    return {ok:true,saved:record};
  } catch(error){return {ok:false,message:message(error)};}
}
export function saveExperiment(storage:StorageLike,record:SavedExperiment):ReadResult {
  try {
    if(!validRecord(record,record.courseSlug))return {ok:false,message:"Correct the experiment inputs before saving."};
    const state=readStore(storage);
    const existing=state.records[record.courseSlug];
    if(existing!==undefined&&!validRecord(existing,record.courseSlug))return {ok:false,message:"The existing saved experiment is invalid or from a different model version. It has been left unchanged."};
    // Preserve unknown/invalid entries for other labs; never migrate legacy progress keys.
    state.records={...state.records,[record.courseSlug]:record};
    storage.setItem(EXPERIMENTS_KEY,JSON.stringify(state));
    return {ok:true,saved:record};
  } catch(error){return {ok:false,message:message(error)};}
}
export function deleteSavedExperiment(storage:StorageLike,slug:string):ReadResult {
  try {
    if(!findLab(slug))return {ok:false,message:"Unknown lab."};
    const state=readStore(storage);
    delete state.records[slug];
    storage.setItem(EXPERIMENTS_KEY,JSON.stringify(state));
    return {ok:true,saved:null};
  } catch(error){return {ok:false,message:message(error)};}
}
