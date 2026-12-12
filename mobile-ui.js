/* Role workspaces. Keep scanning, task updates and uploads in app.js. */
(() => {
  const role = document.body.dataset.appMode;
  if (!["factory", "courier"].includes(role)) return;
  const $ = id => document.getElementById(id);
  const workspace = document.querySelector(".workspace");
  const mobile = matchMedia("(max-width: 760px)");
  const element = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  const icon = (key, size = 18) => {
    const span = element("span", "work-icon");
    span.setAttribute("aria-hidden", "true");
    span.innerHTML = window.laundryIcon(key, size);
    return span;
  };
  const top = () => window.scrollTo({ top: 0, behavior: "instant" });
  const jumpTo = node => node.scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    block: "start",
  });
  document.querySelector(".work-overdue-panel h2").prepend(icon("clock", 17));
  const bar = element("nav", "mobile-role-nav");
  bar.setAttribute("aria-label", "手机工作台导航");
  workspace.append(bar);

  function tab(key, glyph, label, action) {
    const button = element("button", "mobile-nav-btn");
    button.type = "button";
    button.dataset.mobileTab = key;
    button.append(icon(glyph, 21), element("span", "", label));
    button.onclick = action;
    bar.append(button);
    return button;
  }

  function active(key) {
    for (const button of bar.children) {
      if (button.dataset.mobileTab === key) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    }
  }

  if (role === "factory") {
    const scanner = document.querySelector(".scanner-panel");
    const daily = document.querySelector(".factory-daily-panel");
    const pending = $("factoryPendingPanel");
    const exceptions = $("factoryExceptionDialog");
    scanner.dataset.mobileView = "scan";
    daily.dataset.mobileView = "daily";
    pending.dataset.mobileView = "pending";

    // The queue actions stay next to their heading on desktop and dock above the phone tabs.
    const actions = document.querySelector(".factory-batch-actions");
    const jump = element("button", "ghost mobile-queue-jump", "核对明细");
    jump.type = "button";
    jump.prepend(icon("list"));
    jump.onclick = () => jumpTo(document.querySelector(".factory-scan-queue-panel"));
    actions.prepend(jump);
    const manual = document.querySelector(".factory-manual-scan");
    manual.before($("factoryCameraToggleBtn"));
    const history = document.querySelector(".scan-history-panel");
    const detail = element("details", "mobile-history");
    detail.append(element("summary", "", "最近处理记录"));
    history.before(detail);
    detail.append(history);
    detail.open = !mobile.matches;
    mobile.addEventListener("change", () => { detail.open = !mobile.matches; });

    function stopCamera() {
      if (workspace.dataset.mobileView === "scan" && !$("factoryCameraPanel").classList.contains("hidden")) {
        $("factoryCameraToggleBtn").click();
      }
    }

    function view(key) {
      if (exceptions.open) exceptions.close();
      if (key !== "scan") stopCamera();
      workspace.dataset.mobileView = key;
      active(key);
      if (key === "daily" && daily.classList.contains("is-collapsed")) $("factoryDailyCollapseBtn").click();
      if (key === "pending") pending.open = true;
      if (mobile.matches || key === "scan") top();
      else jumpTo(key === "daily" ? daily : pending);
    }

    tab("scan", "scan", "扫码作业", () => view("scan"));
    tab("daily", "list", "出入库清单", () => view("daily"));
    tab("pending", "box", "待办物品", () => view("pending"));
    const entry = tab("exception", "alert", "异常工单", () => {
      if (!exceptions.open) $("factoryExceptionBtn").click();
      else $("factoryExceptionBody").scrollTop = 0;
    });
    new MutationObserver(() => {
      if (exceptions.open && mobile.matches) {
        stopCamera();
        active("exception");
      } else {
        active(workspace.dataset.mobileView);
      }
    }).observe(exceptions, { attributes: true, attributeFilter: ["open"] });
    const badge = element("span", "mobile-nav-count");
    entry.append(badge);
    const workCount = $("factoryExceptionWorkCount");
    const syncBadge = () => {
      const count = workCount.classList.contains("hidden") ? 0 : Number(workCount.textContent.match(/\d+/)?.[0]) || 0;
      badge.textContent = count ? String(count) : "";
      badge.hidden = !count;
    };
    new MutationObserver(syncBadge).observe(workCount, { attributes: true, childList: true, subtree: true, characterData: true });
    syncBadge();
    view("scan");
    return;
  }

  const list = $("courierRouteTaskList");
  const search = $("courierSearch");
  const dateToggle = $("routeDateToggle");
  const notice = $("mobileCourierNotice");
  document.querySelector(".route-search").prepend(icon("search"));
  $("refreshCourierBtn").prepend(icon("refresh"));
  dateToggle.prepend(icon("calendar"));

  function toggleDate(open) {
    dateToggle.setAttribute("aria-expanded", String(open));
    const selected = $("courierPickupDate").value;
    dateToggle.classList.toggle("is-filtered", Boolean(selected));
    dateToggle.setAttribute("aria-label", selected ? "历史日期 " + selected : "历史日期");
  }
  dateToggle.onclick = () => toggleDate(dateToggle.getAttribute("aria-expanded") !== "true");
  $("courierPickupDate").addEventListener("change", () => toggleDate(true));
  $("courierTodayBtn").addEventListener("click", () => { toggleDate(false); active("route"); });
  toggleDate(Boolean($("courierPickupDate").value));
  search.addEventListener("focus", () => active("search"));
  search.addEventListener("blur", () => active("route"));

  const clearOverdue = () => {
    notice.textContent = "";
    if (courierOverdueFilter) {
      courierOverdueFilter = "";
      renderCourierRouteTasks();
    }
  };
  function showSection(selector, key) {
    clearOverdue();
    const target = list.querySelector(selector);
    if (!target) {
      active("route");
      top();
      notice.textContent = key === "processed" ? "当前没有已处理记录" : "当前没有未来预约";
      return;
    }
    target.open = true;
    active(key);
    jumpTo(target);
  }

  tab("route", "route", "待办路线", () => { clearOverdue(); active("route"); top(); });
  tab("processed", "check", "已处理", () => showSection(".courier-route-processed", "processed"));
  const future = tab("future", "calendar", "未来预约", () => showSection(".courier-future-pickups", "future"));
  tab("search", "search", "搜索", () => { notice.textContent = ""; top(); search.focus(); });
  active("route");

  // Rebuild only when the app replaces the route results, not when a user opens a task.
  function enhanceRoutes() {
    future.hidden = !list.querySelector(".courier-future-pickups");
    if (future.hidden && future.hasAttribute("aria-current")) active("route");
    const cockpit = list.querySelector(".courier-route-cockpit");
    if (!cockpit || cockpit.dataset.mobileEnhanced) return;
    cockpit.dataset.mobileEnhanced = "1";
    notice.textContent = "";
    const areas = list.querySelectorAll(".courier-route-list [data-route-area]");
    if (!areas.length) return;
    const picker = element("div", "mobile-building-picker");
    const label = element("label", "picker-label", "切换楼栋");
    label.htmlFor = "routeBuildingSelect";
    label.prepend(icon("route"));
    const select = element("select", "input");
    select.id = label.htmlFor;
    select.setAttribute("aria-label", "切换待办楼栋");
    for (const area of areas) {
      const school = area.closest(".courier-route-school").querySelector("summary").firstChild.textContent.trim();
      const campus = area.closest(".courier-route-campus").querySelector("summary").firstChild.textContent.trim();
      const building = area.querySelector("summary strong").textContent.trim();
      const counts = area.querySelector("summary span").textContent.trim();
      const selected = area.classList.contains("active");
      const option = element("option", "", [school, campus, building].join("·") + (selected ? "" : "　" + counts));
      option.value = area.dataset.routeArea;
      option.selected = selected;
      select.append(option);
    }
    select.onchange = () => { active("route"); selectCourierPickupArea(select.value); };
    const locate = element("button", "ghost", "看任务");
    locate.type = "button";
    locate.setAttribute("aria-label", "定位到当前楼栋的任务");
    locate.onclick = () => {
      const current = list.querySelector(".courier-route-area.active");
      if (!current) return;
      current.closest(".courier-route-school").open = true;
      current.closest(".courier-route-campus").open = true;
      current.open = true;
      active("route");
      jumpTo(current);
    };
    picker.append(label, select, locate);
    cockpit.after(picker);
  }
  new MutationObserver(enhanceRoutes).observe(list, { childList: true });
  enhanceRoutes();
})();
