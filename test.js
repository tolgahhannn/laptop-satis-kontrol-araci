"use strict";
const assert=require("node:assert/strict");
const {checks,summarize,batteryHealth,report}=require("./checklist.js");
let tests=0;
function t(name,fn){fn();tests++;console.log("PASS",name);}
t("initial unknown",()=>assert.equal(summarize({}).unknown,12));
t("valid counts",()=>assert.deepEqual(summarize({screen:"pass",keyboard:"fail",ports:"na"}),{pass:1,fail:1,unknown:9,na:1,total:12,reviewed:2,applicable:11}));
t("unknown status",()=>assert.equal(summarize({screen:"__proto__"}).unknown,12));
t("unknown property ignored",()=>assert.equal(summarize({other:"pass"}).pass,0));
t("all pass",()=>assert.equal(summarize(Object.fromEntries(checks.map(([k])=>[k,"pass"]))).reviewed,12));
t("battery ratio",()=>assert.deepEqual(batteryHealth(50000,40000),{status:"ok",percent:80}));
t("missing",()=>assert.equal(batteryHealth("",40000).status,"missing"));
t("invalid zero",()=>assert.equal(batteryHealth(0,40000).status,"invalid"));
t("invalid negative",()=>assert.equal(batteryHealth(50000,-1).status,"invalid"));
t("above design",()=>assert.equal(batteryHealth(50000,51000).status,"review"));
t("invalid nan",()=>assert.equal(batteryHealth("abc",40000).status,"invalid"));
t("report no identifiers",()=>{const r=report({screen:"fail",serial:"secret"},"","");assert.equal(r.items.length,12);assert.equal(r.items[0].status,"Sorun var");assert(!JSON.stringify(r).includes("secret"));});
console.log("TOTAL",tests);
