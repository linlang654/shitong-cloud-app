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
 assert.match(a,/麻烦确认一下是否同意清洗，谢谢您的理解！/);
 ticket.evidence_paths=["photo"];ticket.proposed_solution="建议退洗";
 assert.match(ctx.factoryCustomerText(ticket),/已拍照留存.*是否同意原样退回/);
 ticket.proposed_solution="需要补差";assert.match(ctx.factoryCustomerText(ticket),/核对差价/);
});

test("工厂沟通使用订单姓名，避免重复称呼和手机号",()=>{
 for(const [orders,expected] of [[{customer_name:" 李明 "},"李明"],[[{customer_name:"小王同学"}],"小王"],[null,""],[{customer_name:"13800000000"},""]]){
   assert.ok(ctx.factoryCustomerText({orders,description:"污渍"}).startsWith(expected+"同学您好，"));
 }
});

test("旧工单只转换编号标准话术，保留手写记录",()=>{
 const ticket={description:"① LOGO或印花在清洗过程中可能脱落。\n② 填充物已有结坨或分布不均，已有跑绒或掉绒现象，清洗后可能加重。\n③ 物品存在污渍，会在保护面料的前提下尽量处理，无法保证完全去除。\n④ 袖口有笔迹"};
 const original=ticket.description;
 assert.ok(ctx.factoryCustomerText(ticket).includes(make([0,2,3,6],[],"袖口有笔迹")));
 assert.equal(ticket.description,original);
 assert.equal(ctx.previousReportText("① 特殊印字在清洗过程中可能脱落。"),"① 特殊印字在清洗过程中可能脱落。");
});
test("新工单复制保留各异常类别和精简护理话术",()=>{
 for(let i=0;i<20;i++){
  const body=make([i]);
  assert.ok(body.length>10 && body.length<75);
  assert.equal(ctx.previousReportText(body),body);
 }
 assert.match(make([0]),/保护性清洗/);assert.match(make([2]),/蓬松整理/);assert.match(make([3]),/针对性处理/);
});
