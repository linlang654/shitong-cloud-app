const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs");
const src=fs.readFileSync(require("node:path").join(__dirname,"../app.js"),"utf8");
const ctx={exceptionEvidencePaths:t=>t.evidence_paths||[]};
require("node:vm").runInNewContext(src.slice(src.indexOf("function relationOne("),src.indexOf("function hydrateExceptionTicketEvidence("))+src.slice(src.indexOf("const REPORT_PRESETS"),src.indexOf("function ensureExceptionTicketDialog"))+";this.presets=REPORT_PRESETS;",ctx);
const make=(ids,pos=[],note="")=>ctx.buildFactoryDescription(ids.map(i=>ctx.presets[i]),pos,note);
test("工厂一标多选合并同类风险并保留位置、备注",()=>{
 const s=make([0,1,2,3,5,6,15],["前胸","袖口"],"另有笔迹");
 assert.match(s,/前胸、袖口/);assert.match(s,/另有笔迹/);assert.match(s,/污渍、霉斑/);
 for(const part of ["可能脱落","清洗后可能加重"])assert.equal(s.split(part).length,2);
 assert.equal(make([],["背部"]),"");assert.equal(make([],[],"手填"),"① 手填");
});
test("工厂已有问题和风险分开，沟通按实际照片和处理建议生成",()=>{
 const ticket={description:make([8,9])};
 const a=ctx.factoryCustomerText(ticket);
 assert.match(a,/已脱落/);assert.doesNotMatch(a,/可能脱落|拍照留存/);
 assert.match(a,/麻烦确认一下是否同意清洗，谢谢！/);
 ticket.evidence_paths=["photo"];ticket.proposed_solution="建议退洗";
 assert.match(ctx.factoryCustomerText(ticket),/已拍照留存.*是否同意退洗/);
 ticket.proposed_solution="需要补差";assert.match(ctx.factoryCustomerText(ticket),/需要补差/);
});

test("工厂沟通使用订单姓名，避免重复称呼和手机号",()=>{
 for(const [orders,expected] of [[{customer_name:" 李明 "},"李明"],[[{customer_name:"小王同学"}],"小王"],[null,""],[{customer_name:"13800000000"},""]]){
   assert.ok(ctx.factoryCustomerText({orders,description:"污渍"}).startsWith(expected+"同学您好，"));
 }
});
