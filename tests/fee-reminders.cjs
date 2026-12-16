const test = require("node:test");
const assert = require("node:assert/strict");
const src = require("node:fs").readFileSync(require("node:path").join(__dirname,"../app.js"),"utf8");
const check = require("node:vm").runInNewContext("("+src.slice(src.indexOf("function feeWarnings("),src.indexOf("function feeMarkup(")).trim()+")");
const shoe = {product_name:"【深度精洗】运动鞋/球鞋/板鞋 多洗优惠",spec:"2双",item_status:"已入库",settlement_category_confirmed:true,settlement_category:"suede_shoe"};
const h = {...shoe, product_name:"衣鞋任选3件羽绒服/大衣/外套/裤子/鞋子",spec:"任选3件（限一件羽绒服/大衣/冲锋衣等）",settlement_category:"heavy_outerwear"};
const light = {...h,settlement_category:"light_outerwear"};
test("普通鞋按标提醒，手工精洗、退洗、已补、待确认跳过",()=>{
 const w=check([shoe,{...shoe,product_name:"【手工精洗】绒面鞋/麂皮鞋/雪地靴"},{...shoe,wash_decision:"return_pending"},{...shoe,settlement_category_confirmed:false},{...shoe,wash_decision:"supplement_confirmed"},{...shoe,settlement_category:"regular_shoe"}]);
 assert.equal(w.length,1);assert.equal(w[0].rows.length,1);
 assert.equal(check([{...shoe,product_name:"【薄款衣物精洗】外套",settlement_category:"heavy_outerwear"}]).length,1);
});
test("限一件、两套及不限款分别计算",()=>{
 assert.equal(check([h,light,light]).length,0);
 assert.match(check([h,h,light])[0].reason,/待核 1 件/);
 assert.equal(check([h,h,light,light,light,light]).length,0);
 assert.equal(check([h,h,light].map(i=>({...i,spec:"任选3件不限制"}))).length,0);
 assert.equal(check([h,{...h,wash_decision:"supplement_confirmed"},light]).length,0);
 assert.equal(check([h,h,light,shoe]).length,2);
 assert.equal(check([h,h,light,...[h,h,h].map(i=>({...i,spec:"任选3件不限制"}))]).length,1);
});
