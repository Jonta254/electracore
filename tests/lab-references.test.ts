import assert from "node:assert/strict";
import test from "node:test";
import { LABS } from "../app/labs/catalogue.ts";
import { COMPONENT_NOTES, LAB_REFERENCES, REFERENCES, RESEARCH_DATE } from "../app/labs/references.ts";
test("every lab has scoped primary references and equipment explanations",()=>{
  assert.ok(!Number.isNaN(Date.parse(RESEARCH_DATE)));
  for(const lab of LABS){
    assert.ok(COMPONENT_NOTES[lab.kind].length>=2,`${lab.slug}: missing equipment context`);
    assert.ok(LAB_REFERENCES[lab.kind].length>0,`${lab.slug}: missing reference`);
    for(const key of LAB_REFERENCES[lab.kind]){const r=REFERENCES[key];assert.equal(new URL(r.url).protocol,"https:");assert.ok(r.supports.length>20);assert.ok(r.limits.length>20);}
  }
});
