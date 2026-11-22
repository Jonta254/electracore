import assert from "node:assert/strict";
import test from "node:test";
import { EXPERIMENTS_KEY,loadSavedExperiment,saveExperiment,deleteSavedExperiment } from "../app/labs/savedExperiments.ts";
import type { SavedExperiment } from "../app/labs/savedExperiments.ts";
import { formatLabNumber } from "../app/labs/format.ts";
class Storage {data=new Map<string,string>();getItem(k:string){return this.data.get(k)??null;}setItem(k:string,v:string){this.data.set(k,v);}}
const fixture=():SavedExperiment=>({modelVersion:1,courseSlug:"electrical-fundamentals",lessonId:"l11",values:{v:12,r1:100,r2:200},alternate:true,switch2:false,overloaded:false,drawingView:"diagram",prediction:"Parallel current increases.",savedAt:"2026-11-21T12:00:00.000Z"});
test("saved experiments round-trip controls and reflection without changing legacy progress",()=>{
 const s=new Storage();s.setItem("ec-progress",'{"electrical-fundamentals":3}');s.setItem("ec-completed-electrical-fundamentals",'["l1"]');
 assert.deepEqual(loadSavedExperiment(s,"electrical-fundamentals"),{ok:true,saved:null});const r=fixture();assert.ok(saveExperiment(s,r).ok);assert.deepEqual(loadSavedExperiment(s,r.courseSlug),{ok:true,saved:r});assert.equal(s.getItem("ec-progress"),'{"electrical-fundamentals":3}');assert.equal(s.getItem("ec-completed-electrical-fundamentals"),'["l1"]');
});
test("save/delete remain scoped to one lab and preserve unknown entries",()=>{
 const s=new Storage();s.setItem(EXPERIMENTS_KEY,JSON.stringify({version:1,records:{futureLab:{unchanged:true}}}));saveExperiment(s,fixture());assert.deepEqual(JSON.parse(s.getItem(EXPERIMENTS_KEY)!).records.futureLab,{unchanged:true});assert.ok(deleteSavedExperiment(s,"electrical-fundamentals").ok);assert.deepEqual(JSON.parse(s.getItem(EXPERIMENTS_KEY)!).records,{futureLab:{unchanged:true}});
});
test("corrupt and future formats are not overwritten; unsupported model versions are not restored",()=>{
 for(const raw of ['{broken',JSON.stringify({version:2,records:{}}),JSON.stringify({version:1,records:[]})]){const s=new Storage();s.setItem(EXPERIMENTS_KEY,raw);assert.equal(loadSavedExperiment(s,"electrical-fundamentals").ok,false);assert.equal(saveExperiment(s,fixture()).ok,false);assert.equal(deleteSavedExperiment(s,"electrical-fundamentals").ok,false);assert.equal(s.getItem(EXPERIMENTS_KEY),raw);}
 const s=new Storage();s.setItem(EXPERIMENTS_KEY,JSON.stringify({version:1,records:{"electrical-fundamentals":{...fixture(),modelVersion:99}}}));const before=s.getItem(EXPERIMENTS_KEY);assert.equal(loadSavedExperiment(s,"electrical-fundamentals").ok,false);assert.equal(saveExperiment(s,fixture()).ok,false);assert.equal(s.getItem(EXPERIMENTS_KEY),before);
});
test("invalid bounds, nonfinite values, missing fields and oversized drafts cannot be saved",()=>{
 for(const r of [{...fixture(),values:{v:0,r1:100,r2:200}},{...fixture(),values:{v:NaN,r1:100,r2:200}},{...fixture(),values:{v:12}},{...fixture(),prediction:"x".repeat(2001)}]){const s=new Storage();assert.equal(saveExperiment(s,r).ok,false);assert.equal(s.getItem(EXPERIMENTS_KEY),null);}
});
test("storage failure is reported without breaking the running experiment",()=>{const s={getItem(){throw new Error("denied");},setItem(){throw new Error("quota");}};assert.equal(loadSavedExperiment(s,"electrical-fundamentals").ok,false);assert.equal(saveExperiment(s,fixture()).ok,false);const full={getItem(){return null;},setItem(){throw new Error("quota");}};assert.equal(saveExperiment(full,fixture()).ok,false);});
test("rounded display removes negative zero without changing meaningful phase signs",()=>{assert.equal(formatLabNumber(-1e-12,6),"0");assert.equal(formatLabNumber(-0),"0");assert.equal(formatLabNumber(-0.005),"-0.01");assert.equal(formatLabNumber(-100),"-100");});
