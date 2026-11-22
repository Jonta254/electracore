import assert from "node:assert/strict";
import test from "node:test";
import { averageLux, balancedWaves, cableLoss, faultCurrent, motorTransition, resistanceReading, resistorNetwork, solarEnergy } from "../app/labs/models.ts";
import { LABS } from "../app/labs/catalogue.ts";
import { isLessonIdForCourse } from "../app/learn/courseTopology.ts";
test("every course has one lab with a preserved lesson link", () => {
  assert.equal(new Set(LABS.map(l=>l.slug)).size,9);
  for (const l of LABS) assert.ok(isLessonIdForCourse(l.slug,l.lesson));
});
test("series/parallel obey KCL and source-load energy balance", () => {
  const series=resistorNetwork(12,100,200,false); assert.equal(series.ohms,300);assert.equal(series.amps,0.04);
  const p=resistorNetwork(12,100,200,true);
  assert.ok(Math.abs(p.amps-p.branch1-p.branch2)<1e-12);
  assert.ok(Math.abs(p.watts-(p.branch1**2*100+p.branch2**2*200))<1e-12);
});
test("three phases cancel and maintain the analytic RMS reference", () => {
  let squared=0;
  for(let n=0;n<1000;n++){const v=balancedWaves(100,50,n/50000); assert.ok(Math.abs(v.reduce((a,b)=>a+b,0))<1e-10);squared+=v[0]**2;}
  assert.ok(Math.abs(Math.sqrt(squared/1000)-100/Math.sqrt(2))<1e-10);
});
test("energy, lighting, losses, measurement and fault reference fixtures", () => {
  assert.deepEqual(cableLoss(10,0.2),{dropV:2,watts:20});assert.equal(cableLoss(20,0.2).watts,80);
  assert.equal(faultCurrent(230,0.5),460);assert.equal(solarEnergy(4,5,0.8),16);
  assert.equal(averageLux(5000,20,0.6),150);assert.equal(resistanceReading(1,0.3,false),1.3);assert.equal(resistanceReading(1,0.3,true),1);
});
test("stop/overload and recovery never auto-restart the teaching latch", () => {
  let s={running:false,overloaded:false};s=motorTransition(s,"start");assert.ok(s.running);
  s=motorTransition(s,"trip");assert.ok(!motorTransition(s,"start").running);
  s=motorTransition(s,"clear");assert.ok(!s.running);assert.ok(motorTransition(s,"start").running);
});
test("models reject non-finite and out-of-domain inputs", () => {
  for(const run of [()=>resistorNetwork(12,0,100,true),()=>balancedWaves(100,NaN,0),()=>cableLoss(Infinity,0.2),()=>faultCurrent(230,0),()=>solarEnergy(5,5,2),()=>averageLux(5000,0,0.5),()=>resistanceReading(-1,0,false)]) assert.throws(run,RangeError);
});
