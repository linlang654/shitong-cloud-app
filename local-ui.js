// Shared inline icons. No font or network dependency.
(() => {
  const icons = {
    grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
    overview: "M3 3h7v10H3z M14 3h7v6h-7z M3 17h7v4H3z M14 13h7v8h-7z",
    orders: "M5 3h14v19l-3.5-2-3.5 2-3.5-2L5 22z M9 8h6 M9 12h6 M9 16h3",
    fees: "M5 3h14v18l-3-2-4 2-4-2-3 2z M9 7l3 3 3-3 M9 11h6 M9 14h6 M12 10v7",
    exceptions: "M9 3h6v4H9z M9 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3 M12 11v3 M12 17h.01",
    batches: "m2 7 10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5",
    rules: "M3 6h4m4 0h10M3 12h10m4 0h4M3 18h4m4 0h10 M7 4h4v4H7z M13 10h4v4h-4z M7 16h4v4H7z",
    labels: "M3 5v14M7 5v14M10 5v10M14 5v14M18 5v10M21 5v14",
    reconciliation: "M3 4h18v16H3z M9 8l3 3 3-3 M9 12h6 M9 15h6 M12 11v6",
    settings: "M10 2h4l.7 2.4 2.2 1.3 2.5-.6 2 3.5-1.8 1.9v3l1.8 1.9-2 3.5-2.5-.6-2.2 1.3L14 22h-4l-.7-2.4-2.2-1.3-2.5.6-2-3.5 1.8-1.9v-3L2.6 8.6l2-3.5 2.5.6 2.2-1.3z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0",
    sidebar: "M3 4h18v16H3z M9 4v16 M16 9l-3 3 3 3",
    plus: "M5 12h14M12 5v14",
    search: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0 M16 16l5 5",
    upload: "M4 15v5h16v-5M12 15V3m-5 5 5-5 5 5",
    download: "M4 15v5h16v-5M12 3v12m5-5-5 5-5-5",
    refresh: "M20 10a8.1 8.1 0 0 0-14-4L3 9m0-5v5h5 M4 14a8.1 8.1 0 0 0 14 4l3-3m0 5v-5h-5",
    calendar: "M3 5h18v16H3z M3 10h18 M7 3v4 M17 3v4 M7 14h2 M12 14h2 M7 17h2",
    arrowRight: "M5 12h14m-6-6 6 6-6 6",
    chevronDown: "m6 9 6 6 6-6",
    arrowUp: "M12 20V4m-6 6 6-6 6 6",
    arrowDown: "M12 4v16m-6-6 6 6 6-6",
    user: "M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M4 21v-1a6 6 0 0 1 6-5h4a6 6 0 0 1 6 5v1",
    lock: "M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3",
    eye: "M2 12Q12-3 22 12 12 27 2 12z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
    eyeOff: "M3 3l18 18M10 5Q16 4 22 12l-3 4M5 8l-3 4q6 9 14 6 M10 10a3 3 0 0 0 4 4",
    logout: "M10 4H4v16h6 M10 12h11m-5-5 5 5-5 5",
    scan: "M3 8V4h5m8 0h5v4 M3 16v4h5m8 0h5v-4 M2 12h20M7 8v8M11 8v8M16 8v8",
    list: "M8 5h13M3 5h.2M8 12h13M3 12h.2M8 19h13M3 19h.2",
    box: "m3 7 9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M7.5 4.5l9 5",
    route: "M8 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M16 18a3 3 0 1 0 6 0 3 3 0 1 0-6 0 M8 6h10a3 3 0 0 1 0 6H6a3 3 0 0 0 0 6h10",
    camera: "M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",
    check: "m4 12 5 5L20 6",
    alert: "M10.4 4a1.8 1.8 0 0 1 3.2 0l8.2 14a1.8 1.8 0 0 1-1.6 2.7H3.8A1.8 1.8 0 0 1 2.2 18z M12 9v5 M12 17h.01",
    clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M12 7v5l3 2",
    truck: "M2 17V5h12v12H9 M14 9h5l3 4v4h-1 M2 17h2m10 0h2 M9 17.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0 M21 17.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",
    basket: "M2 9h20l-2 11H4z M6 9l4-6 M18 9l-4-6 M8 13v3 M12 13v3 M16 13v3",
    inbound: "M9 4H6L2 13v7h20v-7l-4-9h-3 M2 13h6l1.5 3h5L16 13h6 M12 2v10 M9 9l3 3 3-3",
    washer: "M4 2h16v20H4z M4 7h16 M7 4.5h2 M16 4.5h.1 M17 14.5a5 5 0 1 1-10 0 5 5 0 0 1 10 0 M7.5 14.5q2-2 4.5 0t4.5 0",
    shirt: "m2 6 6-3q4 5 8 0l6 3-2 6-3-1v10H7V11l-3 1z",
  };
  const icon = window.laundryIcon = (key, size = 18) =>
    `<svg class="ui-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[key] || icons.grid}"/></svg>`;

  document.querySelectorAll("[data-icon]").forEach(node => {
    node.innerHTML = icon(node.dataset.icon, node.closest(".dashboard-card,.alert-card") ? 23 : 17);
  });
  const brand = document.querySelector(".brand-mark");
  if (brand) {
    brand.innerHTML = icon("shirt", 24);
    brand.setAttribute("aria-hidden", "true");
  }
  const byId = id => document.getElementById(id);
  const signOut = byId("signOutBtn");
  if (signOut) signOut.insertAdjacentHTML("afterbegin", icon("logout", 16));

  for (const id of ["loginEmail", "loginPassword"]) {
    const field = byId(id);
    if (!field) continue;
    const password = id === "loginPassword";
    const wrap = document.createElement("div");
    wrap.className = "login-field";
    wrap.innerHTML = icon(password ? "lock" : "user", 19);
    field.before(wrap);
    wrap.append(field);
    if (!password) continue;
    field.autocomplete = "current-password";
    const toggle = document.createElement("button");
    toggle.className = "ghost reveal-password";
    toggle.type = "button";
    const show = visible => {
      field.type = visible ? "text" : "password";
      toggle.innerHTML = icon(visible ? "eyeOff" : "eye");
      toggle.setAttribute("aria-label", visible ? "隐藏密码" : "显示密码");
    };
    show(false);
    toggle.onclick = () => show(field.type === "password");
    signOut?.addEventListener("click", () => show(false));
    wrap.append(toggle);
  }
  if (document.body.dataset.appMode !== "admin") return;
  const nav = byId("adminNavigation");
  const toggle = nav.querySelector(".local-collapse");
  nav.querySelectorAll(".subtab").forEach(btn => {
    btn.title = btn.firstChild.textContent;
    btn.insertAdjacentHTML("afterbegin", icon(btn.dataset.adminSection, 19));
  });
  toggle.onclick = () => {
    const collapsed = document.body.classList.toggle("local-nav-collapsed");
    toggle.setAttribute("aria-expanded", String(!collapsed));
    toggle.title = collapsed ? "展开导航" : "折叠导航";
    toggle.setAttribute("aria-label", toggle.title);
  };
  const today = new Intl.DateTimeFormat("zh-CN", { month: "long", day: "numeric", weekday: "long", timeZone: "Asia/Shanghai" });
  const setDate = () => { byId("overviewDate").textContent = today.format(new Date()); };
  setDate();
  document.addEventListener("visibilitychange", setDate);
  const portal = document.querySelector(".portal");
  document.addEventListener("click", event => {
    if (!portal.contains(event.target) || event.target.closest(".tab")) portal.open = false;
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && portal.open) {
      portal.open = false;
      portal.querySelector("summary").focus();
    }
    if (event.key !== "/" || event.isComposing || event.ctrlKey || event.altKey || event.metaKey ||
        event.target.closest("input,select,textarea,[contenteditable]") ||
        !document.body.classList.contains("has-access") || document.querySelector("dialog[open]")) return;
    const field = document.querySelector("#adminView:not(.hidden) .admin-section:not(.hidden) :is(#orderSearch,#labelSearch,#exceptionSearch)") || byId("quickOrderSearch");
    if (!field.getClientRects().length) return;
    event.preventDefault();
    field.focus();
    field.select();
  });
  byId("quickOrder").addEventListener("submit", event => {
    event.preventDefault();
    if (!document.body.classList.contains("has-access")) return;
    const search = byId("quickOrderSearch");
    openOrderLookup(search.value.trim());
    search.value = "";
  });
  signOut.addEventListener("click", () => {
    byId("quickOrderSearch").value = "";
    portal.open = false;
  });
})();
