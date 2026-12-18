const test = require("node:test");
const assert = require("node:assert/strict");
const source = require("node:fs").readFileSync(require("node:path").join(__dirname,"../app.js"),"utf8");
const part = (start,end) => source.slice(source.indexOf(start),source.indexOf(end,source.indexOf(start)));
const barcode="261217028", item={barcode,id:"a",item_status:"已取件"};
function setup(first,second,user="u"){
  const session={data:{session:{user:{id:user}}}};
  const calls=[];
  const sb={ auth:{getSession:async()=>session,refreshSession:async()=>session},
    from(table){return {select(){return this},eq(_,b){calls.push(b);return this},in(_,bs){calls.push(...bs);return this},
    maybeSingle:async()=>table==="profiles"?{data:{role:"factory"}}:first,limit:async()=>second}}};
  const ctx={sb,currentUser:{id:"u"},ROLE_ACCESS:{factory:["admin","factory"]},text:String,
    factoryWashReturnLabel:i=>i.wash_decision==="return_pending"?"退洗":"",
    FACTORY_IN_OVERRIDE_STATUSES:new Set(["已取件"]),FACTORY_OUT_OVERRIDE_STATUSES:new Set(["已入厂"])};
  require("node:vm").runInNewContext(part("function factoryBarcodeText","async function queueFactoryBarcode")+
    part("function factoryReturnScanCheck","function rejectFactoryReturnScan")+
    part("function factoryScanStatusCheck","async function factoryScan("),ctx);
  return {...ctx,calls,read:()=>ctx.lookupFactoryItem(sb,"u",barcode)};
}
test("扫码隐藏字符和全角数字，保留缺位原码",()=>{
 const norm=setup().factoryBarcodeText;
 assert.equal(norm("２６１２１７０２８\u200b\u001d"),barcode);
 assert.equal(norm("26126051"),"26126051");
});
test("命中只查询一次",async()=>{
 const c=setup({data:item});assert.equal((await c.read()).data,item);assert.deepEqual(c.calls,[barcode]);
});
test("空结果、短暂断线与令牌失效精确重查",async()=>{
 for(const first of [{data:null},{error:{message:"offline"}},{status:401,error:{}}]){
 const c=setup(first,{data:[item]});assert.equal((await c.read()).data,item);assert.deepEqual(c.calls,[barcode,barcode]);}
});
test("换号、重复记录、其他条码及权限错误均不放行",async()=>{
 for(const next of [{data:[item,item]},{data:[{barcode:"261217027"}]},{status:403,error:{}}]){
 assert.equal((await setup({},next).read()).data,null);}
 assert.match((await setup({},{data:[item]},"v").read()).error.message,/登录/);
 assert.match((await setup({},{data:[]}).read()).error.message,/复查/);
});
test("已入库及退洗不得再次入库",()=>{
 const check=setup().factoryScanStatusCheck;
 assert.equal(check("factory_in","已取件").allowed,true);
 assert.equal(check("factory_in","已入厂").allowed,false);
 assert.equal(check("factory_in","已取件","return_pending").allowed,false);
 assert.equal(check("factory_out","已入厂").allowed,true);
});
