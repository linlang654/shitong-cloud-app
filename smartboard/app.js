'use strict';
const $=s=>document.querySelector(s), esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const S={SY:'思雅店',TX:'庭轩店'}, status={free:'空闲',busy:'使用中',soon:'即将到期',urgent:'剩余 10 分钟内',overdue:'超时',repair:'维修中',disabled:'已停用',pending:'待到店',arrived:'已到店',completed:'已完成',cancelled:'已取消',expired:'已失效'}, role={admin:'管理员',manager:'门店负责人',staff:'员工'};
let user=null, store='SY', data=null, page='boards', filter='all', keyword='', rs='all', date='', serverOffset=0, modalSubmit=null, lookup=null;
const pages=[['boards','▦','设备总览'],['reservations','▤','预约管理'],['loans','⇄','借还记录'],['stats','▥','数据统计'],['manage','⚙','基础管理'],['settings','◉','系统设置']];
const canManage=()=>['admin','manager'].includes(user?.role), isAdmin=()=>user?.role==='admin';
let client=null;
function getClient(){
  if(client)return client;
  const c=window.SMARTBOARD_CONFIG||{};
  if(!c.supabaseUrl||!c.supabaseKey)throw Error('尚未配置 Supabase：请填写 config.js 后刷新。');
  if(!window.supabase)throw Error('Supabase SDK 加载失败，请检查网络。');
  if(c.supabaseKey.startsWith('sb_secret_'))throw Error('禁止在网页使用 secret key');
  if(c.supabaseKey.split('.').length===3){try{let v=c.supabaseKey.split('.')[1];let decoded=JSON.parse(atob(v.replace(/-/g,'+').replace(/_/g,'/')));if(decoded.role!=='anon')throw Error('仅允许 anon key');}catch(e){throw Error('请配置合法的 publishable key 或 anon key，禁止使用 service_role');}}
  else if(!c.supabaseKey.startsWith('sb_publishable_'))throw Error('请配置 publishable key 或 anon key');
  client=window.supabase.createClient(c.supabaseUrl,c.supabaseKey,{auth:{storageKey:'sst-smartboard-auth-v2',persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
  client.auth.onAuthStateChange((event)=>{if(event==='SIGNED_OUT')showLogin()});
  return client;
}
function staffLoginEmail(identifier) {
  const value = String(identifier || "").trim();
  if (value.includes("@")) return value.toLowerCase();
  if (!/^[a-z][a-z0-9_.-]{2,31}$/i.test(value)) throw Error("请输入员工邮箱或用户名");
  return value.toLowerCase() + "@staff.shitong.invalid";
}

async function api(path,payload){
  const c=getClient();let url=new URL(path,'https://smartboard.invalid'), action=url.pathname.split('/').pop(), result;
  if(action==='login'){result=await c.auth.signInWithPassword({email:staffLoginEmail(payload.username),password:payload.password});if(result.error)throw Error(result.error.message);return result.data;}
  if(action==='logout'){result=await c.auth.signOut({scope:'local'});if(result.error)throw Error(result.error.message);return {};}
    const d={...Object.fromEntries(url.searchParams),...(payload||{})};
  if(action==='package'){d.package_id=d.id;delete d.id;}
  if(action==='user'){delete d.password;}
  if(action==='me'){const ses=await c.auth.getSession();if(!ses.data.session)throw Error('请先登录');}
  result=await c.rpc('sb_v1',{action,payload:d});
  if(result.error){if(result.error.code==='42501'&&['me','state'].includes(action))showLogin();throw Error(result.error.message);}
  return result.data;
}
function exportCSV(type){if(!canManage())return;const rows=data[type]||[];const fields=type==='reservations'?['id','store','name','phone','start','qty','package','minutes','channel','order_no','note','status','operator']:['id','store','code','name','phone','package','minutes','channel','order_no','seat','started','due','ended','condition','note','return_note','operator','return_operator'];const safe=v=>{let s=String(v??'');if(/^[\s]*[=+@-]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};const csv='\ufeff'+[fields.join(','),...rows.map(r=>fields.map(k=>safe(k==='package'?pkg(r[k]):r[k])).join(','))].join('\r\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download=store+'-'+type+'-'+local().slice(0,10)+'.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function showLogin(){user=null;data=null;$('#content').replaceChildren();$('#who').replaceChildren();$('#app').classList.add('hidden');$('#login').classList.remove('hidden');if($('#modal').open)$('#modal').close()}
async function boot(){try{user=await api('/api/me');store=user.store||'SY';$('#login').classList.add('hidden');$('#app').classList.remove('hidden');$('#store').value=store;$('#store').disabled=!!user.store;$('#who').innerHTML=esc(user.username)+'<small>'+esc(role[user.role])+' · '+esc(user.store?S[user.store]:'全部门店')+'</small>';await refresh()}catch(e){showLogin();$('#login-error').textContent=e.message==='请先登录'?'':e.message}}
let refreshSeq=0;async function refresh(render=true){if(!user)return;const seq=++refreshSeq, selected=store;const next=await api('/api/state?store='+selected);if(!user||seq!==refreshSeq||selected!==store)return;data=next;serverOffset=Date.parse(data.server_time+'+08:00')-Date.now();if(render)draw()}
function now(){return new Date(Date.now()+serverOffset)}
function local(dt=now()){return new Date(dt.getTime()+8*3600000).toISOString().slice(0,16)}
function fmt(v){return v?esc(v.replace('T',' ').slice(0,16)):'—'}
function pkg(v){return data.packages.find(x=>x.id===v)?.name||v}
function elapsed(t,end){let n=Math.max(0,Math.floor(((end?Date.parse(end+'+08:00'):now().getTime())-Date.parse(t+'+08:00'))/60000));return `${Math.floor(n/60)}小时${String(n%60).padStart(2,'0')}分`}
function chip(s){return `<span class="chip ${esc(s)}">${esc(status[s]||s)}</span>`}
function btn(a,label,id='',cl='ghost'){return `<button type="button" class="${cl}" data-act="${a}" data-id="${esc(id)}">${label}</button>`}
function table(head,rows){return `<div class="table-wrap"><table><thead><tr>${head.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.length?rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join(''):`<tr><td colspan="${head.length}" class="empty">暂无记录</td></tr>`}</tbody></table></div>`}
function toast(msg){let el=$('#toast');el.textContent=msg;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2400)}
function draw(){if(!data||!user)return;const allowed=pages.filter(p=>!['stats','manage'].includes(p[0])||canManage()).filter(p=>p[0]!=='settings'||isAdmin());if(!allowed.some(x=>x[0]===page))page='boards';$('#nav').innerHTML=allowed.map(p=>`<button data-act="nav" data-id="${p[0]}" class="${p[0]===page?'active':''}">${p[1]}　${p[2]}</button>`).join('');$('#page-title').textContent=pages.find(p=>p[0]===page)[2];$('#content').innerHTML=({boards:boardsPage,reservations:resPage,loans:loansPage,stats:statsPage,manage:managePage,settings:settingsPage}[page])();tick()}
function boardsPage(){let b=data.boards,counts=[['all','设备总数',b.length],['free','当前空闲',b.filter(x=>x.status==='free').length],['inuse','使用中',b.filter(x=>x.loan_id).length],['alert','到期 / 超时',b.filter(x=>['soon','urgent','overdue'].includes(x.status)).length],['offline','维修 / 停用',b.filter(x=>['repair','disabled'].includes(x.status)).length]];let today=local().slice(0,10);let pending=data.reservations.filter(x=>x.status==='pending'&&x.start.startsWith(today)).sort((a,b)=>a.start.localeCompare(b.start));let upcoming=pending.filter(r=>r.start<=local(new Date(now().getTime()+30*60000)));let missing=Math.max(0,upcoming.reduce((a,r)=>a+r.qty,0)-counts[1][2]);let show=b.filter(x=>filter==='all'||filter===x.status||filter==='inuse'&&x.loan_id||filter==='alert'&&['soon','urgent','overdue'].includes(x.status)||filter==='offline'&&['repair','disabled'].includes(x.status));return `<div class="hero"><div><h2>${S[store]} · 设备实时看板</h2><p>今日待到店预约 ${pending.length} 笔 · 预约名额上限 ${data.settings.reserve_limit} 台</p></div><div class="actions">${btn('reserve','＋ 新增预约','','primary')}${btn('walk','＋ 现场借出')}</div></div>${missing?`<div class="notice">近期预约所需设备超过当前空闲数量 ${missing} 台，请尽快协调归还或联系客户。</div>`:''}<div class="stats">${counts.map(([k,n,v])=>`<button class="stat ${filter===k?'active':''}" data-act="filter" data-id="${k}"><small>${n}</small><div class="number">${v}</div><small>台设备</small></button>`).join('')}</div><div class="panel"><div class="section-head"><h2>设备状态</h2><span class="muted">${show.length} 台 · 自动更新</span></div><div class="grid">${show.map(x=>`<div class="board ${esc(x.status)}" ${x.due ? `data-board-due="${esc(x.due)}"` : ""}><div class="board-head"><span class="board-code">${esc(x.code)}</span>${chip(x.status)}</div><div class="board-info">${x.loan_id?`<b>${esc(x.name)}</b> · ${esc(x.phone)}<br>${esc(pkg(x.package))}<br>已用 <b data-start="${esc(x.started)}">${elapsed(x.started)}</b>${x.due?`<br>到期 ${fmt(x.due)}`:' · 不限时'}`:x.status==='free'?'当前无人使用，可登记借出':esc(x.note||'暂不可用')}</div><div class="actions">${x.loan_id?btn('return','归还',x.loan_id,'primary')+btn('swap','换板',x.loan_id)+btn('extend','调整',x.loan_id):x.status==='free'?btn('walk','借出登记',x.id,'primary')+(canManage()?btn('board','管理',x.id):''):canManage()?btn('board','管理',x.id):''}</div></div>`).join('')||'<div class="empty-board">暂无对应设备</div>'}</div></div><div class="panel"><div class="section-head"><h2>今日待到店预约</h2>${btn('nav','全部预约','reservations')}</div>${resTable(pending)}</div>`}
function matches(x){return !keyword||[x.name,x.phone,x.code,x.order_no,x.note,pkg(x.package)].some(v=>String(v??'').toLowerCase().includes(keyword.toLowerCase()))||lookup?.reservation_ids?.includes(x.id)&&page==='reservations'||lookup?.loan_ids?.includes(x.id)&&page==='loans'}
function filters(type){return `<div class="filters"><input id="search" value="${esc(keyword)}" placeholder="姓名 / 手机号 / 订单号 / 设备编号"><input id="day" type="date" value="${esc(date)}"><select id="rs">${(type==='res'?[['all','全部状态'],...['pending','arrived','completed','cancelled','expired'].map(k=>[k,status[k]])]:[['all','全部状态'],['active','使用中'],['returned','已归还']]).map(([k,n])=>`<option value="${k}" ${rs===k?'selected':''}>${n}</option>`).join('')}</select>${btn('search','查询')}${btn('clear','清空')}</div>`}
function resTable(r){return table(['预约时间','客户','数量','套餐 / 渠道','状态','操作'],r.map(x=>[fmt(x.start),`${esc(x.name)}<br><small>${esc(x.phone)}</small>`,`${x.qty} 台`,x.package ? `${esc(pkg(x.package))}<br><small>${esc(x.channel)}</small>` : '到店登记',chip(x.status),x.status==='pending'?`<div class="actions">${btn('checkin','到店借出',x.id,'primary')}${btn('editres','编辑',x.id)}${btn('cancelres','取消',x.id,'danger')}</div>`:'—']))}
function resPage(){let r=data.reservations.filter(x=>matches(x)&&(!date||x.start.startsWith(date))&&(rs==='all'||x.status===rs));return `<div class="panel"><div class="section-head"><h2>预约登记与查询</h2><div class="actions">${btn('reserve','＋ 新增预约','','primary')}${canManage()?btn('export','导出 CSV','reservations'):''}</div></div>${filters('res')}${resTable(r)}</div>`}
function loansPage(){let r=data.loans.filter(x=>matches(x)&&(!date||x.started.startsWith(date))&&(rs==='all'||rs==='active'&&!x.ended||rs==='returned'&&x.ended));return `<div class="panel"><div class="section-head"><h2>借还历史</h2><div class="actions">${btn('walk','＋ 现场借出','','primary')}${canManage()?btn('export','导出 CSV','loans'):''}</div></div>${filters('loan')}${table(['设备','客户','套餐 / 渠道','借出时间','归还时间','使用时长','员工','状态 / 操作'],r.map(x=>[esc(x.code),`${esc(x.name)}<br><small>${esc(x.phone)}</small>`,`${esc(pkg(x.package))}<br><small>${esc(x.channel)}</small>`,fmt(x.started),fmt(x.ended),x.ended?elapsed(x.started,x.ended):`<span data-start="${esc(x.started)}">${elapsed(x.started)}</span>`,esc(x.operator),x.ended?chip('completed'):`<div class="actions">${btn('return','归还',x.id,'primary')}${btn('swap','换板',x.id)}${btn('extend','调整',x.id)}</div>`]))}</div>`}
function statsPage(){let day=date||local().slice(0,10),l=data.loans.filter(x=>x.started.startsWith(day)),r=data.reservations.filter(x=>x.start.startsWith(day)),finished=l.filter(x=>x.ended),avg=finished.length?finished.reduce((a,x)=>a+(Date.parse(x.ended+'+08:00')-Date.parse(x.started+'+08:00'))/3600000,0)/finished.length:0;return `<div class="panel"><div class="section-head"><h2>${S[store]} · 单日运营统计</h2><input id="day" type="date" value="${day}">${btn('statday','查询')}</div><div class="stats">${[['借出次数',l.length],['预约笔数',r.length],['平均已完成时长',avg.toFixed(1)+'h'],['预约已到店',r.filter(x=>['arrived','completed'].includes(x.status)).length],['已完成超时',finished.filter(x=>x.due&&x.ended>x.due).length]].map(([n,v])=>`<div class="stat"><small>${n}</small><div class="number">${v}</div></div>`).join('')}</div><h3>套餐借出次数</h3>${data.packages.map(p=>{let n=l.filter(x=>x.package===p.id).length;return `<div class="bar-row"><span>${esc(p.name)}</span><progress max="${Math.max(1,l.length)}" value="${n}"></progress><b>${n} 次</b></div>`}).join('')}<p class="muted">统计基于当前已加载的最近2000条借还记录和1000条预约记录。</p></div>`}
function managePage(){return `<div class="panel"><div class="section-head"><h2>门店设备 · ${S[store]}</h2>${btn('board','＋ 新增设备','','primary')}</div>${table(['编号','设备状态','备注','操作'],data.boards.map(b=>[esc(b.code),chip(b.status),esc(b.note),b.loan_id?'使用中':btn('board','编辑',b.id)]))}</div>${isAdmin()?`<div class="panel"><div class="section-head"><h2>套餐设置 · 双店共用</h2>${btn('package','＋ 新增套餐','','primary')}</div>${table(['套餐名称','售价','时长','日期','状态','操作'],data.packages.map(p=>[esc(p.name),'¥'+p.price,p.minutes===null?'登记时指定':p.minutes===0?'不限时':p.minutes+' 分钟',({all:'全周',weekday:'周一至周四',weekend:'周五至周日'})[p.days],p.enabled?'启用':'停用',btn('package','编辑',p.id)]))}</div>`:''}`}
function settingsPage(){return `<div class="panel"><div class="section-head"><h2>${S[store]} · 预约规则</h2>${btn('rules','编辑规则','','primary')}</div><p>保留时间：${data.settings.hold} 分钟　周转缓冲：${data.settings.buffer} 分钟　同时预约名额上限：${data.settings.reserve_limit} 台　每笔占位：${data.settings.reservation_minutes} 分钟</p><div class="hint">预计占位时长用于计算预约名额，实际使用时长按到店后办理的套餐计算。在用设备一直占用库存，直到办理归还。</div></div><div class="panel"><div class="section-head"><h2>员工账号</h2>${btn('user','＋ 新增账号','','primary')}</div>${table(['用户名','角色','门店','状态','操作'],data.users.map(u=>[esc(u.username),role[u.role],S[u.store]||'全部',u.enabled?'启用':'停用',btn('user','编辑',u.id)]))}</div><div class="panel"><h2>最近操作日志</h2>${table(['时间','员工','操作','内容'],data.audit.map(a=>[fmt(a.at),esc(a.user),esc(a.action),esc(a.detail)]))}</div>`}
function tick() {
  if (!user) return;
  $("#clock").textContent = local().replace("T", " ");
  for (const timer of document.querySelectorAll("[data-start]")) timer.textContent = elapsed(timer.dataset.start);
  for (const card of document.querySelectorAll("[data-board-due]")) {
    const minutesLeft = (Date.parse(card.dataset.boardDue + "+08:00") - now().getTime()) / 60000;
    const phase = minutesLeft <= 0 ? "overdue" : minutesLeft <= 10 ? "urgent" : minutesLeft <= 30 ? "soon" : "busy";
    card.classList.remove("overdue", "urgent", "soon", "busy");
    card.classList.add(phase);
    const label = card.querySelector(".chip");
    label.className = "chip " + phase;
    label.textContent = minutesLeft <= 0 ? "超时 " + elapsed(card.dataset.boardDue) : status[phase];
  }
}

function field(n,label,v='',type='text',required=false,extra=''){return `<label>${label}<input name="${n}" type="${type}" value="${esc(v)}" ${required?'required':''} ${extra}></label>`}
function select(n,label,opts,val){return `<label>${label}<select name="${n}">${opts.map(([k,t])=>`<option value="${esc(k)}" ${String(k)===String(val)?'selected':''}>${esc(t)}</option>`).join('')}</select></label>`}
function area(n,label,v=''){return `<label class="full">${label}<textarea name="${n}">${esc(v)}</textarea></label>`}
function packages(val){return select('package','使用套餐',data.packages.filter(p=>p.enabled||p.id===val).map(p=>[p.id,p.name]),val||'smart4')}
function customerFields(customer = {}) {
  return field("name", "客户姓名", customer.name, "text", true)
    + field("phone", "手机号", customer.phone, "tel", true);
}

function checkoutFields() {
  return packages() + field("minutes", "自定义或次卡时长（0 为不限时）", "", "number", false, 'min="0" max="1440"')
    + select("channel", "购买渠道", ["小程序", "抖音", "门店", "其他"].map((key) => [key, key]), "小程序")
    + field("order_no", "订单编号（选填）")
    + area("note", "备注（次卡须填写搭配的基础套餐）");
}

function formData(){let f=new FormData($('#modal-form'));return Object.fromEntries(f.entries())}
function modal(title,html,callback){$('#modal-title').textContent=title;$('#modal-body').innerHTML=html;$('#modal-error').textContent='';modalSubmit=callback;$('#modal').showModal();$('#save').disabled=false}

function editRes(reservation) {
  const start = reservation?.start?.slice(0, 16) || local(new Date(now().getTime() + 3600000));
  modal(reservation ? "编辑预约" : "新增预约", `
    <div class="hint">${S[store]} · 到店后分配具体设备。</div>
    <div class="form-grid">
      ${field("start", "预计到店时间", start, "datetime-local", true)}
      ${field("qty", "预约设备数量", reservation?.qty || 1, "number", true, 'min="1" max="100"')}
      ${customerFields(reservation)}
    </div>`, (values) => api("/api/reserve", { ...values, id: reservation?.id, store }));
}

function boardChoices(selected){let b=data.boards.filter(b=>b.status==='free');return `<label>选择空闲设备</label><div class="checkgrid">${b.map(b=>`<label><input type="checkbox" name="board_ids" value="${b.id}" ${b.id===selected?'checked':''}>${esc(b.code)}</label>`).join('')||'<p>暂无空闲设备</p>'}</div>`}

function walk(id, reservation) {
  modal(reservation ? "预约客户到店借出" : "现场借出登记", `
    <div class="hint">${reservation ? esc(reservation.name) + " · 预约 " + reservation.qty + " 台" : S[store] + " · 借出后开始计时"}</div>
    ${boardChoices(id)}
    <div class="form-grid">
      ${reservation ? "" : customerFields()}
      ${checkoutFields()}
      ${field("seat", "座位编号（选填）")}
    </div>`,
  (values) => api("/api/borrow", {
    ...values, store, reservation_id: reservation?.id,
    board_ids: new FormData($("#modal-form")).getAll("board_ids").map(Number),
  }));
}

function confirmModal(title,body,callback){modal(title,`<div class="hint">${esc(body)}</div>`,callback)}
async function act(a,id){if(!data&&a!=='nav')return;let n=Number(id),r=data?.reservations.find(x=>x.id===n),l=data?.loans.find(x=>x.id===n),b=data?.boards.find(x=>x.id===n);switch(a){case'nav':page=id;filter='all';keyword='';date='';rs='all';lookup=null;draw();break;case'filter':filter=id;draw();break;case'reserve':editRes();break;case'editres':editRes(r);break;case'cancelres':confirmModal('取消预约','确认取消 '+r.name+' 的预约并释放名额？',()=>api('/api/cancel',{id:n,store}));break;case'checkin':walk(null,r);break;case'walk':walk(n||null);break;case'return':modal('设备归还',`<div class="hint">${esc(l.code)} · ${esc(l.name)} · 已用 ${elapsed(l.started)}</div>${select('condition','设备检查结果',[['正常','设备及工具正常'],['故障','存在异常，转维修']],'正常')}${area('note','异常或归还备注')}`,v=>api('/api/return',{...v,id:n,store}));break;case'swap':modal('更换设备',`<div class="hint">更换设备后保留原计时及客户记录。</div>${select('board_id','新设备',data.boards.filter(b=>b.status==='free').map(b=>[b.id,b.code]))}`,v=>api('/api/swap',{...v,id:n,store}));break;case'extend':modal('调整套餐 / 时长',`<div class="hint">时长从原始借出时间计算。修改的是本次借用记录，不会扣减次卡次数。</div>${packages(l.package)}${field('minutes','仅自定义/次卡填写时长（0=不限时）',l.minutes,'number',true,'min="0" max="1440"')}${field('extra_minutes','额外延长（分钟，选填）','','number',false,'min="1" max="1440"')}${area('note','补差价或调整原因')}`,v=>api('/api/extend',{...v,id:n,store}));break;case'board':modal(b?'编辑设备':'新增设备',field('code','唯一设备编号',b?.code||store+'-','text',true)+select('state','设备状态',[['ready','正常'],['repair','维修'],['disabled','停用']],b?.state||'ready')+area('note','备注',b?.note),v=>api('/api/board',{...v,id:b?.id,store}));break;case'package':{let p=data.packages.find(p=>p.id===id);modal(p?'编辑套餐':'新增套餐',field('name','套餐名称',p?.name,'text',true)+field('price','价格（元）',p?.price??0,'number',true,'min="0" step="0.01"')+field('minutes','时长（分钟，0=不限时，空白=登记时指定）',p?.minutes??'','number',false,'min="0" max="1440"')+select('days','使用日期',[['all','全周'],['weekday','周一至周四'],['weekend','周五至周日']],p?.days||'all')+select('enabled','状态',[[1,'启用'],[0,'停用']],p?.enabled===false?0:1),v=>api('/api/package',{...v,id:p?.id,enabled:v.enabled==='1',store}));break}case'rules':modal('修改预约规则',field('hold','预约保留时间（分钟）',data.settings.hold,'number',true,'min="0" max="180"')+field('buffer','周转缓冲时间（分钟）',data.settings.buffer,'number',true,'min="0" max="180"')+field('reservation_minutes','预计预约占位（分钟）',data.settings.reservation_minutes,'number',true,'min="30" max="1440"')+field('reserve_limit','同时预约名额上限',data.settings.reserve_limit,'number',true,'min="0" max="100"'),v=>api('/api/settings',{...v,store}));break;case'user':{let u=data.users.find(x=>x.id===n);modal(u?'编辑账号':'开通已有Auth账号权限','<div class="hint">请先在 Supabase Auth 创建或确认员工邮箱账号，再复制其 UUID。此处只管理拼豆板系统权限，不创建或修改洗护账号。</div>'+field('username','用户名',u?.username,'text',true)+field('auth_id','Supabase Auth 用户 UUID',u?.auth_id||'','text',true)+select('role','角色',[['staff','员工'],['manager','门店负责人'],['admin','管理员']],u?.role||'staff')+select('user_store','所属门店',Object.entries(S),u?.store||store)+select('enabled','状态',[[1,'启用'],[0,'停用']],u?.enabled===false?0:1),v=>api('/api/user',{...v,id:u?.id,enabled:v.enabled==='1',store}));break}case'export':exportCSV(id);break;case'clear':keyword='';date='';rs='all';lookup=null;draw();break;case'search':keyword=$('#search').value.trim();date=$('#day').value;rs=$('#rs').value;lookup=/^\+?\d[\d -]{5,23}$/.test(keyword)?await api('/api/search?store='+store+'&phone='+encodeURIComponent(keyword)):null;draw();break;case'statday':date=$('#day').value;draw();break}}
$("#login-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = event.target.querySelector("button");
  if (button.disabled) return;
  button.disabled = true;
  $("#login-error").textContent = "";
  try {
    await api("/api/login", Object.fromEntries(new FormData(event.target)));
    event.target.reset();
    await boot();
  } catch (error) {
    $("#login-error").textContent = error.message;
  } finally {
    button.disabled = false;
  }
});

$("#store").addEventListener("change", async (event) => {
  store = event.target.value;
  data = null;
  $("#content").textContent = "正在切换门店…";
  filter = "all";
  date = keyword = "";
  rs = "all";
  lookup = null;
  try { await refresh(); } catch (error) { toast(error.message); }
});
$("#refresh").onclick = () => refresh().catch((error) => toast(error.message));
$("#logout").onclick = async () => {
  try { await api("/api/logout", {}); } finally { showLogin(); }
};

let saving = false;
$("#close").onclick = $("#cancel").onclick = () => { if (!saving) $("#modal").close(); };
$("#modal").addEventListener("cancel", (event) => { if (saving) event.preventDefault(); });
$("#modal-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (saving || !modalSubmit) return;
  saving = $("#save").disabled = $("#cancel").disabled = $("#close").disabled = true;
  $("#modal-error").textContent = "";
  try {
    await modalSubmit(formData());
    $("#modal").close();
    toast("已保存");
    refresh().catch(() => toast("已保存，列表刷新失败。请点刷新重试。"));
  } catch (error) {
    $("#modal-error").textContent = error.message;
  } finally {
    saving = $("#save").disabled = $("#cancel").disabled = $("#close").disabled = false;
  }
});

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-act]");
  if (button) act(button.dataset.act, button.dataset.id).catch((error) => toast(error.message));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && event.target.id === "search") {
    event.preventDefault();
    act("search", "").catch((error) => toast(error.message));
  }
});
setInterval(tick, 1000);
setInterval(() => {
  if (user && !document.hidden && !$("#modal").open && !["search", "day", "rs"].includes(document.activeElement?.id)) {
    refresh().catch((error) => toast(error.message));
  }
}, 15000);
boot();
