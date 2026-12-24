const ENVIRONMENT_PARAM = new URLSearchParams(window.location.search).get("env") === "original"
  ? "original"
  : "temporary";
const IS_TEMP_ENVIRONMENT = ENVIRONMENT_PARAM === "temporary";
const CONFIG_KEY = IS_TEMP_ENVIRONMENT
  ? "shitong_cloud_supabase_config_temporary"
  : "shitong_cloud_supabase_config";
const AFTER_SALES_PHONE = "15599157072";
const APP_BUILD = (() => {
  const scriptUrl = document.currentScript?.src || "";
  const scriptVersion = scriptUrl ? new URL(scriptUrl, window.location.href).searchParams.get("v") : "";
  return scriptVersion || new URLSearchParams(window.location.search).get("build") || "";
})();
const DEFAULT_SUPABASE_CONFIG = {
  url: "https://ukzjgjfefqlyeqecqyiz.supabase.co",
  anonKey: "sb_publishable_OAwXdqIPnQqYHUJj4Md-pw_HAFIMMcO",
};
const TEMP_SUPABASE_CONFIG = {
  url: "https://bjlimqtrkdokmjpdcraa.supabase.co",
  anonKey: "sb_publishable_ogvv4aULMe1_13Tla4y-ZQ_JLOdEoCt",
};
const HOUR_MS = 60 * 60 * 1000;
const ORDER_OVERDUE_STAGES = {
  "overdue-pickup": { label: "下单后未取件", responsible: "配送员", hours: 48, countId: "dashOverduePickup" },
  "overdue-record": { label: "取件后未录单", responsible: "工厂负责人（胖哥）", hours: 24, countId: "dashOverdueRecord" },
  "overdue-outbound": { label: "入厂后未出库", responsible: "工厂负责人（胖哥）", hours: 72, countId: "dashOverdueOutbound" },
  "overdue-delivery": { label: "出库后未送达", responsible: "配送员", hours: 48, countId: "dashOverdueDelivery" },
};
const CLOSED_ORDER_STATUSES = ["已送达", "已退单", "已完结"];
const RECENT_ORDER_LIMIT = 500;
const ORDER_MANAGEMENT_PAGE_SIZE = 50;
const LABEL_PAGE_SIZE = 50;
const LAUNDRY_PERFORMANCE_WRITES_ENABLED = Number(APP_BUILD) >= 127;
const FACTORY_SCAN_COMMIT_CHUNK_SIZE = 50;
const LAUNDRY_PERFORMANCE_READS_ENABLED = Number(APP_BUILD) >= 127;
const naturalTextCollator = new Intl.Collator("zh-CN", { numeric: true, sensitivity: "base" });
const ORDER_MANAGEMENT_SELECT = "*, order_items(id,barcode,item_status,product_name,spec)";
const APP_MODE = document.body?.dataset.appMode || new URLSearchParams(window.location.search).get("page") || "admin";
const STAFF_USERNAME_DOMAIN = "staff.shitong.invalid";
const ROLE_LABELS = {
  admin: "后台",
  courier: "配送员",
  factory: "工厂",
  student: "学生查询",
};
const ROLE_ACCESS = {
  admin: ["admin"],
  courier: ["admin", "courier"],
  factory: ["admin", "factory"],
};
const ORDER_STATUSES = ["待取件", "待补取", "已取件", "未找到", "已入厂", "已出库", "配送中", "已送达", "已退单", "已完结", "异常"];
const ITEM_STATUSES = ["待取件", "待补取", "已取件", "未找到", "已入厂", "清洗中", "已出库", "配送中", "已送达", "异常", "退洗"];
const ORDER_EDITABLE_STATUSES = ORDER_STATUSES.filter((status) => !["待补取", "已退单", "已完结"].includes(status));
const ITEM_EDITABLE_STATUSES = ITEM_STATUSES.filter((status) => status !== "待补取");
const FACTORY_IN_OVERRIDE_STATUSES = new Set(["待取件", "待补取", "已取件", "未找到", "异常"]);
const FACTORY_OUT_OVERRIDE_STATUSES = new Set(["待取件", "待补取", "已取件", "未找到", "异常", "已入厂", "清洗中", "退洗"]);
const FACTORY_PENDING_OUT_STATUSES = ["已入厂", "清洗中", "退洗"];
const SETTLEMENT_UNCONFIRMED = "unconfirmed";
const SETTLEMENT_OTHER = "other";
const WASH_DECISION_NORMAL = "normal";
const WASH_DECISION_SUPPLEMENT_PENDING = "supplement_pending";
const WASH_DECISION_SUPPLEMENT_CONFIRMED = "supplement_confirmed";
const WASH_DECISION_RETURN_PENDING = "return_pending";
const WASH_DECISION_RETURNED = "returned";
const WASH_DECISION_RETURN_CANCELLED = "return_cancelled";
const UNPICKED_ITEM_STATUSES = new Set(["待取件", "待补取", "未找到"]);
const RETURN_DELIVERY_BUCKET = "return-delivery-proof";
const RETURN_DELIVERY_MAX_BYTES = 10 * 1024 * 1024;
const RETURN_DELIVERY_TARGET_BYTES = 600 * 1024;
const RETURN_DELIVERY_STORED_MAX_BYTES = 800 * 1024;
const DELIVERY_PROOF_PUBLIC_URL = `https://linlang654.github.io/shitong-cloud-app/p.html?env=${ENVIRONMENT_PARAM}&c=`;
const EXCEPTION_OPEN_STATUSES = ["待客服", "待客户", "处理中"];
const EXCEPTION_HANDLING_OPTIONS = [
  { key: "pending", label: "待确认" },
  { key: "wash_approved", label: "同意清洗" },
  { key: "return_wash", label: "退洗" },
  { key: "rewash", label: "返洗" },
  { key: "other", label: "其他处理" },
];
const EXCEPTION_TICKET_TYPES = ["材质风险", "清洗效果", "原有破损", "受潮", "漏取/补取", "返洗", "退洗", "补差", "少件/串单", "配送异常", "其他异常"];
const PICKUP_OPEN_STATUSES = new Set(["待取件", "未找到"]);
const RETRY_PICKUP_OPEN_STATUSES = new Set(["待补取", "未找到"]);
const WASH_DECISION_OPTIONS = [
  { key: WASH_DECISION_NORMAL, label: "正常洗护（无需差价）", adjustmentType: "none" },
  { key: WASH_DECISION_SUPPLEMENT_PENDING, label: "待补差，暂不清洗", adjustmentType: "supplement" },
  { key: WASH_DECISION_SUPPLEMENT_CONFIRMED, label: "已补差，继续清洗", adjustmentType: "supplement" },
  { key: WASH_DECISION_RETURN_PENDING, label: "不洗，待退回", adjustmentType: "none" },
  { key: WASH_DECISION_RETURNED, label: "已退洗并退回", adjustmentType: "none" },
  { key: WASH_DECISION_RETURN_CANCELLED, label: "未取件退单（直接完结）", adjustmentType: "none" },
];
const DEFAULT_SETTLEMENT_CATEGORIES = [
  { key: "regular_shoe", label: "休闲鞋/运动鞋/帆布鞋/板鞋", shortLabel: "普通鞋", unit: "双", detail: "含网面普通鞋；特殊材质和靴类需另选" },
  { key: "suede_shoe", label: "绒面/鹿皮/翻毛皮", shortLabel: "绒面/鹿皮", unit: "双", detail: "绒面、鹿皮、麂皮、翻毛皮鞋" },
  { key: "short_boot", label: "短靴/雪地靴/大黄靴", shortLabel: "短靴类", unit: "双", detail: "普通短靴、雪地靴、大黄靴、棉靴" },
  { key: "tall_boot", label: "中高靴/高筒靴", shortLabel: "中高靴", unit: "双", detail: "超过脚踝的中筒靴、高筒靴" },
  { key: "tshirt", label: "T恤", shortLabel: "T恤", unit: "件", detail: "T恤、短袖、长袖、Polo衫" },
  { key: "pants_skirt", label: "短裙/短裤/牛仔裤/普通西裤", shortLabel: "裤裙类", unit: "件", detail: "含休闲裤、普通西裤" },
  { key: "knit_shirt", label: "毛衣/卫衣/衬衫", shortLabel: "毛衣衬衫", unit: "件", detail: "毛衣、卫衣、衬衫" },
  { key: "light_outerwear", label: "短夹克/薄外套/防晒衣/普通西装外套", shortLabel: "薄外套", unit: "件", detail: "短夹克、薄外套、防晒衣、普通西装外套" },
  { key: "heavy_outerwear", label: "冲锋衣/风衣/羽绒服/棉服/毛呢大衣", shortLabel: "厚款衣物", unit: "件", detail: "含羊毛、羊绒、呢子大衣" },
  { key: "dress_formal", label: "连衣裙/马面裙/普通礼服", shortLabel: "礼服裙装", unit: "件", detail: "连衣裙、马面裙、普通礼服" },
  { key: "luxury_fur", label: "奢侈品鞋类/皮草护理", shortLabel: "奢侈品/皮草", unit: "件", detail: "奢侈品鞋类和皮草护理" },
  { key: SETTLEMENT_OTHER, label: "其他品类", shortLabel: "其他品类", unit: "件", detail: "未在售或临时收取的物品，需填写实际名称和代工价", isOther: true },
];
let SETTLEMENT_CATEGORIES = DEFAULT_SETTLEMENT_CATEGORIES.map((category, index) => ({ ...category, isActive: true, sortOrder: (index + 1) * 10 }));
let ALL_SETTLEMENT_CATEGORIES = [...SETTLEMENT_CATEGORIES];
const STUDENT_TIMELINE_STEPS = [
  { key: "ordered", label: "下单", statuses: [] },
  { key: "picked", label: "已取件待清洗", statuses: ["已取件"] },
  { key: "factory", label: "已入厂清洗中", statuses: ["已入厂", "清洗中"] },
  { key: "outbound", label: "已出库待配送", statuses: ["已出库", "配送中"] },
  { key: "delivered", label: "已送达", statuses: ["已送达", "已退单", "已完结"] },
];

let sb = null;
let currentUser = null;
let currentProfile = null;
let scanStream = null;
let scanTimer = null;
let scanControls = null;
let scanSession = 0;
let torchEnabled = false;
let scannerIsActive = false;
let factoryScanMode = "";
let factoryScanBusy = false;
let factoryCameraExpanded = false;
let factoryScanSuccessCount = 0;
let factoryScanFailureCount = 0;
let factoryLastSeenBarcode = "";
let factoryLastSeenAt = 0;
const factoryLabelBatch = [];
const factoryScanQueue = [];
let factoryDailyScans = [];
let factoryScanHistoryView = null;
let factoryDailyOutboundGroups = [];
let factoryDailyOutboundBatches = [];
let factoryDailyActiveOutboundBatchKey = "";
let factoryDailyActiveTab = "out";
let factoryScanBatchSchemaAvailable = null;
let factoryItemRows = [];
let factoryItemTotalCount = 0;
let factoryPendingView = "";
let factoryOverdueFilter = "";
let factoryOverdueExtraRows = [];
let factoryOverdueReadFailed = false;
let factoryOverduePending = false;
let factoryItemLoadVersion = 0;
let factoryReturnWork = null;
let factoryOrderSearchRows = [];
let factoryOrderSearchBusy = false;
const FACTORY_EXCEPTION_PAGE_SIZE = 20;
const TICKET_PHOTO_LIMIT = 6;
const TICKET_PHOTO_MAX_BYTES = 100 * 1024 * 1024;
const ticketPhotoSelections = new WeakMap();
let factoryExceptionRows = [];
let factoryExceptionPage = 0;
let factoryExceptionContext = null;
let factoryExceptionLoad = null;
let factoryExceptionLoadVersion = 0;
let factoryExceptionLoaded = false;
let factoryExceptionSearchTimer;
let factoryExceptionSubmission = null;
let factoryExceptionBadgeVersion = 0;
let factoryWorkContext = null;
let factoryWorkBusy = false;
const factoryExceptionPhotosBusy = new Set();
const factorySelectedOutboundOrders = new Set();
const factoryProcessedBarcodes = new Set();
const factoryScanHistory = [];
let recognitionRules = [];
const imagePreviewMap = new Map();
let orderManagementRows = [];
let orderManagementLoad = null;
let orderNotePage = null;
let orderNoteEdit = null;
let orderNoteSaving = false;
let orderOverdueLoad = null;
const orderStatusEditsBusy = new Set();
let orderStatusStatsTimer;
let orderDashboardFilter = "";
let pendingDashboardOrderStatus = null;
let pendingOrderKeyword = null;
const DASHBOARD_ORDER_STATUSES = {
  "pickup-today": "未取件（含补取）",
  "pending-in": "待入库",
  "pending-out": "待出库",
  "pending-return": "待送回",
  exceptions: "待处理异常",
};
const DASHBOARD_ORDER_EXCEPTION_MATCH = "exception_note.neq.,school.eq.学校未识别,campus.eq.校区未识别,building.eq.楼栋未识别,order_status.eq.异常,order_status.eq.未找到";
let courierDashboardFilter = "";
let courierOverdueFilter = "";
let courierOverdueReadFailed = false;
let courierOverdueReady = false;
let factoryDashboardFilter = "";
let courierPickupTaskRows = [];
let courierRetryTaskRows = [];
let courierReturnTaskRows = [];
let courierTaskLoadVersion = 0;
let courierTaskReads = 0;
let courierTaskScope = null;
let courierSearchTimer;
let courierTaskLoadErrors = [];
let courierActivePickupAreaKey = "";
let courierPickupDateInitialized = false;
let courierPickupBusyTaskId = "";
let courierPickupScrollToNext = false;
let courierReturnOrderGroups = [];
let courierReturnBusyTaskId = "";
const courierReturnProofFiles = new Map();
let currentExceptionRows = [];
let currentExceptionTickets = [];
let exceptionLoadVersion = 0;
let adminExceptionArchive;
let exceptionSearchOffsetObserver = null;
let exceptionActionMessage = "";
let exceptionTicketSchemaAvailable = null;
let exceptionTicketSchemaError = "";
let exceptionTicketBusy = false;
let exceptionTicketContext = null;
const exceptionTicketUploadedPhotos = new WeakMap();
let exceptionHandlingContext = null;
let exceptionEvidencePreviewTimer = null;
let retryPickupSchemaAvailable = null;
let retryPickupSchemaError = "";
let reconciliationSummary = null;
let reconciliationRecord = null;
let settlementSchemaAvailable = null;
let settlementSchemaError = "";
let washAdjustmentSchemaAvailable = null;
let washAdjustmentSchemaError = "";
let settlementCatalogAvailable = null;
let settlementCatalogLoad;
let settlementCatalogError = "";
const settlementCatalogDraft = new Map();
let settlementCatalogSearch = "";
let settlementCatalogActiveOnly = true;
let labelReviewRows = [];
let labelLoadedScope = null;
let labelRowsById = new Map();
let activeWashAdjustmentRow = null;
let activeWashAdjustmentSelect = null;
let labelVisibleRows = [];
let labelPage = 0;
let labelSearchTimer;
let labelSearchPending = false;
let labelLoad = null;
let refreshLoad = null;
const labelSettlementDrafts = new Map();
const labelSearchTextCache = new WeakMap();
const labelSelectedItems = new Set();
let washOrderImportBusy = false;
let labelExportBusy = false;
let labelBulkSaveBusy = false;
let washPrintBatches = new Map();
let selectedWashPrintBatchId = "";
let washPrintBatchRequest = null;
let washPrintBatchBusy = false;
const mergeWashLabelDates = new Set();
const mergeWashLabelExcluded = new Set();
let mergeWashLabelRows = [];
let mergeWashLabelExportBusy = false;
let manualOrderRequestId = "";
let manualOrderBusy = false;

const $ = (id) => document.getElementById(id);
const on = (id, eventName, handler) => $(id)?.addEventListener(eventName, handler);

function text(value) {
  return String(value ?? "").replace(/_x000d_/gi, "\n").replace(/\s+/g, " ").trim();
}

function settlementCategoryDefinition(key) {
  return ALL_SETTLEMENT_CATEGORIES.find((category) => category.key === text(key))
    || DEFAULT_SETTLEMENT_CATEGORIES.find((category) => category.key === text(key))
    || null;
}

function validSettlementCategoryKey(key) {
  return Boolean(settlementCategoryDefinition(text(key)));
}

function selectableSettlementCategoryKey(key) {
  return SETTLEMENT_CATEGORIES.some((category) => category.key === text(key));
}

function settlementCategoryLabel(key, short = false) {
  const category = settlementCategoryDefinition(key);
  if (!category) return "待确认";
  return short ? category.shortLabel : category.label;
}

function settlementCategoryOptions(selectedKey = SETTLEMENT_UNCONFIRMED) {
  const selected = validSettlementCategoryKey(selectedKey) ? selectedKey : SETTLEMENT_UNCONFIRMED;
  const choices = [...SETTLEMENT_CATEGORIES];
  const selectedDefinition = settlementCategoryDefinition(selected);
  if (selectedDefinition && !choices.some((category) => category.key === selectedDefinition.key)) {
    choices.unshift({ ...selectedDefinition, inactive: true });
  }
  return [
    `<option value="${SETTLEMENT_UNCONFIRMED}" ${selected === SETTLEMENT_UNCONFIRMED ? "selected" : ""}>请选择结算品类</option>`,
    ...choices.map((category) => `<option value="${category.key}" ${selected === category.key ? "selected" : ""}>${escapeHtml(category.label)}${category.inactive ? "（已停用）" : ""}</option>`),
  ].join("");
}

function normalizeSettlementCatalogRow(row, index = 0) {
  return {
    key: text(row?.key),
    groupName: text(row?.group_name) || "未分组",
    label: text(row?.label),
    shortLabel: text(row?.short_label) || text(row?.label),
    unit: text(row?.unit) === "双" ? "双" : "件",
    detail: text(row?.detail) || text(row?.group_name),
    retailPrice: row?.retail_price === null || row?.retail_price === undefined ? null : numberValue(row.retail_price),
    costPrice: row?.cost_price === null || row?.cost_price === undefined ? null : numberValue(row.cost_price),
    isActive: Boolean(row?.is_active),
    sortOrder: numberValue(row?.sort_order) || index,
    source: text(row?.source),
    isOther: text(row?.key) === SETTLEMENT_OTHER,
  };
}

async function loadSettlementCatalog(force = false) {
  if (!sb) return false;
  if (!force && settlementCatalogAvailable !== null) return settlementCatalogAvailable;
  const client = sb;
  const userId = currentUser?.id;
  if (settlementCatalogLoad?.client === client && settlementCatalogLoad.userId === userId) {
    if (!force) return settlementCatalogLoad.promise;
    await settlementCatalogLoad.promise;
    if (sb !== client || currentUser?.id !== userId) return false;
  }
  const load = { client, userId };
  load.promise = readSettlementCatalog(load);
  settlementCatalogLoad = load;
  try { return await load.promise; }
  finally { if (settlementCatalogLoad === load) settlementCatalogLoad = null; }
}

async function readSettlementCatalog({ client, userId }) {
  const { data, error } = await client.from("settlement_catalog").select("*").order("sort_order", { ascending: true }).order("label", { ascending: true });
  if (sb !== client || currentUser?.id !== userId) return false;
  settlementCatalogAvailable = !error;
  settlementCatalogError = error?.message || "";
  if (error || !(data || []).length) {
    ALL_SETTLEMENT_CATEGORIES = DEFAULT_SETTLEMENT_CATEGORIES.map((category, index) => ({ ...category, isActive: true, sortOrder: (index + 1) * 10 }));
    SETTLEMENT_CATEGORIES = [...ALL_SETTLEMENT_CATEGORIES];
    return false;
  }
  ALL_SETTLEMENT_CATEGORIES = data.map(normalizeSettlementCatalogRow).filter((category) => category.key && category.label);
  SETTLEMENT_CATEGORIES = ALL_SETTLEMENT_CATEGORIES
    .filter((category) => category.isActive || category.isOther)
    .sort((left, right) => left.sortOrder - right.sortOrder || left.label.localeCompare(right.label, "zh-CN"));
  if (!SETTLEMENT_CATEGORIES.some((category) => category.key === SETTLEMENT_OTHER)) {
    const fallbackOther = DEFAULT_SETTLEMENT_CATEGORIES.find((category) => category.key === SETTLEMENT_OTHER);
    SETTLEMENT_CATEGORIES.push({ ...fallbackOther, isActive: true, sortOrder: 9999 });
  }
  return true;
}

async function detectSettlementSchemaAvailability(force = false) {
  if (!sb) return false;
  if (!force && settlementSchemaAvailable !== null) return settlementSchemaAvailable;
  const { error } = await sb.from("order_items").select("settlement_category,settlement_other_name,settlement_other_unit,settlement_cost_snapshot").limit(1);
  settlementSchemaAvailable = !error;
  settlementSchemaError = error?.message || "";
  return settlementSchemaAvailable;
}

function settlementMigrationMessage() {
  return "结算品类数据库字段尚未启用，请在 Supabase SQL Editor 执行最新版 supabase-admin-upgrade.sql 后刷新页面。";
}

async function detectWashAdjustmentSchemaAvailability(force = false) {
  if (!sb) return false;
  if (!force && washAdjustmentSchemaAvailable !== null) return washAdjustmentSchemaAvailable;
  const { error } = await sb.from("order_items").select("wash_decision,price_adjustment_type,price_adjustment_amount,wash_decision_reason,wash_decision_note").limit(1);
  washAdjustmentSchemaAvailable = !error;
  washAdjustmentSchemaError = error?.message || "";
  return washAdjustmentSchemaAvailable;
}

function washAdjustmentMigrationMessage() {
  return "退洗数据库字段尚未启用，请在 Supabase SQL Editor 执行 supabase-return-wash-migration.sql 后刷新页面。";
}

async function detectExceptionTicketSchemaAvailability(force = false) {
  if (!sb) return false;
  if (!force && exceptionTicketSchemaAvailable !== null) return exceptionTicketSchemaAvailable;
  const { error } = await sb.from("exception_tickets").select("id,status,evidence_paths").limit(1);
  exceptionTicketSchemaAvailable = !error;
  exceptionTicketSchemaError = error?.message || "";
  return exceptionTicketSchemaAvailable;
}

function exceptionTicketMigrationMessage() {
  return "异常工单数据库尚未启用，请在 Supabase SQL Editor 执行 supabase-exception-tickets-migration.sql 后刷新页面。地址修正功能仍可继续使用。";
}

async function detectRetryPickupSchemaAvailability(force = false) {
  if (!sb) return false;
  if (!force && retryPickupSchemaAvailable !== null) return retryPickupSchemaAvailable;
  const { error } = await sb.from("pickup_retry_tasks").select("id,status,pickup_date").limit(1);
  retryPickupSchemaAvailable = !error;
  retryPickupSchemaError = error?.message || "";
  return retryPickupSchemaAvailable;
}

function retryPickupMigrationMessage() {
  return "补取任务数据库尚未启用，请先执行 supabase-repickup-migration.sql。普通取件仍可继续使用。";
}

async function detectFactoryScanBatchSchemaAvailability(force = false) {
  if (!sb) return false;
  if (!force && factoryScanBatchSchemaAvailable !== null) return factoryScanBatchSchemaAvailable;
  const { error } = await sb.from("factory_scans").select("batch_key").limit(1);
  factoryScanBatchSchemaAvailable = !error;
  return factoryScanBatchSchemaAvailable;
}

function washDecisionDefinition(key) {
  return WASH_DECISION_OPTIONS.find((option) => option.key === text(key)) || WASH_DECISION_OPTIONS[0];
}

function washDecisionLabel(item) {
  return washDecisionDefinition(item?.wash_decision).label;
}

function washDecisionIsReturn(item) {
  return [WASH_DECISION_RETURN_PENDING, WASH_DECISION_RETURNED, WASH_DECISION_RETURN_CANCELLED].includes(text(item?.wash_decision));
}

function factoryWashReturnLabel(item) {
  if (item.wash_decision === WASH_DECISION_RETURN_CANCELLED) return "已退单";
  if (item.wash_decision === WASH_DECISION_RETURNED) return "已退回";
  if (item.wash_decision === WASH_DECISION_RETURN_PENDING || item.item_status === "退洗") return "退洗";
  return "";
}

function washSupplementAmount(item) {
  return washDecisionDefinition(item?.wash_decision).adjustmentType === "supplement"
    ? numberValue(item.price_adjustment_amount)
    : 0;
}

function factoryItemNeedsOutbound(item) {
  return ["已入厂", "清洗中"].includes(text(item?.item_status))
    || (text(item?.item_status) === "退洗" && item?.wash_decision === WASH_DECISION_RETURN_PENDING);
}

function normalizeRecognitionText(value) {
  return text(value).replace(/\s+/g, "").toLowerCase();
}

function isUnresolvedDormValue(value, type) {
  const normalized = text(value);
  if (!normalized) return true;
  if (type === "school") return normalized === "学校未识别";
  if (type === "campus") return normalized === "校区未识别";
  if (type === "building") return normalized === "楼栋未识别";
  return /未识别/.test(normalized);
}

function isDormComplete(values) {
  return !isUnresolvedDormValue(values.school, "school")
    && !isUnresolvedDormValue(values.campus, "campus")
    && !isUnresolvedDormValue(values.building, "building");
}

function isRecognitionReviewNote(value) {
  return /未识别学校|未识别校区|未识别楼栋|地址推测，?待确认|楼栋与校区不匹配，?待确认/.test(text(value));
}

function cleanRecognitionNote(value) {
  return text(value)
    .split(/[；;]/)
    .map(text)
    .filter(Boolean)
    .filter((part) => !/^(未识别学校|未识别校区|未识别楼栋|地址推测，?待确认|楼栋与校区不匹配，?待确认)$/.test(part))
    .join("；");
}

function appendRecognitionNote(value, note) {
  const parts = text(value).split(/[；;]/).map(text).filter(Boolean);
  if (note && !parts.includes(note)) parts.push(note);
  return parts.join("；");
}

function recognitionTier(dorm) {
  if (!isDormComplete(dorm)) return "review";
  if (Number(dorm.recognitionConfidence || 0) >= 90 && !locationNeedsReview(dorm.school, dorm.campus, dorm.building)) return "high";
  if (Number(dorm.recognitionConfidence || 0) > 0 && Number(dorm.recognitionConfidence || 0) < 70) return "review";
  if (isRecognitionReviewNote(dorm.note)) return "confirm";
  if (dorm.recognitionSource === "rule" || dorm.recognitionSource === "form") return "high";
  return "confirm";
}

function numberValue(value) {
  const matched = String(value ?? "").match(/-?\d+(?:\.\d+)?/);
  return matched ? Number(matched[0]) : 0;
}

function phoneValue(value) {
  return String(value ?? "").replace(/\D/g, "");
}

function pad(value, size = 2) {
  return String(value).padStart(size, "0");
}

function normalizeOrderMobile(value) {
  const formatted = String(value ?? "").normalize("NFKC").replace(/[\s()-]/g, "");
  const phone = formatted.replace(/^(?:\+86|0086|86)(?=1[3-9]\d{9}$)/, "");
  return /^1[3-9]\d{9}$/.test(phone) ? phone : "";
}

function parseDate(value) {
  if (!value && value !== 0) return null;
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value;
  if (typeof value === "number") {
    const excelEpoch = new Date(Date.UTC(1899, 11, 30));
    const date = new Date(excelEpoch.getTime() + value * 86400000);
    return Number.isNaN(date.getTime()) ? null : date;
  }
  const raw = String(value).trim();
  if (!raw) return null;
  const normalized = (raw.includes("T") ? raw : raw.replace(/\./g, "-")).replace(/\//g, "-");
  const isoLike = normalized.includes("T") ? normalized : normalized.replace(" ", "T");
  const browserSafe = isoLike.replace(/(\.\d{3})\d+(?=Z|[+-]\d{2}:\d{2}$)/, "$1");
  const date = new Date(browserSafe);
  return Number.isNaN(date.getTime()) ? null : date;
}

function dateOnly(value) {
  const date = parseDate(value);
  if (!date) return "";
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function isoOrNull(value) {
  const date = parseDate(value);
  return date ? date.toISOString() : null;
}

function todayDate() {
  return dateOnly(new Date());
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function parseDateOnly(value) {
  const [year, month, day] = String(value || "").split("-").map(Number);
  if (!year || !month || !day) return null;
  return new Date(year, month - 1, day);
}

function businessBatchDateFromOrder(order) {
  if (order.source === "douyin") {
    const pickupDate = relationOne(order.pickup_tasks).pickup_date;
    if (pickupDate) return pickupDate;
  }
  const base = parseDate(order.pay_time) || parseDate(order.order_time) || parseDate(order.created_at);
  if (!base) return "";
  const batchDate = new Date(base);
  if (base.getHours() >= 18) batchDate.setDate(batchDate.getDate() + 1);
  return dateOnly(batchDate);
}

function currentBusinessBatchDate() {
  const now = new Date();
  if (now.getHours() >= 18) now.setDate(now.getDate() + 1);
  return dateOnly(now);
}

function businessBatchWindow(batchDateText) {
  const end = parseDateOnly(batchDateText) || new Date();
  end.setHours(18, 0, 0, 0);
  const start = addDays(end, -1);
  return { start, end };
}

function businessBatchLabel(batchDateText) {
  const { start, end } = businessBatchWindow(batchDateText);
  return `${dateOnly(start)} 18:00 - ${dateOnly(end)} 18:00`;
}

function escapeHtml(value) {
  return text(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);
}

function setMessage(targetId, message, tone = "hint") {
  const target = $(targetId);
  if (!target) return;
  target.innerHTML = `<p class="${tone}">${escapeHtml(message)}</p>`;
}

function setConnectionStatus(message, state = "checking") {
  const target = $("connectionStatus");
  if (!target) return;
  target.textContent = message;
  target.dataset.state = state;
}

function loadConfig() {
  const fallbackConfig = IS_TEMP_ENVIRONMENT ? TEMP_SUPABASE_CONFIG : DEFAULT_SUPABASE_CONFIG;
  try {
    const saved = JSON.parse(localStorage.getItem(CONFIG_KEY) || "{}");
    return {
      url: saved.url || fallbackConfig.url,
      anonKey: saved.anonKey || fallbackConfig.anonKey,
    };
  } catch {
    return fallbackConfig;
  }
}

function populateConfigInputs(config = loadConfig()) {
  if ($("supabaseUrl")) $("supabaseUrl").value = config.url || "";
  if ($("supabaseAnonKey")) $("supabaseAnonKey").value = config.anonKey || "";
}

async function saveConfig() {
  const config = {
    url: text($("supabaseUrl")?.value).replace(/\/rest\/v1\/?$/, ""),
    anonKey: text($("supabaseAnonKey")?.value),
  };
  if (!config.url || !config.anonKey) {
    setMessage("configMessage", "请完整填写 Project URL 和 Publishable Key。", "warn");
    return;
  }
  setMessage("configMessage", "正在检查新连接…");
  try {
    const probe = window.supabase.createClient(config.url, config.anonKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
    const { error } = await probe.from("profiles").select("id").limit(1);
    if (error) throw error;
  } catch (error) {
    setMessage("configMessage", `连接检查失败：${error.message || error}`, "warn");
    return;
  }
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
  await initSupabase();
  setMessage("configMessage", "连接配置已保存，数据库连接正常。", "success");
}

async function initSupabase() {
  const config = loadConfig();
  populateConfigInputs(config);
  if (config.url && config.anonKey && window.supabase) {
    settlementSchemaAvailable = washAdjustmentSchemaAvailable = exceptionTicketSchemaAvailable = retryPickupSchemaAvailable = null;
    settlementCatalogAvailable = factoryScanBatchSchemaAvailable = null;
    sb = window.supabase.createClient(config.url, config.anonKey);
    setConnectionStatus("连接中…", "checking");
    if (APP_MODE === "student") {
      if ($("sessionLabel")) $("sessionLabel").textContent = "公开查询";
      setConnectionStatus("已连接", "connected");
      setAuthGate(false);
    } else {
      await refreshSession();
    }
    if ($("deliveryProofState")) await loadDeliveryProof();
  } else {
    sb = null;
    if ($("sessionLabel")) $("sessionLabel").textContent = "未连接";
    setConnectionStatus("数据库尚未连接，请联系管理员", "error");
    setAuthGate(false);
  }
}

function requireClient() {
  if (!sb) {
    setMessage("authMessage", "数据库尚未连接，请联系管理员。", "warn");
    return false;
  }
  return true;
}

async function refreshSession(verifiedUser = null) {
  if (!sb) return;
  const client = sb;
  const { data, error } = verifiedUser ? { data: { user: verifiedUser }, error: null } : await client.auth.getUser();
  if (sb !== client) return;
  const missingSession = error && /session.*missing|auth session missing/i.test(error.message || "");
  if (error && !missingSession) {
    currentUser = null;
    currentProfile = null;
    if ($("sessionLabel")) $("sessionLabel").textContent = "连接失败";
    setConnectionStatus("数据库连接失败，请联系管理员", "error");
    setAuthGate(false);
    setMessage("authMessage", "暂时无法连接，请稍后重试。", "warn");
    return;
  }
  setConnectionStatus("已连接", "connected");
  currentUser = data?.user || null;
  currentProfile = null;
  if (!currentUser) {
    if ($("sessionLabel")) $("sessionLabel").textContent = APP_MODE === "student" ? "公开查询" : "已连接，未登录";
    $("signOutBtn")?.classList.add("hidden");
    $("loginPanel")?.classList.remove("hidden");
    setAuthGate(false);
    return;
  }
  const userId = currentUser.id;
  const result = await client.from("profiles").select("id,name,role").eq("id", userId).maybeSingle();
  if (sb !== client || currentUser?.id !== userId) return;
  currentProfile = result.data || null;
  const roleName = currentProfile?.role === "admin" ? "管理员" : ROLE_LABELS[currentProfile?.role] || "未设置角色";
  if ($("sessionLabel")) $("sessionLabel").textContent = `${currentProfile?.name || currentUser.email} · ${roleName}`;
  $("signOutBtn")?.classList.remove("hidden");
  $("loginPanel")?.classList.add("hidden");
  const isAllowed = canUseCurrentPage();
  setAuthGate(isAllowed);
  if (isAllowed) await refreshAll();
}

async function login() {
  if (!requireClient()) return;
  const client = sb;
  const identifier = text($("loginEmail").value);
  const password = $("loginPassword").value;
  if (!identifier || !password) return setMessage("authMessage", "请输入邮箱或用户名和密码。", "warn");
  const email = staffLoginEmail(identifier);
  if (!email) return setMessage("authMessage", "用户名请使用 3 至 32 位字母、数字、点、横线或下划线，并以字母开头。", "warn");
  setMessage("authMessage", "正在登录…");
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  if (sb !== client) return;
  if (error) return setMessage("authMessage", `登录失败：${error.message}`, "warn");
  if ($("loginPassword")) $("loginPassword").value = "";
  await refreshSession(data?.user);
}

function staffLoginEmail(identifier) {
  const value = text(identifier);
  if (value.includes("@")) return value;
  if (!/^[a-z][a-z0-9_.-]{2,31}$/i.test(value)) return "";
  return `${value.toLowerCase()}@${STAFF_USERNAME_DOMAIN}`;
}

async function signOut() {
  if ($("feePanel")) {
    $("feePanel").hidden = true;
    $("feePanel").request = null;
    $("feeList").replaceChildren();
    $("feeScope").value = "";
    $("feeSearch").value = $("feeReason").value = "";
    $("feeSearch").oninput = $("feeReason").onchange = null;
  }
  if (!sb) return;
  await sb.auth.signOut();
  currentUser = null;
  currentProfile = null;
  courierPickupBusyTaskId = "";
  courierReturnBusyTaskId = "";
  courierTaskScope = null;
  clearTimeout(courierSearchTimer);
  manualOrderRequestId = "";
  $("manualOrderForm")?.reset();
  $("manualOrderItems")?.replaceChildren();
  $("manualOrderMessage")?.replaceChildren();
  $("adminManualOrderStatus")?.replaceChildren();
  $("orderManualOrderStatus")?.replaceChildren();
  orderNotePage = null;
  orderNoteEdit = null;
  orderNoteSaving = false;
  $("orderNoteDialog")?.close();
  $("adminOrderDeleteStatus")?.replaceChildren();
  $("manualOrderDialog")?.close();
  if ($("sessionLabel")) $("sessionLabel").textContent = "已连接，未登录";
  $("signOutBtn")?.classList.add("hidden");
  $("loginPanel")?.classList.remove("hidden");
  setAuthGate(false);
}

function canUseCurrentPage() {
  if (APP_MODE === "student") return true;
  const allowedRoles = ROLE_ACCESS[APP_MODE] || ROLE_ACCESS.admin;
  const role = currentProfile?.role || "";
  return allowedRoles.includes(role);
}

function setAuthGate(isAllowed) {
  const requiresLogin = APP_MODE !== "student";
  document.querySelectorAll("[data-auth-only]").forEach((node) => node.classList.toggle("hidden", requiresLogin && !isAllowed));
  document.querySelectorAll("[data-guest-only]").forEach((node) => node.classList.toggle("hidden", !requiresLogin || isAllowed));
  document.querySelectorAll("[data-new-manual-order]").forEach((button) => {
    button.classList.toggle("hidden", !isAllowed || !canCreateDouyinOrder());
  });
  document.body?.classList.toggle("has-access", requiresLogin && isAllowed);
  if (!isAllowed && $("exceptionHandlingDialog")) {
    exceptionHandlingContext = null;
    $("exceptionHandlingDialog").close();
  }
  if (APP_MODE === "factory" && !isAllowed) {
    resetFactoryExceptionView();
    factoryReturnWork = null;
    factoryScanHistoryView = null;
    factoryDailyActiveTab = "out";
    $("factoryScanHistoryViewForm")?.reset();
    $("factoryScanHistoryViewList")?.replaceChildren();
    if ($("factoryScanHistoryViewStatus")) $("factoryScanHistoryViewStatus").textContent = "";
    $("factoryReturnScanAlert")?.classList.add("hidden");
    if ($("factoryReturnScanDetail")) $("factoryReturnScanDetail").textContent = "";
    if ($("factoryPendingWashReturnSearch")) $("factoryPendingWashReturnSearch").value = "";
    if (factoryPendingView === "pending-wash-return") renderFactoryPendingItems();
  }
  if (!isAllowed) {
    factoryWorkContext = null;
    exceptionTicketContext = null;
    $("factoryWorkDialog")?.close();
    $("exceptionTicketDialog")?.close();
  }
  if (requiresLogin && currentUser && !isAllowed) {
    setMessage("authMessage", `当前账号角色为“${currentProfile?.role || "未设置"}”，不能进入${ROLE_LABELS[APP_MODE] || "此"}页面。`, "warn");
  } else {
    setMessage("authMessage", "");
  }
}

function switchView(viewName) {
  if (APP_MODE === "admin") {
    const dedicatedPages = {
      courier: "./courier.html",
      factory: "./factory.html",
      student: "./track.html",
    };
    if (dedicatedPages[viewName]) {
      const params = new URLSearchParams();
      params.set("env", ENVIRONMENT_PARAM);
      if (APP_BUILD) params.set("build", APP_BUILD);
      const buildQuery = params.size ? `?${params.toString()}` : "";
      window.location.href = `${dedicatedPages[viewName]}${buildQuery}`;
      return;
    }
  }
  document.querySelectorAll(".tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.view === viewName));
  document.querySelectorAll(".view").forEach((view) => view.classList.add("hidden"));
  $(`${viewName}View`)?.classList.remove("hidden");
  if (APP_MODE === "admin" && sb && currentUser) {
    if (viewName === "courier") loadCourierTasks();
    if (viewName === "factory") loadFactoryItems();
    if (viewName === "admin") loadAdmin();
  }
}

function applyRouteFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const page = params.get("page") || params.get("view");
  if (APP_MODE === "admin" && ["courier", "factory", "student", "track"].includes(page)) {
    const target = page === "student" || page === "track" ? "track" : page;
    const routeParams = new URLSearchParams();
    routeParams.set("env", ENVIRONMENT_PARAM);
    if (params.has("build")) routeParams.set("build", params.get("build"));
    window.location.replace(`./${target}.html${routeParams.size ? `?${routeParams.toString()}` : ""}`);
    return;
  }
  const routeMap = {
    admin: "admin",
    courier: "courier",
    factory: "factory",
    student: "student",
    track: "student",
  };
  if (!routeMap[page] || APP_MODE !== "admin") return;
  document.body.classList.add("route-page", `route-${routeMap[page]}`);
  switchView(routeMap[page]);
}

function openOrderLookup(keyword) {
  pendingOrderKeyword = keyword;
  openDashboardTarget("all");
}

function switchAdminSection(sectionName) {
  document.querySelectorAll(".subtab").forEach((tab) => tab.classList.toggle("active", tab.dataset.adminSection === sectionName));
  document.querySelectorAll(".admin-section").forEach((section) => section.classList.add("hidden"));
  $(`admin${sectionName[0].toUpperCase()}${sectionName.slice(1)}`)?.classList.remove("hidden");
  const active = document.querySelector(".subtab.active");
  if ($("sectionTitle") && active) $("sectionTitle").textContent = active.title || active.textContent;
  if (active) {
    const nav = active.parentElement;
    if (nav.scrollWidth > nav.clientWidth) nav.scrollLeft = active.offsetLeft - nav.offsetLeft - 10;
  }
  window.scrollTo?.(0, 0);
  if (APP_MODE === "admin" && sb && currentUser) loadAdminSection(sectionName);
}

function openDashboardTarget(target) {
  const stage = Object.hasOwn(DASHBOARD_ORDER_STATUSES, target);
  const overdue = target === "overdue" || target.startsWith("overdue-");
  if (!stage && !overdue && target !== "all") return;
  if (target !== "all") pendingOrderKeyword = null;
  pendingDashboardOrderStatus = stage ? target : "";
  orderDashboardFilter = overdue ? target : "";
  for (const id of ["orderSearch", "orderStartDate", "orderEndDate"]) {
    if ($(id)) $(id).value = "";
  }
  switchAdminSection("orders");
}

function renderActiveFilter(targetId, label, scope) {
  const target = $(targetId);
  if (!target) return;
  if (!label) {
    target.classList.add("hidden");
    target.innerHTML = "";
    return;
  }
  target.innerHTML = `<span>${escapeHtml(label)}</span><button class="ghost small-btn" type="button" data-clear-dashboard-filter="${scope}">清除筛选</button>`;
  target.classList.remove("hidden");
}

function clearDashboardFilter(scope) {
  if (scope === "courier") {
    courierDashboardFilter = "";
    loadCourierTasks();
  }
  if (scope === "factory") {
    factoryDashboardFilter = "";
    loadFactoryItems();
  }
}

function field(row, names) {
  for (const name of names) {
    if (row[name] !== undefined && row[name] !== null && String(row[name]).trim() !== "") return row[name];
  }
  const entries = Object.entries(row || {});
  for (const name of names) {
    const normalizedName = text(name).replace(/\s+/g, "");
    const matched = entries.find(([key, value]) => {
      const normalizedKey = text(key).replace(/\s+/g, "");
      return normalizedKey.includes(normalizedName) && value !== undefined && value !== null && String(value).trim() !== "";
    });
    if (matched) return matched[1];
  }
  return "";
}

function formField(row) {
  return text(field(row, ["表单信息", "表单内容", "表单", "用户表单", "买家留言", "备注", "订单备注"]));
}

function paid(row) {
  return text(field(row, ["状态", "订单状态"])) === "已支付";
}

function refunded(row) {
  const refundStatus = text(field(row, ["退款状态", "退款单状态", "售后状态", "退款处理状态"]))
    .replace(/\s+/g, "");
  if (/^(?:退款已取消|已取消退款|退款取消|退款申请已取消|已撤销退款)$/.test(refundStatus)) return false;
  return numberValue(field(row, ["退款金额", "已退款金额", "退款"])) > 0;
}

function isPriceAdjustmentRow(row) {
  const product = `${field(row, ["商品名称", "商品"])} ${field(row, ["规格", "规格名称"])}`;
  return /补差价|补差专拍|补款专拍|差价补拍/.test(product);
}

function isWashOrder(row) {
  if (isPriceAdjustmentRow(row)) return false;
  const merchant = text(field(row, ["所属商家", "商家", "门店"]));
  const product = `${field(row, ["商品名称", "商品"])} ${field(row, ["规格", "规格名称"])} ${field(row, ["表单信息", "备注"])}`;
  if (/洗护|洗衣|洗鞋|干洗|事事超级洗护/.test(merchant)) return true;
  if (/自营/.test(merchant) && /鞋|衣|服|精洗|清洗|洗护|洗鞋|羽绒服|大衣|窗帘|毛衣|皮衣/.test(product)) return true;
  return false;
}

function importKey(row) {
  return [
    field(row, ["订单号", "订单编号"]),
    field(row, ["商品名称", "商品"]),
    field(row, ["规格", "规格名称"]),
    field(row, ["实付款", "实际支付", "付款金额"]),
    field(row, ["下单时间", "创建时间"]),
  ].map(text).join("|");
}

function fillSharedFields(rows) {
  const grouped = new Map();
  rows.forEach((row) => {
    const orderNo = text(field(row, ["订单号", "订单编号"]));
    if (!orderNo) return;
    if (!grouped.has(orderNo)) grouped.set(orderNo, []);
    grouped.get(orderNo).push(row);
  });
  const sharedFields = ["所属商家", "姓名", "电话", "收货地址", "表单信息", "状态", "退款状态", "退款单状态", "售后状态", "退款处理状态", "退款金额", "下单时间", "付款时间", "配送方式"];
  grouped.forEach((items) => {
    sharedFields.forEach((name) => {
      const value = items.map((row) => field(row, [name])).find((item) => text(item));
      if (value === undefined) return;
      items.forEach((row) => {
        if (!text(field(row, [name]))) row[name] = value;
      });
    });
  });
  return rows;
}

function chineseNumberToDigit(value) {
  const map = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10 };
  if (/^十$/.test(value)) return 10;
  if (/^十[一二三四五六七八九]$/.test(value)) return 10 + map[value[1]];
  if (/^[一二三四五六七八九]十$/.test(value)) return map[value[0]] * 10;
  if (/^[一二三四五六七八九]十[一二三四五六七八九]$/.test(value)) return map[value[0]] * 10 + map[value[2]];
  return map[value] || value;
}

function normalizeSchool(source) {
  if (/师范|师大/.test(source)) return "师大";
  if (/财经|财大/.test(source)) return "财大";
  if (/民族|民大|贵山校区|百川校区/.test(source)) return "民大";
  if (/理工/.test(source)) return "理工";
  if (/贵州中医药大学|贵中医|中医/.test(source)) return "中医";
  if (/科院|贵州科学院|贵科院/.test(source)) return "贵科院";
  if (/人文/.test(source)) return "人文";
  if (/城市学院|职业学院/.test(source)) return "城市学院";
  return "学校未识别";
}

function updateExceptionBadge(count) {
  const badge = $("exceptionTabBadge");
  if (!badge) return;
  const total = Math.max(0, Number(count) || 0);
  badge.textContent = total > 99 ? "99+" : String(total);
  badge.classList.toggle("hidden", total === 0);
  badge.setAttribute("aria-label", `${total} 个待处理异常`);
}

function isTcmSchool(school) {
  return /^(?:中医|贵中医|贵州中医药大学)$/.test(text(school));
}

function defaultCampusForSchool(school) {
  if (school === "贵科院") return "学生公寓";
  if (school === "人文") return "学生宿舍";
  return "";
}

const GUIZHOU_TCM_DORM_CODE_MAP = Object.freeze({
  H1: ["橘园1栋"],
  H2: ["橘园2栋", "橘园4栋"],
  H3: ["橘园3栋"],
  H5: ["桂园3栋"],
  H6: ["桂园2栋"],
  H7: ["桂园1栋"],
  H8: ["桂园4栋"],
  J1: ["杏园1栋", "杏园2栋"],
  J3: ["杏园3栋", "杏园4栋"],
  J4: ["李园2栋"],
  J5: ["李园1栋"],
});

function guizhouTcmDormCodeEvidence(source) {
  const value = text(source);
  const codeMatch = value.match(/(?:^|[^A-Z0-9])(H[1-8]|J[1-6])(?=$|[^A-Z0-9])/i);
  if (!codeMatch) return null;
  const code = codeMatch[1].toUpperCase();
  if (code === "J6") {
    const areaMatch = value.match(/(?:J6[\s\S]{0,8}?|桃园\s*)([A-D])\s*区?/i);
    if (areaMatch) {
      return {
        building: `桃园${areaMatch[1].toUpperCase()}区（J6）`,
        match: areaMatch[0],
        confidence: 96,
        reason: "贵州中医药大学旧代码J6及A-D分区对应桃园分区",
      };
    }
    return {
      building: "桃园分区未识别（J6）",
      match: codeMatch[0].trim() || code,
      confidence: 55,
      reason: "旧代码J6只能确定为桃园，地址未写明A、B、C或D区",
    };
  }
  const candidates = GUIZHOU_TCM_DORM_CODE_MAP[code];
  if (!candidates) return null;
  const namedBuilding = candidates.find((candidate) => {
    const readableName = candidate.replace("栋", "");
    return value.includes(candidate) || value.includes(readableName);
  });
  if (namedBuilding) {
    return {
      building: `${namedBuilding}（${code}）`,
      match: codeMatch[0].trim() || code,
      confidence: 98,
      reason: `地址明确写出${namedBuilding}，并与贵州中医药大学旧宿舍代码${code}对应`,
    };
  }
  if (candidates.length > 1) {
    return {
      building: `${candidates.join(" / ")}（${code}）`,
      match: codeMatch[0].trim() || code,
      confidence: 72,
      reason: `贵州中医药大学旧宿舍代码${code}对应多个楼栋，需结合完整地址确认`,
    };
  }
  const building = `${candidates[0]}（${code}）`;
  return {
    building,
    match: codeMatch[0].trim() || code,
    confidence: 97,
    reason: `贵州中医药大学旧宿舍代码${code}对应${candidates[0]}`,
  };
}

function canonicalCampusName(value, school) {
  const source = text(value);
  const isMinzuUniversity = school === "民大" || /民族|民大/.test(school);
  if (isMinzuUniversity && /贵山(?:校区)?|南校区|南区/.test(source)) return "贵山校区";
  if (isMinzuUniversity && /百川(?:校区)?|北校区|北区/.test(source)) return "百川校区";
  if (isTcmSchool(school)) {
    if (/大学城医院(?:校区)?|医院校区/.test(source)) return "大学城医院校区";
    if (/花溪(?:校区)?|宿舍区/.test(source)) return "花溪校区";
  }
  return source;
}

function orderCampusName(order) {
  return canonicalCampusName(order?.campus, order?.school) || "";
}

function detectCampus(source, school) {
  if (school === "民大") {
    const minzuCampus = canonicalCampusName(source, school);
    if (["贵山校区", "百川校区"].includes(minzuCampus)) return minzuCampus;
  }
  if (isTcmSchool(school)) {
    if (/大学城医院(?:校区)?|医院校区/.test(source)) return "大学城医院校区";
    if (/花溪(?:校区)?|(?:^|[^A-Z0-9])(?:H[1-8]|J[1-6])(?=$|[^A-Z0-9])|桂园|橘园|杏园|李园|竹园|桃园/i.test(source)) return "花溪校区";
  }
  if (/龙文苑/.test(source)) return "龙文苑";
  if (/东校区|东区/.test(source)) return "东区";
  if (/西校区|西区/.test(source)) return "西区";
  if (/南校区|南区/.test(source)) return "南区";
  if (/北校区|北区/.test(source)) return "北区";
  if (/一期/.test(source)) return "学生公寓一期";
  if (/三期|善德居/.test(source)) return "学生公寓三期";
  return defaultCampusForSchool(school);
}

function buildingNumberValue(building) {
  const match = text(building).match(/(\d{1,2})栋(?:（[^）]+）)?$/);
  return match ? Number(match[1]) : 0;
}

function inferMinzuCampusFromBuilding(school, campus, building) {
  if (school !== "民大" || campus !== "校区未识别") return campus;
  if (/^西门公租房/.test(text(building))) return "百川校区";
  const buildingNumber = buildingNumberValue(building);
  return buildingNumber >= 9 && buildingNumber <= 17 ? "贵山校区" : campus;
}

function inferCampusFromBuilding(school, campus, building) {
  const minzuCampus = inferMinzuCampusFromBuilding(school, campus, building);
  if (minzuCampus !== "校区未识别") return minzuCampus;
  if (campus !== "校区未识别") return campus;

  const normalizedBuilding = text(building);
  if (school === "师大") {
    const buildingNumber = buildingNumberValue(normalizedBuilding);
    if ((buildingNumber >= 9 && buildingNumber <= 10) || (buildingNumber >= 14 && buildingNumber <= 18)) return "东区";
    if (/^9[AB]栋$/i.test(normalizedBuilding)) return "西区";
    if (/^龙文苑(?:[1-9])栋$/.test(normalizedBuilding)) return "龙文苑";
  }
  if (school === "财大") {
    if (/^文心苑[1-4]栋$/.test(normalizedBuilding)) return "东区";
    if (/^(?:玉兰苑[1-5]栋|丹桂苑[1-4]栋|樱花苑[1-4]栋|翠竹苑[1-3]栋|D17栋)$/i.test(normalizedBuilding)) return "西区";
  }
  if (school === "理工") {
    if (/^(?:学生公寓三期)?H(?:01-2|02-[1-4])$/i.test(normalizedBuilding)) return "学生公寓三期";
    if (/^(?:学生公寓)?一期[1-5]栋$/.test(normalizedBuilding)) return "学生公寓一期";
  }
  return campus;
}

function minzuLocationNeedsReview(school, campus, building) {
  if (school !== "民大") return false;
  const buildingNumber = buildingNumberValue(building);
  if (!buildingNumber) return false;
  if (campus === "贵山校区") return buildingNumber < 1 || buildingNumber > 17;
  if (campus === "百川校区") return buildingNumber < 1 || buildingNumber > 8;
  return false;
}

function locationNeedsReview(school, campus, building) {
  if (minzuLocationNeedsReview(school, campus, building)) return true;
  const normalizedBuilding = text(building);
  const buildingNumber = buildingNumberValue(normalizedBuilding);

  if (school === "师大") {
    if (campus === "东区" && /^9[AB]栋$/i.test(normalizedBuilding)) return true;
    if (campus === "东区" && buildingNumber > 18) return true;
    if (campus === "西区" && buildingNumber >= 9 && ![11, 12, 13].includes(buildingNumber)) return true;
    if (campus === "龙文苑" && buildingNumber > 9) return true;
  }
  if (school === "财大") {
    const eastBuilding = /^文心苑(\d{1,2})栋$/.exec(normalizedBuilding);
    const westBuilding = /^(玉兰苑|丹桂苑|樱花苑|翠竹苑)(\d{1,2})栋$/.exec(normalizedBuilding);
    if (campus === "西区" && eastBuilding) return true;
    if (campus === "东区" && (westBuilding || /^D17栋$/i.test(normalizedBuilding))) return true;
    if (eastBuilding && Number(eastBuilding[1]) > 4) return true;
    if (westBuilding) {
      const limits = { 玉兰苑: 5, 丹桂苑: 4, 樱花苑: 4, 翠竹苑: 3 };
      if (Number(westBuilding[2]) > limits[westBuilding[1]]) return true;
    }
  }
  if (school === "理工") {
    if (campus === "学生公寓一期" && /^H(?:01|02)-/i.test(normalizedBuilding)) return true;
    if (campus === "学生公寓三期" && /^(?:学生公寓)?一期[1-5]栋$/.test(normalizedBuilding)) return true;
    if (/^H/i.test(normalizedBuilding) && !/^H(?:01-2|02-[1-4])$/i.test(normalizedBuilding)) return true;
    if (campus === "学生公寓一期" && buildingNumber > 5) return true;
  }
  if (isTcmSchool(school)) {
    const gardenBuilding = /^(橘园|桂园|杏园|李园)(\d{1,2})(?:栋)?$/.exec(normalizedBuilding);
    if (gardenBuilding) {
      const limits = { 橘园: 4, 桂园: 4, 杏园: 4, 李园: 2 };
      if (Number(gardenBuilding[2]) > limits[gardenBuilding[1]]) return true;
    }
    const peachBuilding = /^桃园([A-Z])区$/i.exec(normalizedBuilding);
    if (peachBuilding && !/[A-D]/i.test(peachBuilding[1])) return true;
    if (normalizedBuilding === "桃园分区未识别" || normalizedBuilding === "桃园分区未识别（J6）") return true;
    if (/^(?:H[1-8]|J[1-6])(?:栋|号楼|学生公寓)?$/i.test(normalizedBuilding)) return true;
  }
  if (school === "贵科院" && buildingNumber > 14) return true;
  if (school === "人文" && buildingNumber > 8) return true;
  return false;
}

function normalizeBuilding(value) {
  let raw = text(value)
    .replace(/[，,。；;].*$/, "")
    .replace(/宿舍|寝室|学生公寓/g, "")
    .trim();
  raw = raw.replace(/^([一二三四五六七八九十]+)(栋|号楼)?$/, (_, number) => `${chineseNumberToDigit(number)}栋`);
  raw = raw.replace(/^([A-Z]?\d{1,3}[A-Z]?)(栋|号楼)?$/i, (_, code) => `${String(code).toUpperCase()}栋`);
  raw = raw
    .replace(/^J2栋$/, "J2号楼")
    .replace(/^J3栋$/, "J3学生公寓")
    .replace(/^H7\d+栋$/, "H7")
    .replace(/^H8\d*栋$/, "H8");
  return raw || "";
}

function settlementCatalogDraftValue(category) {
  return settlementCatalogDraft.get(category.key) || {
    isActive: category.isActive,
    costPrice: category.costPrice,
  };
}

function renderSettlementCatalogSettings() {
  const container = $("settlementCatalogSettings");
  if (!container) return;
  if (!settlementCatalogAvailable) {
    container.innerHTML = `<div><p class="eyebrow">结算品类</p><h2>在售品类设置</h2></div><p class="warn">结算品类目录尚未启用：${escapeHtml(settlementCatalogError || "请先升级数据库")}</p>`;
    return;
  }
  const keyword = settlementCatalogSearch.toLowerCase();
  const rows = ALL_SETTLEMENT_CATEGORIES.filter((category) => {
    const draft = settlementCatalogDraftValue(category);
    if (settlementCatalogActiveOnly && !draft.isActive && !category.isOther) return false;
    if (!keyword) return true;
    return `${category.groupName} ${category.label} ${category.detail} ${category.source}`.toLowerCase().includes(keyword);
  });
  const activeCount = ALL_SETTLEMENT_CATEGORIES.filter((category) => settlementCatalogDraftValue(category).isActive || category.isOther).length;
  container.innerHTML = `
    <div class="section-heading">
      <div><p class="eyebrow">商品上下架与结算</p><h2>在售品类设置</h2><p class="hint">工厂端和每日对账只显示已启用的品类；停用品类自动汇总到“其他品类”。</p></div>
      <div class="settlement-catalog-summary"><strong>${activeCount}</strong><span>个在售 / 共 ${ALL_SETTLEMENT_CATEGORIES.length} 个</span></div>
    </div>
    <div class="toolbar wrap">
      <input id="settlementCatalogSearch" class="input" value="${escapeHtml(settlementCatalogSearch)}" placeholder="搜索品类、分组" />
      <label class="check-label"><input id="settlementCatalogActiveOnly" type="checkbox" ${settlementCatalogActiveOnly ? "checked" : ""} /> 只看在售品类</label>
      <button id="saveSettlementCatalogBtn" type="button" ${settlementCatalogDraft.size ? "" : "disabled"}>保存品类设置（${settlementCatalogDraft.size}）</button>
    </div>
    <div class="settlement-catalog-list table-wrap">
      <table class="settlement-catalog-table">
        <thead><tr><th>在售</th><th>分组</th><th>结算品类</th><th>单位</th><th>售价</th><th>代工价</th><th>来源</th></tr></thead>
        <tbody>${rows.map((category) => {
          const draft = settlementCatalogDraftValue(category);
          return `<tr class="${draft.isActive || category.isOther ? "active" : ""}">
            <td><input type="checkbox" data-catalog-active="${escapeHtml(category.key)}" ${draft.isActive || category.isOther ? "checked" : ""} ${category.isOther ? "disabled" : ""} aria-label="${escapeHtml(category.label)}是否在售" /></td>
            <td>${escapeHtml(category.groupName)}</td>
            <td><strong>${escapeHtml(category.label)}</strong><small>${escapeHtml(category.detail)}</small></td>
            <td>${escapeHtml(category.unit)}</td>
            <td>${category.retailPrice === null ? "—" : `¥${numberValue(category.retailPrice).toFixed(2)}`}</td>
            <td><input class="input catalog-cost-input" type="number" min="0" step="0.01" value="${draft.costPrice ?? ""}" data-catalog-cost="${escapeHtml(category.key)}" placeholder="未设置" /></td>
            <td>${escapeHtml(category.source || "系统默认")}</td>
          </tr>`;
        }).join("") || '<tr><td colspan="7">没有符合条件的品类</td></tr>'}</tbody>
      </table>
    </div>
    <div id="settlementCatalogMessage" aria-live="polite"></div>`;
  $("settlementCatalogSearch")?.addEventListener("input", (event) => {
    settlementCatalogSearch = event.target.value;
    renderSettlementCatalogSettings();
    $("settlementCatalogSearch")?.focus();
  });
  $("settlementCatalogActiveOnly")?.addEventListener("change", (event) => {
    settlementCatalogActiveOnly = event.target.checked;
    renderSettlementCatalogSettings();
  });
  document.querySelectorAll("[data-catalog-active]").forEach((input) => input.addEventListener("change", () => {
    const category = settlementCategoryDefinition(input.dataset.catalogActive);
    if (!category || category.isOther) return;
    const current = settlementCatalogDraftValue(category);
    settlementCatalogDraft.set(category.key, { ...current, isActive: input.checked });
    renderSettlementCatalogSettings();
  }));
  document.querySelectorAll("[data-catalog-cost]").forEach((input) => input.addEventListener("change", () => {
    const category = settlementCategoryDefinition(input.dataset.catalogCost);
    if (!category) return;
    const current = settlementCatalogDraftValue(category);
    const costPrice = input.value === "" ? null : Math.max(0, numberValue(input.value));
    settlementCatalogDraft.set(category.key, { ...current, costPrice });
    renderSettlementCatalogSettings();
  }));
  $("saveSettlementCatalogBtn")?.addEventListener("click", saveSettlementCatalogSettings);
}

async function saveSettlementCatalogSettings() {
  if (!settlementCatalogDraft.size) return;
  const changes = [...settlementCatalogDraft.entries()];
  const button = $("saveSettlementCatalogBtn");
  if (button) button.disabled = true;
  setMessage("settlementCatalogMessage", `正在保存 ${changes.length} 项品类设置...`, "hint");
  let failed = 0;
  for (let index = 0; index < changes.length; index += 15) {
    const group = changes.slice(index, index + 15);
    const results = await Promise.all(group.map(([key, value]) => sb.from("settlement_catalog").update({
      is_active: key === SETTLEMENT_OTHER ? true : Boolean(value.isActive),
      cost_price: value.costPrice === null || value.costPrice === undefined ? null : numberValue(value.costPrice),
      updated_at: new Date().toISOString(),
    }).eq("key", key)));
    failed += results.filter((result) => result.error).length;
  }
  if (failed) {
    if (button) button.disabled = false;
    return setMessage("settlementCatalogMessage", `有 ${failed} 项保存失败，请重试。`, "warn");
  }
  settlementCatalogDraft.clear();
  await loadSettlementCatalog(true);
  renderSettlementCatalogSettings();
  setMessage("settlementCatalogMessage", "在售品类设置已保存，工厂端和每日对账已同步。", "success");
}

async function loadSystemSettings() {
  populateConfigInputs();
  await loadSettlementCatalog(true);
  settlementCatalogDraft.clear();
  renderSettlementCatalogSettings();
}

function formatExplicitBuildingNumber(value) {
  const converted = chineseNumberToDigit(text(value));
  const numeric = Number(converted);
  return Number.isFinite(numeric) && numeric > 0 ? numeric : text(converted);
}

function unsafeBuildingHint(source) {
  const value = text(source);
  const match = value.match(/负\s*[0-9一二三四五六七八九十]+\s*楼|[0-9一二三四五六七八九十]+\s*(?:单元|号商铺|号铺|层)/);
  return match?.[0] || "";
}

function explicitBuildingEvidence(source, school = "") {
  const value = text(source);
  if (!value) return null;
  if (isTcmSchool(school)) {
    const dormCodeEvidence = guizhouTcmDormCodeEvidence(value);
    if (dormCodeEvidence) return dormCodeEvidence;
  }
  if (school === "民大" && /(?:百川校区|北校区)[\s\S]{0,20}?西门公租房|西门公租房/.test(value)) {
    const housingBuilding = value.match(/西门公租房\s*([0-9一二三四五六七八九十]+)\s*(?:栋|号楼)/);
    const match = housingBuilding?.[0]
      || value.match(/(?:百川校区|北校区)?[\s\S]{0,12}?西门公租房/)?.[0]
      || "西门公租房";
    return {
      building: housingBuilding ? `西门公租房${formatExplicitBuildingNumber(housingBuilding[1])}栋` : "西门公租房",
      match,
      confidence: 98,
      reason: housingBuilding
        ? "地址明确写出贵州民族大学百川校区西门公租房及公租房内部楼栋；楼层仅保留在完整地址中"
        : "地址明确写出贵州民族大学百川校区西门公租房",
    };
  }
  const namedCampus = value.match(/(玉兰苑|丹桂苑|樱花苑|翠竹苑|文心苑|桂园|橘园|杏园|李园)\s*([0-9一二三四五六七八九十]+)\s*(?:栋|号楼)?/);
  if (namedCampus) {
    return {
      building: `${namedCampus[1]}${formatExplicitBuildingNumber(namedCampus[2])}栋`,
      match: namedCampus[0],
      confidence: 96,
      reason: "地址同时出现宿舍区名称和楼栋编号",
    };
  }
  const peachCampus = value.match(/(桃园)\s*([A-D])\s*区/i);
  if (peachCampus) {
    return {
      building: `${peachCampus[1]}${peachCampus[2].toUpperCase()}区`,
      match: peachCampus[0],
      confidence: 96,
      reason: "地址明确写出桃园分区",
    };
  }
  const longwen = value.match(/(龙文苑)\s*([0-9一二三四五六七八九十]+)\s*(?:栋|号楼|宿舍楼)/);
  if (longwen) {
    return {
      building: `${longwen[1]}${formatExplicitBuildingNumber(longwen[2])}栋`,
      match: longwen[0],
      confidence: 96,
      reason: "地址明确写出龙文苑楼栋",
    };
  }
  const studentApartment = value.match(/(学生公寓一期|学生公寓三期)\s*(H\d{2}-\d|H\d{1,2}|J\d|[A-Z]?\d{1,3}[A-Z]?)\s*(?:栋|号楼|号学生公寓|宿舍楼?)?/i);
  if (studentApartment) {
    return {
      building: `${studentApartment[1]}${studentApartment[2].toUpperCase()}`,
      match: studentApartment[0],
      confidence: 94,
      reason: "地址明确写出学生公寓期数和楼栋代码",
    };
  }
  const dormPrefix = value.match(/(?:宿舍|寝室|公寓|学生公寓)\s*(?:楼)?\s*([0-9一二三四五六七八九十]+)\s*(?:栋|号楼|号宿舍楼?|宿舍楼)/);
  if (dormPrefix) {
    return {
      building: `${formatExplicitBuildingNumber(dormPrefix[1])}栋`,
      match: dormPrefix[0],
      confidence: 95,
      reason: "宿舍关键词与楼栋编号直接相邻",
    };
  }
  const codedBuilding = value.match(/(H\d{2}-\d|H\d{1,2}|J\d|[A-Z]\d{1,3}[A-Z]?)\s*(?:栋|号楼|号学生公寓|宿舍楼?|B区)/i);
  if (codedBuilding) {
    const code = codedBuilding[1].toUpperCase();
    return {
      building: code === "J2" ? "J2号楼" : code === "J3" ? "J3学生公寓" : code,
      match: codedBuilding[0],
      confidence: 93,
      reason: "地址明确写出字母楼栋代码和楼栋单位",
    };
  }
  const letterBuilding = value.match(/(?:^|[^A-Z])([A-Z])\s*(栋|号楼|宿舍楼)/i);
  if (letterBuilding) {
    return {
      building: `${letterBuilding[1].toUpperCase()}栋`,
      match: `${letterBuilding[1]}${letterBuilding[2]}`,
      confidence: 92,
      reason: "地址明确写出字母楼栋和楼栋单位",
    };
  }
  const numberedBuilding = value.match(/([0-9一二三四五六七八九十]+)\s*(栋|号楼|号宿舍楼|宿舍楼)/);
  if (numberedBuilding) {
    return {
      building: `${formatExplicitBuildingNumber(numberedBuilding[1])}栋`,
      match: numberedBuilding[0],
      confidence: 95,
      reason: "楼栋编号与“栋、号楼或宿舍楼”直接相邻",
    };
  }
  const knownBuilding = value.match(/竹园|善德居|J2|J3|H7|H8/);
  if (knownBuilding) {
    const building = knownBuilding[0] === "J2" ? "J2号楼" : knownBuilding[0] === "J3" ? "J3学生公寓" : knownBuilding[0];
    return {
      building,
      match: knownBuilding[0],
      confidence: 90,
      reason: "命中学校宿舍名单中的固定楼栋名称",
    };
  }
  return null;
}

function recognitionConfidenceLabel(confidence) {
  if (confidence >= 90) return "高";
  if (confidence >= 70) return "中";
  return "低";
}

function parseDormLine(form) {
  const lines = text(form).split(/[\n\r，,；;]+/).map(text).filter(Boolean);
  const dormLine = lines.find((line) => /[:：]/.test(line) && /(师大|师范|财大|财经|民大|民族|贵中医|中医|理工|贵科院|科院|人文|城市学院|职业学院|东区|西区|南区|北区|贵山|百川|龙文苑)/.test(line));
  if (!dormLine) return null;
  const [left, right] = dormLine.split(/[:：]/);
  const school = normalizeSchool(left);
  const evidence = explicitBuildingEvidence(right, school);
  const building = evidence?.building || "";
  let campus = detectCampus(`${left} ${right}`, school) || "校区未识别";
  campus = inferCampusFromBuilding(school, campus, building);
  const notes = [];
  if (school === "学校未识别") notes.push("未识别学校");
  if (campus === "校区未识别") notes.push("未识别校区");
  if (!building) notes.push("未识别楼栋");
  if (locationNeedsReview(school, campus, building)) notes.push("楼栋与校区不匹配，待确认");
  return {
    school,
    campus,
    building: building || "楼栋未识别",
    note: notes.join("；"),
    recognitionSource: "form",
    recognitionMatch: evidence?.match || unsafeBuildingHint(right) || "未命中明确楼栋表达",
    recognitionConfidence: evidence?.confidence || 20,
    recognitionReason: evidence?.reason || "表单内容没有“栋、号楼或宿舍楼”等明确楼栋单位",
  };
}

function applyRecognitionRule(source) {
  const normalizedSource = normalizeRecognitionText(source);
  const rule = recognitionRules
    .filter((item) => item.enabled !== false && item.keyword && normalizedSource.includes(normalizeRecognitionText(item.keyword)))
    .sort((left, right) => normalizeRecognitionText(right.keyword).length - normalizeRecognitionText(left.keyword).length)[0];
  if (!rule) return null;
  const school = rule.school || "学校未识别";
  const campus = canonicalCampusName(rule.campus, school) || "校区未识别";
  const building = rule.building || "楼栋未识别";
  return {
    school,
    campus,
    building,
    note: locationNeedsReview(school, campus, building) ? "楼栋与校区不匹配，待确认" : "",
    recognitionSource: "rule",
    recognitionRuleId: rule.id || "",
    recognitionMatch: rule.keyword,
    recognitionConfidence: 100,
    recognitionReason: "命中管理员人工确认并保存的地址识别规则",
  };
}

function extractDormInfo(row) {
  const form = formField(row);
  const address = text(field(row, ["收货地址", "地址"]));
  const source = `${form} ${address}`;
  const learned = applyRecognitionRule(source);
  if (learned) return learned;

  const formDorm = parseDormLine(form);
  if (formDorm) return formDorm;

  const school = normalizeSchool(source);
  const cleaned = source.replace(/学校[:：]/g, " ").replace(/校区[:：]/g, " ");
  const detectedCampus = detectCampus(source, school) || "校区未识别";
  const evidence = explicitBuildingEvidence(cleaned, school);
  let building = evidence?.building || "";
  let campus = detectedCampus;
  if (!building) building = "楼栋未识别";
  campus = inferCampusFromBuilding(school, campus, building);
  const campusWasInferred = detectedCampus === "校区未识别" && campus !== "校区未识别";
  const unsafeHint = unsafeBuildingHint(cleaned);
  let recognitionConfidence = evidence?.confidence || (unsafeHint ? 15 : 25);
  if (school === "学校未识别" || campus === "校区未识别") recognitionConfidence = Math.min(recognitionConfidence, 60);
  if (campusWasInferred) recognitionConfidence = Math.min(recognitionConfidence, 78);
  if (locationNeedsReview(school, campus, building)) recognitionConfidence = Math.min(recognitionConfidence, 40);

  const notes = [];
  if (school === "学校未识别") notes.push("未识别学校");
  if (campus === "校区未识别") notes.push("未识别校区");
  if (building === "楼栋未识别") notes.push("未识别楼栋");
  if (locationNeedsReview(school, campus, building)) notes.push("楼栋与校区不匹配，待确认");
  if (!notes.length && recognitionConfidence < 90) notes.push("地址推测，待确认");
  return {
    school,
    campus,
    building,
    note: notes.join("；"),
    recognitionSource: "address",
    recognitionMatch: evidence?.match || unsafeHint || "未命中明确楼栋表达",
    recognitionConfidence,
    recognitionReason: evidence
      ? `${evidence.reason}${campusWasInferred ? "；校区根据楼栋范围推断，仍需确认" : ""}`
      : unsafeHint
        ? `只检测到“${unsafeHint}”，它表示单元、商铺、楼层或地下楼层，不能作为宿舍楼栋`
        : "没有找到数字与“栋、号楼或宿舍楼”直接相邻的明确表达",
  };
}

function recognitionAuditForOrder(order) {
  const candidate = extractDormInfo({ 收货地址: order.address || "" });
  const candidateBuilding = candidate.building || "楼栋未识别";
  const currentBuilding = text(order.building) || "楼栋未识别";
  const currentMismatch = !isUnresolvedDormValue(candidateBuilding, "building")
    && !isUnresolvedDormValue(currentBuilding, "building")
    && normalizeRecognitionText(candidateBuilding) !== normalizeRecognitionText(currentBuilding);
  const confidence = Number(candidate.recognitionConfidence || 0);
  const school = isUnresolvedDormValue(candidate.school, "school") ? (order.school || candidate.school) : candidate.school;
  const campus = isUnresolvedDormValue(candidate.campus, "campus") ? (order.campus || candidate.campus) : candidate.campus;
  const reason = currentMismatch
    ? `${candidate.recognitionReason || "地址存在明确楼栋证据"}；当前保存的“${currentBuilding}”与地址证据不一致`
    : candidate.recognitionReason || "未找到足够明确的楼栋表达，需要人工确认";
  return {
    school,
    campus: canonicalCampusName(campus, school) || campus,
    building: candidateBuilding,
    match: candidate.recognitionMatch || unsafeBuildingHint(order.address) || "未命中明确楼栋表达",
    confidence,
    confidenceLabel: recognitionConfidenceLabel(confidence),
    reason,
    currentMismatch,
  };
}

function extractImages(row) {
  const form = formField(row);
  const links = form.match(/https?:\/\/[^\s，,；;]+/g) || [];
  return [...new Set(links)].join("\n");
}

function calculatePickupDate(row) {
  const base = parseDate(field(row, ["付款时间", "支付时间"])) || parseDate(field(row, ["下单时间", "创建时间"]));
  if (!base) return "";
  const pickup = new Date(base);
  if (base.getHours() >= 18) pickup.setDate(pickup.getDate() + 1);
  return dateOnly(pickup);
}

function countFromText(value) {
  const raw = text(value);
  const digitCounts = [...raw.matchAll(/(\d{1,2})\s*(双|件|个|条|套|份|只)/g)]
    .map((match) => Number(match[1]) || 0);
  const chineseCounts = [...raw.matchAll(/([一二三四五六七八九十]{1,3})\s*(双|件|个|条|套|份|只)/g)]
    .map((match) => Number(chineseNumberToDigit(match[1])) || 0);
  const counts = [...digitCounts, ...chineseCounts].filter((count) => count > 0);
  return counts.length ? Math.max(...counts) : 0;
}

function washPackageSize(row) {
  return countFromText(field(row, ["规格", "规格名称"]))
    || countFromText(field(row, ["商品名称", "商品"]));
}

function itemCount(row, packageSize = washPackageSize(row)) {
  const purchaseCount = ["数量", "商品数量", "购买数量", "下单数量"]
    .map((name) => numberValue(text(row[name]).normalize("NFKC")))
    .find((count) => Number.isSafeInteger(count) && count > 0);
  return (packageSize || 1) * (purchaseCount || 1);
}

function barcodePrefix(row, pickupDate) {
  const base = parseDate(pickupDate) || parseDate(field(row, ["付款时间", "支付时间"])) || parseDate(field(row, ["下单时间", "创建时间"])) || new Date();
  return `${String(base.getFullYear()).slice(2)}${pad(base.getMonth() + 1)}${pad(base.getDate())}`;
}

let recognitionRulesLoad;

async function loadRecognitionRules() {
  if (!sb || !currentUser) return;
  const client = sb;
  const userId = currentUser.id;
  if (recognitionRulesLoad?.client === client && recognitionRulesLoad.userId === userId) return recognitionRulesLoad.promise;
  const load = { client, userId };
  load.promise = (async () => {
    const { data, error } = await client.from("recognition_rules").select("*").order("created_at", { ascending: false });
    if (sb === client && currentUser?.id === userId) recognitionRules = error ? [] : (data || []);
  })();
  recognitionRulesLoad = load;
  try { await load.promise; }
  finally { if (recognitionRulesLoad === load) recognitionRulesLoad = null; }
}

async function loadBarcodeCounters(prefixes) {
  const counters = {};
  for (const prefix of [...new Set(prefixes)]) {
    const { data, error } = await sb.from("order_items").select("barcode").gte("barcode", `${prefix}000`).lt("barcode", `${prefix}999`);
    if (error) throw error;
    counters[prefix] = (data || []).reduce((max, row) => Math.max(max, Number(String(row.barcode || "").slice(-3)) || 0), 0);
  }
  return counters;
}

function nextBarcode(counters, prefix) {
  counters[prefix] = (counters[prefix] || 0) + 1;
  return `${prefix}${pad(counters[prefix], 3)}`;
}

function pendingWashLabelPrefix(barcode) {
  return /^pending:(\d{6}):/.exec(barcode)?.[1] || "";
}

function displayWashLabelBarcode(barcode, fallback = "") {
  return pendingWashLabelPrefix(barcode) ? "待编号" : barcode || fallback;
}

function isWashLabelBusinessProject() {
  return loadConfig().url.replace(/\/+$/, "") === TEMP_SUPABASE_CONFIG.url;
}

async function requestWashLabelBarcodes(prefixes, rows) {
  const { data, error } = await sb.rpc("issue_wash_label_barcodes", {
    p_prefixes: prefixes,
    p_ordered_item_ids: rows.map((row) => row.id),
    p_route_snapshots: Object.fromEntries(rows.map((row) => [row.id, row.route_snapshot])),
  });
  if (error?.code === "PGRST202") throw new Error("请先在当前业务库执行水洗标首次编号迁移，再导入或导出。");
  if (error) throw new Error(error.message);
  return data || [];
}

function rowsToWorkItems(rows) {
  const valid = [];
  const seen = new Set();
  rows.forEach((row) => {
    const orderNo = text(field(row, ["订单号", "订单编号"]));
    if (!orderNo || !paid(row) || refunded(row) || !isWashOrder(row)) return;
    const key = importKey(row);
    if (seen.has(key)) return;
    seen.add(key);
    valid.push(row);
  });
  const items = [];
  valid.forEach((row) => {
    const dorm = extractDormInfo(row);
    const pickupDate = calculatePickupDate(row);
    const packageSize = washPackageSize(row);
    const count = itemCount(row, packageSize);
    const prefix = barcodePrefix(row, pickupDate);
    for (let index = 1; index <= count; index += 1) {
      items.push({ row, dorm, pickupDate, index, prefix, extraPackageItem: packageSize > 0 && index > packageSize });
    }
  });
  const buildingOrder = new Intl.Collator("zh-Hans-CN", { numeric: true });
  items.sort((a, b) => buildingOrder.compare(
    `${a.dorm.school}${a.dorm.campus}${a.dorm.building}`,
    `${b.dorm.school}${b.dorm.campus}${b.dorm.building}`,
  ));
  return items;
}

function summarizeRecognition(workItems) {
  const uniqueOrders = new Map();
  workItems.forEach((item) => {
    const orderNo = text(field(item.row, ["订单号", "订单编号"]));
    if (orderNo && !uniqueOrders.has(orderNo)) uniqueOrders.set(orderNo, item.dorm);
  });
  const result = { total: uniqueOrders.size, high: 0, confirm: 0, review: 0 };
  uniqueOrders.forEach((dorm) => {
    result[recognitionTier(dorm)] += 1;
  });
  return result;
}

function diagnoseRows(rows) {
  const stats = { total: rows.length, paid: 0, refunded: 0, wash: 0, usable: 0, priceAdjustmentRows: 0, merchantCounts: {}, statusCounts: {}, nonWashSamples: [] };
  rows.forEach((row) => {
    const status = text(field(row, ["状态", "订单状态"])) || "空状态";
    const merchant = text(field(row, ["所属商家", "商家", "门店"])) || "空商家";
    const isPaid = paid(row);
    const isRefunded = refunded(row);
    const priceAdjustment = isPriceAdjustmentRow(row);
    const wash = isWashOrder(row);
    stats.statusCounts[status] = (stats.statusCounts[status] || 0) + 1;
    stats.merchantCounts[merchant] = (stats.merchantCounts[merchant] || 0) + 1;
    if (isPaid) stats.paid += 1;
    if (isRefunded) stats.refunded += 1;
    if (priceAdjustment) stats.priceAdjustmentRows += 1;
    if (wash) stats.wash += 1;
    if (isPaid && !isRefunded && wash && text(field(row, ["订单号", "订单编号"]))) stats.usable += 1;
    if (isPaid && !isRefunded && !priceAdjustment && !wash && stats.nonWashSamples.length < 5) {
      stats.nonWashSamples.push(`${merchant}｜${text(field(row, ["商品名称", "商品"]))}｜${text(field(row, ["规格", "规格名称"]))}`);
    }
  });
  return stats;
}

function renderImportDiagnosis(stats, resultText = "") {
  const list = (obj) => Object.entries(obj).map(([name, count]) => `<li>${escapeHtml(name)}：${count}</li>`).join("");
  return `
    <section class="panel diagnosis-panel">
      <h2>本次导入诊断</h2>
      ${resultText ? `<p class="hint">${escapeHtml(resultText)}</p>` : ""}
      <div class="mini-stats">
        <div><strong>${stats.total}</strong><span>总行数</span></div>
        <div><strong>${stats.paid}</strong><span>已支付</span></div>
        <div><strong>${stats.refunded}</strong><span>退款</span></div>
        <div><strong>${stats.wash}</strong><span>洗护行</span></div>
        <div><strong>${stats.usable}</strong><span>可导入行</span></div>
        <div><strong>${stats.priceAdjustmentRows}</strong><span>补差价排除</span></div>
      </div>
      <div class="diagnosis-grid">
        <div><h3>状态统计</h3><ul>${list(stats.statusCounts) || "<li>无</li>"}</ul></div>
        <div><h3>商家统计</h3><ul>${list(stats.merchantCounts) || "<li>无</li>"}</ul></div>
      </div>
      ${stats.nonWashSamples.length ? `<details><summary>已支付但被排除的非洗护样例</summary><ul>${stats.nonWashSamples.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></details>` : ""}
    </section>
  `;
}

async function readWorkbook(file) {
  await ensureXlsx();
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: "array", cellDates: true });
  return workbook.SheetNames.flatMap((sheetName) => XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], { defval: "" }));
}

async function readImportRows(files) {
  const rows = [];
  for (const file of files) {
    for (const row of await readWorkbook(file)) rows.push(row);
  }
  return fillSharedFields(rows);
}

let xlsxLoadPromise = null;

function ensureXlsx() {
  if (window.XLSX) return Promise.resolve();
  if (xlsxLoadPromise) return xlsxLoadPromise;
  xlsxLoadPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `./vendor/xlsx.full.min.js${APP_BUILD ? `?v=${encodeURIComponent(APP_BUILD)}` : ""}`;
    const failed = () => {
      script.remove();
      reject(new Error("Excel 组件加载失败，请重试。"));
    };
    script.onload = () => window.XLSX ? resolve() : failed();
    script.onerror = failed;
    document.head.appendChild(script);
  }).catch((error) => {
    xlsxLoadPromise = null;
    throw error;
  });
  return xlsxLoadPromise;
}

async function createImportBatch(files, stats) {
  const { data, error } = await sb.from("import_batches").insert({
    name: `${todayDate()} 导入批次`,
    file_names: files.map((file) => file.name).join("，"),
    total_rows: stats.total,
    paid_rows: stats.paid,
    wash_rows: stats.wash,
    imported_orders: 0,
    imported_items: 0,
    operator_id: currentProfile?.id || null,
  }).select("*").single();
  if (error) throw error;
  return data;
}

async function updateImportBatch(id, orders, items) {
  await sb.from("import_batches").update({ imported_orders: orders, imported_items: items }).eq("id", id);
}

function chunkArray(items, size = 200) {
  const chunks = [];
  for (let index = 0; index < items.length; index += size) chunks.push(items.slice(index, index + size));
  return chunks;
}

async function fetchExistingSourceKeys(sourceKeys) {
  const existing = new Set();
  for (const group of chunkArray([...new Set(sourceKeys)], 120)) {
    const { data, error } = await sb.from("order_items").select("source_key").in("source_key", group);
    if (error) throw error;
    (data || []).forEach((row) => existing.add(row.source_key));
  }
  return existing;
}

async function batchUpsert(tableName, rows, options, size, columns) {
  const result = [];
  for (const group of chunkArray(rows, size)) {
    const query = sb.from(tableName).upsert(group, options);
    const { data, error } = await (columns ? query.select(columns) : query);
    if (error) throw error;
    result.push(...(data || []));
  }
  return result;
}

async function importOrderRecords(payloads) {
  const columns = "id,order_no,order_status,pay_time,order_time,source";
  const newOrders = await batchUpsert("orders", payloads, { onConflict: "order_no", ignoreDuplicates: true }, 120, columns);
  const orders = new Map(newOrders.map((order) => [order.order_no, order]));
  const existingNumbers = payloads.map((payload) => payload.order_no).filter((orderNo) => !orders.has(orderNo));
  // Only look up order numbers for conflicts. Keep these requests short even for large repeat imports.
  for (const groups of chunkArray(chunkArray(existingNumbers, 30), 3)) {
    const results = await Promise.all(groups.map((group) => sb.from("orders").select(columns).in("order_no", group)));
    for (const { data, error } of results) {
      if (error) throw error;
      for (const order of data || []) orders.set(order.order_no, order);
    }
  }
  if (orders.size !== payloads.length) throw new Error("部分已有订单无法读取，请刷新后重试导入。");
  return { newOrders, orders };
}

async function batchInsert(tableName, rows, size = 300) {
  for (const group of chunkArray(rows, size)) {
    const { error } = await sb.from(tableName).insert(group);
    if (error) throw error;
  }
}

function buildOrderPayload(row, dorm, batchId) {
  return {
    order_no: text(field(row, ["订单号", "订单编号"])),
    business_type: "wash_care",
    source: "excel",
    import_batch_id: batchId || null,
    merchant: text(field(row, ["所属商家", "商家", "门店"])),
    customer_name: text(field(row, ["姓名", "收货人"])),
    phone: phoneValue(field(row, ["电话", "手机号", "联系电话"])),
    address: text(field(row, ["收货地址", "地址"])),
    school: dorm.school,
    campus: dorm.campus,
    building: dorm.building,
    paid_amount: numberValue(field(row, ["实付款", "实际支付", "付款金额", "支付金额"])),
    order_time: isoOrNull(field(row, ["下单时间", "创建时间"])),
    pay_time: isoOrNull(field(row, ["付款时间", "支付时间"])),
    order_status: "待取件",
    exception_note: dorm.note,
    updated_at: new Date().toISOString(),
  };
}

function buildItemPayload(orderId, row, barcode, sourceKey, index) {
  const productName = text(field(row, ["商品名称", "商品"]));
  const spec = text(field(row, ["规格", "规格名称"]));
  const payload = {
    order_id: orderId,
    barcode,
    source_key: sourceKey,
    product_name: productName,
    spec,
    item_index: index,
    image_links: extractImages(row),
    item_status: "待取件",
    updated_at: new Date().toISOString(),
  };
  if (settlementSchemaAvailable) {
    const suggestion = inferSettlementCategory({ product_name: productName, spec });
    const definition = settlementCategoryDefinition(suggestion.key);
    payload.settlement_category = suggestion.key;
    payload.settlement_category_confirmed = suggestion.confident;
    payload.settlement_category_updated_by = suggestion.confident ? currentProfile?.id || null : null;
    payload.settlement_category_updated_at = suggestion.confident ? new Date().toISOString() : null;
    payload.settlement_other_name = "";
    payload.settlement_other_unit = "件";
    payload.settlement_cost_snapshot = suggestion.confident && definition?.costPrice !== null ? definition.costPrice : null;
  }
  return payload;
}

function canCreateDouyinOrder() {
  return APP_MODE === "admin" && currentProfile?.role === "admin" && Boolean(currentUser) && isWashLabelBusinessProject();
}

function updateManualOrderItems() {
  const rows = $("manualOrderItems")?.querySelectorAll("[data-manual-order-item]") || [];
  const count = [...rows].reduce((sum, row) => {
    const quantity = Number(row.querySelector("[data-manual-item-quantity]").value);
    return sum + (Number.isInteger(quantity) && quantity > 0 ? quantity : 0);
  }, 0);
  rows.forEach((row) => { row.querySelector("[data-remove-manual-item]").disabled = rows.length <= 1; });
  if ($("manualOrderItemCount")) $("manualOrderItemCount").textContent = `${count} 个水洗标待编号${count > 100 ? "（每单最多 100 个）" : ""}`;
  if ($("addManualOrderItemBtn")) $("addManualOrderItemBtn").disabled = rows.length >= 100;
}

function addManualOrderItem(focus = false) {
  const container = $("manualOrderItems");
  const template = $("manualOrderItemTemplate");
  if (!container || !template || container.children.length >= 100) return;
  container.append(template.content.cloneNode(true));
  updateManualOrderItems();
  if (focus) container.lastElementChild?.querySelector("[data-manual-item-product]")?.focus();
}

function openManualOrderDialog() {
  if (!canCreateDouyinOrder() || !requireClient()) return;
  const dialog = $("manualOrderDialog");
  if (!dialog || dialog.open) return;
  if (!manualOrderRequestId) {
    $("manualOrderForm").reset();
    $("manualOrderPickupDate").value = currentBusinessBatchDate();
    $("manualOrderItems").replaceChildren();
    addManualOrderItem();
    $("manualOrderMessage").replaceChildren();
    manualOrderRequestId = crypto.randomUUID();
  }
  dialog.showModal();
  $("manualOrderName")?.focus();
}

function manualOrderLocation(address, overrides) {
  const detected = extractDormInfo({ 收货地址: address });
  const normalizedSchool = normalizeSchool(overrides.school);
  const school = overrides.school
    ? (isUnresolvedDormValue(normalizedSchool, "school") ? overrides.school : normalizedSchool)
    : detected.school;
  const campus = overrides.campus ? (canonicalCampusName(overrides.campus, school) || overrides.campus) : detected.campus;
  const building = overrides.building ? (normalizeBuilding(overrides.building) || overrides.building) : detected.building;
  let note = cleanRecognitionNote(detected.note);
  if (isUnresolvedDormValue(school, "school")) note = appendRecognitionNote(note, "未识别学校");
  if (isUnresolvedDormValue(campus, "campus")) note = appendRecognitionNote(note, "未识别校区");
  if (isUnresolvedDormValue(building, "building")) note = appendRecognitionNote(note, "未识别楼栋");
  if (locationNeedsReview(school, campus, building)) note = appendRecognitionNote(note, "楼栋与校区不匹配，待确认");
  if (!Object.values(overrides).every(Boolean) && text(detected.note).includes("地址推测，待确认")) {
    note = appendRecognitionNote(note, "地址推测，待确认");
  }
  return { school, campus, building, exception_note: note };
}

async function saveManualOrder(event) {
  event.preventDefault();
  if (manualOrderBusy || !canCreateDouyinOrder() || !requireClient()) return;
  const form = event.currentTarget;
  const value = (name) => text(form.elements.namedItem(name)?.value);
  const warn = (message) => setMessage("manualOrderMessage", message, "warn");
  const customerName = value("customer_name");
  const phone = normalizeOrderMobile(value("phone"));
  const address = value("address");
  const merchant = value("merchant");
  const paidAmount = value("paid_amount");
  const pickupDate = value("pickup_date");
  const voucherCode = value("voucher_code").normalize("NFKC").replace(/\s/g, "");
  const redeemed = Boolean($("manualOrderRedeemed")?.checked);
  if (!manualOrderRequestId) return warn("请重新打开新增抖音团购订单。");
  if (!customerName || !address || !merchant) return warn("请填写客户姓名、完整取件地址和所属商家。");
  if (!phone) return warn("请输入正确的 11 位手机号。");
  if (!/^\d{1,6}(?:\.\d{1,2})?$/.test(paidAmount)) return warn("请填写正确的实付金额（最多两位小数，可填 0）。");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(pickupDate) || dateOnly(parseDateOnly(pickupDate)) !== pickupDate) return warn("请选择有效的取件日期。");
  if (!redeemed || !/^[a-z0-9_-]{4,80}$/i.test(voucherCode)) return warn("请填写有效团购券码，并确认已在抖音完成核销。");
  const items = [...$("manualOrderItems").querySelectorAll("[data-manual-order-item]")].map((row) => {
    const productName = text(row.querySelector("[data-manual-item-product]").value);
    const count = Number(row.querySelector("[data-manual-item-quantity]").value);
    const unit = row.querySelector("[data-manual-item-unit]").value;
    return { product_name: productName, spec: `${count}${unit}`, count };
  });
  if (!items.length || items.some((item) => !item.product_name || !Number.isInteger(item.count) || item.count < 1)
    || items.reduce((total, item) => total + item.count, 0) > 100) {
    return warn("请填写每种物品的名称和实际数量，每单合计 1～100 个水洗标。");
  }
  const location = manualOrderLocation(address, { school: value("school"), campus: value("campus"), building: value("building") });
  const fields = $("manualOrderFields");
  const closeButton = $("closeManualOrderBtn");
  manualOrderBusy = true;
  fields.disabled = true;
  closeButton.disabled = true;
  setMessage("manualOrderMessage", "正在创建订单和取件任务…");
  let createdOrder;
  try {
    const { data, error } = await sb.rpc("create_manual_wash_order", { order_data: {
      request_id: manualOrderRequestId, source: "douyin", voucher_code: voucherCode, redeemed,
      customer_name: customerName, phone, address, merchant, paid_amount: paidAmount,
      pickup_date: pickupDate, items, ...location,
    } });
    if (error?.code === "PGRST202" || error?.code === "42883") {
      return warn("当前业务库尚未开通抖音团购录单，请联系管理员。");
    }
    if (error) throw error;
    if (!data?.order_id || !data.order_no) throw new Error("未收到订单确认，请保留当前录单并重试。");
    createdOrder = data;
  } catch (error) {
    return warn(`录单未确认：${error?.message || "请检查网络后重试。"}`);
  } finally {
    manualOrderBusy = false;
    fields.disabled = false;
    closeButton.disabled = false;
  }
  manualOrderRequestId = "";
  form.reset();
  $("manualOrderItems").replaceChildren();
  $("manualOrderDialog").close();
  const message = createdOrder.already_exists
    ? `此券码已登记，原订单 ${createdOrder.order_no}。`
    : `已创建订单 ${createdOrder.order_no}，取件日期 ${createdOrder.pickup_date}，${createdOrder.item_count} 个水洗标将在首次导出时编号。`;
  setMessage("adminManualOrderStatus", message, "success");
  await Promise.allSettled([loadStats(), loadAdmin(), showOrderDetail(createdOrder.order_id)]);
  setMessage("orderManualOrderStatus", message, "success");
}

async function handleImport(event) {
  if (washOrderImportBusy) return;
  if (!requireClient()) return;
  if (!currentUser) return alert("请先用后台账号登录");
  const files = [...event.target.files];
  if (!files.length) return;
  washOrderImportBusy = true;
  setMessage("adminImportStatus", "正在读取 Excel 并写入 Supabase...");
  try {
    const deferBarcodes = isWashLabelBusinessProject();
    const [allRows] = await Promise.all([
      readImportRows(files),
      detectSettlementSchemaAvailability(true),
      deferBarcodes ? requestWashLabelBarcodes([], []) : null,
      loadRecognitionRules(),
    ]);
    const diagnosis = diagnoseRows(allRows);
    const workItems = rowsToWorkItems(allRows);
    if (!workItems.length) {
      $("adminImportStatus").innerHTML = renderImportDiagnosis(diagnosis, "没有可导入的洗护已支付订单。");
      return;
    }
    const batch = await createImportBatch(files, diagnosis);
    setMessage("adminImportStatus", `正在导入：${workItems.length} 件物品，正在批量写入订单...`);
    const counters = deferBarcodes ? null : await loadBarcodeCounters(workItems.map((item) => item.prefix));
    const orderWorkItems = new Map();
    workItems.forEach((workItem) => {
      const row = workItem.row;
      const orderNo = text(field(row, ["订单号", "订单编号"]));
      if (!orderWorkItems.has(orderNo)) orderWorkItems.set(orderNo, workItem);
    });
    const orderPayloads = [...orderWorkItems.values()].map((workItem) => buildOrderPayload(workItem.row, workItem.dorm, batch.id));
    const { newOrders, orders: orderCache } = await importOrderRecords(orderPayloads);
    const newOrderNumbers = new Set(newOrders.map((order) => order.order_no));
    const recognitionSummary = summarizeRecognition(newOrders.map((order) => orderWorkItems.get(order.order_no)));

    setMessage("adminImportStatus", `正在导入：${workItems.length} 件物品，正在生成取件任务...`);
    const pickupPayloads = [...orderCache.values()].filter((order) => order.source === "excel").map((order) => ({
      order_id: order.id,
      pickup_date: (newOrderNumbers.has(order.order_no) ? orderWorkItems.get(order.order_no).pickupDate
        : calculatePickupDate({ 付款时间: order.pay_time, 下单时间: order.order_time })) || null,
      status: ["待取件", "未找到", "异常"].includes(order.order_status) ? order.order_status
        : order.order_status === "已退单" ? "已取消" : "已取件",
      updated_at: new Date().toISOString(),
    }));
    // A retry can create a missing task, while any existing task retains its date and progress.
    await batchUpsert("pickup_tasks", pickupPayloads, { onConflict: "order_id", ignoreDuplicates: true }, 200);

    // The business project skips duplicates on insert. Looking up every source
    // key first puts long Excel values in a GET URL and can exceed its limit.
    const existingSourceKeys = deferBarcodes ? null : await fetchExistingSourceKeys(
      workItems.map((workItem) => `${importKey(workItem.row)}|${workItem.index}`),
    );
    const itemPayloads = [];
    const itemMeta = new Map();
    const completedPackageOrders = new Set();
    let skippedItems = 0;
    workItems.forEach((workItem) => {
      const sourceKey = `${importKey(workItem.row)}|${workItem.index}`;
      if (existingSourceKeys?.has(sourceKey)) {
        skippedItems += 1;
        return;
      }
      const orderNo = text(field(workItem.row, ["订单号", "订单编号"]));
      const order = orderCache.get(orderNo);
      if (workItem.extraPackageItem && ["已送达", "已退单", "已完结"].includes(order.order_status)) {
        completedPackageOrders.add(orderNo);
        return;
      }
      const barcode = deferBarcodes
        ? `pending:${workItem.prefix}:${crypto.randomUUID()}`
        : nextBarcode(counters, workItem.prefix);
      const payload = buildItemPayload(order.id, workItem.row, barcode, sourceKey, workItem.index);
      itemPayloads.push(payload);
      itemMeta.set(sourceKey, {
        orderId: order.id,
        note: (newOrderNumbers.has(orderNo) && workItem.dorm.note) || "Excel 导入生成水洗标",
      });
    });

    setMessage("adminImportStatus", `正在导入：${workItems.length} 件物品，正在保存物品记录...`);
    const createdItemRows = itemPayloads.length ? await batchUpsert("order_items", itemPayloads, {
      onConflict: "source_key",
      ignoreDuplicates: true,
    }, 200, "id,order_id,source_key,barcode") : [];
    const logs = createdItemRows.map((item) => {
      const meta = itemMeta.get(item.source_key) || {};
      return {
        order_id: item.order_id || meta.orderId,
        item_id: item.id,
        barcode: pendingWashLabelPrefix(item.barcode) ? null : item.barcode,
        status: "待取件",
        note: meta.note || "Excel 导入生成水洗标",
        operator_id: currentProfile?.id || null,
      };
    });
    if (logs.length) await batchInsert("status_logs", logs, 300);
    const createdItems = createdItemRows.length;
    skippedItems += itemPayloads.length - createdItems;
    const labelNotice = deferBarcodes && createdItems ? "请先导入同一取件日期的全部订单，再导出水洗标统一编号。" : "";
    const completedNotice = completedPackageOrders.size ? `其中 ${completedPackageOrders.size} 单已结束，按原有物品处理。` : "";
    await updateImportBatch(batch.id, newOrders.length, createdItems);
    $("adminImportStatus").innerHTML = renderImportDiagnosis(
      diagnosis,
      `导入完成：${orderCache.size} 个订单，新增 ${createdItems} 件物品，跳过重复 ${skippedItems} 件。新增订单 ${newOrders.length} 单，保留已有订单 ${orderCache.size - newOrders.length} 单。新增订单地址识别：自动通过 ${recognitionSummary.high} 单，快速确认 ${recognitionSummary.confirm} 单，需补充信息 ${recognitionSummary.review} 单。${completedNotice}${labelNotice}`,
    );
    void Promise.allSettled([loadStats(), loadAdmin()]);
  } catch (error) {
    console.error(error);
    setMessage("adminImportStatus", `导入失败：${error.message || error}`, "warn");
  } finally {
    washOrderImportBusy = false;
    event.target.value = "";
  }
}

async function findOrderItemBySourceKey(sourceKey) {
  const { data, error } = await sb.from("order_items").select("*").eq("source_key", sourceKey).maybeSingle();
  if (error) throw error;
  return data;
}

async function upsertOrder(row, dorm, batchId) {
  const payload = {
    order_no: text(field(row, ["订单号", "订单编号"])),
    business_type: "wash_care",
    source: "excel",
    import_batch_id: batchId || null,
    merchant: text(field(row, ["所属商家", "商家", "门店"])),
    customer_name: text(field(row, ["姓名", "收货人"])),
    phone: phoneValue(field(row, ["电话", "手机号", "联系电话"])),
    address: text(field(row, ["收货地址", "地址"])),
    school: dorm.school,
    campus: dorm.campus,
    building: dorm.building,
    paid_amount: numberValue(field(row, ["实付款", "实际支付", "付款金额", "支付金额"])),
    order_time: isoOrNull(field(row, ["下单时间", "创建时间"])),
    pay_time: isoOrNull(field(row, ["付款时间", "支付时间"])),
    order_status: "待取件",
    exception_note: dorm.note,
    updated_at: new Date().toISOString(),
  };
  const { data, error } = await sb.from("orders").upsert(payload, { onConflict: "order_no" }).select("*").single();
  if (error) throw error;
  return data;
}

async function upsertOrderItem(orderId, row, barcode, sourceKey, index) {
  const payload = {
    order_id: orderId,
    barcode,
    source_key: sourceKey,
    product_name: text(field(row, ["商品名称", "商品"])),
    spec: text(field(row, ["规格", "规格名称"])),
    item_index: index,
    image_links: extractImages(row),
    item_status: "待取件",
    updated_at: new Date().toISOString(),
  };
  const { data, error } = await sb.from("order_items").upsert(payload, { onConflict: "source_key" }).select("*").single();
  if (error) throw error;
  return data;
}

async function upsertPickupTask(orderId, pickupDate) {
  const { error } = await sb.from("pickup_tasks").upsert({ order_id: orderId, pickup_date: pickupDate || null, status: "待取件", updated_at: new Date().toISOString() }, { onConflict: "order_id" });
  if (error) throw error;
}

async function insertLog({ orderId, itemId = null, barcode = "", status, note = "" }) {
  return sb.from("status_logs").insert({
    order_id: orderId,
    item_id: itemId,
    barcode: pendingWashLabelPrefix(barcode) ? null : barcode,
    status,
    note,
    operator_id: currentProfile?.id || null,
  });
}

const unavailableLaundryWriteRpcs = new WeakMap();

function canUseLaundryWriteRpcs() {
  return LAUNDRY_PERFORMANCE_WRITES_ENABLED && isWashLabelBusinessProject();
}

async function laundryWriteRpc(client, name, args) {
  if (!canUseLaundryWriteRpcs() || typeof client?.rpc !== "function" || unavailableLaundryWriteRpcs.get(client)?.has(name)) return null;
  const result = await client.rpc(name, args);
  if (result?.error?.code !== "PGRST202") return result;
  let unavailable = unavailableLaundryWriteRpcs.get(client);
  if (!unavailable) unavailableLaundryWriteRpcs.set(client, unavailable = new Set());
  unavailable.add(name);
  return null;
}

async function refreshAll({ reusePending = false } = {}) {
  if (!sb || APP_MODE === "student" || !currentUser || !canUseCurrentPage()) return;
  if (refreshLoad?.client === sb && refreshLoad.userId === currentUser.id) {
    const previous = refreshLoad;
    if (reusePending) return previous.promise;
    // 写入完成后的刷新必须等旧查询结束后重读，不能复用写入前的结果。
    await previous.promise.catch(console.warn);
    if (sb !== previous.client || currentUser?.id !== previous.userId) return;
    return refreshAll();
  }
  const load = { client: sb, userId: currentUser.id };
  refreshLoad = load;
  load.promise = (async () => {
    const washReady = detectWashAdjustmentSchemaAvailability();
    const exceptionReady = detectExceptionTicketSchemaAvailability();
    if (APP_MODE === "courier") {
      return Promise.all([loadCourierTasks({ retryReady: detectRetryPickupSchemaAvailability() }), washReady, exceptionReady]);
    }
    const settlementReady = detectSettlementSchemaAvailability();
    const catalogReady = loadSettlementCatalog();
    if (APP_MODE === "admin") {
      const retryReady = detectRetryPickupSchemaAvailability();
      const rulesReady = loadRecognitionRules();
      return Promise.all([loadStats({ retryReady, exceptionReady }), loadAdmin(), rulesReady, washReady, settlementReady, catalogReady]);
    }
    $("barcodeInput")?.focus();
    return Promise.all([
      loadFactoryItems(), loadFactoryDailyScans(),
      exceptionReady.then(() => {
        if (sb !== load.client || currentUser?.id !== load.userId) return;
        return $("factoryExceptionDialog")?.open ? loadFactoryExceptionTickets() : loadFactoryExceptionBadge();
      }),
      washReady, settlementReady, catalogReady,
    ]);
  })();
  try { await load.promise; }
  finally { if (refreshLoad === load) refreshLoad = null; }
}

let statsLoadVersion = 0;

async function loadStats({ retryReady = detectRetryPickupSchemaAvailability(), exceptionReady = detectExceptionTicketSchemaAvailability() } = {}) {
  const client = sb;
  const userId = currentUser?.id;
  const version = ++statsLoadVersion;
  const isCurrent = () => sb === client && currentUser?.id === userId && version === statsLoadVersion;
  const emptyCount = { count: 0, error: null };
  const allPendingPickupsQuery = Promise.all([
    client.from("pickup_tasks").select("id", { count: "exact", head: true }).in("status", [...PICKUP_OPEN_STATUSES]),
    Promise.resolve(retryReady).then(() => isCurrent() && retryPickupSchemaAvailable
      ? client.from("pickup_retry_tasks").select("id", { count: "exact", head: true }).in("status", [...RETRY_PICKUP_OPEN_STATUSES])
      : emptyCount),
  ]).then(([normal, retry]) => ({ count: (normal.count || 0) + (retry.count || 0), error: normal.error || retry.error }));
  const exceptionCounts = Promise.all([
    client.from("orders").select("id", { count: "exact", head: true }).or(DASHBOARD_ORDER_EXCEPTION_MATCH),
    Promise.resolve(exceptionReady).then(() => isCurrent() && exceptionTicketSchemaAvailable
      ? client.from("exception_tickets").select("id", { count: "exact", head: true }).in("status", EXCEPTION_OPEN_STATUSES)
      : emptyCount),
  ]).then(([orders, tickets]) => ({ count: (orders.count || 0) + (tickets.count || 0), error: orders.error || tickets.error }));
  const counts = [
    ["dashPickupToday", allPendingPickupsQuery],
    ["dashPendingIn", client.from("order_items").select("id", { count: "exact", head: true }).eq("item_status", "已取件")],
    ["dashPendingOut", client.from("order_items").select("id", { count: "exact", head: true }).in("item_status", ["已入厂", "清洗中"])],
    ["dashPendingReturn", client.from("return_tasks").select("id", { count: "exact", head: true }).eq("status", "待送回")],
    ["dashExceptions", exceptionCounts],
  ].map(async ([targetId, query]) => {
    const result = await query;
    if (!isCurrent()) return;
    if ($(targetId)) $(targetId).textContent = result.error ? "—" : String(result.count || 0);
    if (targetId === "dashExceptions") updateExceptionBadge(result.count || 0);
  });
  const overdue = loadOrderOverdueSnapshot({ refresh: true }).then((result) => {
    if (!isCurrent()) return;
    if ($("dashOverdue")) $("dashOverdue").textContent = result.error ? "—" : String(result.orders.size);
    const peak = result.error ? 1 : Math.max(1, ...Object.values(result.counts));
    for (const [key, stage] of Object.entries(ORDER_OVERDUE_STAGES)) {
      const counter = $(stage.countId);
      if (!counter) continue;
      counter.textContent = result.error ? "—" : String(result.counts[key]);
      const width = result.error ? 0 : 100 * result.counts[key] / peak;
      counter.parentElement?.style.setProperty("--volume", width + "%");
    }
  });
  await Promise.all([...counts, overdue]);
}

function ensurePdfLib() {
  if (window.PDFLib) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const existing = document.querySelector('script[data-pdf-lib-loader="true"]');
    if (existing) {
      existing.addEventListener("load", resolve, { once: true });
      existing.addEventListener("error", () => reject(new Error("PDF 组件加载失败，请检查网络连接。")), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js";
    script.dataset.pdfLibLoader = "true";
    script.onload = resolve;
    script.onerror = () => reject(new Error("PDF 组件加载失败，请检查网络连接。"));
    document.head.appendChild(script);
  });
}

async function loadAdmin() {
  const activeSection = document.querySelector(".subtab.active")?.dataset.adminSection || "overview";
  await loadAdminSection(activeSection);
}

async function loadAdminSection(sectionName) {
  if (sectionName === "orders") return loadOrderManagement();
  if (sectionName === "exceptions") return loadExceptions();
  if (sectionName === "fees") return loadFeeWarnings();
  if (sectionName === "batches") return loadBatches();
  if (sectionName === "rules") {
    const client = sb;
    const userId = currentUser?.id;
    if (recognitionRulesLoad?.client === client && recognitionRulesLoad.userId === userId) await recognitionRulesLoad.promise;
    if (sb === client && currentUser?.id === userId) return loadRules();
    return;
  }
  if (sectionName === "labels") return loadLabels();
  if (sectionName === "reconciliation") return loadReconciliation();
  if (sectionName === "settings") return loadSystemSettings();
  return loadAdminOverview();
}

function feeWarnings(items) {
  const warnings = [], groups = new Map();
  for (const item of items || []) {
    const product = (item.product_name || "").replace(/\s/g, "");
    const spec = (item.spec || "").replace(/\s/g, "");
    const key = JSON.stringify([product,spec]);
    if (!groups.has(key)) groups.set(key, {product,spec,items:[]});
    groups.get(key).items.push(item);
  }
  for (const {product,spec,items:all} of groups.values()) {
    const name = product + spec;
    const active = all.filter(i => i.settlement_category_confirmed && i.item_status !== "退洗" &&
      !/^return/.test(i.wash_decision || "") && !["待取件","待补取","未找到"].includes(i.item_status));
    const unresolved = i => i.wash_decision !== "supplement_confirmed";
    const add = (reason, rows) => {
      if (rows.length) warnings.push({reason, rows});
    };
    if (/任选[三3３]件/.test(name)) {
      if (/不限|无限制|无上限/.test(name) || !/限(?:制|含|选|洗|可选|最多)?[一1１]件(?:羽绒|厚款|大衣|冲锋衣)/.test(name)) continue;
      const limit = Math.max(1, Math.floor(all.length/3));
      const thick = active.filter(i => i.settlement_category === "heavy_outerwear");
      const remaining = thick.filter(unresolved);
      if (remaining.length > limit) add("厚款超限 · 共 " + thick.length + " 件，限 " + limit + " 件，待核 " + (remaining.length-limit) + " 件", remaining);
      continue;
    }
    if (/任选|混洗|衣鞋混搭/.test(name)) continue;
    const shoes = /运动鞋|球鞋|板鞋|普通鞋/.test(name) && !/手工|绒面|麂皮|鹿皮|翻毛|靴/.test(name);
    const thin = /薄款衣物|薄款精洗|薄外套/.test(name);
    const thickOnly = /轻奢洗护|秋冬精洗/.test(name) && /羽绒服|大衣|冲锋衣/.test(name);
    const kinds = ["regular_shoe","suede_shoe","short_boot","tall_boot","heavy_outerwear","light_outerwear","pants_skirt","knit_shirt","tshirt","dress_formal","luxury_fur"];
    const mismatch = active.filter(i => {
      const k = i.settlement_category;
      if (!unresolved(i) || !kinds.includes(k)) return false;
      if (shoes) return k !== "regular_shoe";
      if (thin) return !["light_outerwear","pants_skirt","knit_shirt","tshirt"].includes(k);
      if (thickOnly) return k !== "heavy_outerwear";
      if (/手工精洗/.test(product) && /绒面鞋|麂皮鞋|雪地靴/.test(product)) return !["suede_shoe","short_boot","tall_boot"].includes(k);
      return false;
    });
    add("品类不一致 · " + (shoes ? "普通鞋套餐" : thin ? "薄款套餐" : thickOnly ? "厚款套餐" : "手工精洗"), mismatch);
  }
  return warnings;
}

function feeMarkup(warnings) {
  return warnings.map(w => `<div class="fee-group"><strong>${escapeHtml(w.reason)}</strong>
    <small>${escapeHtml([w.rows[0].product_name,w.rows[0].spec].filter(Boolean).join(" · "))}</small>
    <div class="actions">${w.rows.map(i => `<button type="button" class="ghost small" data-fee-item="${escapeHtml(i.id)}">${escapeHtml(i.barcode)} · ${escapeHtml(settlementCategoryLabel(i.settlement_category,true))} · ${i.wash_decision === "supplement_pending" ? "待补差" : "核对差价"}</button>`).join("")}</div></div>`).join("");
}

async function loadFeeWarnings() {
  const panel = $("feePanel");
  if (!panel || APP_MODE !== "admin" || currentProfile?.role !== "admin" || !currentUser) return;
  const client = sb, user = currentUser, token = {};
  panel.request = token;
  const current = () => panel.request === token && currentUser === user && client === sb;
  const list = $("feeList"), count = $("feeCount"), scope = $("feeScope");
  const month = scope.value;
  panel.hidden = false;
  count.textContent = "核对中…";
  list.replaceChildren();
  $("feeReload").onclick = loadFeeWarnings;
  scope.onchange = loadFeeWarnings;
  const search = $("feeSearch"), reason = $("feeReason");
  search.oninput = reason.onchange = null;
  $("feeCurrent").onclick = () => {
    scope.value = search.value = reason.value = "";
    return loadFeeWarnings();
  };
  const results = [];
  try {
    for (let start=0; ; start+=300) {
      let q = client.from("orders").select("id,order_no,order_items(id,barcode,product_name,spec,settlement_category,settlement_category_confirmed,item_status,wash_decision)");
      if (month) {
        const [year,m] = month.split("-").map(Number);
        q = q.gte("order_time",month+"-01T00:00:00+08:00").lt("order_time",new Date(Date.UTC(year,m,1,-8)).toISOString());
      } else q = q.not("order_status","in","(已送达,已退单,已完结,已取消)");
      const {data,error} = await q.order("id").range(start,start+299);
      if (!current()) return;
      if (error) throw error;
      for (const o of data) {
        const warnings = feeWarnings(o.order_items);
        if (warnings.length) results.push({...o,warnings});
      }
      if (data.length < 300) break;
    }
    results.sort((a,b)=>String(b.order_no).localeCompare(String(a.order_no)));
    const draw = () => {
      if (!current()) return;
      const keyword = search.value.trim();
      const rows = [];
      for (const order of results) {
        const warnings = order.warnings.filter(w => w.reason.startsWith(reason.value));
        if (!warnings.length) continue;
        if (keyword && !String(order.order_no).includes(keyword) &&
            !warnings.some(w => w.rows.some(i => String(i.barcode).includes(keyword)))) continue;
        rows.push(`<article><button class="ghost small" type="button" data-detail="${escapeHtml(order.id)}">订单 ${escapeHtml(order.order_no)} ›</button>${feeMarkup(warnings)}</article>`);
      }
      count.textContent = (month || "未送达") + " · " + rows.length + " 单";
      list.innerHTML = rows.join("") || (results.length ? "没有符合筛选条件的订单" : "暂无需核对的订单");
    };
    search.oninput = reason.onchange = draw;
    draw();
  } catch {
    if (current()) count.textContent = "加载失败，请点击刷新";
  }
}

async function reviewFeeItem(id) {
  if (APP_MODE !== "admin" || currentProfile?.role !== "admin") return;
  const user = currentUser;
  const {data,error} = await sb.from("order_items").select("*, orders(customer_name,phone,campus,school)").eq("id",id).maybeSingle();
  if (!user || currentUser !== user) return;
  if (error || !data) return alert("读取水洗标失败，请重试");
  if (data.wash_decision && !["normal","supplement_pending"].includes(data.wash_decision)) {
    loadFeeWarnings();
    return alert("处理状态已变更，请重新核对");
  }
  openWashAdjustmentDialog(id,{...data,fromFeeReview:true});
}

async function loadAdminOverview() {
  const client = sb;
  const userId = currentUser?.id;
  const { data, error } = await client.from("orders")
    .select("id,order_no,customer_name,phone,school,campus,building,order_status,order_items(count)")
    .order("created_at", { ascending: false }).limit(20);
  if (sb !== client || currentUser?.id !== userId) return;
  if (error) return setMessage("adminRecentOrders", error.message, "warn");
  $("adminRecentOrders").innerHTML = `
    <section class="panel table-panel">
      <div class="recent-heading"><h2>最近导入订单</h2><button type="button" class="ghost" data-dashboard-target="all">查看全部订单</button></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>订单号</th><th>姓名</th><th>电话</th><th>宿舍</th><th>状态</th><th>物品数</th><th>操作</th></tr></thead>
          <tbody>${(data || []).map((order) => `
            <tr>
              <td>${escapeHtml(order.order_no)}</td>
              <td>${escapeHtml(order.customer_name)}</td>
              <td>${escapeHtml(order.phone)}</td>
              <td>${escapeHtml(`${order.school || ""}${orderCampusName(order)}${order.building || ""}`)}</td>
              <td><span class="order-pill" data-state="${escapeHtml(order.order_status)}">${escapeHtml(order.order_status)}</span></td>
              <td>${order.order_items?.[0]?.count || 0}</td>
              <td><button class="ghost small" type="button" data-detail="${order.id}">详情</button></td>
            </tr>
          `).join("") || '<tr><td colspan="7">暂无订单</td></tr>'}</tbody>
        </table>
      </div>
    </section>`;
}

async function loadReconciliationSummary(dateText) {
  await detectWashAdjustmentSchemaAvailability();
  const range = factoryTodayRange(dateText);
  const scansResult = await sb.from("factory_scans")
    .select("id,item_id,barcode,scan_type,created_at,order_items(*,orders(id))")
    .eq("scan_type", "factory_in")
    .gte("created_at", range.start)
    .lt("created_at", range.end)
    .order("created_at", { ascending: true })
    .limit(5000);
  if (scansResult.error) throw scansResult.error;
  const latestInboundByItem = new Map();
  (scansResult.data || []).map(normalizeFactoryScanRecord).forEach((record) => {
    latestInboundByItem.set(record.item_id, record);
  });
  const appliedInboundRecords = [...latestInboundByItem.values()].filter(factoryScanStillApplied);
  const returnedWashCount = washAdjustmentSchemaAvailable
    ? appliedInboundRecords.filter((record) => washDecisionIsReturn(record.item)).length
    : 0;
  const inboundRecords = washAdjustmentSchemaAvailable
    ? appliedInboundRecords.filter((record) => !washDecisionIsReturn(record.item))
    : appliedInboundRecords;
  const items = inboundRecords.map((record) => record.item);
  const inboundOrderIds = new Set(inboundRecords.map((record) => factoryDailyOrderKey(record)));
  const counts = Object.fromEntries(SETTLEMENT_CATEGORIES.map((category) => [category.key, 0]));
  const amounts = Object.fromEntries(SETTLEMENT_CATEGORIES.map((category) => [category.key, 0]));
  const otherDetailMap = new Map();
  let unconfirmedCount = 0;
  let suggestedCount = 0;
  items.forEach((item) => {
    const resolved = resolvedSettlementCategory(item);
    if (resolved.confirmed && validSettlementCategoryKey(resolved.storedKey)) {
      const storedDefinition = settlementCategoryDefinition(resolved.storedKey);
      const bucketKey = selectableSettlementCategoryKey(resolved.storedKey) ? resolved.storedKey : SETTLEMENT_OTHER;
      counts[bucketKey] = numberValue(counts[bucketKey]) + 1;
      const rawCost = resolved.costSnapshot ?? storedDefinition?.costPrice;
      const hasCost = rawCost !== null && rawCost !== undefined && rawCost !== "" && Number.isFinite(Number(rawCost));
      const cost = hasCost ? Math.max(0, Number(rawCost)) : 0;
      amounts[bucketKey] = numberValue(amounts[bucketKey]) + cost;
      if (bucketKey === SETTLEMENT_OTHER) {
        const name = resolved.otherName || storedDefinition?.label || washItemShortName(item) || "未填写品类";
        const unit = resolved.storedKey === SETTLEMENT_OTHER ? resolved.otherUnit : storedDefinition?.unit || resolved.otherUnit;
        const mapKey = `${name}\u0000${unit}\u0000${hasCost ? cost : ""}`;
        const detail = otherDetailMap.get(mapKey) || { name, unit, count: 0, cost: hasCost ? cost : null, subtotal: 0 };
        detail.count += 1;
        detail.subtotal += cost;
        otherDetailMap.set(mapKey, detail);
      }
    } else {
      unconfirmedCount += 1;
      if (selectableSettlementCategoryKey(resolved.suggestionKey) && resolved.suggestionKey !== SETTLEMENT_OTHER) suggestedCount += 1;
    }
  });
  const otherDetails = [...otherDetailMap.values()].sort((left, right) => left.name.localeCompare(right.name, "zh-CN"));
  const totalCost = Object.values(amounts).reduce((total, value) => total + numberValue(value), 0);

  return {
    date: dateText,
    orderCount: inboundOrderIds.size,
    itemCount: items.length,
    counts,
    amounts,
    otherDetails,
    totalCost,
    unconfirmedCount,
    suggestedCount,
    returnedWashCount,
  };
}

function reconciliationMetricConfig() {
  return SETTLEMENT_CATEGORIES.map((category) => ({
    ...category,
    system: reconciliationSummary?.counts?.[category.key] || 0,
    amount: reconciliationSummary?.amounts?.[category.key] || 0,
  }));
}

function reconciliationBatchSummaryText() {
  const confirmedCount = Object.values(reconciliationSummary?.counts || {}).reduce((total, value) => total + numberValue(value), 0);
  const returnText = reconciliationSummary?.returnedWashCount ? `；另有 ${reconciliationSummary.returnedWashCount} 件退洗，不计入结算` : "";
  return `本日实际扫码入库 ${reconciliationSummary?.orderCount || 0} 单，共 ${reconciliationSummary?.itemCount || 0} 个结算水洗标；已确认 ${confirmedCount} 件，待确认 ${reconciliationSummary?.unconfirmedCount || 0} 件${returnText}。`;
}

function reconciliationActualValue(categoryKey) {
  if (!reconciliationRecord) return "";
  const value = reconciliationRecord.actual_settlement_counts?.[categoryKey];
  return value === null || value === undefined ? "" : value;
}

function renderReconciliationMetric(metric) {
  const otherDetails = metric.key === SETTLEMENT_OTHER ? reconciliationSummary?.otherDetails || [] : [];
  const otherDetailHtml = otherDetails.length ? `<details class="reconciliation-other-details">
    <summary>查看其他品类明细（${otherDetails.length} 类）</summary>
    <div class="table-wrap"><table><thead><tr><th>实际品类</th><th>数量</th><th>单价</th><th>小计</th></tr></thead><tbody>
      ${otherDetails.map((detail) => `<tr><td>${escapeHtml(detail.name)}</td><td>${detail.count}${escapeHtml(detail.unit)}</td><td>${detail.cost === null ? "未填" : `¥${detail.cost.toFixed(2)}`}</td><td>${detail.cost === null ? "—" : `¥${detail.subtotal.toFixed(2)}`}</td></tr>`).join("")}
    </tbody></table></div>
  </details>` : "";
  return `<article id="reconciliationCard-${metric.key}" class="reconciliation-card">
    <div class="reconciliation-card-heading">
      <span>${escapeHtml(metric.label)}</span>
      <small>系统口径：${escapeHtml(metric.detail)}</small>
    </div>
    <strong>${metric.system}<small>${escapeHtml(metric.unit)}</small></strong>
    <p class="reconciliation-cost">系统代工小计：¥${numberValue(metric.amount).toFixed(2)}</p>
    <label for="reconciliationActual-${metric.key}">
      <span>负责人核对数</span>
      <input id="reconciliationActual-${metric.key}" class="input" type="number" min="0" step="1" value="${escapeHtml(reconciliationActualValue(metric.key))}" data-reconciliation-actual="${metric.key}" />
    </label>
    <p id="reconciliationDiff-${metric.key}" class="reconciliation-diff">等待填写</p>
    ${otherDetailHtml}
  </article>`;
}

function settlementCountsSummary(counts = {}) {
  const parts = ALL_SETTLEMENT_CATEGORIES
    .filter((category) => numberValue(counts?.[category.key]) > 0)
    .map((category) => `${category.shortLabel} ${Math.floor(numberValue(counts[category.key]))}${category.unit}`);
  return parts.length ? parts.join("、") : "无已确认品类";
}

function renderReconciliationHistory(records) {
  if (!records.length) return '<p class="hint">暂无历史对账记录。</p>';
  return `<div class="table-wrap"><table class="reconciliation-history-table">
    <thead><tr><th>日期</th><th>系统结算品类</th><th>负责人核对</th><th>系统代工成本</th><th>待确认</th><th>结果</th><th>负责人</th><th>核对时间</th></tr></thead>
    <tbody>${records.map((record) => `<tr>
      <td>${escapeHtml(record.reconcile_date)}</td>
      <td>${escapeHtml(settlementCountsSummary(record.system_settlement_counts))}</td>
      <td>${escapeHtml(settlementCountsSummary(record.actual_settlement_counts))}</td>
      <td>¥${numberValue(record.system_total_cost).toFixed(2)}</td>
      <td>${record.unconfirmed_count || 0}</td>
      <td><span class="reconciliation-status ${record.status === "已核对" ? "matched" : record.status === "待核对" ? "pending" : "mismatch"}">${escapeHtml(record.status)}</span></td>
      <td>${escapeHtml(record.checked_by_name || "—")}</td>
      <td>${escapeHtml(formatDateTime(record.checked_at) || "—")}</td>
    </tr>`).join("")}</tbody>
  </table></div>`;
}

function updateReconciliationDiffUi() {
  if (!reconciliationSummary) return;
  let filled = 0;
  let mismatchCount = 0;
  const metrics = reconciliationMetricConfig();
  metrics.forEach((metric) => {
    const input = $(`reconciliationActual-${metric.key}`);
    const card = $(`reconciliationCard-${metric.key}`);
    const output = $(`reconciliationDiff-${metric.key}`);
    const hasValue = input?.value !== "";
    card?.classList.remove("matched", "mismatch");
    if (!hasValue) {
      if (output) output.textContent = "等待填写";
      return;
    }
    filled += 1;
    const actual = Math.max(0, Math.floor(numberValue(input.value)));
    const difference = actual - metric.system;
    if (difference === 0) {
      card?.classList.add("matched");
      if (output) output.textContent = "一致";
    } else {
      mismatchCount += 1;
      card?.classList.add("mismatch");
      if (output) output.textContent = difference > 0 ? `多 ${difference} ${metric.unit}` : `少 ${Math.abs(difference)} ${metric.unit}`;
    }
  });
  const overall = $("reconciliationOverallStatus");
  if (!overall) return;
  if (filled < metrics.length) {
    overall.className = "reconciliation-overall pending";
    overall.textContent = `还有 ${metrics.length - filled} 项未填写，保存时将自动按 0 处理`;
  } else if (reconciliationSummary.unconfirmedCount > 0) {
    overall.className = "reconciliation-overall pending";
    overall.textContent = `还有 ${reconciliationSummary.unconfirmedCount} 个水洗标未确认结算品类，本次只能保存为待核对`;
  } else if (mismatchCount) {
    overall.className = "reconciliation-overall mismatch";
    overall.textContent = `有 ${mismatchCount} 项存在差异，请填写备注后保存`;
  } else {
    overall.className = "reconciliation-overall matched";
    overall.textContent = "各清洗品类数量一致，可以完成对账";
  }
}

function bindReconciliationEvents() {
  on("reconciliationDate", "change", () => loadReconciliation($("reconciliationDate").value));
  on("refreshReconciliationBtn", "click", () => loadReconciliation($("reconciliationDate").value));
  on("saveReconciliationBtn", "click", saveReconciliation);
  document.querySelectorAll("[data-reconciliation-actual]").forEach((input) => {
    input.addEventListener("input", updateReconciliationDiffUi);
  });
  updateReconciliationDiffUi();
}

async function loadReconciliation(dateText = "") {
  if (!$("adminReconciliation")) return;
  const selectedDate = dateText || $("reconciliationDate")?.value || todayDate();
  $("adminReconciliation").innerHTML = '<section class="panel"><p class="hint">正在读取系统对账数据...</p></section>';
  const [summaryResult, recordsResult] = await Promise.allSettled([
    Promise.all([loadSettlementCatalog(), detectSettlementSchemaAvailability()]).then(() => loadReconciliationSummary(selectedDate)),
    sb.from("daily_reconciliations").select("*,system_settlement_counts,actual_settlement_counts,system_other_details,system_total_cost,unconfirmed_count").order("reconcile_date", { ascending: false }).limit(60),
  ]);
  if (summaryResult.status === "rejected") {
    return setMessage("adminReconciliation", `对账数据读取失败：${summaryResult.reason?.message || summaryResult.reason}`, "warn");
  }
  reconciliationSummary = summaryResult.value;
  const tableReady = recordsResult.status === "fulfilled" && !recordsResult.value.error;
  const history = tableReady ? recordsResult.value.data || [] : [];
  reconciliationRecord = history.find((record) => record.reconcile_date === selectedDate) || null;
  const checkerName = reconciliationRecord?.checked_by_name || currentProfile?.name || "";
  const referenceNote = reconciliationRecord?.reference_note || "";
  const settlementReady = tableReady && settlementSchemaAvailable;
  const migrationWarning = settlementReady
    ? ""
    : `<p class="warn">${escapeHtml(settlementMigrationMessage())}</p>`;
  const unconfirmedWarning = reconciliationSummary.unconfirmedCount > 0
    ? `<div class="reconciliation-review-warning"><strong>有 ${reconciliationSummary.unconfirmedCount} 个水洗标待确认结算品类</strong><span>系统建议 ${reconciliationSummary.suggestedCount} 个；未确认项目不计入本日结算数量。</span><button type="button" class="ghost small" data-open-label-review="true">去水洗标管理确认</button></div>`
    : '<p class="success">本日实际入库水洗标的结算品类已全部确认。</p>';

  $("adminReconciliation").innerHTML = `
    <section class="panel reconciliation-panel">
      <div class="section-heading">
        <div>
          <h2>入库与代工费用</h2>
        </div>
        <div class="toolbar wrap reconciliation-toolbar">
          <input id="reconciliationDate" class="input compact-input" type="date" value="${escapeHtml(selectedDate)}" />
          <button id="refreshReconciliationBtn" class="ghost" type="button">重新读取系统数据</button>
        </div>
      </div>
      <p class="hint">按 ${escapeHtml(selectedDate)} 当天工厂实际扫码入库的水洗标统计；未入库物品不进入对账，每个水洗标计一双鞋或一件衣物。</p>
      <p class="reconciliation-batch-summary">${escapeHtml(reconciliationBatchSummaryText())}</p>
      <p class="reconciliation-total-cost">系统代工成本合计：<strong>¥${numberValue(reconciliationSummary.totalCost).toFixed(2)}</strong></p>
      ${migrationWarning}
      ${unconfirmedWarning}
      <div class="reconciliation-grid">
        ${reconciliationMetricConfig().map(renderReconciliationMetric).join("")}
      </div>
      <div class="reconciliation-form-grid">
        <label class="field-group" for="reconciliationChecker">
          <span>核对负责人</span>
          <input id="reconciliationChecker" class="input" value="${escapeHtml(checkerName)}" placeholder="例如：胖哥" />
        </label>
        <label class="field-group" for="reconciliationReference">
          <span>在线表格链接或备注</span>
          <input id="reconciliationReference" class="input" value="${escapeHtml(referenceNote)}" placeholder="可粘贴在线表格链接，或填写差异原因" />
        </label>
      </div>
      <div class="reconciliation-save-row">
        <p id="reconciliationOverallStatus" class="reconciliation-overall pending">等待填写</p>
        <button id="saveReconciliationBtn" type="button" ${settlementReady ? "" : "disabled"}>保存本日对账</button>
      </div>
      <div id="reconciliationMessage" aria-live="polite"></div>
    </section>
    <section class="panel table-panel">
      <h2>最近对账记录</h2>
      <p class="hint">只展示后台启用的在售品类；已停用品类和临时品类统一汇总到“其他品类”。</p>
      ${renderReconciliationHistory(history)}
    </section>`;
  bindReconciliationEvents();
}

async function saveReconciliation() {
  if (!reconciliationSummary) return;
  const metrics = reconciliationMetricConfig();
  const actualValues = {};
  for (const metric of metrics) {
    const input = $(`reconciliationActual-${metric.key}`);
    if (!input) return alert(`未找到“${metric.label}”核对数量输入框，请刷新页面后重试`);
    if (input.value === "") input.value = "0";
    actualValues[metric.key] = Math.max(0, Math.floor(numberValue(input.value)));
  }
  updateReconciliationDiffUi();
  const checkerName = text($("reconciliationChecker")?.value);
  if (!checkerName) return alert("请填写核对负责人");
  const mismatch = metrics.some((metric) => actualValues[metric.key] !== metric.system);
  const systemCounts = reconciliationSummary.counts;
  const unconfirmedCount = reconciliationSummary.unconfirmedCount || 0;
  const legacySystemSpecial = numberValue(systemCounts.suede_shoe) + numberValue(systemCounts.short_boot) + numberValue(systemCounts.tall_boot);
  const legacyActualSpecial = numberValue(actualValues.suede_shoe) + numberValue(actualValues.short_boot) + numberValue(actualValues.tall_boot);
  const legacySystemThin = numberValue(systemCounts.tshirt) + numberValue(systemCounts.pants_skirt) + numberValue(systemCounts.knit_shirt) + numberValue(systemCounts.light_outerwear) + numberValue(systemCounts.dress_formal);
  const legacyActualThin = numberValue(actualValues.tshirt) + numberValue(actualValues.pants_skirt) + numberValue(actualValues.knit_shirt) + numberValue(actualValues.light_outerwear) + numberValue(actualValues.dress_formal);
  const payload = {
    reconcile_date: reconciliationSummary.date,
    system_settlement_counts: systemCounts,
    actual_settlement_counts: actualValues,
    system_other_details: reconciliationSummary.otherDetails || [],
    system_total_cost: numberValue(reconciliationSummary.totalCost),
    unconfirmed_count: unconfirmedCount,
    system_normal_shoe_count: numberValue(systemCounts.regular_shoe),
    system_special_shoe_count: legacySystemSpecial,
    system_thin_count: legacySystemThin,
    system_thick_count: numberValue(systemCounts.heavy_outerwear),
    system_mixed_count: 0,
    system_other_count: numberValue(systemCounts[SETTLEMENT_OTHER]),
    actual_normal_shoe_count: numberValue(actualValues.regular_shoe),
    actual_special_shoe_count: legacyActualSpecial,
    actual_thin_count: legacyActualThin,
    actual_thick_count: numberValue(actualValues.heavy_outerwear),
    actual_mixed_count: 0,
    actual_other_count: numberValue(actualValues[SETTLEMENT_OTHER]),
    status: unconfirmedCount ? "待核对" : mismatch ? "有差异" : "已核对",
    checked_by: currentProfile?.id || null,
    checked_by_name: checkerName,
    reference_note: text($("reconciliationReference")?.value),
    checked_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  setMessage("reconciliationMessage", "正在保存对账记录...", "hint");
  const { error } = await sb.from("daily_reconciliations").upsert(payload, { onConflict: "reconcile_date" });
  if (error) return setMessage("reconciliationMessage", `保存失败：${error.message}${/column|schema cache/i.test(error.message || "") ? `；${settlementMigrationMessage()}` : ""}`, "warn");
  await loadReconciliation(reconciliationSummary.date);
  const resultMessage = unconfirmedCount
    ? `已保存为待核对，还有 ${unconfirmedCount} 个水洗标需要确认结算品类。`
    : mismatch
      ? "已保存，当前仍有品类数量差异，请按备注继续核查。"
      : "对账完成，各清洗品类数量一致。";
  setMessage("reconciliationMessage", resultMessage, unconfirmedCount || mismatch ? "warn" : "success");
}

const dateTimeFormatters = [false, true].map((includeSeconds) =>
  new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    ...(includeSeconds ? { second: "2-digit" } : {}),
    hourCycle: "h23",
  }));

function formatDateTime(value, includeSeconds = false) {
  const date = parseDate(value);
  if (!date) return "";
  const parts = Object.fromEntries(dateTimeFormatters[includeSeconds ? 1 : 0].formatToParts(date).map((part) => [part.type, part.value]));
  return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}${includeSeconds ? `:${parts.second}` : ""}`;
}

function orderBusinessTime(order) {
  return parseDate(order.pay_time) || parseDate(order.order_time);
}

function inDateRange(order, startText, endText) {
  const businessTime = orderBusinessTime(order);
  if (!businessTime) return !startText && !endText;
  if (startText) {
    const start = parseDateOnly(startText);
    if (start && businessTime < start) return false;
  }
  if (endText) {
    const end = parseDateOnly(endText);
    if (end) {
      end.setHours(23, 59, 59, 999);
      if (businessTime > end) return false;
    }
  }
  return true;
}

function orderOverdueEntries(order, now) {
  if (CLOSED_ORDER_STATUSES.includes(order.order_status)) return [];
  const entries = [];
  const record = (key, value, itemId = null) => {
    if (Number.isFinite(value) && value <= now - ORDER_OVERDUE_STAGES[key].hours * HOUR_MS) {
      entries.push({ key, hours: (now - value) / HOUR_MS, itemId });
    }
  };
  const events = new Map();
  for (const log of order.status_logs || []) {
    const at = Date.parse(log.created_at);
    if (!Number.isFinite(at)) continue;
    const key = log.item_id || "";
    if (!events.has(key)) events.set(key, new Map());
    const statuses = events.get(key);
    statuses.set(log.status, Math.max(at, statuses.get(log.status) ?? -Infinity));
  }
  const orderEvent = (status) => events.get("")?.get(status) ?? -Infinity;
  const pickupTask = relationOne(order.pickup_tasks);
  const orderStartedAt = (parseDate(order.order_time) || parseDate(order.pay_time) || parseDate(order.created_at))?.getTime();
  const items = order.order_items || [];
  if (!items.length) {
    const status = pickupTask.status || order.order_status;
    if (UNPICKED_ITEM_STATUSES.has(status)) record("overdue-pickup", orderStartedAt);
    if (status === "已取件") {
      record("overdue-record", Number.isFinite(orderEvent("已取件")) ? orderEvent("已取件") : Date.parse(pickupTask.updated_at));
    }
  }
  for (const item of items) {
    const status = item.item_status;
    if (status === "已送达" || item.wash_decision === WASH_DECISION_RETURN_CANCELLED || item.wash_decision === WASH_DECISION_RETURNED) continue;
    if (UNPICKED_ITEM_STATUSES.has(status)) {
      record("overdue-pickup", orderStartedAt, item.id);
      continue;
    }
    const itemEvent = (value) => events.get(item.id)?.get(value) ?? -Infinity;
    let inboundAt = Math.max(itemEvent("已入厂"), orderEvent("已入厂"));
    let outboundAt = Math.max(itemEvent("已出库"), orderEvent("已出库"));
    for (const scan of item.factory_scans || []) {
      const at = Date.parse(scan.created_at);
      if (!Number.isFinite(at)) continue;
      if (scan.scan_type === "factory_in") inboundAt = Math.max(inboundAt, at);
      if (scan.scan_type === "factory_out") outboundAt = Math.max(outboundAt, at);
    }
    const itemPickup = Math.max(itemEvent("已取件"), itemEvent("已补取"));
    const pickedAt = Number.isFinite(itemPickup) ? itemPickup : orderEvent("已取件");
    const recordedPickupAt = Number.isFinite(pickedAt) ? pickedAt : Date.parse(pickupTask.updated_at);
    if (status === "已出库" || status === "配送中" || (status === "异常" && Number.isFinite(outboundAt) && outboundAt >= inboundAt && outboundAt >= pickedAt)) {
      record("overdue-delivery", outboundAt, item.id);
    } else if (status === "已入厂" || status === "清洗中" || ((status === "退洗" || status === "异常") && Number.isFinite(inboundAt) && inboundAt >= pickedAt)) {
      record("overdue-outbound", inboundAt, item.id);
    } else if (status === "已取件" || (["退洗", "异常"].includes(status) && Number.isFinite(pickedAt))) {
      if (Number.isFinite(pickedAt) || pickupTask.status === "已取件") record("overdue-record", recordedPickupAt, item.id);
    }
  }
  return entries;
}

function orderOverdueStages(order, now, entries = orderOverdueEntries(order, now)) {
  const longest = new Map();
  for (const { key, hours } of entries) {
    longest.set(key, Math.max(hours, longest.get(key) ?? 0));
  }
  return [...longest].map(([key, hours]) => ({ key, hours })).sort((left, right) => right.hours - left.hours);
}

function workOverdueItem(itemId, key) {
  if (orderOverdueLoad?.client !== sb || orderOverdueLoad?.userId !== currentUser?.id) return null;
  const entry = orderOverdueLoad?.items?.get(itemId);
  return entry?.key === key ? entry : null;
}

const WORK_OVERDUE_LABELS = {
  "overdue-pickup": ["超时未取件", "下单"],
  "overdue-record": ["超时未录单", "已取件"],
  "overdue-outbound": ["超时未出库", "已入厂"],
  "overdue-delivery": ["超时未送达", "已出库"],
};

function workOverdueBadge(entry) {
  if (!entry) return "";
  const [label, since] = WORK_OVERDUE_LABELS[entry.key];
  const hours = Math.floor(entry.hours);
  return `<span class="work-overdue-badge">${label} · ${since} ${Math.floor(hours / 24)} 天 ${hours % 24} 小时</span>`;
}

function renderWorkOverdueButtons(role, counts, selected, error, pending = false) {
  const target = $(role + "Overdue");
  if (!target) return;
  for (const button of target.querySelectorAll("[data-work-overdue]")) {
    const key = button.dataset.workOverdue;
    const count = counts[key] || 0;
    button.querySelector("strong").textContent = error || pending ? "—" : count + (role === "factory" ? " 件" : " 单");
    button.setAttribute("aria-pressed", String(key === selected));
    button.classList.toggle("has-overdue", !error && !pending && count > 0);
  }
  target.querySelector(".work-overdue-status").textContent = error ? "超时提醒读取失败，请刷新。" : "";
}

async function readOrderOverdueEntries(client, checkedAt) {
  if (LAUNDRY_PERFORMANCE_READS_ENABLED && isWashLabelBusinessProject() && typeof client?.rpc === "function") {
    const context = ["factory", "courier"].includes(APP_MODE) ? APP_MODE : "admin";
    const result = await client.rpc("read_laundry_overdue", { p_context: context });
    if (!["PGRST202", "42883"].includes(result.error?.code)) {
      if (result.error) return result;
      return { data: result.data.map(({ order_id, item_id, key, hours }) =>
        ({ orderId: order_id, key, hours: Number(hours), itemId: item_id })) };
    }
  }
  const { data, error } = await loadRowsById(() =>
    client.from("orders").select(
      "id,order_time,pay_time,created_at,order_status,pickup_tasks(status,updated_at),status_logs(item_id,status,created_at),order_items(id,item_status,wash_decision,factory_scans(scan_type,created_at))",
    )
      .not("order_status", "in", "(" + CLOSED_ORDER_STATUSES.join(",") + ")")
      .in("status_logs.status", ["已取件", "已补取", "已入厂", "已出库"]));
  return error ? { error } : {
    data: data.flatMap((order) => orderOverdueEntries(order, checkedAt).map((entry) => ({ ...entry, orderId: order.id }))),
  };
}

function loadOrderOverdueSnapshot({ refresh = false } = {}) {
  const client = sb;
  const userId = currentUser?.id;
  const now = Date.now();
  if (orderOverdueLoad?.client === client && orderOverdueLoad.userId === userId
      && (orderOverdueLoad.pending || (!refresh && now - orderOverdueLoad.startedAt < 15000))) {
    return orderOverdueLoad.promise;
  }
  const previousOrders = orderOverdueLoad?.client === client && orderOverdueLoad.userId === userId ? orderOverdueLoad.orders : null;
  const load = { client, userId, startedAt: now, pending: true, orders: previousOrders, items: previousOrders ? orderOverdueLoad.items : null };
  orderOverdueLoad = load;
  load.promise = (async () => {
    const checkedAt = Date.now();
    const { data, error } = await readOrderOverdueEntries(client, checkedAt);
    if (error) {
      if (orderOverdueLoad === load) orderOverdueLoad = null;
      return { error };
    }
    const orders = new Map();
    const items = new Map();
    const counts = Object.fromEntries(Object.keys(ORDER_OVERDUE_STAGES).map((key) => [key, 0]));
    const entriesByOrder = new Map();
    for (const { orderId, ...entry } of data) {
      if (!entriesByOrder.has(orderId)) entriesByOrder.set(orderId, []);
      entriesByOrder.get(orderId).push(entry);
      if (entry.itemId) items.set(entry.itemId, entry);
    }
    for (const [orderId, entries] of entriesByOrder) {
      const stages = orderOverdueStages(null, checkedAt, entries);
      orders.set(orderId, stages);
      for (const stage of stages) counts[stage.key] += 1;
    }
    load.orders = orders;
    load.items = items;
    load.pending = false;
    if (orderOverdueLoad === load && sb === client && currentUser?.id === userId) {
      for (const select of $("orderRows")?.querySelectorAll?.("[data-order-status]") || []) {
        const order = orderManagementRows.find((row) => row.id === select.dataset.orderStatus);
        if (order) refreshOrderOverdueCells(select.closest("tr"), order);
      }
    }
    return { orders, items, counts };
  })();
  return load.promise;
}

function overdueDetails(order, filter = orderDashboardFilter) {
  if (CLOSED_ORDER_STATUSES.includes(order.order_status) || orderOverdueLoad?.client !== sb
      || orderOverdueLoad?.userId !== currentUser?.id) return [];
  const stages = orderOverdueLoad?.orders?.get(order.id) || [];
  if (Object.hasOwn(ORDER_OVERDUE_STAGES, filter)) return stages.filter(({ key }) => key === filter);
  return stages.filter(({ hours }) => {
    const days = Math.floor(hours / 24);
    if (filter === "overdue-2") return days === 2;
    if (filter === "overdue-3-5") return days >= 3 && days < 5;
    if (filter === "overdue-5-plus") return days >= 5;
    if (filter === "overdue-8-plus") return days >= 8;
    const exactDays = exactOverdueDays(filter);
    return !exactDays || days === exactDays;
  });
}

function exactOverdueDays(filter) {
  return Number(/^overdue-day-([1-9][0-9]{0,5})$/.exec(filter)?.[1]) || 0;
}

function overdueFilterLabel(filter = orderDashboardFilter) {
  if (Object.hasOwn(ORDER_OVERDUE_STAGES, filter)) return ORDER_OVERDUE_STAGES[filter].label;
  const labels = {
    overdue: "全部超时订单",
    "overdue-2": "超时 2 天",
    "overdue-3-5": "超时 3～4 天",
    "overdue-5-plus": "超时 5 天及以上",
    "overdue-8-plus": "超时 8 天及以上",
  };
  const days = exactOverdueDays(filter);
  return days ? '超时 ' + days + ' 天' : labels[filter] || "";
}

function formatOverdueAge(order) {
  const stage = overdueDetails(order)[0];
  if (!stage) return "—";
  const hours = Math.floor(stage.hours);
  return Math.floor(hours / 24) + ' 天 ' + (hours % 24) + ' 小时';
}

async function loadOrderManagement() {
  const previous = orderManagementLoad;
  const load = {
    client: sb, userId: currentUser?.id, remote: isWashLabelBusinessProject(), status: "loading-recent",
    page: 0, total: 0, request: 0, timer: null,
  };
  if (previous) clearTimeout(previous.timer);
  orderManagementLoad = load;
  if (load.remote) {
    orderManagementRows = [];
    return renderOrderManagement();
  }
  return loadRecentOrderManagement(load);
}

async function loadRecentOrderManagement(load) {
  const { data, error } = await load.client
    .from("orders")
    .select(ORDER_MANAGEMENT_SELECT)
    .order("created_at", { ascending: false })
    .order("id", { ascending: true })
    .limit(RECENT_ORDER_LIMIT);
  if (!isCurrentOrderManagementLoad(load)) return;
  if (error) return setMessage("adminOrders", error.message, "warn");
  orderManagementRows = data || [];
  load.status = orderManagementRows.length < RECENT_ORDER_LIMIT ? "complete" : "recent";
  return renderOrderManagement();
}

function isCurrentOrderManagementLoad(load) {
  return orderManagementLoad === load && sb === load.client && currentUser?.id === load.userId;
}

function renderOrderManagement() {
  const keyword = text(pendingOrderKeyword ?? $("orderSearch")?.value).toLowerCase();
  pendingOrderKeyword = null;
  const selectedStatus = pendingDashboardOrderStatus ?? text($("orderStatusFilter")?.value);
  pendingDashboardOrderStatus = null;
  const startDate = text($("orderStartDate")?.value);
  const endDate = text($("orderEndDate")?.value);
  const overdueOptions = ["", "overdue", ...Object.keys(ORDER_OVERDUE_STAGES), "overdue-day-1", "overdue-2", "overdue-day-3", "overdue-day-4", "overdue-day-5",
    "overdue-day-6", "overdue-day-7", "overdue-8-plus", "overdue-3-5", "overdue-5-plus"];
  const customDays = !overdueOptions.includes(orderDashboardFilter) ? exactOverdueDays(orderDashboardFilter) : 0;
  $("adminOrders").innerHTML = `
    <section class="panel table-panel">
      <div id="orderManualOrderStatus" aria-live="polite"></div>
      <div class="toolbar wrap filter-toolbar">
        <input id="orderSearch" class="input" type="search" aria-label="搜索订单号、姓名、电话、学校、楼栋、水洗标" placeholder="订单号、姓名、电话、楼栋、水洗标" value="${escapeHtml(keyword)}" />
        <select id="orderStatusFilter" class="input" aria-label="订单状态">
          <option value="">全部状态</option>
          ${Object.entries(DASHBOARD_ORDER_STATUSES).map(([status, label]) => `<option value="${status}" ${status === selectedStatus ? "selected" : ""}>${label}</option>`).join("")}
          <option value="return_wash" ${selectedStatus === "return_wash" ? "selected" : ""}>退洗（含部分退洗）</option>
          ${ORDER_STATUSES.map((status) => `<option value="${escapeHtml(status)}" ${status === selectedStatus ? "selected" : ""}>${escapeHtml(status)}</option>`).join("")}
        </select>
        <select id="orderOverdueFilter" class="input" aria-label="超时筛选">
          ${overdueOptions.map((filter) => `<option value="${filter}" ${filter === orderDashboardFilter ? "selected" : ""}>${filter ? overdueFilterLabel(filter) : "超时筛选（不限）"}</option>`).join("")}
          <option value="custom" ${customDays ? "selected" : ""}>指定超时天数</option>
        </select>
        <input id="orderCustomOverdueDays" class="input order-overdue-days ${customDays ? "" : "hidden"}" type="number"
          min="1" max="999999" step="1" value="${customDays || ""}" placeholder="输入天数" aria-label="指定超时天数（至少 1 天）" />
        <input id="orderStartDate" aria-label="开始日期" class="input" type="date" value="${escapeHtml(startDate)}" />
        <input id="orderEndDate" aria-label="结束日期" class="input" type="date" value="${escapeHtml(endDate)}" />
        <button id="clearOrderFiltersBtn" class="ghost" type="button">清空筛选</button>
      </div>
      <p id="orderFilterSummary" class="hint" aria-live="polite"></p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>订单号</th><th>姓名</th><th>电话</th><th>宿舍</th><th>状态</th><th>积压时长</th><th>环节 / 责任人</th><th>付款时间</th><th>下单时间</th><th>物品数</th><th class="order-note-column">内部备注</th><th>操作</th></tr></thead>
          <tbody id="orderRows"></tbody>
        </table>
      </div>
      <div class="toolbar wrap hidden" id="orderPagination" aria-label="订单列表分页">
        <button id="orderPreviousPage" class="ghost small" type="button" disabled>上一页</button>
        <span id="orderPageSummary" class="hint"></span>
        <button id="orderNextPage" class="ghost small" type="button" disabled>下一页</button>
      </div>
    </section>`;
  bindOrderManagementFilters();
  return applyOrderFilters();
}

function filteredOrderRows(rows, { keyword, selectedStatus, startDate, endDate }) {
  return rows.filter((order) => {
    const searchable = `${order.order_no} ${order.customer_name} ${order.phone} ${order.school} ${order.campus} ${orderCampusName(order)} ${order.building} ${order.address} ${order.source === "douyin" ? "抖音团购" : ""} ${(order.order_items || []).map((item) => `${item.barcode} ${item.product_name} ${item.spec}`).join(" ")}`.toLowerCase();
    if (keyword && !searchable.includes(keyword)) return false;
    if (selectedStatus === "return_wash") {
      if (!(order.order_items || []).some((item) => washDecisionIsReturn(item) || item.item_status === "退洗")) return false;
    } else if (selectedStatus && !Object.hasOwn(DASHBOARD_ORDER_STATUSES, selectedStatus) && order.order_status !== selectedStatus) return false;
    if (orderDashboardFilter && !overdueDetails(order).length) return false;
    return inDateRange(order, startDate, endDate);
  });
}

async function applyOrderFilters() {
  const load = orderManagementLoad;
  const table = $("orderRows");
  const summary = $("orderFilterSummary");
  if (!table || !summary || !load || !isCurrentOrderManagementLoad(load)) return;

  const filters = {
    keyword: text($("orderSearch")?.value).toLowerCase(),
    selectedStatus: text($("orderStatusFilter")?.value),
    startDate: text($("orderStartDate")?.value),
    endDate: text($("orderEndDate")?.value),
  };
  if (orderDashboardFilter || filters.selectedStatus === "return_wash" || Object.hasOwn(DASHBOARD_ORDER_STATUSES, filters.selectedStatus)) {
    return loadOrderManagementStagePage(load, filters, table, summary);
  }
  if (load.rowsBeforeStageFilter) {
    orderManagementRows = load.rowsBeforeStageFilter;
    load.rowsBeforeStageFilter = null;
  }
  if (load.remote) return loadOrderManagementPage(load, filters, table, summary);
  $("orderPagination")?.classList.add("hidden");
  if (load.status === "loading-recent") return;
  const searchHistory = Boolean(filters.keyword || filters.selectedStatus || filters.startDate || filters.endDate);

  if (searchHistory && load.status !== "complete") {
    summary.textContent = "正在搜索全部订单…";
    table.replaceChildren();
    if (load.status === "loading-history") return;
    load.status = "loading-history";
    const { data, error } = await loadRowsById(() => load.client.from("orders").select(ORDER_MANAGEMENT_SELECT));
    if (!isCurrentOrderManagementLoad(load)) return;
    if (error) {
      load.status = "recent";
      if (summary.textContent === "正在搜索全部订单…") {
        summary.textContent = "历史订单读取失败，请重新输入搜索词或刷新后重试。";
      }
      return;
    }
    orderManagementRows = data.sort((left, right) => Date.parse(right.created_at) - Date.parse(left.created_at)
      || left.id.localeCompare(right.id));
    load.status = "complete";
    return applyOrderFilters();
  }

  const rows = searchHistory ? filteredOrderRows(orderManagementRows, filters) : orderManagementRows.slice(0, RECENT_ORDER_LIMIT);
  showOrderManagementRows(table, rows);
  const scope = searchHistory ? "全部订单" : "最近订单";
  summary.textContent = `${scope}，共 ${rows.length} 单。${orderFilterHelp()}`;
}

function orderFilterHelp() {
  return orderDashboardFilter
    ? "积压时长从该环节开始计，每满 24 小时算 1 天。"
    : "时间筛选优先按付款时间，付款时间为空时按下单时间。";
}

async function loadOrderManagementStageRows(client, stage) {
  const find = (table, fields, filter) => loadRowsById(() => filter(client.from(table).select(fields)));
  let sources;
  if (stage === "pickup-today") {
    sources = [find("pickup_tasks", "id,order_id", (query) => query.in("status", [...PICKUP_OPEN_STATUSES]))];
    sources.push(detectRetryPickupSchemaAvailability().then(() => retryPickupSchemaAvailable
      ? find("pickup_retry_tasks", "id,order_id", (query) => query.in("status", [...RETRY_PICKUP_OPEN_STATUSES]))
      : { data: [] }));
  } else if (stage === "pending-return") {
    sources = [find("return_tasks", "id,order_items(order_id)", (query) => query.eq("status", "待送回"))];
  } else if (stage === "exceptions") {
    sources = [find("orders", "id", (query) => query.or(DASHBOARD_ORDER_EXCEPTION_MATCH))];
    sources.push(detectExceptionTicketSchemaAvailability().then(() => exceptionTicketSchemaAvailable
      ? find("exception_tickets", "id,order_id", (query) => query.in("status", EXCEPTION_OPEN_STATUSES))
      : { data: [] }));
  } else {
    const conditions = {
      "pending-in": (query) => query.eq("item_status", "已取件"),
      "pending-out": (query) => query.in("item_status", ["已入厂", "清洗中"]),
      return_wash: (query) => query.or("item_status.eq.退洗,wash_decision.in.(return_pending,returned,return_cancelled)"),
    };
    sources = [find("order_items", "id,order_id", conditions[stage])];
  }
  const results = await Promise.all(sources);
  const orderIds = new Set();
  for (const [index, { data, error }] of results.entries()) {
    if (error) throw error;
    for (const row of data) {
      const id = stage === "exceptions" && index === 0 ? row.id : (row.order_id || relationOne(row.order_items).order_id);
      if (id) orderIds.add(id);
    }
  }
  return loadOrderManagementRowsByIds(client, [...orderIds], stage === "return_wash");
}

async function loadOrderManagementRowsByIds(client, ids, includeWashDecision = false) {
  const columns = includeWashDecision ? ORDER_MANAGEMENT_SELECT.replace("item_status,", "item_status,wash_decision,") : ORDER_MANAGEMENT_SELECT;
  const rows = [];
  for (let offset = 0; offset < ids.length; offset += 100) {
    const { data, error } = await loadRowsById(() => client.from("orders").select(columns).in("id", ids.slice(offset, offset + 100)));
    if (error) throw error;
    rows.push(...data);
  }
  return rows.sort((left, right) => Date.parse(right.created_at) - Date.parse(left.created_at) || left.id.localeCompare(right.id));
}

async function loadOrderManagementStagePage(load, filters, table, summary) {
  clearTimeout(load.timer);
  const request = ++load.request;
  const stage = filters.selectedStatus;
  const overdueFilter = orderDashboardFilter;
  const taskStage = stage === "return_wash" || Object.hasOwn(DASHBOARD_ORDER_STATUSES, stage);
  const label = stage === "return_wash" ? "退洗订单（含部分退洗）" : DASHBOARD_ORDER_STATUSES[stage] || "全部订单";
  const isCurrent = () => isCurrentOrderManagementLoad(load) && request === load.request
    && $("orderStatusFilter")?.value === stage && orderDashboardFilter === overdueFilter;
  const previous = $("orderPreviousPage");
  const next = $("orderNextPage");
  previous.disabled = next.disabled = true;
  table.replaceChildren();
  summary.textContent = overdueFilter ? "正在查询超时订单…" : "正在查询" + label + "…";
  try {
    let source;
    if (taskStage) {
      load.stageRows ||= new Map();
      if (!load.stageRows.has(stage)) {
        load.stageRows.set(stage, loadOrderManagementStageRows(load.client, stage).catch((error) => {
          load.stageRows.delete(stage);
          throw error;
        }));
      }
      source = load.stageRows.get(stage);
    }
    if (overdueFilter) {
      const pending = loadOrderOverdueSnapshot();
      if (!source) {
        if (load.overdueSnapshot !== pending) {
          load.overdueSnapshot = pending;
          load.overdueRows = pending.then(({ orders, error }) => {
            if (error) throw error;
            return loadOrderManagementRowsByIds(load.client, [...orders.keys()]);
          });
        }
        source = load.overdueRows;
      } else {
        source = Promise.all([source, pending]).then(([rows, { error }]) => {
          if (error) throw error;
          return rows;
        });
      }
    }
    const allRows = await source;
    if (!isCurrent()) return;
    const rows = filteredOrderRows(allRows, filters);
    load.total = rows.length;
    const pageCount = Math.max(1, Math.ceil(load.total / ORDER_MANAGEMENT_PAGE_SIZE));
    load.page = Math.min(load.page, pageCount - 1);
    if (!load.rowsBeforeStageFilter) load.rowsBeforeStageFilter = orderManagementRows;
    orderManagementRows = rows.slice(load.page * ORDER_MANAGEMENT_PAGE_SIZE, (load.page + 1) * ORDER_MANAGEMENT_PAGE_SIZE);
    showOrderManagementRows(table, orderManagementRows);
    const overdue = orderDashboardFilter ? `${overdueFilterLabel()}，` : "";
    const returnHelp = stage === "return_wash" ? "包含待退回、已退回和未取件退单。" : "";
    summary.textContent = `${label}，${overdue}共 ${load.total} 单。${returnHelp}${orderFilterHelp()}`;
    $("orderPagination").classList.toggle("hidden", pageCount <= 1);
    $("orderPageSummary").textContent = `第 ${load.page + 1} / ${pageCount} 页`;
    previous.disabled = load.page === 0;
    next.disabled = load.page + 1 >= pageCount;
  } catch (error) {
    if (!isCurrent()) return;
    $("orderPagination").classList.add("hidden");
    summary.textContent = `${label}读取失败，请重新筛选或刷新后重试。`;
  }
}

async function loadOrderManagementPage(load, filters, table, summary) {
  clearTimeout(load.timer);
  const request = ++load.request;
  const previous = $("orderPreviousPage");
  const next = $("orderNextPage");
  previous.disabled = next.disabled = true;
  table.replaceChildren();
  summary.textContent = "正在查询订单…";
  try {
    const { data, error } = await load.client.rpc("search_admin_orders", {
      p_keyword: filters.keyword,
      p_status: filters.selectedStatus,
      p_start_date: filters.startDate || null,
      p_end_date: filters.endDate || null,
      p_overdue: "",
      p_offset: load.page * ORDER_MANAGEMENT_PAGE_SIZE,
    });
    if (!isCurrentOrderManagementLoad(load) || request !== load.request) return;
    if (error?.code === "PGRST202" || error?.code === "42883") {
      load.remote = false;
      return loadRecentOrderManagement(load);
    }
    if (error) throw error;
    orderManagementRows = data.rows || [];
    load.total = data.total || 0;
    const pageCount = Math.max(1, Math.ceil(load.total / ORDER_MANAGEMENT_PAGE_SIZE));
    if (load.page >= pageCount) {
      load.page = pageCount - 1;
      return loadOrderManagementPage(load, filters, table, summary);
    }
    showOrderManagementRows(table, orderManagementRows);
    const overdue = orderDashboardFilter ? `${overdueFilterLabel()}，` : "";
    summary.textContent = `全部订单，${overdue}共 ${load.total} 单。${orderFilterHelp()}`;
    $("orderPagination").classList.toggle("hidden", pageCount <= 1);
    $("orderPageSummary").textContent = `第 ${load.page + 1} / ${pageCount} 页`;
    previous.disabled = load.page === 0;
    next.disabled = load.page + 1 >= pageCount;
  } catch (error) {
    if (!isCurrentOrderManagementLoad(load) || request !== load.request) return;
    $("orderPagination").classList.add("hidden");
    summary.textContent = "订单读取失败，请重新搜索或刷新后重试。";
  }
}

function orderStatusIsLocked(status) {
  return status === "已退单" || status === "已完结";
}

function renderOrderStatusOptions(status) {
  const currentOption = status === "待补取"
    ? '<option value="待补取" selected disabled title="按水洗标处理">待补取</option>'
    : orderStatusIsLocked(status)
      ? `<option value="${escapeHtml(status)}" selected disabled title="自动完结">${escapeHtml(status)}</option>`
      : "";
  return currentOption + ORDER_EDITABLE_STATUSES.map((option) => `<option value="${escapeHtml(option)}" ${option === status ? "selected" : ""}>${escapeHtml(option)}</option>`).join("");
}

function orderWorkStageLabel(order) {
  const overdue = overdueDetails(order);
  if (overdue.length) {
    return overdue.map(({ key }) => {
      const { label, responsible } = ORDER_OVERDUE_STAGES[key];
      return label + "｜" + responsible;
    }).join("；");
  }
  const status = order.order_status;
  if (CLOSED_ORDER_STATUSES.includes(status)) return "—";
  const stage = {
    "待取件": "overdue-pickup",
    "待补取": "overdue-pickup",
    "未找到": "overdue-pickup",
    "已取件": "overdue-record",
    "已入厂": "overdue-outbound",
    "清洗中": "overdue-outbound",
    "已出库": "overdue-delivery",
    "配送中": "overdue-delivery",
  }[status];
  if (stage) {
    const { label, responsible } = ORDER_OVERDUE_STAGES[stage];
    return label + "｜" + responsible;
  }
  return status === "异常" ? "异常处理｜客服＋胖哥" : "—";
}

function refreshOrderOverdueCells(row, order) {
  row.querySelector("[data-order-overdue-age]").textContent = formatOverdueAge(order);
  row.querySelector("[data-order-work-stage]").textContent = orderWorkStageLabel(order);
}

function renderOrderRows(rows) {
  return rows.map((order) => `
    <tr>
      <td>${escapeHtml(order.order_no)}${order.source === "douyin" ? '<br /><small class="hint">抖音团购</small>' : ""}</td>
      <td>${escapeHtml(order.customer_name)}</td>
      <td>${escapeHtml(order.phone)}</td>
      <td data-order-dorm>${escapeHtml(`${order.school || ""}${orderCampusName(order)}${order.building || ""}`)}</td>
      <td>
        <select class="input compact-input order-status-control" data-order-status="${escapeHtml(order.id)}"
          aria-label="订单 ${escapeHtml(order.order_no)} 状态"
          ${orderStatusIsLocked(order.order_status) || orderStatusEditsBusy.has(order.id) ? "disabled" : ""}>
          ${renderOrderStatusOptions(order.order_status)}
        </select>
        <small class="order-status-feedback" data-order-status-feedback role="status">${orderStatusEditsBusy.has(order.id) ? "保存中…" : ""}</small>
      </td>
      <td data-order-overdue-age>${escapeHtml(formatOverdueAge(order))}</td>
      <td data-order-work-stage>${escapeHtml(orderWorkStageLabel(order))}</td>
      <td>${escapeHtml(formatDateTime(order.pay_time))}</td>
      <td>${escapeHtml(formatDateTime(order.order_time))}</td>
      <td>${order.item_count ?? order.order_items?.length ?? 0}</td>
      <td class="order-note-column" data-order-note-cell="${escapeHtml(order.id)}"><button class="ghost small order-note-button" type="button" data-edit-order-note disabled>…</button></td>
      <td><button class="ghost small" type="button" data-detail="${order.id}">详情</button></td>
    </tr>`).join("") || '<tr><td colspan="12">暂无符合条件的订单</td></tr>';
}

function canEditOrderNotes() {
  return APP_MODE === "admin" && currentProfile?.role === "admin" && Boolean(currentUser) && isWashLabelBusinessProject();
}

function showOrderManagementRows(table, rows) {
  table.innerHTML = renderOrderRows(rows);
  if (canEditOrderNotes()) loadOrderNotePage(table, rows);
}

function updateOrderNoteCell(cell, record, error) {
  const button = cell.querySelector("[data-edit-order-note]");
  const note = record?.note || "";
  button.textContent = error ? "暂不可用" : note || "添加备注";
  button.title = error ? "内部备注读取失败，刷新后重试" : note;
  button.disabled = Boolean(error);
  button.classList.toggle("has-note", Boolean(note));
}

async function loadOrderNotePage(table, rows) {
  const page = { table, rows, client: sb, userId: currentUser.id, records: new Map() };
  orderNotePage = page;
  const cells = [...table.querySelectorAll("[data-order-note-cell]")];
  const ids = cells.map((cell) => cell.dataset.orderNoteCell);
  try {
    for (let offset = 0; offset < ids.length; offset += 100) {
      const { data, error } = await page.client.from("admin_order_notes").select("order_id,note,revision")
        .in("order_id", ids.slice(offset, offset + 100));
      if (error) throw error;
      for (const record of data || []) page.records.set(record.order_id, record);
    }
    if (orderNotePage !== page || page.client !== sb || page.userId !== currentUser?.id) return;
    for (const cell of cells) updateOrderNoteCell(cell, page.records.get(cell.dataset.orderNoteCell));
  } catch (error) {
    if (orderNotePage !== page || page.client !== sb || page.userId !== currentUser?.id) return;
    for (const cell of cells) updateOrderNoteCell(cell, null, error);
  }
}

function openOrderNote(orderId) {
  const page = orderNotePage;
  if (!canEditOrderNotes() || !page || orderNoteSaving || page.client !== sb || page.userId !== currentUser.id) return;
  const order = page.rows.find((row) => row.id === orderId);
  if (!order) return;
  const record = page.records.get(orderId);
  orderNoteEdit = { page, orderId, revision: record?.revision, original: record?.note || "" };
  $("orderNoteOrderNo").textContent = order.order_no;
  $("orderNoteInput").value = orderNoteEdit.original;
  $("orderNoteInput").readOnly = false;
  $("saveOrderNoteBtn").disabled = false;
  setMessage("orderNoteMessage", "");
  $("orderNoteDialog").showModal();
  $("orderNoteInput").focus();
}

async function saveOrderNote(event) {
  event.preventDefault();
  const edit = orderNoteEdit;
  if (!edit || orderNoteSaving || !canEditOrderNotes() || !$("orderNoteDialog").open) return;
  const { page, orderId } = edit;
  if (page.client !== sb || page.userId !== currentUser?.id) return;
  const note = $("orderNoteInput").value.trim();
  if (note === edit.original) return $("orderNoteDialog").close();
  const isCurrent = () => orderNoteEdit === edit && page.client === sb && page.userId === currentUser?.id;
  const saveButton = $("saveOrderNoteBtn");
  const input = $("orderNoteInput");
  orderNoteSaving = saveButton.disabled = input.readOnly = true;
  setMessage("orderNoteMessage", "正在保存…");
  try {
    const data = { note, revision: crypto.randomUUID() };
    const notes = page.client.from("admin_order_notes");
    const query = edit.revision
      ? notes.update(data).eq("order_id", orderId).eq("revision", edit.revision)
      : notes.insert({ order_id: orderId, ...data });
    const result = await query.select("order_id,note,revision").maybeSingle();
    if (!isCurrent()) return;
    if ((!result.error && !result.data) || result.error?.code === "23505") {
      const visible = orderNotePage;
      if (visible?.client === page.client && visible.userId === page.userId) loadOrderNotePage(visible.table, visible.rows);
      return setMessage("orderNoteMessage", "这条备注已被其他管理员更新。请复制当前内容，关闭后重新打开核对。", "warn");
    }
    if (result.error) throw result.error;
    const visible = orderNotePage;
    if (visible?.client === page.client && visible.userId === page.userId) {
      visible.records.set(orderId, result.data);
      const cell = visible.table.querySelector(`[data-order-note-cell="${CSS.escape(orderId)}"]`);
      if (cell) updateOrderNoteCell(cell, result.data);
    }
    $("orderNoteDialog").close();
  } catch (error) {
    if (isCurrent()) setMessage("orderNoteMessage", "备注保存失败，请重试。", "warn");
  } finally {
    if (isCurrent()) {
      orderNoteSaving = saveButton.disabled = input.readOnly = false;
    }
  }
}

function bindOrderManagementFilters() {
  const applyFirstPage = () => {
    orderManagementLoad.page = 0;
    applyOrderFilters();
  };
  on("orderSearch", "input", () => {
    const load = orderManagementLoad;
    if (!load.remote && !orderDashboardFilter) return applyFirstPage();
    load.request += 1;
    $("orderPreviousPage").disabled = $("orderNextPage").disabled = true;
    clearTimeout(load.timer);
    load.timer = setTimeout(applyFirstPage, 250);
  });
  on("orderStatusFilter", "change", applyFirstPage);
  on("orderStartDate", "change", applyFirstPage);
  on("orderEndDate", "change", applyFirstPage);
  const overdueSelect = $("orderOverdueFilter");
  const customDays = $("orderCustomOverdueDays");
  const applyOverdue = () => {
    const isCustom = overdueSelect.value === "custom";
    if (isCustom && !customDays.reportValidity()) return;
    const exactFilter = `overdue-day-${customDays.valueAsNumber}`;
    orderDashboardFilter = isCustom ? (exactOverdueDays(exactFilter) ? exactFilter : "overdue") : overdueSelect.value;
    applyFirstPage();
  };
  on("orderOverdueFilter", "change", () => {
    const isCustom = overdueSelect.value === "custom";
    customDays.classList.toggle("hidden", !isCustom);
    customDays.value = "";
    applyOverdue();
    if (isCustom) customDays.focus();
  });
  on("orderCustomOverdueDays", "change", applyOverdue);
  on("orderPreviousPage", "click", () => {
    if (orderManagementLoad.page <= 0) return;
    orderManagementLoad.page -= 1;
    applyOrderFilters();
  });
  on("orderNextPage", "click", () => {
    const load = orderManagementLoad;
    if ((load.page + 1) * ORDER_MANAGEMENT_PAGE_SIZE >= load.total) return;
    load.page += 1;
    applyOrderFilters();
  });
  on("clearOrderFiltersBtn", "click", () => {
    orderDashboardFilter = "";
    if ($("orderSearch")) $("orderSearch").value = "";
    if ($("orderStatusFilter")) $("orderStatusFilter").value = "";
    if ($("orderStartDate")) $("orderStartDate").value = "";
    if ($("orderEndDate")) $("orderEndDate").value = "";
    if (overdueSelect) overdueSelect.value = "";
    if (customDays) {
      customDays.value = "";
      customDays.classList.add("hidden");
    }
    applyFirstPage();
  });
}

function setOrderStatusFeedback(select, message, state = "", detail = "") {
  const feedback = select?.closest("tr")?.querySelector("[data-order-status-feedback]");
  if (!feedback) return;
  feedback.textContent = message;
  feedback.dataset.state = state;
  feedback.title = detail;
}

function invalidateAdminOrderReads() {
  orderOverdueLoad = null;
  orderManagementLoad?.stageRows?.clear();
  labelLoad = null;
}

function scheduleAdminOrderStats(client, userId) {
  clearTimeout(orderStatusStatsTimer);
  orderStatusStatsTimer = setTimeout(() => {
    if (sb === client && currentUser?.id === userId) loadStats().catch(console.warn);
  }, 500);
}

function updateCachedAdminOrder(orderId, fields) {
  const cached = orderManagementRows.find((row) => row.id === orderId);
  if (!cached) return;
  Object.assign(cached, fields);
  const select = $("orderRows")?.querySelector(`[data-order-status="${CSS.escape(orderId)}"]`);
  if (!select || orderStatusEditsBusy.has(orderId)) return;
  if (fields.order_status) {
    select.innerHTML = renderOrderStatusOptions(cached.order_status);
    select.disabled = orderStatusIsLocked(cached.order_status);
    refreshOrderOverdueCells(select.closest("tr"), cached);
  }
  if (fields.school || fields.campus || fields.building) {
    const dorm = select.closest("tr").querySelector("[data-order-dorm]");
    if (dorm) dorm.textContent = `${cached.school || ""}${orderCampusName(cached)}${cached.building || ""}`;
  }
}

async function saveOrderStatusChange(client, orderId, status) {
  const updatedAt = new Date().toISOString();
  const { data: itemRows, error } = await client.from("order_items").select("id").eq("order_id", orderId);
  if (error) throw error;
  const itemIds = (itemRows || []).map((item) => item.id).filter(Boolean);
  const updates = itemIds.length
    ? [client.from("order_items").update({ item_status: status, updated_at: updatedAt }).in("id", itemIds)]
    : [client.from("orders").update({ order_status: status, updated_at: updatedAt }).eq("id", orderId)];
  const pickupStatus = status === "待取件" || status === "未找到"
    ? status
    : ["已取件", "已入厂", "已出库", "配送中", "已送达"].includes(status)
      ? "已取件"
      : "";
  if (pickupStatus) {
    updates.push(client.from("pickup_tasks").update({ status: pickupStatus, updated_at: updatedAt }).eq("order_id", orderId));
  }
  const results = await Promise.allSettled(updates);
  for (const result of results) {
    if (result.status === "rejected") throw result.reason;
    if (result.value.error) throw result.value.error;
  }
}

async function updateOrderStatus(orderId, status, select) {
  const order = orderManagementRows.find((row) => row.id === orderId);
  if (!order || orderStatusEditsBusy.has(orderId)) return;
  if (!ORDER_EDITABLE_STATUSES.includes(status) || orderStatusIsLocked(order.order_status)) {
    select.value = order.order_status;
    return;
  }
  const client = sb;
  const userId = currentUser?.id;
  orderStatusEditsBusy.add(orderId);
  clearTimeout(orderStatusStatsTimer);
  select.disabled = true;
  setOrderStatusFeedback(select, "保存中…");

  let failure = "";
  let savedOrder;
  try {
    const committed = await laundryWriteRpc(client, "save_laundry_order_status", {
      p_order_id: orderId, p_status: status, p_expected_updated_at: order.updated_at,
    });
    if (committed) {
      if (committed.error) throw committed.error;
      if (!committed.data?.order_status) throw new Error("未收到订单状态保存结果");
      savedOrder = committed.data;
    } else {
      await saveOrderStatusChange(client, orderId, status);
      if (sb === client && currentUser?.id === userId) {
        const log = await insertLog({ orderId, status, note: `后台手动改状态为：${status}` });
        if (log?.error) failure = `操作记录保存失败：${log.error.message}`;
      }
    }
  } catch (error) {
    failure = `状态同步失败：${error?.message || error}`;
  }
  try {
    if (!savedOrder) {
      const { data, error } = await client.from("orders").select("order_status,updated_at").eq("id", orderId).maybeSingle();
      if (error || !data) throw error || new Error("订单不可读取");
      savedOrder = data;
    }
  } catch (error) {
    failure = failure || `未能核对保存结果，请刷新后确认。 ${error?.message || error}`;
  } finally {
    orderStatusEditsBusy.delete(orderId);
  }

  if (sb !== client || currentUser?.id !== userId) return;
  const cachedOrder = orderManagementRows.find((row) => row.id === orderId);
  const currentOrder = Object.assign(cachedOrder || order, savedOrder);
  invalidateAdminOrderReads();
  const currentSelect = $("orderRows")?.querySelector(`[data-order-status="${CSS.escape(orderId)}"]`);
  if (currentSelect) {
    currentSelect.innerHTML = renderOrderStatusOptions(currentOrder.order_status);
    currentSelect.disabled = orderStatusIsLocked(currentOrder.order_status);
    refreshOrderOverdueCells(currentSelect.closest("tr"), currentOrder);
    const changedByFlow = savedOrder && currentOrder.order_status !== status;
    const feedback = failure ? "请核对状态" : changedByFlow ? "已同步" : "已保存";
    const detail = failure || (changedByFlow ? `系统汇总状态为「${currentOrder.order_status}」。` : "");
    setOrderStatusFeedback(currentSelect, feedback, failure ? "error" : "saved", detail);
  }
  if (!orderStatusEditsBusy.size) scheduleAdminOrderStats(client, userId);
}

async function updateOrderItemStatus(itemId, orderId, barcode, status, selectElement) {
  if (!itemId || !orderId || !ITEM_STATUSES.includes(status)) return;
  if (status === "待补取") return alert("请使用右侧“安排补取”，系统会同时生成补取路线。");
  if (status === "退洗") {
    if (!washAdjustmentSchemaAvailable) {
      if (selectElement) selectElement.value = selectElement.dataset.originalStatus || "待取件";
      return alert(washAdjustmentMigrationMessage());
    }
    if (selectElement) selectElement.dataset.previousStatus = selectElement.dataset.originalStatus || "待取件";
    if (selectElement) selectElement.disabled = true;
    const { data: item, error } = await sb.from("order_items").select("*, orders(*)").eq("id", itemId).maybeSingle();
    if (error || !item) {
      if (selectElement) selectElement.disabled = false;
      if (selectElement) selectElement.value = selectElement.dataset.previousStatus || "待取件";
      return alert(`无法开启退洗处理：${error?.message || "没有找到这个水洗标"}`);
    }
    if (["已出库", "配送中", "已送达"].includes(item.item_status)) {
      if (selectElement) {
        selectElement.disabled = false;
        selectElement.value = item.item_status;
      }
      return alert("该物品已经出库，不能再改为退洗；请在退送任务中处理。");
    }
    const directUnpickedReturn = UNPICKED_ITEM_STATUSES.has(item.item_status);
    openWashAdjustmentDialog(itemId, item, selectElement, directUnpickedReturn);
    if (selectElement) selectElement.disabled = false;
    return;
  }
  const client = sb;
  const userId = currentUser?.id;
  const isCurrent = () => client === sb && userId === currentUser?.id;
  const canPaint = () => isCurrent() && (!selectElement || (selectElement.isConnected && $("orderDialog")?.open));
  let confirmedStatus = selectElement?.dataset.originalStatus || "待取件";
  if (selectElement) selectElement.disabled = true;
  try {
    const { data: currentItem, error: currentItemError } = await client.from("order_items")
      .select("item_status,wash_decision").eq("id", itemId).eq("order_id", orderId).maybeSingle();
    if (!isCurrent()) return;
    if (currentItemError || !currentItem) throw currentItemError || new Error("没有找到这个水洗标");
    confirmedStatus = currentItem.item_status;
    if (currentItem.wash_decision === WASH_DECISION_RETURN_PENDING) {
      throw new Error("该物品已在退洗流程中，请通过退洗处理入口修改。");
    }
    let update = client.from("order_items").update({ item_status: status, updated_at: new Date().toISOString() })
      .eq("id", itemId).eq("order_id", orderId).eq("item_status", confirmedStatus);
    update = currentItem.wash_decision == null ? update.is("wash_decision", null) : update.eq("wash_decision", currentItem.wash_decision);
    const { data, error } = await update.select("item_status").maybeSingle();
    if (!isCurrent()) return;
    if (error || !data) throw error || new Error("水洗标刚刚被更新，请重新打开详情核对。");
    confirmedStatus = data.item_status;
    const item = orderManagementRows.find((row) => row.id === orderId)?.order_items?.find((row) => row.id === itemId);
    if (item) item.item_status = confirmedStatus;
    invalidateAdminOrderReads();
    scheduleAdminOrderStats(client, userId);
    void Promise.all([
      client.from("orders").select("*").eq("id", orderId).maybeSingle(),
      insertLog({ orderId, itemId, barcode, status, note: `后台单独修改水洗标 ${barcode || itemId} 为：${status}` }),
    ]).then(([orderResult, logResult]) => {
      if (!isCurrent()) return;
      if (logResult?.error) console.warn(logResult.error);
      if (orderResult.data) {
        const { order_status, updated_at } = orderResult.data;
        updateCachedAdminOrder(orderId, { order_status, updated_at });
      }
      if (canPaint()) return showOrderDetail(orderId, { canPaint, orderResult });
    }).catch(console.warn);
  } catch (error) {
    if (isCurrent()) alert(`水洗标状态修改失败：${error.message || error}`);
  } finally {
    if (canPaint() && selectElement) {
      selectElement.dataset.originalStatus = confirmedStatus;
      selectElement.value = confirmedStatus;
      selectElement.disabled = false;
    }
  }
}

const ADMIN_EXCEPTION_TICKET_FIELDS = "*, orders(id,order_no,customer_name,phone,school,campus,building,address), order_items(id,barcode,product_name,spec,item_status,wash_decision), assignee:profiles!exception_tickets_assignee_id_fkey(id,name)";
const CLOSED_EXCEPTION_STATUSES = ["已解决", "已关闭"];

function adminExceptionArchiveIsCurrent(archive) {
  return archive && adminExceptionArchive === archive && archive.client === sb && archive.userId === currentUser?.id;
}

function adminExceptionArchiveQuery(client, queue, fields, options) {
  return client.from("exception_tickets").select(fields, options)
    .in("status", CLOSED_EXCEPTION_STATUSES).eq("target_team", queue);
}

function renderAdminExceptionArchive(queue, rows, archive) {
  const title = queue === "factory" ? "工厂已结案" : "已结案工单";
  if (!archive && !rows.length) return "";
  const lazyAttributes = archive ? `id="adminExceptionHistory-${queue}" data-exception-archive="${queue}"` : "";
  return `<details class="exception-legacy-section" data-exception-search-group data-admin-exception-queue="${queue}" ${lazyAttributes}>
    <summary><span><strong>${title}</strong></span><b data-exception-match-count>${archive ? "—" : rows.length}</b></summary>
    <div class="card-list" ${archive ? "data-exception-archive-content" : ""}>${archive ? "" : renderExceptionTicketGroups(rows)}</div>
  </details>`;
}

async function loadAdminExceptionArchiveCount(archive, queue) {
  const { count, error } = await adminExceptionArchiveQuery(archive.client, queue, "id", { count: "exact", head: true });
  if (!adminExceptionArchiveIsCurrent(archive) || error || archive.queues[queue].loaded) return;
  archive.queues[queue].count = count;
  const details = $("adminExceptionHistory-" + queue);
  const countLabel = details?.querySelector("[data-exception-match-count]");
  if (countLabel) countLabel.textContent = count ?? "—";
  if (count === 0) details?.classList.add("hidden");
}

function loadAdminExceptionArchive(archive, queue) {
  if (!adminExceptionArchiveIsCurrent(archive)) return;
  const work = archive.queues[queue];
  if (work.loaded || work.pending) return work.pending;
  const content = $("adminExceptionHistory-" + queue)?.querySelector("[data-exception-archive-content]");
  if (!content) return;
  work.error = false;
  content.innerHTML = '<p class="hint" role="status">正在读取已结案工单…</p>';
  work.pending = (async () => {
    const result = await loadRowsById(() => adminExceptionArchiveQuery(archive.client, queue, ADMIN_EXCEPTION_TICKET_FIELDS));
    if (!adminExceptionArchiveIsCurrent(archive)) return;
    work.pending = null;
    if (result.error) {
      work.error = true;
      content.innerHTML = '<button class="ghost" type="button">历史工单读取失败，点击重试</button>';
      content.querySelector("button")?.addEventListener("click", () => loadAdminExceptionArchive(archive, queue));
    } else {
      const currentIds = new Set(currentExceptionTickets.map(({ id }) => id));
      const closed = hydrateExceptionTicketEvidence(result.data)
        .filter(({ id }) => !currentIds.has(id))
        .sort(compareClosedExceptionTickets);
      currentExceptionTickets.push(...closed);
      work.loaded = true;
      work.count = closed.length;
      content.innerHTML = renderExceptionTicketGroups(closed);
    }
    applyExceptionSearch();
  })();
  return work.pending;
}

function compareClosedExceptionTickets(left, right) {
  return new Date(right.resolved_at || right.updated_at || 0) - new Date(left.resolved_at || left.updated_at || 0);
}

async function loadExceptions() {
  if (!sb) return;
  const client = sb;
  const userId = currentUser?.id;
  const version = ++exceptionLoadVersion;
  await Promise.all([detectExceptionTicketSchemaAvailability(), recognitionRulesLoad?.client === client && recognitionRulesLoad.userId === userId
    ? recognitionRulesLoad.promise : undefined]);
  if (version !== exceptionLoadVersion || client !== sb || userId !== currentUser?.id) return;
  const activeFirst = LAUNDRY_PERFORMANCE_READS_ENABLED && exceptionTicketSchemaAvailable && isWashLabelBusinessProject();
  const [legacyResult, ticketResult] = await Promise.all([
    loadRowsById(() => client.from("orders").select("*, order_items(barcode)").or("exception_note.neq.,school.eq.学校未识别,campus.eq.校区未识别,building.eq.楼栋未识别,order_status.eq.异常,order_status.eq.未找到")),
    exceptionTicketSchemaAvailable
      ? loadRowsById(() => {
        const query = client.from("exception_tickets").select(ADMIN_EXCEPTION_TICKET_FIELDS);
        return activeFirst ? query.in("status", EXCEPTION_OPEN_STATUSES) : query;
      })
      : Promise.resolve({ data: [], error: null }),
  ]);
  if (version !== exceptionLoadVersion || client !== sb || userId !== currentUser?.id) return;
  if (legacyResult.error) return setMessage("adminExceptions", legacyResult.error.message, "warn");
  if (ticketResult.error) return setMessage("adminExceptions", ticketResult.error.message, "warn");
  const archive = activeFirst ? { client, userId, queues: { customer_service: {}, factory: {} } } : null;
  adminExceptionArchive = archive;
  currentExceptionRows = legacyResult.data.sort((left, right) => new Date(right.created_at || 0) - new Date(left.created_at || 0));
  currentExceptionTickets = hydrateExceptionTicketEvidence(ticketResult.data || []);
  const quickConfirmCount = currentExceptionRows.filter((order) => {
    const audit = recognitionAuditForOrder(order);
    return isDormComplete(audit) && audit.confidence >= 90 && !audit.currentMismatch && isRecognitionReviewNote(order.exception_note);
  }).length;
  const incompleteCount = currentExceptionRows.filter((order) => {
    const audit = recognitionAuditForOrder(order);
    return !isDormComplete(audit) || audit.confidence < 70;
  }).length;
  const operationalCount = currentExceptionRows.length - quickConfirmCount - incompleteCount;
  const openTickets = currentExceptionTickets
    .filter((ticket) => EXCEPTION_OPEN_STATUSES.includes(ticket.status))
    .sort((left, right) => Number(right.priority === "紧急") - Number(left.priority === "紧急")
      || new Date(left.created_at || 0) - new Date(right.created_at || 0));
  const closedTickets = currentExceptionTickets
    .filter((ticket) => !EXCEPTION_OPEN_STATUSES.includes(ticket.status))
    .sort(compareClosedExceptionTickets);
  const customerTickets = openTickets.filter((ticket) => ticket.target_team !== "factory");
  const factoryTickets = openTickets.filter((ticket) => ticket.target_team === "factory");
  const customerHistory = closedTickets.filter((ticket) => ticket.target_team !== "factory");
  const factoryHistory = closedTickets.filter((ticket) => ticket.target_team === "factory");
  const totalPending = openTickets.length + currentExceptionRows.length;
  updateExceptionBadge(totalPending);
  const searchValue = $("exceptionSearch")?.value || "";
  const statusFilter = $("exceptionStatusFilter")?.value || "";
  const ownerFilter = $("exceptionOwnerFilter")?.value === "mine" ? "mine" : "";
  const decisionFilter = $("exceptionDecisionFilter")?.value || "";
  const dateFilter = readExceptionDateFilter("exception");
  const targetFilter = $("exceptionTargetFilter")?.value || "";
  const factoryQueue = $("exceptionFactoryQueue")?.getAttribute?.("aria-pressed") === "true";
  $("adminExceptions").innerHTML = `
    <section class="panel exception-center">
      <div class="exception-heading">
        <div class="toolbar wrap">
          <button type="button" data-new-exception-ticket ${exceptionTicketSchemaAvailable ? "" : "disabled"}>新建异常工单</button>
          <button type="button" data-new-factory-exception ${exceptionTicketSchemaAvailable ? "" : "disabled"}>发给工厂处理</button>
          <button class="ghost" type="button" data-reprocess-orders>重新识别地址</button>
        </div>
      </div>
      <div class="exception-queue-selector" role="group" aria-label="工单处理队列">
        <button id="exceptionCustomerQueue" class="ghost" type="button" aria-pressed="${!factoryQueue}">客服处理工单 <span>${customerTickets.length}</span></button>
        <button id="exceptionFactoryQueue" class="ghost" type="button" aria-pressed="${factoryQueue}">工厂需要处理 <span>${factoryTickets.length}</span></button>
      </div>
      <div id="exceptionCustomerStats" class="mini-stats exception-stats ${factoryQueue ? "hidden" : ""}">
        <button type="button" class="ghost local-stat" data-filter-tickets=""><strong>${customerTickets.length + currentExceptionRows.length}</strong><span>全部待处理</span></button>
        ${EXCEPTION_OPEN_STATUSES.map((status) => `<button type="button" class="ghost local-stat" data-filter-tickets="${status}"><strong data-exception-status-count="${status}">${customerTickets.filter((ticket) => ticket.status === status).length}</strong><span>${status}</span></button>`).join("")}
        <div><strong>${currentExceptionRows.length}</strong><span>地址异常</span></div>
      </div>
      ${exceptionTicketSchemaAvailable ? "" : `<p class="warn exception-migration-note">${escapeHtml(exceptionTicketMigrationMessage())}</p>`}
      <p id="exceptionActionNotice" class="success-note${exceptionActionMessage ? "" : " hidden"}" role="status">${escapeHtml(exceptionActionMessage)}</p>
      <div class="local-filter-strip">
      <div class="exception-search-bar" role="search" aria-label="搜索异常工单">
        <label class="field-group"><span>搜索异常工单</span><input id="exceptionSearch" class="input" type="search" value="${escapeHtml(searchValue)}" placeholder="订单号、水洗标、姓名、手机号或异常类型" autocomplete="off" /></label>
        <p id="exceptionSearchResult" class="hint hidden" role="status"></p>
      </div>
      <div class="toolbar wrap exception-filter-toolbar">
        <label class="field-group"><span>工单状态</span><select id="exceptionStatusFilter" class="input">
          <option value="">全部状态</option>
          ${[...EXCEPTION_OPEN_STATUSES, "已解决", "已关闭"].map((status) => `<option value="${status}" ${statusFilter === status ? "selected" : ""}>${status}</option>`).join("")}
        </select></label>
        <label class="field-group"><span>工单范围</span><select id="exceptionOwnerFilter" class="input">
          <option value="">全部工单</option><option value="mine" ${ownerFilter === "mine" ? "selected" : ""}>我的工单</option>
        </select></label>
        <label class="field-group"><span>处理结果</span><select id="exceptionDecisionFilter" class="input">${exceptionHandlingFilterOptions(decisionFilter)}</select></label>
        <label id="exceptionFactoryStageFilter" class="field-group ${factoryQueue ? "" : "hidden"}"><span>工厂进度</span><select id="exceptionTargetFilter" class="input">${[["", "全部进度"], ["factory_waiting", "等待工厂处理"], ["factory_replied", "工厂已回复，待确认"]].map(([key,label]) => `<option value="${key}" ${targetFilter === key ? "selected" : ""}>${label}</option>`).join("")}</select></label>
        <button id="clearExceptionFilters" class="ghost" type="button">清空筛选</button>
      </div>
      </div>
      <details class="local-more-filters" ${dateFilter.active ? "open" : ""}>
        <summary>日期筛选</summary>
        ${renderExceptionDateFilters("exception", dateFilter)}
        <p class="hint">地址和历史异常按订单创建或更新时间筛选。</p>
      </details>
      <section class="exception-worklist" aria-labelledby="openExceptionTicketsTitle" data-exception-search-group data-admin-exception-queue="customer_service">
        <div class="section-heading compact-heading"><h3 id="openExceptionTicketsTitle">客服待处理</h3><strong data-exception-match-count>${customerTickets.length} 单</strong></div>
        <div class="card-list">${renderExceptionTicketGroups(customerTickets, "暂无客服待处理工单")}</div>
      </section>
      <details class="exception-legacy-section" data-exception-search-group data-admin-exception-queue="customer_service" ${currentExceptionRows.length ? "open" : ""}>
        <summary><span><strong>地址确认与历史异常</strong></span><b data-exception-match-count>${currentExceptionRows.length}</b></summary>
        <div class="mini-stats exception-stats legacy-stats">
          <div><strong>${quickConfirmCount}</strong><span>快速确认</span></div>
          <div><strong>${incompleteCount}</strong><span>信息不完整</span></div>
          <div><strong>${operationalCount}</strong><span>其他异常</span></div>
        </div>
        <div class="card-list">${currentExceptionRows.map(renderExceptionCard).join("") || '<p class="hint">暂无地址或历史异常</p>'}</div>
      </details>
      ${renderAdminExceptionArchive("customer_service", customerHistory, archive)}
      <section class="exception-worklist" aria-labelledby="factoryExceptionWorklistTitle" data-exception-search-group data-admin-exception-queue="factory">
        <div class="section-heading compact-heading"><h3 id="factoryExceptionWorklistTitle">工厂待处理 / 待后台确认</h3><strong data-exception-match-count>${factoryTickets.length} 单</strong></div>
        <div class="card-list">${renderExceptionTicketGroups(factoryTickets, "暂无工厂待处理或待确认工单")}</div>
      </section>
      ${renderAdminExceptionArchive("factory", factoryHistory, archive)}
    </section>`;
  updateExceptionSearchOffset();
  on("exceptionSearch", "input", applyExceptionSearch);
  on("exceptionStatusFilter", "change", applyExceptionSearch);
  on("exceptionCustomerStats", "click", (event) => {
    const filter = event.target.closest("[data-filter-tickets]");
    if (!filter) return;
    $("exceptionStatusFilter").value = filter.dataset.filterTickets;
    applyExceptionSearch();
  });
  on("exceptionOwnerFilter", "change", applyExceptionSearch);
  on("exceptionDecisionFilter", "change", applyExceptionSearch);
  bindExceptionDateFilters("exception", applyExceptionSearch);
  on("exceptionTargetFilter", "change", applyExceptionSearch);
  on("exceptionCustomerQueue", "click", () => selectAdminExceptionQueue(false));
  on("exceptionFactoryQueue", "click", () => selectAdminExceptionQueue(true));
  if (archive) {
    for (const queue of Object.keys(archive.queues)) {
      on("adminExceptionHistory-" + queue, "toggle", (event) => {
        if (event.currentTarget.open) void loadAdminExceptionArchive(archive, queue);
      });
      void loadAdminExceptionArchiveCount(archive, queue).catch(console.warn);
    }
  }
  on("clearExceptionFilters", "click", () => {
    $("exceptionSearch").value = $("exceptionStatusFilter").value = $("exceptionOwnerFilter").value = $("exceptionDecisionFilter").value = "";
    clearExceptionDateFilters("exception");
    $("exceptionTargetFilter").value = "";
    applyExceptionSearch();
  });
  applyExceptionSearch();
  exceptionActionMessage = "";
}

function selectAdminExceptionQueue(factoryQueue) {
  if (($("exceptionFactoryQueue").getAttribute("aria-pressed") === "true") === factoryQueue) return;
  $("exceptionCustomerQueue").setAttribute("aria-pressed", String(!factoryQueue));
  $("exceptionFactoryQueue").setAttribute("aria-pressed", String(factoryQueue));
  $("exceptionStatusFilter").value = $("exceptionTargetFilter").value = "";
  applyExceptionSearch();
}

function updateExceptionSearchOffset() {
  exceptionSearchOffsetObserver?.disconnect();
  exceptionSearchOffsetObserver = null;
  const container = $("adminExceptions");
  const topbar = document.querySelector(".topbar");
  if (!container || !topbar) return;
  const update = () => container.style.setProperty("--exception-top-offset", `${Math.ceil(topbar.getBoundingClientRect().height)}px`);
  update();
  if (typeof ResizeObserver !== "undefined") {
    exceptionSearchOffsetObserver = new ResizeObserver(update);
    exceptionSearchOffsetObserver.observe(topbar);
  }
}

function exceptionHandlingDecision(ticket) {
  const stored = text(ticket.handling_decision);
  if (EXCEPTION_HANDLING_OPTIONS.some((option) => option.key === stored)) {
    if (stored === "pending" && !EXCEPTION_OPEN_STATUSES.includes(ticket.status)) return "legacy";
    return stored;
  }
  return !EXCEPTION_OPEN_STATUSES.includes(ticket.status) || text(ticket.resolution) || text(ticket.customer_reply) ? "legacy" : "pending";
}

function exceptionDateKey(value) {
  if (!value) return "";
  const milliseconds = new Date(value).getTime();
  return Number.isFinite(milliseconds) ? new Date(milliseconds + 8 * 60 * 60 * 1000).toISOString().slice(0, 10) : "";
}

function readExceptionDateFilter(prefix) {
  const selected = $(prefix + "DateField")?.value;
  const field = ["created_at", "updated_at", "resolved_at"].includes(selected) ? selected : "created_at";
  const start = $(prefix + "DateStart")?.value || "";
  const end = $(prefix + "DateEnd")?.value || "";
  return { field, start, end, active: Boolean(start || end), invalid: Boolean(start && end && start > end) };
}

function exceptionMatchesDate(row, filter) {
  if (!filter.active) return true;
  if (filter.invalid) return false;
  const day = exceptionDateKey(row[filter.field]);
  return Boolean(day) && (!filter.start || day >= filter.start) && (!filter.end || day <= filter.end);
}

function renderExceptionDateFilters(prefix, filter = readExceptionDateFilter(prefix)) {
  return `<div class="exception-date-filters">
    <label class="field-group"><span>日期依据</span><select id="${prefix}DateField" class="input">${[["created_at", "上报日期"], ["updated_at", "最近更新日期"], ["resolved_at", "结案日期"]].map(([key, label]) => `<option value="${key}" ${filter.field === key ? "selected" : ""}>${label}</option>`).join("")}</select></label>
    <label class="field-group"><span>开始日期</span><input id="${prefix}DateStart" class="input" type="date" value="${escapeHtml(filter.start)}" /></label>
    <label class="field-group"><span>结束日期</span><input id="${prefix}DateEnd" class="input" type="date" value="${escapeHtml(filter.end)}" /></label>
    <p id="${prefix}DateHint" class="hint exception-date-hint" role="status"></p>
  </div>`;
}

function updateExceptionDateHint(prefix, filter) {
  const hint = $(prefix + "DateHint");
  if (!hint) return;
  hint.textContent = filter.invalid ? "开始日期不能晚于结束日期，请重新选择。" : `按北京时间筛选，包含开始和结束当天。${filter.field === "resolved_at" ? "结案日期仅匹配有结案时间的工单。" : ""}`;
  hint.classList.toggle("warn", filter.invalid);
  if ($(prefix + "DateStart")) $(prefix + "DateStart").max = filter.end;
  if ($(prefix + "DateEnd")) $(prefix + "DateEnd").min = filter.start;
  const summary = $(prefix + "DateSummary");
  if (summary) {
    const label = { created_at: "上报", updated_at: "更新", resolved_at: "结案" }[filter.field];
    summary.textContent = filter.active ? `${label}：${filter.start || "不限"} 至 ${filter.end || "不限"}` : "不限日期";
  }
}

function bindExceptionDateFilters(prefix, handler) {
  for (const suffix of ["DateField", "DateStart", "DateEnd"]) on(prefix + suffix, "change", handler);
}

function clearExceptionDateFilters(prefix) {
  for (const suffix of ["DateStart", "DateEnd"]) {
    if ($(prefix + suffix)) $(prefix + suffix).value = "";
  }
  if ($(prefix + "DateField")) $(prefix + "DateField").value = "created_at";
}

function exceptionDateAttributes(row) {
  return `data-exception-created="${escapeHtml(row.created_at || "")}" data-exception-updated="${escapeHtml(row.updated_at || "")}" data-exception-resolved="${escapeHtml(row.resolved_at || "")}"`;
}

function effectiveExceptionHandlingDecision(ticket) {
  const item = relationOne(ticket.order_items);
  return washDecisionIsReturn(item) || item.item_status === "退洗" ? "return_wash" : exceptionHandlingDecision(ticket);
}

function exceptionHandlingLabel(key) {
  return EXCEPTION_HANDLING_OPTIONS.find((option) => option.key === key)?.label || "历史未分类";
}

function exceptionHandlingFilterOptions(selected = "") {
  return '<option value="">全部结果</option>' + [...EXCEPTION_HANDLING_OPTIONS, { key: "legacy", label: "历史未分类" }]
    .map((option) => `<option value="${option.key}" ${option.key === selected ? "selected" : ""}>${option.label}</option>`).join("");
}

function exceptionSearchText(order, details) {
  return [
    order.order_no, order.customer_name, order.phone, exceptionCustomerPhone(order.phone), order.school, orderCampusName(order), order.building, order.address,
    ...details,
  ].map(text).join(" ").normalize("NFKC").toLowerCase();
}

function exceptionCustomerPhone(value) {
  let phone = text(value).normalize("NFKC").replace(/[\s()+-]/g, "");
  if (/^00861\d{10}$/.test(phone)) phone = phone.slice(4);
  else if (/^861\d{10}$/.test(phone)) phone = phone.slice(2);
  return /^\d{7,15}$/.test(phone) ? phone : "";
}

function groupExceptionTickets(tickets) {
  // 输入已按处理优先级排序，首张工单决定客户组的位置。
  const groups = new Map();
  tickets.forEach((ticket, index) => {
    const order = relationOne(ticket.orders);
    const phone = exceptionCustomerPhone(order.phone);
    const orderId = order.id || ticket.order_id || order.order_no;
    const key = phone ? `phone:${phone}` : orderId ? `order:${orderId}` : `ticket:${ticket.id || index}`;
    if (!groups.has(key)) groups.set(key, { key, phone, names: new Set(), tickets: [] });
    const group = groups.get(key);
    if (text(order.customer_name)) group.names.add(text(order.customer_name));
    group.tickets.push(ticket);
  });
  return [...groups.values()];
}

function exceptionEvidencePaths(ticket) {
  return ticket.evidencePaths || (Array.isArray(ticket.evidence_paths) ? ticket.evidence_paths : []);
}

const exceptionPhotoResultHtml = '<div class="exception-photo-result hidden" data-exception-photo-result><span role="status" aria-live="polite"></span><button class="ghost hidden" type="button" data-download-exception-photos>下载合图</button></div>';

function renderExceptionTicketGroups(tickets, emptyMessage = "暂无工单") {
  return groupExceptionTickets(tickets).map((group) => {
    const hasPhotos = group.tickets.some((ticket) => exceptionEvidencePaths(ticket).length);
    return `
    <section class="exception-customer-group" data-exception-customer-group>
      <header class="exception-customer-heading">
        <div><strong>${escapeHtml([...group.names].join(" / ") || "未知客户")}</strong><span>${escapeHtml(group.phone || "未填写联系电话")}</span></div>
        <div class="exception-customer-tools">
          ${hasPhotos ? '<button type="button" class="ghost" data-copy-exception-photos>复制全部图片</button>' : ""}
          <strong data-exception-customer-count>${group.tickets.length} 单</strong>
        </div>
      </header>
      ${hasPhotos ? exceptionPhotoResultHtml : ""}
      <div class="card-list">${group.tickets.map(renderExceptionTicketCard).join("")}</div>
    </section>`;
  }).join("") || `<p class="hint empty-state">${escapeHtml(emptyMessage)}</p>`;
}

function applyExceptionSearch() {
  const input = $("exceptionSearch");
  const result = $("exceptionSearchResult");
  if (!input || !result) return;
  const terms = text(input.value).normalize("NFKC").toLowerCase().split(/\s+/).filter(Boolean);
  const statusFilter = $("exceptionStatusFilter")?.value || "";
  const mine = $("exceptionOwnerFilter")?.value === "mine";
  const decision = $("exceptionDecisionFilter")?.value || "";
  const dateFilter = readExceptionDateFilter("exception");
  updateExceptionDateHint("exception", dateFilter);
  const factoryQueue = $("exceptionFactoryQueue")?.getAttribute?.("aria-pressed") === "true";
  const queue = factoryQueue ? "factory" : "customer_service";
  $("exceptionCustomerStats")?.classList?.toggle("hidden", factoryQueue);
  $("exceptionCustomerStats")?.querySelectorAll?.("[data-filter-tickets]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.filterTickets === statusFilter));
  });
  $("exceptionFactoryStageFilter")?.classList?.toggle("hidden", !factoryQueue);
  const target = $("exceptionTargetFilter")?.value || "";
  const searching = terms.length > 0 || Boolean(statusFilter) || mine || Boolean(decision) || dateFilter.active || Boolean(target);
  const archive = adminExceptionArchiveIsCurrent(adminExceptionArchive) ? adminExceptionArchive : null;
  const includesArchive = !target && !dateFilter.invalid && (!statusFilter || CLOSED_EXCEPTION_STATUSES.includes(statusFilter));
  const archiveWork = archive?.queues[queue];
  if (searching && includesArchive && archiveWork && !archiveWork.error && archiveWork.count !== 0) {
    void loadAdminExceptionArchive(archive, queue);
  }
  const matchesFactoryProgress = (card) => {
    if (!target) return true;
    if (target !== "factory_waiting" && target !== "factory_replied") return card.dataset.exceptionTarget === target;
    return card.dataset.exceptionTarget === "factory" && EXCEPTION_OPEN_STATUSES.includes(card.dataset.exceptionTicketStatus)
      && (card.dataset.exceptionFactoryProgress === "replied") === (target === "factory_replied");
  };
  const matchesFilters = (card) => terms.every((term) => card.dataset.exceptionSearch.includes(term))
    && (!statusFilter || card.dataset.exceptionTicketStatus === statusFilter)
    && (!decision || card.dataset.exceptionHandling === decision)
    && exceptionMatchesDate({ created_at: card.dataset.exceptionCreated, updated_at: card.dataset.exceptionUpdated, resolved_at: card.dataset.exceptionResolved }, dateFilter)
    && matchesFactoryProgress(card)
    && (!mine || Boolean(currentUser?.id) && card.dataset.exceptionAssignee === currentUser.id);
  let totalMatches = 0;
  for (const group of $("adminExceptions").querySelectorAll("[data-exception-search-group]")) {
    if (group.dataset?.adminExceptionQueue && group.dataset.adminExceptionQueue !== queue) {
      group.classList.toggle("hidden", true);
      continue;
    }
    if (group.dataset?.exceptionArchive && archiveWork && !archiveWork.loaded) {
      group.classList.toggle("hidden", archiveWork.count === 0 || (searching && !includesArchive));
      group.querySelector("[data-exception-match-count]").textContent = archiveWork.count ?? "—";
      continue;
    }
    let matches = 0;
    for (const card of group.querySelectorAll("[data-exception-search]")) {
      const match = matchesFilters(card);
      card.classList.toggle("hidden", !match);
      if (match) matches += 1;
    }
    for (const customer of group.querySelectorAll("[data-exception-customer-group]")) {
      const visibleCards = [...customer.querySelectorAll("[data-exception-search]")].filter(matchesFilters);
      customer.classList.toggle("hidden", searching && !visibleCards.length);
      customer.querySelector("[data-exception-customer-count]").textContent = `${visibleCards.length} 单`;
      const copyPhotos = customer.querySelector("[data-copy-exception-photos]");
      copyPhotos?.classList?.toggle("hidden", !visibleCards.some((card) => Number(card.dataset.exceptionPhotoCount)));
      const photoDownload = exceptionPhotoDownloads.get(customer);
      if (photoDownload && !photoDownload.isCurrent()) {
        exceptionPhotoDownloads.delete(customer);
        customer.querySelector("[data-exception-photo-result]")?.classList.add("hidden");
      }
    }
    totalMatches += matches;
    group.classList.toggle("hidden", (searching || Boolean(group.dataset?.exceptionArchive)) && !matches);
    const isDetails = group.tagName === "DETAILS";
    group.querySelector("[data-exception-match-count]").textContent = isDetails ? matches : `${matches} 单`;
    if (isDetails && searching && matches && !group.open) {
      group.dataset.openedBySearch = "true";
      group.open = true;
    } else if (isDetails && !searching && group.dataset.openedBySearch) {
      delete group.dataset.openedBySearch;
      group.open = false;
    }
  }
  result.classList.toggle("hidden", !searching);
  result.textContent = dateFilter.invalid ? "日期范围有误，请调整后查看结果。"
    : includesArchive && archiveWork?.pending ? "正在查找已结案工单…"
    : includesArchive && archiveWork?.error ? `已找到 ${totalMatches} 条，结案工单读取失败，可展开后重试。`
    : totalMatches ? `找到 ${totalMatches} 条记录` : "未找到匹配的工单或地址异常。";
}

function relationOne(value) {
  return Array.isArray(value) ? value[0] || {} : value || {};
}

function hydrateExceptionTicketEvidence(tickets) {
  return tickets.map((ticket) => ({
    ...ticket,
    evidencePaths: Array.isArray(ticket.evidence_paths) ? ticket.evidence_paths.filter(Boolean) : [],
    evidenceUrls: [],
    evidenceLoaded: false,
  }));
}

function exceptionStatusClass(status) {
  if (status === "待客服") return "danger";
  if (status === "待客户") return "warning";
  if (status === "处理中") return "processing";
  return "done";
}

function renderExceptionTicketCard(ticket) {
  const order = relationOne(ticket.orders);
  const item = relationOne(ticket.order_items);
  const barcode = displayWashLabelBarcode(ticket.barcode || item.barcode, "未绑定水洗标");
  const resolved = !EXCEPTION_OPEN_STATUSES.includes(ticket.status);
  const toFactory = ticket.target_team === "factory";
  const decision = effectiveExceptionHandlingDecision(ticket);
  const assignee = relationOne(ticket.assignee);
  const assigneeName = ticket.assignee_id
    ? text(assignee.name) || (ticket.assignee_id === currentUser?.id ? text(currentProfile?.name) || "我" : "其他管理员")
    : "未认领";
  const evidenceKey = `exception-ticket-${ticket.id}`;
  const evidenceUrls = ticket.evidenceUrls || [];
  const evidencePaths = exceptionEvidencePaths(ticket);
  const ticketId = escapeHtml(ticket.id);
  const canConclude = !resolved && (!toFactory || ticket.factory_progress === "replied");
  const canStart = !resolved && !toFactory;
  const moreActions = [
    ticket.source === "工厂端" && !toFactory ? `<button class="ghost" type="button" data-edit-customer-text="${ticketId}">编辑沟通内容</button>` : "",
    canStart && !ticket.assignee_id ? `<button class="ghost" type="button" data-claim-exception-ticket="${ticketId}">认领工单</button>` : "",
    canStart ? `<button class="ghost" type="button" data-exception-status="${ticketId}" data-status="待客户">标记待客户</button>` : "",
    item.id && order.id && !resolved ? `<button class="ghost" type="button" data-schedule-retry-item="${escapeHtml(item.id)}" data-retry-order="${escapeHtml(order.id)}" data-retry-ticket="${ticketId}">安排补取</button>` : "",
    resolved || canStart ? `<button class="ghost" type="button" data-edit-exception-handling="${ticketId}">${resolved ? "修改处理结论" : "编辑处理记录"}</button>` : "",
    toFactory && canConclude ? `<button class="ghost" type="button" data-factory-work="${ticketId}" data-work-action="reopen">退回工厂重处理</button>` : "",
  ].filter(Boolean);
  const searchable = exceptionSearchText(order, [
    barcode, displayWashLabelBarcode(item.barcode), ticket.ticket_type, ticket.status, ticket.description,
    item.product_name, item.spec, exceptionHandlingLabel(decision), ticket.factory_reply,
    toFactory ? factoryWorkStageLabel(ticket) : "客服处理",
  ]);
  if (evidenceUrls.length) imagePreviewMap.set(evidenceKey, evidenceUrls);
  return `
    <article class="task-card exception-ticket-card ${ticket.priority === "紧急" ? "urgent" : ""}" data-exception-ticket="${ticketId}" data-exception-photo-count="${evidencePaths.length}" data-exception-ticket-status="${escapeHtml(ticket.status)}" data-exception-assignee="${escapeHtml(ticket.assignee_id || "")}" data-exception-handling="${decision}" data-exception-target="${toFactory ? "factory" : "customer_service"}" data-exception-factory-progress="${escapeHtml(ticket.factory_progress || "")}" ${exceptionDateAttributes(ticket)} data-exception-search="${escapeHtml(searchable)}">
      <div class="card-head">
        <div><h3>${escapeHtml(ticket.ticket_type)}${ticket.priority === "紧急" ? '<span class="urgent-label">紧急</span>' : ""}</h3><p class="hint">${escapeHtml(order.customer_name || "未知客户")} · ${escapeHtml(order.phone || "")} · ${escapeHtml(barcode)}</p></div>
        <span class="ticket-status ${exceptionStatusClass(ticket.status)}">${escapeHtml(toFactory ? factoryWorkStageLabel(ticket) : ticket.status)}</span>
      </div>
      <p class="exception-ticket-description">${escapeHtml(ticket.description || "未填写问题说明")}</p>
      ${toFactory ? `<p class="hint">后台发给工厂 · 工厂回复后由后台确认结案</p>${renderFactoryWorkReply(ticket)}` : ""}
      <p class="exception-handling-line">处理结论 <strong class="handling-decision ${decision}">${exceptionHandlingLabel(decision)}</strong></p>
      <div class="exception-ticket-meta"><span>订单 ${escapeHtml(order.order_no || "—")}</span><span>${escapeHtml(item.spec || item.product_name || "物品待核对")}</span><span>${escapeHtml(ticket.source || "后台")}</span><span>${escapeHtml(formatDateTime(ticket.created_at, true))}</span><span>负责人 ${escapeHtml(assigneeName)}</span>${ticket.order_id || order.id ? `<button class="ghost local-order-link" type="button" data-detail="${escapeHtml(ticket.order_id || order.id)}">关联订单</button>` : ""}</div>
      ${evidenceUrls.length ? `<div class="exception-evidence-grid">${evidenceUrls.map((url, index) => {
        const singleImageKey = `${evidenceKey}-${index}`;
        imagePreviewMap.set(singleImageKey, [url]);
        return `<button type="button" data-exception-evidence-single="${escapeHtml(singleImageKey)}" data-exception-evidence-all="${escapeHtml(evidenceKey)}" aria-label="查看异常照片 ${index + 1}" title="单击查看此图，双击查看全部照片"><img src="${escapeHtml(url)}" alt="异常证据 ${index + 1}" loading="lazy" decoding="async" /></button>`;
      }).join("")}</div>` : evidencePaths.length ? "" : '<p class="hint">暂无异常照片</p>'}
      ${evidencePaths.length && !evidenceUrls.length ? `<button type="button" class="ghost" data-load-exception-evidence="${escapeHtml(ticket.id)}" ${ticket.evidenceLoading ? "disabled" : ""}>${ticket.evidenceLoading ? "正在加载照片…" : `加载异常照片（${evidencePaths.length} 张）`}</button>${ticket.evidenceLoadError ? `<p class="warn">${escapeHtml(ticket.evidenceLoadError)}</p>` : ""}` : ""}
      ${ticket.proposed_solution ? `<p><strong>建议方案：</strong>${escapeHtml(ticket.proposed_solution)}</p>` : ""}
      ${ticket.customer_reply ? `<p><strong>客户回复：</strong>${escapeHtml(ticket.customer_reply)}</p>` : ""}
      ${ticket.resolution ? `<p><strong>处理结果：</strong>${escapeHtml(ticket.resolution)}</p>` : ""}
      <div class="actions exception-ticket-actions">
        ${canStart ? `<button type="button" data-exception-status="${ticketId}" data-status="处理中" ${ticket.status === "处理中" && ticket.assignee_id ? "disabled" : ""}>开始处理</button>` : ""}
        ${toFactory ? "" : `<button class="ghost" type="button" data-copy-exception-message="${ticketId}">复制沟通</button>`}
        ${evidencePaths.length ? `<button class="ghost" type="button" data-copy-ticket-photos>复制本条图片（${evidencePaths.length}张）</button>${exceptionPhotoResultHtml}` : ""}
        ${canConclude ? `<button class="${canStart ? "ghost" : ""}" type="button" data-exception-status="${ticketId}" data-status="已解决">处理完成 / 选择结论</button>` : ""}
        ${toFactory && !resolved && !canConclude ? '<span class="hint">等待工厂回复</span>' : ""}
        ${moreActions.length ? `<details class="local-ticket-more"><summary>更多操作</summary>${moreActions.join("")}</details>` : ""}
        ${toFactory ? "" : '<p class="hint hidden" data-exception-copy-status role="status"></p>'}
      </div>
    </article>`;
}

async function loadExceptionTicketEvidence(ticketId) {
  const ticket = currentExceptionTickets.find((row) => row.id === ticketId);
  if (!ticket || ticket.evidenceLoaded || ticket.evidenceLoading) return;
  const paths = exceptionEvidencePaths(ticket);
  if (!paths.length) return;
  ticket.evidenceLoading = true;
  const card = document.querySelector(`[data-exception-ticket="${ticketId}"]`);
  if (card) card.outerHTML = renderExceptionTicketCard(ticket);
  try {
    const { data, error } = await sb.storage.from("exception-evidence").createSignedUrls(paths, 60 * 60);
    if (error) throw error;
    ticket.evidenceUrls = (data || []).map((entry) => entry.signedUrl).filter(Boolean);
    ticket.evidenceExpiresAt = Date.now() + 55 * 60 * 1000;
    if (!ticket.evidenceUrls.length) throw new Error("没有获取到照片链接");
    ticket.evidenceLoaded = true;
    ticket.evidenceLoadError = "";
  } catch (error) {
    ticket.evidenceLoadError = `照片加载失败：${error.message || error}`;
  } finally {
    ticket.evidenceLoading = false;
    const refreshedCard = document.querySelector(`[data-exception-ticket="${ticketId}"]`);
    if (refreshedCard) {
      refreshedCard.outerHTML = renderExceptionTicketCard(ticket);
      applyExceptionSearch();
    }
  }
}

const exceptionPhotoDownloads = new WeakMap();

const exceptionPhotoScope = "[data-exception-ticket], [data-exception-customer-group]";

function visibleExceptionPhotoTickets(group) {
  const ticketId = group.dataset?.exceptionTicket;
  if (ticketId !== undefined) {
    return currentExceptionTickets.filter((ticket) => ticket.id === ticketId);
  }
  const tickets = new Map(currentExceptionTickets.map((ticket) => [ticket.id, ticket]));
  return Array.from(group.querySelectorAll("[data-exception-ticket]:not(.hidden)"),
    (card) => tickets.get(card.dataset.exceptionTicket)).filter(Boolean);
}

function uniqueExceptionPhotoPaths(tickets) {
  return [...new Set(tickets.flatMap(exceptionEvidencePaths).filter(Boolean))];
}

async function exceptionPhotoSheetUrls(client, tickets, paths) {
  const urls = new Map();
  for (const ticket of tickets) {
    const ticketPaths = exceptionEvidencePaths(ticket);
    if (ticket.evidenceExpiresAt > Date.now() && ticket.evidenceUrls?.length === ticketPaths.length) {
      ticketPaths.forEach((path, index) => urls.set(path, ticket.evidenceUrls[index]));
    }
  }
  const missing = paths.filter((path) => !urls.get(path));
  if (missing.length) {
    const { data, error } = await client.storage.from("exception-evidence").createSignedUrls(missing, 60 * 60);
    if (error) throw new Error("照片链接读取失败，请重试。");
    for (const entry of data || []) if (entry.signedUrl) urls.set(entry.path, entry.signedUrl);
  }
  if (paths.some((path) => !urls.get(path))) throw new Error("有照片无法读取，请重试。");
  return paths.map((path) => urls.get(path));
}

async function exceptionPhotoBitmap(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error("有照片下载失败，请重试。");
  const blob = await response.blob();
  if (typeof createImageBitmap === "function") return createImageBitmap(blob);
  const objectUrl = URL.createObjectURL(blob);
  try {
    return await new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = objectUrl;
    });
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

async function createExceptionPhotoSheet(urls, isCurrent) {
  const columns = Math.min(4, Math.ceil(Math.sqrt(urls.length)));
  const rows = Math.ceil(urls.length / columns);
  const cell = Math.max(1, Math.min(960, Math.floor(3600 / Math.max(rows, columns))));
  const gap = Math.floor(cell / 60);
  const canvas = document.createElement("canvas");
  canvas.width = columns * cell;
  canvas.height = rows * cell;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("无法生成合图，请重试。");
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  let next = 0;
  let failure;
  async function drawPhotos() {
    while (!failure && next < urls.length && isCurrent()) {
      const index = next++;
      try {
        const image = await exceptionPhotoBitmap(urls[index]);
        try {
          if (!isCurrent()) return;
          const scale = Math.min(1, (cell - 2 * gap) / image.width, (cell - 2 * gap) / image.height);
          const width = image.width * scale;
          const height = image.height * scale;
          const x = (index % columns) * cell + (cell - width) / 2;
          const y = Math.floor(index / columns) * cell + (cell - height) / 2;
          context.drawImage(image, x, y, width, height);
        } finally {
          image.close?.();
        }
      } catch (error) {
        failure ??= error;
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(2, urls.length) }, drawPhotos));
  if (failure) throw failure;
  if (!isCurrent()) throw new Error("当前工单已变化，请重新复制。");
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob || !isCurrent()) throw new Error("无法生成合图，请重试。");
  return blob;
}

async function copyExceptionGroupPhotos(button) {
  if (APP_MODE !== "admin" || currentProfile?.role !== "admin" || button.disabled) return;
  const group = button.closest(exceptionPhotoScope);
  const result = group?.querySelector("[data-exception-photo-result]");
  if (!result || !sb || !currentUser) return;
  const client = sb;
  const userId = currentUser.id;
  const tickets = visibleExceptionPhotoTickets(group);
  const paths = uniqueExceptionPhotoPaths(tickets);
  if (!paths.length) return;
  const signature = JSON.stringify(paths);
  const isCurrent = () => sb === client && currentUser?.id === userId && group.isConnected &&
    !group.closest(".hidden") && JSON.stringify(uniqueExceptionPhotoPaths(visibleExceptionPhotoTickets(group))) === signature;
  const status = result.querySelector('[role="status"]');
  const download = result.querySelector("[data-download-exception-photos]");
  exceptionPhotoDownloads.delete(group);
  download.classList.add("hidden");
  result.classList.remove("hidden");
  button.disabled = true;
  status.textContent = `正在合并 ${paths.length} 张图片…`;
  const png = Promise.resolve().then(async () =>
    createExceptionPhotoSheet(await exceptionPhotoSheetUrls(client, tickets, paths), isCurrent));
  try {
    if (typeof ClipboardItem !== "function" || !navigator.clipboard?.write) throw new Error("无法访问剪贴板");
    // Start the clipboard write within the click, before awaiting any photo requests.
    await navigator.clipboard.write([new ClipboardItem({ "image/png": png })]);
    if (isCurrent()) status.textContent = `已复制 ${paths.length} 张图片的合图，粘贴即可发送。`;
  } catch {
    try {
      const blob = await png;
      if (!isCurrent()) return;
      exceptionPhotoDownloads.set(group, { blob, isCurrent });
      status.textContent = `已合并 ${paths.length} 张图片，可下载后发送。`;
      download.classList.remove("hidden");
    } catch {
      if (isCurrent()) status.textContent = "有照片读取失败，请重试。";
    }
  } finally {
    button.disabled = false;
    if (!isCurrent()) result.classList.add("hidden");
  }
}

function downloadExceptionGroupPhotos(button) {
  const result = exceptionPhotoDownloads.get(button.closest(exceptionPhotoScope));
  if (!result?.isCurrent()) return;
  const link = document.createElement("a");
  const url = URL.createObjectURL(result.blob);
  link.href = url;
  link.download = "异常工单照片.png";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function bindTicketPhotoPicker(inputId, selectionId) {
  const input = $(inputId);
  const selection = $(selectionId);
  const state = { files: [], selection };
  ticketPhotoSelections.set(input, state);
  const appendFiles = (event) => {
    const picker = event?.target || input;
    const picked = [...(picker.files || [])];
    picker.value = "";
    if (!picked.length || input.disabled) return;
    const available = TICKET_PHOTO_LIMIT - state.files.length;
    const accepted = picked.slice(0, available);
    const problem = ticketPhotoProblem(accepted);
    if (!problem) {
      state.files.push(...accepted);
      accepted.forEach(prepareSelectedPhoto);
    }
    renderTicketPhotoSelection(input, problem || (accepted.length < picked.length ? "最多保留 " + TICKET_PHOTO_LIMIT + " 张，超出的照片未加入。" : ""));
  };
  input.addEventListener("change", appendFiles);
  if (inputId === "exceptionTicketFiles" && $("reportCameraFile")?.addEventListener) {
    $("reportCameraFile").addEventListener("change", appendFiles);
    $("reportCamera").onclick = () => { if (!input.disabled) $("reportCameraFile").click(); };
  }
  selection.addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove-ticket-photo]");
    if (!button || input.disabled) return;
    state.files.splice(Number(button.dataset.removeTicketPhoto), 1);
    renderTicketPhotoSelection(input);
    input.focus();
  });
  renderTicketPhotoSelection(input);
}

function renderTicketPhotoSelection(input, message = "") {
  const { files, selection } = ticketPhotoSelections.get(input);
  selection.querySelector("[data-ticket-photo-count]").textContent = message
    ? "已选 " + files.length + " / " + TICKET_PHOTO_LIMIT + " 张。" + message
    : "已选 " + files.length + " / " + TICKET_PHOTO_LIMIT + " 张";
  selection.querySelector("ul").innerHTML = files.map((file, index) =>
    `<li><span title="${escapeHtml(file.name)}">第 ${index + 1} 张 · ${escapeHtml(file.name)}</span><button class="ghost small" type="button" data-remove-ticket-photo="${index}" aria-label="移除第 ${index + 1} 张照片" ${input.disabled ? "disabled" : ""}>移除</button></li>`,
  ).join("");
}

function resetTicketPhotos(inputId) {
  const input = $(inputId);
  if (!input) return;
  input.value = "";
  const state = ticketPhotoSelections.get(input);
  if (!state) return;
  state.files.length = 0;
  renderTicketPhotoSelection(input);
}

function selectedTicketPhotos(inputId) {
  const input = $(inputId);
  return [...(ticketPhotoSelections.get(input)?.files || input?.files || [])];
}

function setTicketPhotoPickerBusy(inputId, busy) {
  const input = $(inputId);
  if (!input) return;
  input.disabled = busy;
  const state = ticketPhotoSelections.get(input);
  state?.selection.querySelectorAll("[data-remove-ticket-photo]").forEach((button) => { button.disabled = busy; });
}

const REPORT_PRESETS = [
  ["LOGO脱落风险","材质风险","LOGO或印花","risk"],
  ["涂层脱落风险","材质风险","涂层","risk"],
  ["填充物结坨","材质风险","填充物已有结坨或分布不均","filling"],
  ["污渍尽量清洗","清洗效果","污渍","stain"],
  ["原有破损","原有破损","物品已有破损","damage"],
  ["压胶脱落风险","材质风险","压胶部位","risk"],
  ["跑绒掉绒","材质风险","已有跑绒或掉绒现象","filling"],
  ["老化开裂","材质风险","材质已有老化迹象，我们会轻柔清洗，但老化部位遇水后仍可能开裂或脱皮。"],
  ["LOGO已脱落","原有破损","LOGO或印花","existing"],
  ["涂层已脱落","原有破损","涂层","existing"],
  ["压胶已开胶","原有破损","压胶部位","existing"],
  ["磨损起球","原有破损","面料已有磨损或起球，我们会尽量减少摩擦，但磨损的纤维很难通过清洗恢复原状。"],
  ["划痕勾丝","原有破损","已有划痕或勾丝","damage"],
  ["配饰脱落风险","材质风险","配饰","risk"],
  ["配饰已脱落","原有破损","配饰","existing"],
  ["霉斑","清洗效果","霉斑","stain"],
  ["染色","清洗效果","染色","stain"],
  ["发黄","清洗效果","发黄","stain"],
  ["异味","清洗效果","异味","stain"],
  ["受潮","受潮","物品收到时已受潮，我们会仔细检查，部分原有痕迹可能要等干燥后才能看清。"],
  ["其他","其他异常",""],
];
const REPORT_POSITIONS = ["前胸","背部","内里","袖口","领口","拉链","口袋","帽子","下摆","全身"];
const REPORT_SUGGESTIONS = ["正常清洗需告知","建议退洗","需要补差","其他"];

function reportCareText(kind, parts) {
  const list = parts.join("、");
  if (kind === "risk") {
    if (list === "LOGO或印花") return "LOGO或印花会进行保护性清洗，但因工艺及磨损程度不同，仍无法完全避免脱落风险。";
    if (list === "压胶部位") return "压胶部位会尽量减少揉搓，但胶层遇水后仍可能松动、开胶。";
    if (list === "配饰") return "清洗时会注意保护配饰，但受固定方式和牢固程度影响，仍有松动或脱落的可能。";
    return "我们会尽量减少" + list + "受到的摩擦，但因工艺和磨损程度不同，清洗时仍可能脱落。";
  }
  if (kind === "existing") return list + "。我们会尽量减少这些部位的摩擦，但受损处遇水后仍可能进一步松脱。";
  if (kind === "stain") {
    if (list === "污渍") return "我们会针对性处理污渍。为避免损伤面料，已渗入纤维的污渍可能无法完全去除。";
    if (list === "霉斑") return "我们会针对霉斑进行处理，但霉斑可能已渗入纤维，洗后仍可能留有痕迹。";
    if (list === "染色") return "我们会根据面料尝试淡化染色，过度去色容易影响原色，洗后可能仍有色差。";
    if (list === "发黄") return "我们会针对发黄部位做处理，若纤维已氧化，洗后可能无法完全恢复原色。";
    if (list === "异味") return "我们会尽量去除异味，但如果气味已渗入纤维或填充物，洗后仍可能有残留。";
    return "我们会针对" + list + "分别处理。为保护面料和原色，会控制清洗强度，洗后可能仍有残留。";
  }
  if (kind === "filling" && list === "已有跑绒或掉绒现象") return "衣物已有跑绒或掉绒现象，我们会尽量减少揉搓，但填充物仍可能从原有缝隙钻出。";
  if (kind === "filling") return list + "，清洗后可能加重。我们会尽量做好洗后的蓬松整理。";
  return list + "。我们会轻柔清洗，尽量减少摩擦，但原有损伤在遇水后仍可能加重。";
}

function buildFactoryDescription(selected, positions, extra) {
  const groups = new Map();
  for (const [label,,phrase,kind] of selected) {
    if (!phrase) continue;
    const key = kind || label;
    if (!groups.has(key)) groups.set(key,[]);
    groups.get(key).push(kind === "existing" ? label : phrase);
  }
  const clauses = Array.from(groups, ([key, parts]) =>
    REPORT_PRESETS.some(p=>p[3] === key) ? reportCareText(key, parts) : parts[0]);
  if (extra) clauses.push(extra);
  if (!clauses.length) return "";
  return [positions.length ? "异常位置：" + positions.join("、") : "",
    ...clauses.map((s,i) => String.fromCodePoint(0x2460+i) + " " + s)].filter(Boolean).join("\n");
}

// Convert only complete, numbered phrases from the previous quick-report form at copy time.
function previousReportText(desc) {
  const singles = new Map([
    ["材质已有老化迹象，清洗后可能开裂、脱皮或加重。","老化开裂"],
    ["已有磨损或起球，清洗无法恢复原状。","磨损起球"],
    ["收到时物品已受潮，部分污渍及原有问题可能难以准确判断。","受潮"]
  ]);
  const effects = new Map([
    ["填充物已有结坨或分布不均","填充物结坨"],["已有跑绒或掉绒现象","跑绒掉绒"],
    ["物品已有破损","原有破损"],["已有划痕或勾丝","划痕勾丝"]
  ]);
  return desc.split("\n").map(line=>{
    const match = line.match(/^([①-⑳] )(.+)$/);
    if (!match) return line;
    const [,number,body] = match;
    const preset = label => REPORT_PRESETS.find(p=>p[0]===label);
    if (singles.has(body)) return number + preset(singles.get(body))[2];
    const risk = body.match(/^(.+)在清洗过程中可能脱落。$/);
    const stain = body.match(/^物品存在(.+)，会在保护面料的前提下尽量处理，无法保证完全去除。$/);
    if (risk || stain) {
      const kind = risk ? "risk" : "stain";
      const parts = (risk || stain)[1].split("、");
      return parts.every(part=>REPORT_PRESETS.some(p=>p[3]===kind && p[2]===part))
        ? number + reportCareText(kind,parts) : line;
    }
    const suffix = "，清洗后可能加重。";
    if (!body.endsWith(suffix)) return line;
    const selected = body.slice(0,-suffix.length).split(/[，、]/).map(part=>
      effects.has(part) ? preset(effects.get(part)) : REPORT_PRESETS.find(p=>p[3]==="existing" && p[0]===part));
    if (!selected.every(Boolean)) return line;
    return number + buildFactoryDescription(selected, [], "").replace(/^[①-⑳] /gm,"").replace(/\n/g,"");
  }).join("\n");
}
function factoryQuickForm() {
  const options = REPORT_PRESETS.map(([label],i) =>
    `<button class="ghost" type="button" aria-pressed="false" data-risk="${i}">${label}</button>`);
  return `<div id="quickRisks"><strong>常用异常 · 可多选</strong>
    <div class="risk-grid">${options.slice(0,8).join("")}</div>
    <details><summary>更多异常 · 含已有脱落</summary><div class="risk-grid">${options.slice(8).join("")}</div></details>
    <details><summary>异常位置 <small id="riskPositionText">选填</small></summary>
    <div class="risk-grid positions">${REPORT_POSITIONS.map(name => `<button type="button" class="ghost" data-position="${name}" aria-pressed="false">${name}</button>`).join("")}</div></details>
    <p id="riskPreview" aria-live="polite" hidden></p></div>`;
}

function factoryReportState() {
  const root = $("quickRisks");
  const selected = Array.from(root.querySelectorAll('[data-risk][aria-pressed="true"]'), b=>REPORT_PRESETS[b.dataset.risk]);
  const positions = Array.from(root.querySelectorAll('[data-position][aria-pressed="true"]'), b=>b.dataset.position);
  return {selected,positions};
}

function initFactoryReport() {
  const root = $("quickRisks");
  const type = $("exceptionTicketType"), notes = $("exceptionTicketDescription");
  const suggestion = $("reportSuggestion"), solution = $("exceptionTicketSolution");
  const update = () => {
    const {selected,positions} = factoryReportState();
    if (!type.dataset.manual) type.value = selected[0]?.[1] || "其他异常";
    $("riskPositionText").textContent = positions.join("、") || "选填";
    const preview = $("riskPreview");
    preview.textContent = buildFactoryDescription(selected,positions,"");
    preview.hidden = !preview.textContent;
  };
  type.onchange = () => { type.dataset.manual = "yes"; };
  root.onclick = event => {
    const button = event.target.closest("button");
    if (!button || exceptionTicketBusy) return;
    const active = button.getAttribute("aria-pressed") !== "true";
    const preset = REPORT_PRESETS[button.dataset.risk];
    if (active && preset?.[3]) {
      for (const other of root.querySelectorAll("[data-risk]")) {
        if (REPORT_PRESETS[other.dataset.risk][2] === preset[2]) other.setAttribute("aria-pressed","false");
      }
    }
    if (active && button.dataset.position) {
      for (const other of root.querySelectorAll("[data-position]")) {
        if ([button.dataset.position,other.dataset.position].includes("全身")) other.setAttribute("aria-pressed","false");
      }
    }
    button.setAttribute("aria-pressed",String(active));
    update();
    if (active && preset?.[0] === "其他") notes.focus();
  };
  suggestion.onchange = () => {
    solution.hidden = suggestion.value !== "其他";
    if (!solution.hidden) solution.focus();
  };
  delete type.dataset.manual;
  root.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed","false"));
  root.querySelectorAll("details").forEach(d=>d.open=false);
  suggestion.value = "";
  solution.hidden = true;
  update();
}

function factoryCustomerText(ticket) {
  const desc = previousReportText(String(ticket.description || "").trim());
  const rawName = String(relationOne(ticket.orders).customer_name || "").trim();
  const name = /^[+\d\s*-]+$/.test(rawName) ? "" : rawName.replace(/同学$/, "").trim();
  const intro = name + "同学您好，您的物品在清洗前检查时发现以下情况：";
  const evidence = exceptionEvidencePaths(ticket).length ? "以上情况已拍照留存，" : "";
  const question = ticket.proposed_solution === "建议退洗" ? "为避免进一步损伤，我们建议退洗，麻烦确认是否同意原样退回，谢谢您的理解！"
    : ticket.proposed_solution === "需要补差" ? "我们会先和您核对差价，麻烦确认补差后是否继续清洗，谢谢您的理解！"
    : "麻烦确认一下是否同意清洗，谢谢您的理解！";
  return [intro,desc || ticket.ticket_type,evidence+question].join("\n\n");
}

function editCustomerText(button) {
  const ticket = currentExceptionTickets.find(t => t.id === button.dataset.editCustomerText);
  if (!ticket) return;
  const dialog = document.createElement("dialog");
  dialog.className = "exception-ticket-dialog";
  dialog.innerHTML = '<div class="exception-ticket-form"><h2>编辑沟通内容</h2><textarea class="input" rows="10" aria-label="沟通内容"></textarea><div class="actions"><button type="button">复制</button><button class="ghost" type="button">关闭</button></div><span role="status"></span></div>';
  const area = dialog.querySelector("textarea");
  area.value = factoryCustomerText(ticket);
  const [copy,close] = dialog.querySelectorAll("button");
  copy.onclick = async () => {
    if (!area.value.trim()) return;
    try { await copyText(area.value); dialog.close(); }
    catch { area.select(); dialog.querySelector("span").textContent = "请手动复制选中的文字"; }
  };
  close.onclick = () => dialog.close();
  dialog.onclose = () => dialog.remove();
  document.body.append(dialog);
  dialog.showModal();
}

function ensureExceptionTicketDialog() {
  if ($("exceptionTicketDialog")) return $("exceptionTicketDialog");
  document.body.insertAdjacentHTML("beforeend", `
    <dialog id="exceptionTicketDialog" class="exception-ticket-dialog">
      <form method="dialog" class="exception-ticket-form" onsubmit="return false">
        <div class="dialog-heading"><div><p class="eyebrow">绑定到单个水洗标</p><h2 id="exceptionTicketTitle">上报异常工单</h2></div><button class="ghost small-btn" type="button" data-close-exception-ticket>关闭</button></div>
        <p id="exceptionTicketRouteHint" class="hint"></p>
        <input id="exceptionTicketItemId" type="hidden" />
        <label id="exceptionTicketItemChoice" class="field-group hidden"><span>选择异常物品</span><select id="exceptionTicketItemSelect" class="input"></select></label>
        <label class="field-group"><span>水洗标</span><input id="exceptionTicketBarcode" class="input" placeholder="扫码或输入水洗标" autocomplete="off" /></label>
        <div class="exception-form-grid">
          <label class="field-group"><span>异常类型</span><select id="exceptionTicketType" class="input">${EXCEPTION_TICKET_TYPES.map((type) => `<option value="${escapeHtml(type)}">${escapeHtml(type)}</option>`).join("")}</select></label>
          <label class="field-group"><span>优先级</span><select id="exceptionTicketPriority" class="input"><option value="普通">普通</option><option value="紧急">紧急</option></select></label>
        </div>
        <label id="exceptionTicketRetryDateField" class="field-group hidden"><span>补取日期</span><input id="exceptionTicketRetryDate" class="input" type="date" /><small>选中的水洗标会单独进入补取路线，订单内其他物品不受影响。</small></label>
        ${APP_MODE === "factory" ? factoryQuickForm() : ""}
        <label class="field-group"><span>${APP_MODE === "factory" ? "补充说明（选填）" : "问题说明"}</span><textarea id="exceptionTicketDescription" class="input" rows="3" maxlength="4000" placeholder="说明需要核查或处理的问题"></textarea></label>
        ${APP_MODE === "factory" ? `<label class="field-group"><span>处理建议</span>
          <select class="input" id="reportSuggestion"><option value="">请客服核对</option>${REPORT_SUGGESTIONS.map(s=>`<option>${s}</option>`).join("")}</select>
          <input class="input" id="exceptionTicketSolution" maxlength="1000" hidden placeholder="填写其他建议"></label>` : `<label class="field-group"><span>建议处理方案</span><input id="exceptionTicketSolution" class="input" maxlength="1000" placeholder="例如：核查少件原因 / 返洗后反馈结果" /></label>`}
        ${APP_MODE === "factory" ? '<button class="ghost" type="button" id="reportCamera">＋ 拍照</button><input id="reportCameraFile" type="file" accept="image/*" capture="environment" hidden>' : ""}
        <label class="field-group"><span>拍照或选择异常照片</span><input id="exceptionTicketFiles" class="input" type="file" accept="image/*" multiple aria-describedby="exceptionTicketPhotoHint" /></label>
        <p id="exceptionTicketPhotoHint" class="hint">可以逐张拍照追加，或从相册多选。原图每张最多 100MB。</p>
        <div id="exceptionTicketPhotoSelection" class="ticket-photo-selection"><p class="hint" data-ticket-photo-count role="status"></p><ul></ul></div>
        <p id="exceptionTicketMessage" class="hint" role="status" aria-live="polite"></p>
        <div class="actions"><button type="button" data-submit-exception-ticket>提交工单</button><button class="ghost" type="button" data-close-exception-ticket>取消</button></div>
      </form>
    </dialog>`);
  if (APP_MODE === "factory") {
    const files = $("exceptionTicketFiles");
    const controls = document.createElement("div");
    controls.className = "risk-grid";
    const album = document.createElement("button");
    album.type = "button";
    album.className = "ghost";
    album.textContent = "＋ 从相册选择";
    album.onclick = () => files.click();
    $("reportCamera").before(controls);
    controls.append($("reportCamera"),album);
    files.closest("label").hidden = true;
    $("exceptionTicketDescription").placeholder = "还有其他情况可在这里补充";
    $("exceptionTicketRouteHint").hidden = true;
  }
  bindTicketPhotoPicker("exceptionTicketFiles", "exceptionTicketPhotoSelection");
  $("exceptionTicketDialog").addEventListener("close", () => {
    if (!$("exceptionTicketDialog").open) resetTicketPhotos("exceptionTicketFiles");
  });
  $("exceptionTicketDialog").addEventListener("cancel", (event) => { if (exceptionTicketBusy) event.preventDefault(); });
  on("exceptionTicketItemSelect", "input", syncExceptionTicketItemSelection);
  on("exceptionTicketItemSelect", "change", syncExceptionTicketItemSelection);
  return $("exceptionTicketDialog");
}

function openExceptionTicketDialog(item = null, context = null) {
  if (exceptionTicketBusy) return;
  if (context?.type === "admin-to-factory" && (APP_MODE !== "admin" || currentProfile?.role !== "admin")) return;
  if (!exceptionTicketSchemaAvailable) return alert(exceptionTicketMigrationMessage());
  const dialog = ensureExceptionTicketDialog();
  const items = (context?.items?.length ? context.items : item ? [item] : []).filter(Boolean);
  const requireSelection = context?.type === "factory-order-search" && items.length > 1;
  const selectedItem = requireSelection ? null : item || items[0] || null;
  exceptionTicketContext = context ? { ...context, items } : null;
  if (context?.type === "admin-to-factory") exceptionTicketContext.requestId = crypto.randomUUID();
  $("exceptionTicketTitle").textContent = context?.type === "admin-to-factory" ? "发给工厂处理" : "上报异常工单";
  $("exceptionTicketRouteHint").textContent = context?.type === "admin-to-factory" ? "工厂可查看问题和照片，填写处理结果后由后台确认结案。" : "提交后由客服核对、沟通和处理。";
  $("exceptionTicketItemId").value = selectedItem?.id || "";
  $("exceptionTicketBarcode").value = displayWashLabelBarcode(selectedItem?.barcode);
  $("exceptionTicketBarcode").readOnly = requireSelection || Boolean(selectedItem?.barcode);
  const itemChoice = $("exceptionTicketItemChoice");
  const itemSelect = $("exceptionTicketItemSelect");
  if (itemChoice && itemSelect) {
    itemChoice.classList.toggle("hidden", items.length <= 1);
    const prompt = requireSelection ? '<option value="" disabled>请选择要上报的水洗标</option>' : "";
    itemSelect.innerHTML = prompt + items.map((row) => `<option value="${escapeHtml(row.id || "")}">${escapeHtml(`${displayWashLabelBarcode(row.barcode, "无条码")}｜${row.spec || row.product_name || "物品未填写"}`)}</option>`).join("");
    itemSelect.value = selectedItem?.id || "";
  }
  $("exceptionTicketType").value = "原有破损";
  if (context?.type === "courier-pickup") $("exceptionTicketType").value = "漏取/补取";
  if (context?.type === "courier-return") $("exceptionTicketType").value = "配送异常";
  $("exceptionTicketRetryDateField")?.classList.toggle("hidden", context?.type !== "courier-pickup");
  if ($("exceptionTicketRetryDate")) $("exceptionTicketRetryDate").value = todayDate();
  $("exceptionTicketPriority").value = "普通";
  $("exceptionTicketDescription").value = "";
  $("exceptionTicketSolution").value = "";
  if (APP_MODE === "factory" && $("quickRisks")?.querySelectorAll) initFactoryReport();
  resetTicketPhotos("exceptionTicketFiles");
  setMessage("exceptionTicketMessage", requireSelection ? "这个订单有多件物品，请先选中本次异常对应的水洗标。"
    : selectedItem?.barcode ? `水洗标 ${displayWashLabelBarcode(selectedItem.barcode)}` : "输入水洗标后提交", "hint");
  dialog.showModal();
  dialog.scrollTop = 0;
  requestAnimationFrame(() => (requireSelection ? itemSelect : selectedItem?.barcode ? (APP_MODE === "factory" ? $("quickRisks")?.querySelector("button") : $("exceptionTicketDescription")) : $("exceptionTicketBarcode"))?.focus({preventScroll:true}));
}

function syncExceptionTicketItemSelection(event) {
  if (!event.target.matches("#exceptionTicketItemSelect")) return;
  const selected = exceptionTicketContext?.items?.find((item) => item.id === event.target.value);
  if ($("exceptionTicketItemId")) $("exceptionTicketItemId").value = selected?.id || "";
  if ($("exceptionTicketBarcode")) $("exceptionTicketBarcode").value = displayWashLabelBarcode(selected?.barcode);
  if (selected) setMessage("exceptionTicketMessage", `本次上报：${displayWashLabelBarcode(selected.barcode, "无条码")} · ${washItemShortName(selected)}`);
}

function openCourierPickupException(taskId) {
  const retryTask = courierRetryTaskRows.find((row) => row.id === taskId);
  const task = retryTask || courierPickupTaskRows.find((row) => row.id === taskId);
  const retryItem = retryTask ? relationOne(retryTask.order_items) : null;
  const order = retryTask ? relationOne(retryItem?.orders) : task?.orders || {};
  const items = retryItem ? [retryItem] : sortedOrderItems(order).filter((row) => PICKUP_OPEN_STATUSES.has(text(row.item_status)));
  if (!task || !items.length) return alert("这单还没有水洗标，暂时无法上报异常工单");
  openExceptionTicketDialog(items[0], { type: "courier-pickup", taskId, orderId: order.id, items, isRetry: Boolean(retryTask) });
}

function openCourierReturnException(taskId, itemId, orderId) {
  const record = courierReturnOrderGroups.flatMap((group) => group.records).find(({ task }) => task.id === taskId);
  const item = record?.item || { id: itemId, order_id: orderId };
  if (!item?.id) return alert("没有找到对应的水洗标");
  openExceptionTicketDialog(item, { type: "courier-return", taskId, orderId, items: [item] });
}

function safeEvidenceFileName(name) {
  return text(name).replace(/[^a-zA-Z0-9._-]+/g, "-").slice(-80) || "photo.jpg";
}

async function scheduleRetryPickup({ itemId, orderId, pickupDate, reason, parentTaskId = null, exceptionTicketId = null }) {
  if (!retryPickupSchemaAvailable) throw new Error(retryPickupMigrationMessage());
  const dueDate = /^\d{4}-\d{2}-\d{2}$/.test(text(pickupDate)) ? text(pickupDate) : todayDate();
  const now = new Date().toISOString();
  const { data: existing, error: existingError } = await sb
    .from("pickup_retry_tasks")
    .select("id,attempt_no")
    .eq("item_id", itemId)
    .in("status", [...RETRY_PICKUP_OPEN_STATUSES])
    .limit(1)
    .maybeSingle();
  if (existingError) throw existingError;
  let retryId = existing?.id || "";
  if (existing) {
    const { error } = await sb.from("pickup_retry_tasks").update({
      pickup_date: dueDate,
      status: "待补取",
      reason: text(reason) || "漏取补取",
      parent_pickup_task_id: parentTaskId || null,
      exception_ticket_id: exceptionTicketId || null,
      operator_id: currentProfile?.id || null,
      updated_at: now,
    }).eq("id", existing.id);
    if (error) throw error;
  } else {
    const { data: priorRows, error: priorError } = await sb.from("pickup_retry_tasks").select("attempt_no").eq("item_id", itemId).order("attempt_no", { ascending: false }).limit(1);
    if (priorError) throw priorError;
    const attemptNo = numberValue(priorRows?.[0]?.attempt_no) + 1 || 1;
    const { data, error } = await sb.from("pickup_retry_tasks").insert({
      order_id: orderId,
      item_id: itemId,
      parent_pickup_task_id: parentTaskId || null,
      exception_ticket_id: exceptionTicketId || null,
      pickup_date: dueDate,
      status: "待补取",
      reason: text(reason) || "漏取补取",
      attempt_no: attemptNo,
      operator_id: currentProfile?.id || null,
      updated_at: now,
    }).select("id").single();
    if (error) throw error;
    retryId = data.id;
  }
  const { error: itemError } = await sb.from("order_items").update({ item_status: "待补取", updated_at: now }).eq("id", itemId);
  if (itemError) throw itemError;
  const { data: remainingItems, error: remainingError } = await sb.from("order_items").select("id").eq("order_id", orderId).in("item_status", [...PICKUP_OPEN_STATUSES]);
  if (remainingError) throw remainingError;
  if (parentTaskId && !(remainingItems || []).length) {
    const { error: parentError } = await sb.from("pickup_tasks").update({ status: "已取件", operator_id: currentProfile?.id || null, updated_at: now }).eq("id", parentTaskId);
    if (parentError) throw parentError;
  }
  await insertLog({ orderId, itemId, status: "安排补取", note: `${dueDate}；${text(reason) || "漏取补取"}` });
  return retryId;
}

async function scheduleRetryPickupFromUi(itemId, orderId, ticketId = null) {
  if (!retryPickupSchemaAvailable) return alert(retryPickupMigrationMessage());
  const pickupDate = prompt("补取日期（YYYY-MM-DD）", todayDate());
  if (pickupDate === null) return;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text(pickupDate))) return alert("补取日期格式不正确");
  const reason = prompt("补取原因", "漏取，安排单个水洗标补取");
  if (reason === null) return;
  try {
    await scheduleRetryPickup({ itemId, orderId, pickupDate, reason, exceptionTicketId: ticketId });
    exceptionActionMessage = "已安排单个水洗标补取";
    await Promise.all([loadExceptions(), loadStats(), loadCourierTasks()]);
    if ($("orderDialog")?.open) await showOrderDetail(orderId);
  } catch (error) {
    alert(error?.message || "安排补取失败");
  }
}

async function submitExceptionTicket() {
  if (exceptionTicketBusy) return;
  const toFactory = exceptionTicketContext?.type === "admin-to-factory";
  const submissionClient = sb, submissionUser = currentUser?.id, submissionContext = exceptionTicketContext;
  const isCurrent = () => submissionClient === sb && submissionUser === currentUser?.id && submissionContext === exceptionTicketContext;
  if (toFactory && (!submissionClient || !submissionUser || APP_MODE !== "admin" || currentProfile?.role !== "admin")) return;
  if (!exceptionTicketSchemaAvailable) return alert(exceptionTicketMigrationMessage());
  const itemSelect = $("exceptionTicketItemSelect");
  const candidateItems = submissionContext?.items || [];
  const selected = candidateItems.length > 1
    ? candidateItems.find((item) => item.id === itemSelect?.value)
    : candidateItems[0];
  if (candidateItems.length > 1 && !selected) return setMessage("exceptionTicketMessage", "请先选择本次异常对应的水洗标。", "warn");
  const itemId = selected?.id || text($("exceptionTicketItemId")?.value);
  const barcode = text(selected?.barcode || $("exceptionTicketBarcode")?.value);
  const extra = text($("exceptionTicketDescription")?.value);
  const quick = APP_MODE === "factory" && $("quickRisks")?.querySelectorAll ? factoryReportState() : null;
  const description = quick ? buildFactoryDescription(quick.selected,quick.positions,extra) : extra;
  const suggested = quick ? $("reportSuggestion").value : "";
  const solution = quick && suggested !== "其他" ? suggested : text($("exceptionTicketSolution")?.value);
  if (quick && quick.selected.some(([label])=>label === "其他") && !extra) return setMessage("exceptionTicketMessage","请补充其他异常内容","warn");
  if (suggested === "其他" && !solution) return setMessage("exceptionTicketMessage","请填写其他建议","warn");
  if (description.length > 4000) return setMessage("exceptionTicketMessage","说明过长，请精简后提交","warn");
  if (!barcode) return setMessage("exceptionTicketMessage", "请先输入水洗标", "warn");
  if (!description) return setMessage("exceptionTicketMessage", quick ? "请选择异常或填写补充说明" : "请填写问题说明", "warn");
  const files = selectedTicketPhotos("exceptionTicketFiles");
  const photoProblem = ticketPhotoProblem(files);
  if (photoProblem) return setMessage("exceptionTicketMessage", photoProblem, "warn");
  const ticketType = text($("exceptionTicketType")?.value) || "其他异常";
  exceptionTicketBusy = true;
  if (quick) $("exceptionTicketDialog").querySelector("form").inert = true;
  setTicketPhotoPickerBusy("exceptionTicketFiles", true);
  if (itemSelect) itemSelect.disabled = true;
  document.querySelector("[data-submit-exception-ticket]")?.setAttribute("disabled", "disabled");
  setMessage("exceptionTicketMessage", "正在保存异常工单和照片...", "hint");
  try {
    const reportClient = submissionClient;
    let itemQuery = reportClient.from("order_items").select("id,order_id,barcode,product_name,spec,orders(id,order_no)");
    itemQuery = itemId ? itemQuery.eq("id", itemId) : itemQuery.eq("barcode", barcode);
    const { data: item, error: itemError } = await itemQuery.maybeSingle();
    if (!isCurrent()) return;
    if (itemError) throw itemError;
    if (!item) throw new Error("没有找到这个水洗标");
    if ((selected && (selected.id !== item.id || (selected.barcode && barcode !== text(item.barcode))))
      || (submissionContext?.orderId && submissionContext.orderId !== item.order_id)) {
      throw new Error("所选物品和水洗标已变更，请重新查单后上报。");
    }
    const createsRetry = exceptionTicketContext?.type === "courier-pickup" && ticketType === "漏取/补取";
    if (createsRetry && !retryPickupSchemaAvailable) throw new Error(retryPickupMigrationMessage());
    if (!toFactory) {
      const { data: existingTicket, error: existingError } = await sb
        .from("exception_tickets")
        .select("id")
        .eq("item_id", item.id)
        .eq("ticket_type", ticketType)
        .eq("target_team", "customer_service")
        .in("status", EXCEPTION_OPEN_STATUSES)
        .limit(1)
        .maybeSingle();
      if (existingError) throw existingError;
      if (existingTicket) throw new Error("这个水洗标已有同类型待处理工单，请勿重复上报");
    }
    if (!isCurrent()) return;
    let evidencePaths = [];
    if (files.length) {
      let existing = exceptionTicketUploadedPhotos.get(submissionContext);
      if (!existing || existing.orderId !== item.order_id) {
        existing = { orderId: item.order_id, paths: new Map() };
        if (submissionContext) exceptionTicketUploadedPhotos.set(submissionContext, existing);
      }
      evidencePaths = await uploadEvidencePhotos({
        files, bucket: reportClient.storage.from("exception-evidence"), isCurrent, savedFiles: existing.paths,
        makePath: (file) => `${item.order_id}/${crypto.randomUUID()}-${safeEvidenceFileName(file.name)}`,
        onProgress: (done, total) => setMessage("exceptionTicketMessage", `已上传 ${done}/${total} 张照片…`),
      });
    }
    if (!isCurrent()) return;
    const payload = {
      order_id: item.order_id,
      item_id: item.id,
      barcode: pendingWashLabelPrefix(item.barcode) ? "" : item.barcode,
      ticket_type: ticketType,
      description,
      proposed_solution: solution,
      evidence_paths: evidencePaths,
      priority: text($("exceptionTicketPriority")?.value) === "紧急" ? "紧急" : "普通",
      status: "待客服",
      source: exceptionTicketContext?.type === "courier-pickup"
        ? "配送员端-取件"
        : exceptionTicketContext?.type === "courier-return"
          ? "配送员端-送回"
          : APP_MODE === "factory"
            ? "工厂端"
            : "后台",
      reporter_id: currentProfile?.id || null,
      updated_at: new Date().toISOString(),
    };
    let retryId = "";
    if (createsRetry) {
      retryId = await scheduleRetryPickup({
        itemId: item.id,
        orderId: item.order_id,
        pickupDate: text($("exceptionTicketRetryDate")?.value) || todayDate(),
        reason: description,
        parentTaskId: exceptionTicketContext?.isRetry ? null : exceptionTicketContext?.taskId || null,
      });
    }
    if (!isCurrent()) return;
    setMessage("exceptionTicketMessage", "正在保存异常工单…");
    const { data: createdTicket, error } = toFactory
      ? await submissionClient.rpc("create_factory_exception", { p_ticket_id: submissionContext.requestId, p_item_id: item.id,
        p_ticket_type: ticketType, p_description: description, p_solution: payload.proposed_solution, p_priority: payload.priority, p_evidence_paths: evidencePaths })
      : await reportClient.from("exception_tickets").insert(payload).select("id").single();
    if (error) throw error;
    if (!isCurrent()) return;
    if (toFactory && (createdTicket?.ticket_id !== submissionContext.requestId || createdTicket?.target_team !== "factory")) throw new Error("未确认保存结果，请刷新工单核对。");
    if (retryId) {
      const { error: linkError } = await sb.from("pickup_retry_tasks").update({ exception_ticket_id: createdTicket.id, updated_at: new Date().toISOString() }).eq("id", retryId);
      if (linkError) throw linkError;
    }
    if (!toFactory) await insertLog({ orderId: item.order_id, itemId: item.id, barcode: item.barcode, status: "异常工单待处理", note: `${payload.ticket_type}：${description}` });
    if (!isCurrent()) return;
    $("exceptionTicketDialog")?.close();
    exceptionActionMessage = `${toFactory ? "已发给工厂处理" : "异常工单已提交"}：${item.barcode}`;
    if (APP_MODE === "admin") void Promise.allSettled([loadStats(), loadExceptions()]);
    if (APP_MODE === "courier") void loadCourierTasks().catch(console.warn);
    if (APP_MODE === "factory") {
      if (factoryExceptionLoad?.promise) await factoryExceptionLoad.promise;
      if (submissionClient !== sb || submissionUser !== currentUser?.id) return;
      factoryExceptionSubmission = { id: createdTicket.id, barcode: displayWashLabelBarcode(item.barcode, "无条码") };
      if ($("factoryExceptionSearch")) $("factoryExceptionSearch").value = item.barcode || "";
      if ($("factoryExceptionStatusFilter")) $("factoryExceptionStatusFilter").value = "";
      if ($("factoryExceptionDecisionFilter")) $("factoryExceptionDecisionFilter").value = "";
      if ($("factoryExceptionQueueFilter")) $("factoryExceptionQueueFilter").value = "sent";
      setFactoryExceptionMobileQueue("sent");
      clearExceptionDateFilters("factoryException");
      await openFactoryExceptionDialog();
    }
    if (APP_MODE === "courier") alert(createsRetry ? `已上报异常并生成补取任务：${item.barcode}\n其他正常物品仍可点击“已取到”。` : `异常工单已提交：${item.barcode}\n原任务仍保留，请再按实际结果完成。`);
    exceptionTicketContext = null;
  } catch (error) {
    if (isCurrent()) setMessage("exceptionTicketMessage", ["PGRST202", "42703", "42883"].includes(error?.code) ? "当前业务库尚未启用工厂工单更新，请先完成本次数据库更新。" : error?.message || "异常工单提交失败", "warn");
  } finally {
    exceptionTicketBusy = false;
    if (quick) $("exceptionTicketDialog").querySelector("form").inert = false;
    setTicketPhotoPickerBusy("exceptionTicketFiles", false);
    if (itemSelect) itemSelect.disabled = false;
    document.querySelector("[data-submit-exception-ticket]")?.removeAttribute("disabled");
  }
}

async function persistExceptionTicketUpdate(client, ticket, update) {
  let query = client.from("exception_tickets").update(update).eq("id", ticket.id).eq("status", ticket.status);
  query = ticket.assignee_id ? query.eq("assignee_id", ticket.assignee_id) : query.is("assignee_id", null);
  if (ticket.updated_at) query = query.eq("updated_at", ticket.updated_at);
  return query.select("id").maybeSingle();
}

function showSavedExceptionTicket(ticket, change) {
  exceptionLoadVersion += 1;
  const row = currentExceptionTickets.find((entry) => entry.id === ticket.id);
  if (!row) return;
  const card = $("adminExceptions")?.querySelector?.(`[data-exception-ticket="${CSS.escape(ticket.id)}"]`);
  Object.assign(row, change);
  if (!card) return;
  card.outerHTML = renderExceptionTicketCard(row);
  for (const count of $("exceptionCustomerStats")?.querySelectorAll("[data-exception-status-count]") || []) {
    count.textContent = currentExceptionTickets.filter((entry) => entry.target_team !== "factory"
      && entry.status === count.dataset.exceptionStatusCount).length;
  }
  const notice = $("exceptionActionNotice");
  if (notice) {
    notice.textContent = exceptionActionMessage;
    notice.classList.remove("hidden");
  }
  applyExceptionSearch();
}

async function claimExceptionTicket(ticketId) {
  if (exceptionTicketBusy || !sb || !currentUser || currentProfile?.role !== "admin") return;
  const ticket = currentExceptionTickets.find((row) => row.id === ticketId);
  if (!ticket || ticket.assignee_id || !EXCEPTION_OPEN_STATUSES.includes(ticket.status)) return;
  const client = sb;
  const userId = currentUser.id;
  exceptionTicketBusy = true;
  try {
    const change = { assignee_id: userId, updated_at: new Date().toISOString() };
    const { data, error } = await persistExceptionTicketUpdate(client, ticket, change);
    if (client !== sb || userId !== currentUser?.id) return;
    if (error) return alert(`认领失败：${error.message}`);
    if (!data) {
      alert("工单已被其他人认领或更新，已为你刷新，请核对负责人。");
      await loadExceptions();
      return;
    }
    exceptionActionMessage = "已认领，可在“我的工单”中查看";
    showSavedExceptionTicket(ticket, change);
    void insertLog({ orderId: ticket.order_id, itemId: ticket.item_id, barcode: ticket.barcode, status: "认领异常工单", note: `由${currentProfile?.name || "当前管理员"}认领` })
      .then((result) => { if (result?.error) console.warn(result.error); }).catch(console.warn);
  } catch (error) {
    if (client === sb && userId === currentUser?.id) alert(`未确认认领结果，请刷新后核对。${error.message || ""}`);
  } finally {
    exceptionTicketBusy = false;
  }
}

async function updateExceptionTicketStatus(ticketId, status) {
  if (exceptionTicketBusy || !sb || !currentUser || currentProfile?.role !== "admin" || !EXCEPTION_OPEN_STATUSES.concat(["已解决", "已关闭"]).includes(status)) return;
  const ticket = currentExceptionTickets.find((row) => row.id === ticketId);
  if (!ticket) return;
  if (["已解决", "已关闭"].includes(status)) return openExceptionHandlingDialog(ticketId, status);
  const starting = status === "处理中";
  if (starting && (ticket.target_team === "factory" || !EXCEPTION_OPEN_STATUSES.includes(ticket.status)
    || (ticket.status === "处理中" && ticket.assignee_id))) return;
  const client = sb;
  const userId = currentUser.id;
  const update = { status, updated_at: new Date().toISOString(), assignee_id: ticket.assignee_id || userId };
  if (client !== sb || userId !== currentUser?.id) return;
  exceptionTicketBusy = true;
  try {
    const { data, error } = await persistExceptionTicketUpdate(client, ticket, update);
    if (client !== sb || userId !== currentUser?.id) return;
    if (error) return alert(error.message);
    if (!data) {
      alert("工单已被其他人更新，已为你刷新，请核对状态和负责人后重试。");
      await loadExceptions();
      return;
    }
    exceptionActionMessage = starting && !ticket.assignee_id
      ? "已认领并开始处理，可在“我的工单”中查看"
      : `工单已更新为“${status}”`;
    showSavedExceptionTicket(ticket, update);
    void insertLog({ orderId: ticket.order_id, itemId: ticket.item_id, barcode: ticket.barcode, status: `异常工单${status}`, note: update.resolution || update.customer_reply || ticket.description })
      .then((result) => { if (result?.error) console.warn(result.error); }).catch(console.warn);
  } catch (error) {
    if (client === sb && userId === currentUser?.id) alert(`未确认保存结果，请刷新后核对。${error.message || ""}`);
  } finally {
    exceptionTicketBusy = false;
  }
}

function openExceptionHandlingDialog(ticketId, status = "") {
  if (exceptionTicketBusy || !sb || !currentUser || currentProfile?.role !== "admin") return;
  const ticket = currentExceptionTickets.find((row) => row.id === ticketId);
  const dialog = $("exceptionHandlingDialog");
  if (!ticket || !dialog) return;
  if (ticket.target_team === "factory" && ticket.factory_progress !== "replied") return alert("请先等待工厂回复，再确认结案。");
  exceptionHandlingContext = { client: sb, userId: currentUser.id, ticket: { ...ticket } };
  const order = relationOne(ticket.orders), item = relationOne(ticket.order_items);
  $("exceptionHandlingSummary").textContent = `${order.customer_name || "未知客户"} · ${displayWashLabelBarcode(item.barcode || ticket.barcode)} · ${ticket.ticket_type}${ticket.target_team === "factory" ? `；工厂回复：${ticket.factory_reply || "—"}` : ""}`;
  const decision = exceptionHandlingDecision(ticket);
  $("exceptionHandlingDecision").value = ticket.target_team === "factory" && decision === "pending" ? "other" : decision === "legacy" ? "" : decision;
  $("exceptionHandlingStatus").value = status || ticket.status;
  $("exceptionHandlingReply").value = ticket.customer_reply || "";
  $("exceptionHandlingReason").value = ticket.resolution || (ticket.target_team === "factory" ? ticket.factory_reply || "" : "");
  setMessage("exceptionHandlingMessage", "");
  updateExceptionHandlingDialog();
  if (!dialog.open) {
    dialog.showModal();
    dialog.scrollTop = 0;
  }
}

function updateExceptionHandlingDialog() {
  const decision = $("exceptionHandlingDecision")?.value;
  const status = $("exceptionHandlingStatus");
  if (!status) return;
  if (decision === "pending" && ["已解决", "已关闭"].includes(status.value)) status.value = "待客户";
  else if (decision && decision !== "pending" && ["待客服", "待客户"].includes(status.value)) status.value = "已解决";
  $("exceptionHandlingReasonLabel").textContent = decision === "return_wash" ? "退洗原因（必填）" : decision === "other" ? "处理说明（必填）" : "处理说明（选填）";
  $("exceptionHandlingHelp").textContent = decision === "return_wash"
    ? "保存后同时标记对应物品退洗。尚未取件的直接退单；已取件的由工厂出库后送回。只填写原因，不涉及金额。"
    : decision === "wash_approved" ? "工厂可按“同意清洗”筛选查看。物品原有的补差要求继续保留。"
    : decision === "rewash" ? "工厂可按“返洗”筛选查看。物品当前取送进度继续保留。"
    : "工厂可按处理结论筛选，历史文字结论需由管理员核对后选择分类。";
}

async function saveExceptionHandling() {
  const context = exceptionHandlingContext;
  if (exceptionTicketBusy || !context || context.client !== sb || context.userId !== currentUser?.id || currentProfile?.role !== "admin") return;
  const decision = $("exceptionHandlingDecision").value, status = $("exceptionHandlingStatus").value;
  const reason = $("exceptionHandlingReason").value.trim(), reply = $("exceptionHandlingReply").value.trim();
  if (!EXCEPTION_HANDLING_OPTIONS.some((option) => option.key === decision)) return setMessage("exceptionHandlingMessage", "请选择处理结论。", "warn");
  if (["已解决", "已关闭"].includes(status) && decision === "pending") return setMessage("exceptionHandlingMessage", "待确认的工单不能结案，请选择处理结论。", "warn");
  if (["return_wash", "other"].includes(decision) && !reason) return setMessage("exceptionHandlingMessage", decision === "return_wash" ? "请填写退洗原因。" : "请填写处理说明。", "warn");
  exceptionTicketBusy = true;
  $("saveExceptionHandlingBtn").disabled = true;
  $("closeExceptionHandlingBtn").disabled = true;
  setMessage("exceptionHandlingMessage", "正在保存处理结论…");
  try {
    const { data, error } = await context.client.rpc("save_exception_ticket_handling", {
      p_ticket_id: context.ticket.id, p_status: status, p_decision: decision, p_customer_reply: reply, p_resolution: reason,
      p_expected_updated_at: context.ticket.updated_at || null, p_expected_assignee_id: context.ticket.assignee_id || null,
    });
    if (context.client !== sb || context.userId !== currentUser?.id || exceptionHandlingContext !== context) return;
    if (error) throw new Error(["PGRST202", "42883"].includes(error.code)
      ? "当前业务库尚未启用选项式处理，请先执行本次工单分类更新后重试。" : error.message);
    if (data?.ticket_id !== context.ticket.id || data?.handling_decision !== decision) throw new Error("未确认保存结果，请关闭窗口、刷新工单后核对。");
    $("exceptionHandlingDialog").close();
    exceptionHandlingContext = null;
    exceptionActionMessage = `已保存“${exceptionHandlingLabel(decision)}”${decision === "return_wash" ? "，对应物品已同步退洗" : ""}`;
    await Promise.all([loadExceptions(), loadStats()]);
  } catch (error) {
    if (context.client === sb && context.userId === currentUser?.id && exceptionHandlingContext === context) setMessage("exceptionHandlingMessage", error.message || "保存未完成，请刷新后核对。", "warn");
  } finally {
    exceptionTicketBusy = false;
    $("saveExceptionHandlingBtn").disabled = false;
    $("closeExceptionHandlingBtn").disabled = false;
  }
}

async function copyExceptionCustomerMessage(button) {
  const ticket = currentExceptionTickets.find((row) => row.id === button.dataset.copyExceptionMessage);
  if (!ticket) return;
  const order = relationOne(ticket.orders);
  const greeting = order.customer_name ? `${order.customer_name}同学你好，` : "你好，";
  const originalDescription = text(ticket.description);
  const riskDescription = originalDescription
    .replace(/清洗后|洗后/g, "")
    .replace(/可能会?加重|加重/g, "")
    .replace(/[，,。；;！!]+$/g, "")
    .replace(/^有/, "")
    .trim();
  const confirmation = "麻烦确认一下是否同意清洗，谢谢！";
  const content = ticket.source === "工厂端" ? factoryCustomerText(ticket) : ticket.ticket_type === "原有破损"
    ? `${greeting}你的物品${riskDescription ? `有${riskDescription}的情况，清洗后${riskDescription}可能会加重，` : "有原有破损，清洗后可能会加重，"}${confirmation}`
    : `${greeting}你的物品${originalDescription ? `有${originalDescription}的情况，` : `出现${ticket.ticket_type}的情况，`}${confirmation}`;
  const feedback = button.parentElement.querySelector("[data-exception-copy-status]");
  try {
    await copyText(content);
    feedback.className = "hint";
    feedback.textContent = "沟通内容已复制";
  } catch {
    feedback.className = "warn";
    feedback.textContent = `复制失败，请手动复制：${content}`;
  }
}

function renderExceptionCard(order) {
  const audit = recognitionAuditForOrder(order);
  const reasons = [];
  if (!order.school || order.school === "学校未识别") reasons.push("学校未识别");
  if (!order.campus || order.campus === "校区未识别") reasons.push("校区未识别");
  if (!order.building || order.building === "楼栋未识别") reasons.push("楼栋未识别");
  if (/地址推测，?待确认/.test(order.exception_note || "")) reasons.push("系统推测，待确认");
  if (audit.currentMismatch) reasons.push("当前楼栋与地址证据不一致");
  if (audit.confidence < 70) reasons.push("低置信度，必须人工确认");
  if (["异常", "未找到"].includes(order.order_status)) reasons.push(order.order_status);
  if (cleanRecognitionNote(order.exception_note)) reasons.push("有异常备注");
  const suggestedSchool = audit.school || order.school || "学校未识别";
  const suggestedCampus = audit.campus || order.campus || "校区未识别";
  const suggestedBuilding = audit.building || "楼栋未识别";
  const suggestedDorm = { school: suggestedSchool, campus: suggestedCampus, building: suggestedBuilding };
  const quickConfirm = isDormComplete(suggestedDorm) && audit.confidence >= 90 && !audit.currentMismatch && isRecognitionReviewNote(order.exception_note);
  const addressNeedsReview = needsRecognitionReview(order) || audit.currentMismatch || audit.confidence < 90;
  const levelLabel = quickConfirm ? "黄色 · 快速确认" : `红色 · ${audit.confidenceLabel}置信度`;
  const searchable = exceptionSearchText(order, [
    order.order_status, order.exception_note, suggestedSchool, suggestedCampus, suggestedBuilding,
    ...(order.order_items || []).map((item) => displayWashLabelBarcode(item.barcode)),
  ]);
  return `
    <article class="task-card ${quickConfirm ? "review" : "alert"}" data-exception-card="${order.id}" ${exceptionDateAttributes(order)} data-exception-search="${escapeHtml(searchable)}">
      <div class="card-head">
        <h3>${escapeHtml(order.customer_name)} · ${escapeHtml(order.phone)}</h3>
        <span class="confidence-badge ${quickConfirm ? "confirm" : "review"}">${levelLabel}</span>
      </div>
      <p>订单号：${escapeHtml(order.order_no)}｜当前状态：${escapeHtml(order.order_status || "未知")}</p>
      <p class="exception-reasons">${escapeHtml(reasons.join("、") || "需检查")}</p>
      <p>${escapeHtml(order.address || "")}</p>
      <section class="recognition-audit ${audit.confidence >= 90 && !audit.currentMismatch ? "high" : audit.confidence >= 70 ? "medium" : "low"}" aria-label="地址识别依据">
        <div><span>命中的原文片段</span><strong>${escapeHtml(audit.match)}</strong></div>
        <div><span>推断结果</span><strong>${escapeHtml(`${suggestedSchool} / ${suggestedCampus} / ${suggestedBuilding}`)}</strong></div>
        <div><span>置信度</span><strong>${audit.confidence}% · ${escapeHtml(audit.confidenceLabel)}</strong></div>
        <div><span>推断原因</span><strong>${escapeHtml(audit.reason)}</strong></div>
      </section>
      <div class="edit-grid">
        <input class="input" data-edit-school="${order.id}" value="${escapeHtml(suggestedSchool)}" placeholder="学校" />
        <input class="input" data-edit-campus="${order.id}" value="${escapeHtml(suggestedCampus)}" placeholder="校区" />
        <input class="input" data-edit-building="${order.id}" value="${escapeHtml(suggestedBuilding)}" placeholder="楼栋" />
        <input class="input" data-edit-note="${order.id}" value="${escapeHtml(order.exception_note || "")}" placeholder="异常备注" />
      </div>
      <div class="actions">
        ${addressNeedsReview ? `<button type="button" data-confirm-dorm="${order.id}">${isDormComplete(order) ? "确认并下一条" : "补全并下一条"}</button>` : ""}
        <button class="ghost" type="button" data-save-dorm="${order.id}">仅保存</button>
        <button class="ghost" type="button" data-detail="${order.id}">详情</button>
        ${addressNeedsReview ? `<button class="ghost learn-action" type="button" data-learn-rule="${order.id}" data-address="${escapeHtml(order.address || "")}">确认、记住并处理同类</button>` : ""}
      </div>
    </article>`;
}

function readDormEditor(orderId) {
  return {
    school: text(document.querySelector(`[data-edit-school="${orderId}"]`)?.value),
    campus: text(document.querySelector(`[data-edit-campus="${orderId}"]`)?.value),
    building: text(document.querySelector(`[data-edit-building="${orderId}"]`)?.value),
    note: text(document.querySelector(`[data-edit-note="${orderId}"]`)?.value),
  };
}

function focusFirstException() {
  requestAnimationFrame(() => {
    (document.querySelector("[data-exception-card]:not(.hidden) [data-edit-school]") || $("exceptionSearch"))?.focus();
  });
}

async function saveDorm(orderId, options = {}) {
  const editor = readDormEditor(orderId);
  const school = editor.school;
  const campus = canonicalCampusName(editor.campus, school);
  const building = editor.building;
  const normalizedEditor = { ...editor, school, campus, building };
  if (options.confirm && !isDormComplete(normalizedEditor)) {
    return alert("请先把学校、校区和楼栋填写完整，再确认这一单。");
  }
  const note = isDormComplete(normalizedEditor) ? cleanRecognitionNote(editor.note) : editor.note;
  const { error } = await sb.from("orders").update({ school, campus, building, exception_note: note, updated_at: new Date().toISOString() }).eq("id", orderId);
  if (error) return alert(error.message);
  await insertLog({
    orderId,
    status: options.confirm ? "人工确认地址" : "后台修正宿舍",
    note: `${school}/${campus}/${building}${note ? `；${note}` : ""}`,
  });
  exceptionActionMessage = options.confirm ? `已确认 ${school} / ${campus} / ${building}` : "修改已保存";
  await Promise.all([loadStats(), loadExceptions()]);
  if (options.next) focusFirstException();
}

function suggestRecognitionKeyword(address, building) {
  const compactAddress = normalizeRecognitionText(address);
  const variants = [
    normalizeRecognitionText(building),
    normalizeRecognitionText(building).replace(/栋$/, "号楼"),
    normalizeRecognitionText(building).replace(/号楼$/, "栋"),
  ].filter(Boolean);
  for (const variant of variants) {
    const index = compactAddress.indexOf(variant);
    if (index < 0) continue;
    return compactAddress.slice(Math.max(0, index - 10), index + variant.length);
  }
  return compactAddress.slice(-16);
}

function validateRecognitionKeyword(keyword) {
  const normalized = normalizeRecognitionText(keyword);
  if (normalized.length < 4) return "关键词过短，容易误伤其他学校，请至少保留学校/校区和楼栋信息。";
  if (/^(?:[a-z]?\d{1,3}|[一二三四五六七八九十]+)(?:栋|号楼|宿舍)?$/i.test(normalized)) {
    return "不能只用“17栋”这类楼栋名作为规则，请同时包含学校或校区关键词。";
  }
  if (/\d{7,}/.test(normalized)) return "关键词里不能包含手机号、订单号或寝室号等个人信息。";
  return "";
}

function needsRecognitionReview(order) {
  return !isDormComplete(order) || isRecognitionReviewNote(order.exception_note);
}

async function applyRuleToExistingOrders(keyword, mapping) {
  const { data, error } = await sb.from("orders")
    .select("id,address,school,campus,building,exception_note")
    .or("exception_note.neq.,school.eq.学校未识别,campus.eq.校区未识别,building.eq.楼栋未识别")
    .limit(1000);
  if (error) throw error;
  const normalizedKeyword = normalizeRecognitionText(keyword);
  const matches = (data || []).filter((order) => (
    needsRecognitionReview(order)
    && normalizeRecognitionText(order.address).includes(normalizedKeyword)
  ));
  for (const group of chunkArray(matches, 100)) {
    const ids = group.map((order) => order.id);
    const operationalNotes = [...new Set(group.map((order) => cleanRecognitionNote(order.exception_note)))];
    if (operationalNotes.length === 1) {
      const { error: updateError } = await sb.from("orders").update({
        school: mapping.school,
        campus: mapping.campus,
        building: mapping.building,
        exception_note: operationalNotes[0],
        updated_at: new Date().toISOString(),
      }).in("id", ids);
      if (updateError) throw updateError;
      continue;
    }
    await Promise.all(group.map(async (order) => {
      const { error: updateError } = await sb.from("orders").update({
        school: mapping.school,
        campus: mapping.campus,
        building: mapping.building,
        exception_note: cleanRecognitionNote(order.exception_note),
        updated_at: new Date().toISOString(),
      }).eq("id", order.id);
      if (updateError) throw updateError;
    }));
  }
  return matches.length;
}

async function learnRule(orderId, address) {
  const editor = readDormEditor(orderId);
  const school = editor.school;
  const campus = canonicalCampusName(editor.campus, school);
  const building = editor.building;
  const note = cleanRecognitionNote(editor.note);
  if (!school || !campus || !building || /未识别/.test(`${school}${campus}${building}`)) {
    return alert("请先把学校、校区和楼栋填写完整，再保存规则。");
  }
  const suggestedKeyword = suggestRecognitionKeyword(address, building);
  const keyword = prompt(
    "请输入地址里稳定出现、能代表这一地点的关键词。\n例如“贵州师范大学花溪校区东区17栋”，可填“花溪校区东区17栋”。\n不要包含姓名、电话、寝室号。保存后会立即处理同类历史订单。",
    suggestedKeyword,
  );
  if (!text(keyword)) return;
  const normalizedKeyword = text(keyword);
  const validationMessage = validateRecognitionKeyword(normalizedKeyword);
  if (validationMessage) return alert(validationMessage);
  const duplicate = recognitionRules.find((rule) => (
    rule.enabled !== false
    && normalizeRecognitionText(rule.keyword) === normalizeRecognitionText(normalizedKeyword)
  ));
  const mappingChanged = duplicate && (
    duplicate.school !== school
    || duplicate.campus !== campus
    || duplicate.building !== building
  );
  if (mappingChanged && !confirm(`关键词“${normalizedKeyword}”已有其他识别结果，确定替换为 ${school} / ${campus} / ${building} 吗？`)) return;

  const { error: orderError } = await sb.from("orders").update({
    school,
    campus,
    building,
    exception_note: note,
    updated_at: new Date().toISOString(),
  }).eq("id", orderId);
  if (orderError) return alert(orderError.message);

  const rulePayload = { school, campus, building, enabled: true, created_by: currentProfile?.id || null };
  const ruleQuery = duplicate
    ? sb.from("recognition_rules").update(rulePayload).eq("id", duplicate.id)
    : sb.from("recognition_rules").insert({ keyword: normalizedKeyword, ...rulePayload });
  const { error: ruleError } = await ruleQuery;
  if (ruleError) return alert(`当前订单已修正，但规则保存失败：${ruleError.message}`);
  await loadRecognitionRules();
  let appliedCount = 0;
  try {
    appliedCount = await applyRuleToExistingOrders(normalizedKeyword, { school, campus, building });
  } catch (error) {
    return alert(`规则已经保存，但处理同类历史订单时失败：${error.message || error}`);
  }
  await insertLog({ orderId, status: "后台修正并保存识别规则", note: `${normalizedKeyword} → ${school}/${campus}/${building}` });
  exceptionActionMessage = `已记住“${normalizedKeyword}”，并自动处理 ${appliedCount} 个同类历史订单`;
  await Promise.all([loadStats(), loadExceptions()]);
  focusFirstException();
}

function buildRecognitionUpdate(order, candidate) {
  const useFullCandidate = candidate.recognitionSource === "rule";
  const next = {
    school: useFullCandidate || isUnresolvedDormValue(order.school, "school") ? candidate.school : order.school,
    campus: useFullCandidate || isUnresolvedDormValue(order.campus, "campus") ? candidate.campus : order.campus,
    building: useFullCandidate || isUnresolvedDormValue(order.building, "building") ? candidate.building : order.building,
  };
  next.campus = canonicalCampusName(next.campus, next.school) || next.campus;
  let nextNote = cleanRecognitionNote(order.exception_note);
  if (isUnresolvedDormValue(next.school, "school")) nextNote = appendRecognitionNote(nextNote, "未识别学校");
  if (isUnresolvedDormValue(next.campus, "campus")) nextNote = appendRecognitionNote(nextNote, "未识别校区");
  if (isUnresolvedDormValue(next.building, "building")) nextNote = appendRecognitionNote(nextNote, "未识别楼栋");
  if (locationNeedsReview(next.school, next.campus, next.building)) {
    nextNote = appendRecognitionNote(nextNote, "楼栋与校区不匹配，待确认");
  }
  const addressEvidenceMismatch = candidate.recognitionSource === "address"
    && Number(candidate.recognitionConfidence || 0) >= 90
    && !isUnresolvedDormValue(candidate.building, "building")
    && !isUnresolvedDormValue(next.building, "building")
    && normalizeRecognitionText(candidate.building) !== normalizeRecognitionText(next.building);
  if (addressEvidenceMismatch) nextNote = appendRecognitionNote(nextNote, "地址推测，待确认");
  if (isDormComplete(next) && candidate.recognitionSource === "address" && Number(candidate.recognitionConfidence || 0) < 90) {
    nextNote = appendRecognitionNote(nextNote, "地址推测，待确认");
  }
  return { ...next, exception_note: nextNote };
}

async function reprocessUnresolvedOrders() {
  await loadRecognitionRules();
  const { data, error } = await sb.from("orders")
    .select("id,address,school,campus,building,exception_note")
    .or("exception_note.neq.,school.eq.学校未识别,campus.eq.校区未识别,building.eq.楼栋未识别")
    .limit(1000);
  if (error) return alert(`读取待确认订单失败：${error.message}`);
  const updates = [];
  (data || []).filter(needsRecognitionReview).forEach((order) => {
    const candidate = extractDormInfo({ 收货地址: order.address || "" });
    const update = buildRecognitionUpdate(order, candidate);
    const changed = ["school", "campus", "building", "exception_note"].some((key) => text(order[key]) !== text(update[key]));
    if (changed) updates.push({ id: order.id, ...update });
  });
  let updatedCount = 0;
  try {
    for (const group of chunkArray(updates, 25)) {
      await Promise.all(group.map(async (update) => {
        const { id, ...payload } = update;
        const { error: updateError } = await sb.from("orders").update({
          ...payload,
          updated_at: new Date().toISOString(),
        }).eq("id", id);
        if (updateError) throw updateError;
        updatedCount += 1;
      }));
    }
  } catch (updateError) {
    return alert(`重新识别中断：已更新 ${updatedCount} 单；${updateError.message || updateError}`);
  }
  exceptionActionMessage = `重新识别完成：检查 ${(data || []).length} 单，更新 ${updatedCount} 单`;
  await Promise.all([loadStats(), loadExceptions()]);
  if (document.querySelector('.subtab.active')?.dataset.adminSection === "rules") await loadRules();
  alert(`重新识别完成：检查 ${(data || []).length} 单，更新 ${updatedCount} 单。`);
}

async function loadBatches() {
  const { data, error } = await sb.from("import_batches").select("*").order("created_at", { ascending: false }).limit(50);
  if (error) return setMessage("adminBatches", `${error.message}。如果还没执行增量 SQL，请先运行 supabase-admin-upgrade.sql。`, "warn");
  $("adminBatches").innerHTML = `
    <section class="panel table-panel">
      <h2>导入记录</h2>
      <p class="hint">误导入时可以删除整个批次；删除会连同该批次订单、物品、任务一起删除。</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>批次</th><th>文件</th><th>总行</th><th>已支付</th><th>洗护</th><th>订单</th><th>物品</th><th>导入时间</th><th>操作</th></tr></thead>
          <tbody>${(data || []).map((batch) => `
            <tr>
              <td>${escapeHtml(batch.name)}</td><td>${escapeHtml(batch.file_names || "")}</td><td>${batch.total_rows || 0}</td><td>${batch.paid_rows || 0}</td><td>${batch.wash_rows || 0}</td><td>${batch.imported_orders || 0}</td><td>${batch.imported_items || 0}</td><td>${escapeHtml(formatDateTime(batch.created_at, true))}</td>
              <td><button class="ghost small danger" type="button" data-delete-batch="${batch.id}">删除批次</button></td>
            </tr>`).join("") || '<tr><td colspan="9">暂无批次</td></tr>'}</tbody>
        </table>
      </div>
    </section>`;
}

async function deleteBatch(batchId) {
  if (!confirm("确定删除这个批次吗？该批次下的订单、物品、取件/送回任务都会删除。")) return;
  const { error } = await sb.from("orders").delete().eq("import_batch_id", batchId);
  if (error) return alert(error.message);
  await sb.from("import_batches").delete().eq("id", batchId);
  await refreshAll();
}

async function loadRules() {
  const rows = recognitionRules;
  $("adminRules").innerHTML = `
    <section class="panel">
      <div class="exception-heading">
        <div>
          <h2>地址识别规则</h2>
          <p class="hint">规则既用于以后导入，也可以一键重新处理已经导入但尚未确认的订单。</p>
        </div>
        <button class="ghost" type="button" data-reprocess-orders>重新识别待确认订单</button>
      </div>
      <details class="rule-explainer">
        <summary>查看匹配规则和示例</summary>
        <ol>
          <li>导入 Excel 时，系统在“表单信息 + 收货地址”里查找关键词。</li>
          <li>只要地址包含关键词，就自动填入这条规则对应的学校、校区和楼栋。</li>
          <li>人工确认时选择“确认、记住并处理同类”，会立即修正相同写法的历史订单。</li>
        </ol>
        <p><strong>例：</strong>关键词“花溪校区17栋” → 师大 / 东区 / 17栋。</p>
      </details>
      <div class="rule-form">
        <label class="field-group">
          <span>地址关键词</span>
          <input id="ruleKeyword" class="input" placeholder="例如 花溪校区17栋" />
        </label>
        <label class="field-group">
          <span>识别为学校</span>
          <input id="ruleSchool" class="input" placeholder="例如 师大" />
        </label>
        <label class="field-group">
          <span>识别为校区</span>
          <input id="ruleCampus" class="input" placeholder="例如 东区" />
        </label>
        <label class="field-group">
          <span>识别为楼栋</span>
          <input id="ruleBuilding" class="input" placeholder="例如 17栋" />
        </label>
        <button id="addRuleBtn" type="button">新增规则</button>
      </div>
      <p class="hint rule-caution">关键词要尽量具体。不要只填“17栋”这类多个学校都可能出现的词，建议填“花溪校区17栋”。</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>关键词</th><th>学校</th><th>校区</th><th>楼栋</th><th>状态</th><th>操作</th></tr></thead>
          <tbody>${rows.map((rule) => `
            <tr><td>${escapeHtml(rule.keyword)}</td><td>${escapeHtml(rule.school)}</td><td>${escapeHtml(canonicalCampusName(rule.campus, rule.school))}</td><td>${escapeHtml(rule.building)}</td><td>${rule.enabled === false ? "停用" : "启用"}</td><td><button class="ghost small danger" type="button" data-delete-rule="${rule.id}">删除</button></td></tr>
          `).join("") || '<tr><td colspan="6">暂无规则</td></tr>'}</tbody>
        </table>
      </div>
    </section>`;
  $("addRuleBtn")?.addEventListener("click", addRule);
}

async function addRule() {
  const keyword = text($("ruleKeyword").value);
  const school = text($("ruleSchool").value);
  const campus = canonicalCampusName($("ruleCampus").value, school);
  const building = text($("ruleBuilding").value);
  if (!keyword || !school || !campus || !building) return alert("关键词、学校、校区、楼栋都要填写");
  const validationMessage = validateRecognitionKeyword(keyword);
  if (validationMessage) return alert(validationMessage);
  const duplicate = recognitionRules.find((rule) => normalizeRecognitionText(rule.keyword) === normalizeRecognitionText(keyword));
  if (duplicate) return alert(`已经存在关键词“${duplicate.keyword}”，请直接使用或先删除旧规则。`);
  const { error } = await sb.from("recognition_rules").insert({ keyword, school, campus, building, created_by: currentProfile?.id || null });
  if (error) return alert(error.message);
  await loadRecognitionRules();
  let appliedCount = 0;
  try {
    appliedCount = await applyRuleToExistingOrders(keyword, { school, campus, building });
  } catch (applyError) {
    return alert(`规则已保存，但处理历史订单失败：${applyError.message || applyError}`);
  }
  alert(`规则已保存，并处理 ${appliedCount} 个同类历史订单。`);
  await refreshAll();
}

async function deleteRule(ruleId) {
  if (!confirm("确定删除这条识别规则吗？")) return;
  const { error } = await sb.from("recognition_rules").delete().eq("id", ruleId);
  if (error) return alert(error.message);
  await refreshAll();
}

function washLabelCampus(order) {
  const school = order.school || "";
  const campus = canonicalCampusName(order.campus, school) || "";
  const building = order.building || "";
  if (school === "理工" && campus.includes("一期")) return `理工一期:${building.replace("学生公寓一期", "")}`;
  if (school === "理工" && campus.includes("三期")) return `理工三期:${building.replace("学生公寓三期", "")}`;
  if (isTcmSchool(school) && /桂园/.test(building)) return `中医桂园:${building.replace("桂园", "")}`;
  if (isTcmSchool(school) && /杏园/.test(building)) return `中医杏园:${building.replace("杏园", "")}`;
  if (isTcmSchool(school) && /橘园/.test(building)) return `中医橘园:${building.replace("橘园", "")}`;
  if (isTcmSchool(school) && /李园/.test(building)) return `中医李园:${building.replace("李园", "")}`;
  if (isTcmSchool(school) && /桃园/.test(building)) return `中医桃园:${building.replace("桃园", "")}`;
  if (isTcmSchool(school)) return `中医${campus}:${building}`;
  return `${school}${campus}:${building}`;
}

function mixedChoiceWashLabel(productName, spec) {
  const compactSpec = text(spec).replace(/\s+/g, "");
  const specMatch = compactSpec.match(/^任选(\d{1,2}|[一二三四五六七八九十]{1,3})件$/);
  if (specMatch) return specMatch[0];
  const compactProduct = text(productName).replace(/\s+/g, "");
  if (!/衣鞋/.test(compactProduct)) return "";
  const productMatch = compactProduct.match(/任选(\d{1,2}|[一二三四五六七八九十]{1,3})件/);
  return productMatch ? productMatch[0] : "";
}

function washItemQuantity(spec) {
  const match = text(spec).replace(/\s+/g, "").match(/(\d{1,2}|[一二三四五六七八九十]{1,3})(双|件)/);
  return match ? `${match[1]}${match[2]}` : "";
}

function settlementSuggestionForActiveCatalog(key, reason) {
  if (selectableSettlementCategoryKey(key)) return { key, confident: true, reason };
  const definition = settlementCategoryDefinition(key);
  return {
    key: SETTLEMENT_OTHER,
    confident: false,
    reason: `${definition?.shortLabel || definition?.label || "识别结果"}当前未设为在售，请按其他品类补充实际名称和代工价`,
  };
}

function inferSettlementCategory(item) {
  const productName = text(item?.product_name);
  const spec = text(item?.spec);
  const source = `${productName} ${spec}`;
  const matches = new Set();
  const add = (key, pattern) => {
    if (pattern.test(source)) matches.add(key);
  };

  add("luxury_fur", /奢侈品|皮草/);
  add("tall_boot", /中高靴|中筒靴|高筒靴|长筒靴/);
  add("short_boot", /短靴|雪地靴|大黄靴|棉靴/);
  add("suede_shoe", /绒面|鹿皮|麂皮|翻毛皮?|反绒/);
  add("tshirt", /T恤|T桖|短袖|长袖|polo衫?/i);
  add("pants_skirt", /短裙|短裤|牛仔裤|休闲裤|普通西裤/);
  add("knit_shirt", /毛衣|卫衣|衬衫/);
  add("light_outerwear", /短夹克|薄外套|防晒衣|普通西装外套/);
  add("heavy_outerwear", /厚款|冲锋衣|风衣|羽绒服|棉服|毛呢大衣|羊毛大衣|羊绒大衣|呢子大衣/);
  add("dress_formal", /连衣裙|马面裙|普通礼服|礼服精洗/);
  add("regular_shoe", /普通材质鞋|普通鞋|休闲鞋|运动鞋|帆布鞋|板鞋|网面鞋|小白鞋|深度精洗/);

  const bundleLike = /衣鞋|组合|套餐|套装|四件套|限一件/.test(source);
  const genericAmbiguous = /特殊材质鞋靴|特殊鞋|薄款衣服|薄款衣物|春秋精洗/.test(source);
  if (genericAmbiguous) {
    return {
      key: SETTLEMENT_UNCONFIRMED,
      confident: false,
      reason: "商品名称覆盖多个结算品类，需要看实物确认",
    };
  }
  if (matches.size === 1 && !(bundleLike && !/^(?:【?秋冬精洗|厚款)/.test(productName))) {
    const key = [...matches][0];
    return settlementSuggestionForActiveCatalog(key, `明确命中“${settlementCategoryLabel(key, true)}”`);
  }
  if (!matches.size && /秋冬精洗/.test(source)) {
    return settlementSuggestionForActiveCatalog("heavy_outerwear", "秋冬精洗统一归入厚款衣物");
  }
  return {
    key: SETTLEMENT_UNCONFIRMED,
    confident: false,
    reason: bundleLike || matches.size > 1 ? "包含多个可能结算品类，需要看实物确认" : "未找到安全匹配规则",
  };
}

function resolvedSettlementCategory(item) {
  const storedKey = validSettlementCategoryKey(item?.settlement_category) ? text(item.settlement_category) : SETTLEMENT_UNCONFIRMED;
  const confirmed = Boolean(item?.settlement_category_confirmed && storedKey !== SETTLEMENT_UNCONFIRMED);
  const suggestion = inferSettlementCategory(item);
  return {
    key: storedKey !== SETTLEMENT_UNCONFIRMED ? storedKey : suggestion.key,
    storedKey,
    confirmed,
    suggestionKey: suggestion.key,
    suggestionReason: suggestion.reason,
    needsConfirmation: !confirmed,
    otherName: text(item?.settlement_other_name),
    otherUnit: text(item?.settlement_other_unit) === "双" ? "双" : "件",
    costSnapshot: item?.settlement_cost_snapshot === null || item?.settlement_cost_snapshot === undefined
      ? null
      : numberValue(item.settlement_cost_snapshot),
  };
}

function settlementDisplayLabel(item, short = false, resolved = resolvedSettlementCategory(item)) {
  const key = resolved.confirmed ? resolved.storedKey : resolved.suggestionKey;
  if (key === SETTLEMENT_OTHER && resolved.otherName) return `其他：${resolved.otherName}`;
  return settlementCategoryLabel(key, short);
}

function settlementDetailsAreValid(categoryKey, otherName = "", costValue = null) {
  if (!validSettlementCategoryKey(categoryKey)) return false;
  if (categoryKey !== SETTLEMENT_OTHER) return true;
  return Boolean(text(otherName)) && costValue !== "" && costValue !== null && costValue !== undefined && Number.isFinite(Number(costValue)) && Number(costValue) >= 0;
}

function washItemShortName(item) {
  const productName = text(item?.product_name);
  const spec = text(item?.spec);
  const mixedChoice = mixedChoiceWashLabel(productName, spec);
  if (mixedChoice) return mixedChoice;

  const source = `${productName} ${spec}`;
  const quantity = washItemQuantity(spec);
  let category = "";
  if (/薄款/.test(source)) category = "薄款";
  else if (/厚款|羽绒服|羊绒大衣|羊毛大衣|毛呢大衣|呢子大衣|冲锋衣/.test(source)) category = "厚款";
  else if (/特殊材质|特殊鞋|绒面|翻毛|鹿皮|麂皮|雪地靴|大黄靴|AJ|篮球鞋|高帮鞋|皮面|拼皮/.test(source)) category = "特殊鞋";
  else if (/普通鞋|运动鞋|球鞋|板鞋|网面鞋|帆布鞋|休闲鞋|小白鞋/.test(source)) category = "普通鞋";

  if (category && quantity) return `${category}${quantity}`;
  return spec || productName;
}

function washItemCategoryKey(item) {
  const shortName = washItemShortName(item);
  if (/^任选/.test(shortName)) return "mixed";
  if (/^普通鞋/.test(shortName)) return "normal_shoe";
  if (/^特殊鞋/.test(shortName)) return "special_shoe";
  if (/^薄款/.test(shortName)) return "thin";
  if (/^厚款/.test(shortName)) return "thick";
  return "other";
}

function washLabelSortKey(row) {
  return pendingWashLabelPrefix(row.条形编码) && row.source_key ? row.source_key : row.条形编码;
}

function compareWashLabelRows(left, right) {
  return compareOrderRoute(left.route, right.route)
    || compareNaturalText(washLabelSortKey(left), washLabelSortKey(right));
}

async function loadWashLabelRows(client = sb, { printBatchId } = {}) {
  // 水洗标管理既用于按批次作业，也需要能追溯历史水洗标。分页取数避免
  // Supabase 单次查询上限导致“全库搜索”只命中前一部分记录。
  const pageSize = 1000;
  const data = [];
  const columns = "id,barcode,source_key,product_name,spec,item_status,settlement_category,settlement_category_confirmed,settlement_other_name,settlement_other_unit,settlement_cost_snapshot,wash_decision,price_adjustment_type,price_adjustment_amount,wash_decision_reason,wash_decision_note,wash_label_print_batch_id,wash_label_print_position,orders(id,merchant,order_no,customer_name,phone,school,campus,building,address,paid_amount,order_time,pay_time,created_at,source,pickup_tasks(pickup_date))";
  const readPage = (from, withCount = false) => {
    const query = client
      .from("order_items")
      .select(columns, withCount ? { count: "exact" } : undefined);
    if (printBatchId) query.eq("wash_label_print_batch_id", printBatchId);
    return query.order("id", { ascending: true }).range(from, from + pageSize - 1);
  };
  const first = await readPage(0, true);
  if (first.error) return { rows: [], error: first.error };
  data.push(...(first.data || []));
  if (data.length === pageSize) {
    if (Number.isSafeInteger(first.count) && first.count >= data.length) {
      // 限制同时读取两页，减少跨境请求逐页串行等待。
      for (let from = pageSize; from < first.count; from += pageSize * 2) {
        const requests = [readPage(from)];
        if (from + pageSize < first.count) requests.push(readPage(from + pageSize));
        const pages = await Promise.all(requests);
        const failed = pages.find((page) => page.error);
        if (failed) return { rows: [], error: failed.error };
        for (const page of pages) data.push(...(page.data || []));
      }
    } else {
      // 未返回总数时继续分页，不能把首屏误当作全部历史记录。
      for (let from = pageSize; ; from += pageSize) {
        const page = await readPage(from);
        if (page.error) return { rows: [], error: page.error };
        data.push(...(page.data || []));
        if ((page.data || []).length < pageSize) break;
      }
    }
  }
  const rows = await washLabelRowsFromItems(data, client);
  return { rows, error: null };
}

async function washLabelRowsFromItems(data, client, batchDate = "") {
  if (settlementCatalogLoad?.client === client && settlementCatalogLoad.userId === currentUser?.id) await settlementCatalogLoad.promise;
  const batchLabels = new Map();
  const rows = data.map((item) => {
    const order = Array.isArray(item.orders) ? item.orders[0] || {} : item.orders || {};
    const itemBatchDate = batchDate || businessBatchDateFromOrder(order);
    if (itemBatchDate && !batchLabels.has(itemBatchDate)) batchLabels.set(itemBatchDate, businessBatchLabel(itemBatchDate));
    const settlement = resolvedSettlementCategory(item);
    return {
      条形编码: item.barcode || "",
      所属商家: order.merchant || "",
      订单号: order.order_no || "",
      姓名: order.customer_name || "",
      电话: order.phone || "",
      校区: washLabelCampus(order),
      楼栋: order.building || "",
      详细地址: order.address || "",
      物品: washItemShortName(item),
      实付款: order.paid_amount ?? "",
      下单时间: formatDateTime(order.order_time, true),
      售后电话: AFTER_SALES_PHONE,
      item_status: item.item_status || "",
      settlement_category: settlement.storedKey,
      settlement_selected_key: settlement.confirmed ? settlement.storedKey : settlement.suggestionKey,
      settlement_label: settlementDisplayLabel(item, false, settlement),
      settlement_confirmed: settlement.confirmed,
      settlement_suggestion: settlement.suggestionKey,
      settlement_suggestion_reason: settlement.suggestionReason,
      settlement_needs_confirmation: settlement.needsConfirmation,
      settlement_other_name: settlement.otherName,
      settlement_other_unit: settlement.otherUnit,
      settlement_cost_snapshot: settlement.costSnapshot,
      wash_decision: text(item.wash_decision) || WASH_DECISION_NORMAL,
      price_adjustment_type: text(item.price_adjustment_type) || "none",
      price_adjustment_amount: numberValue(item.price_adjustment_amount),
      wash_decision_reason: text(item.wash_decision_reason),
      wash_decision_note: text(item.wash_decision_note),
      id: item.id,
      order_id: order.id,
      batch_date: itemBatchDate,
      batch_label: batchLabels.get(itemBatchDate) || "未识别批次",
      print_batch_id: item.wash_label_print_batch_id,
      print_position: item.wash_label_print_position,
      route: orderRouteParts(order),
      route_snapshot: [order.school ?? null, order.campus ?? null, order.building ?? null],
      source_key: item.source_key,
    };
  }).sort(compareWashLabelRows);
  return rows;
}

async function readWashLabelScope(client, batchDate) {
  const items = [];
  let after = null;
  let scope;
  for (;;) {
    const { data, error } = await client.rpc("read_laundry_label_batch", { p_batch_date: batchDate || null, p_after: after });
    if (error) return { error };
    batchDate = data.batch_date;
    scope ||= { batchDate, dates: data.batch_dates, printCounts: data.print_counts };
    items.push(...data.rows);
    if (data.rows.length < 1000) break;
    after = data.rows.at(-1).id;
  }
  return { rows: await washLabelRowsFromItems(items, client, batchDate), scope };
}

function canUseWashPrintBatches() {
  return APP_MODE === "admin" && currentProfile?.role === "admin" && Boolean(currentUser) && isWashLabelBusinessProject();
}

async function loadWashPrintBatches(client = sb) {
  if (!canUseWashPrintBatches()) return { batches: [] };
  const pageSize = 1000;
  const batches = [];
  for (let from = 0; ; from += pageSize) {
    const { data, error } = await client.from("wash_label_print_batches").select("id,print_date,batch_number")
      .order("print_date", { ascending: false }).order("batch_number", { ascending: false })
      .range(from, from + pageSize - 1);
    if (error) return { batches: [], error };
    const page = data || [];
    batches.push(...page);
    if (page.length < pageSize) return { batches };
  }
}

function washPrintBatchLabel(batch) {
  return `${batch.print_date} 第 ${batch.batch_number} 批`;
}

async function loadLabels({ fresh = false, full = false, keepDrafts = false, batchDate = "" } = {}) {
  if (labelLoad?.client === sb && labelLoad.userId === currentUser?.id) {
    const previous = labelLoad;
    if (!fresh) return previous.promise;
    await previous.promise.catch(console.warn);
    if (sb !== previous.client || currentUser?.id !== previous.userId) return;
    return loadLabels({ full, keepDrafts, batchDate });
  }
  clearTimeout(labelSearchTimer);
  labelSearchPending = false;
  const load = { client: sb, userId: currentUser?.id };
  labelLoad = load;
  load.promise = (async () => {
    const loadRows = async () => {
      if (LAUNDRY_PERFORMANCE_READS_ENABLED && canUseWashPrintBatches() && !full && !text($("labelSearch")?.value)) {
        const result = await readWashLabelScope(load.client, batchDate || $("washBatchSelect")?.value);
        if (!["PGRST202", "42883"].includes(result.error?.code)) return result;
      }
      return loadWashLabelRows(load.client);
    };
    const [allResult, printResult] = await Promise.all([
      loadRows(), loadWashPrintBatches(load.client),
      detectSettlementSchemaAvailability(), detectWashAdjustmentSchemaAvailability(),
    ]);
    if (sb !== load.client || currentUser?.id !== load.userId || labelLoad !== load) return;
    if (allResult.error) {
      setMessage($("labelReviewMessage") ? "labelReviewMessage" : "adminLabels", allResult.error.message, "warn");
      return false;
    }
    if (!keepDrafts) labelSettlementDrafts.clear();
    renderLabels(allResult.rows, printResult, allResult.scope);
    return true;
  })();
  try { return await load.promise; }
  finally { if (labelLoad === load) labelLoad = null; }
}

function renderLabels(rows, printResult, scope = null) {
  clearTimeout(labelSearchTimer);
  labelSearchPending = false;
  const keyword = $("labelSearch")?.value || "";
  labelLoadedScope = scope;
  const batchDates = scope?.dates || [...new Set(rows.map((row) => row.batch_date).filter(Boolean))].sort().reverse();
  const selectedBatch = scope?.batchDate || $("washBatchSelect")?.value || batchDates[0] || currentBusinessBatchDate();
  const filteredRows = rows.filter((row) => row.batch_date === selectedBatch);
  washPrintBatches = new Map(printResult.batches.map((batch) => [batch.id, { ...batch, count: scope?.printCounts[batch.id] || 0 }]));
  if (!scope) {
    for (const row of rows) {
      const batch = washPrintBatches.get(row.print_batch_id);
      if (batch) batch.count += 1;
    }
  }
  if (!washPrintBatches.has(selectedWashPrintBatchId)) selectedWashPrintBatchId = printResult.batches[0]?.id || "";
  labelReviewRows = rows;
  labelRowsById = new Map(rows.map((row) => [row.id, row]));
  labelVisibleRows = filteredRows;
  labelSelectedItems.clear();
  const confirmedCount = filteredRows.filter((row) => row.settlement_confirmed).length;
  const suggestedRows = filteredRows.filter((row) => !row.settlement_confirmed
    && selectableSettlementCategoryKey(row.settlement_suggestion)
    && row.settlement_suggestion !== SETTLEMENT_OTHER);
  const pendingCount = filteredRows.length - confirmedCount;
  $("adminLabels").innerHTML = `
    <section class="panel table-panel">
      <div class="toolbar wrap">
        <select id="washBatchSelect" class="input">
          ${batchDates.map((date) => `<option value="${escapeHtml(date)}" ${date === selectedBatch ? "selected" : ""}>${escapeHtml(date)} 批次（${escapeHtml(businessBatchLabel(date))}）</option>`).join("") || `<option value="${escapeHtml(selectedBatch)}">${escapeHtml(selectedBatch)} 批次</option>`}
        </select>
        <input id="labelSearch" aria-label="搜索全部水洗标" class="input" type="search" value="${escapeHtml(keyword)}" placeholder="水洗标、订单、姓名、电话、地址" />
        <button id="confirmSuggestedSettlementBtn" class="ghost" type="button" ${settlementSchemaAvailable && suggestedRows.length ? "" : "disabled"}>确认系统建议（${suggestedRows.length}）</button>
      </div>
      <p class="hint" id="labelSearchScope">输入关键词可查全部批次</p>
      <div class="settlement-summary">
        <strong>当前批次</strong><span class="success">已确认 ${confirmedCount}</span><span class="warn">待确认 ${pendingCount}</span>
        <span id="labelSelectedCount">已选 0 个水洗标</span>
      </div>
      <details class="label-tools" id="labelPrintTools" ${$("labelPrintTools")?.open || printResult.error ? "open" : ""}>
      <summary>打印与导出</summary>
      <div class="toolbar wrap" aria-label="水洗标补打导出">
        <button id="openMergeWashLabelsBtn" class="ghost" type="button" ${batchDates.length ? "" : "disabled"}>合并批次打印</button>
        <button class="ghost small" type="button" data-select-label-visible>全选当前批次</button>
        <button type="button" data-export-selected-labels disabled>导出所选水洗标（0）</button>
        <span class="hint">常规导出按取件日期统一编号。需要同日分开打印时，勾选本次水洗标后新建打印批次。</span>
      </div>
      ${canUseWashPrintBatches() ? `
        <div class="toolbar wrap" aria-label="水洗标打印批次">
          <button id="selectUnprintedWashLabelsBtn" class="ghost small" type="button" ${printResult.error ? "disabled" : ""}>全选待编号</button>
          <button id="createWashPrintBatchBtn" type="button" disabled>新建打印批次并导出（0）</button>
          <select id="washPrintBatchSelect" class="input" aria-label="已保存的水洗标打印批次" ${washPrintBatches.size ? "" : "disabled"}>
            ${[...washPrintBatches.values()].map((batch) => `<option value="${escapeHtml(batch.id)}" ${batch.id === selectedWashPrintBatchId ? "selected" : ""}>${escapeHtml(washPrintBatchLabel(batch))} · ${batch.count} 个</option>`).join("") || '<option value="">暂无打印批次</option>'}
          </select>
          <button id="reprintWashBatchBtn" class="ghost" type="button" disabled>补打整批</button>
        </div>
      ` : ""}
      </details>
      ${canUseWashPrintBatches() ? `
        <div id="washPrintBatchMessage" aria-live="polite">${printResult.error ? `<p class="warn">${escapeHtml(["42P01", "PGRST205"].includes(printResult.error.code)
          ? "请先在当前业务库启用水洗标打印批次。"
          : `读取打印批次失败：${printResult.error.message}`)}</p>` : ""}</div>
      ` : ""}
      <details class="label-tools" id="labelCategoryTools" ${$("labelCategoryTools")?.open ? "open" : ""}>
      <summary>批量确认品类</summary>
      <div class="settlement-bulk-bar">
        <div class="settlement-bulk-actions">
          <button class="ghost small" type="button" data-select-label-pending ${pendingCount ? "" : "disabled"}>全选当前待确认</button>
          <button class="ghost small" type="button" data-clear-label-selection disabled>清空选择</button>
          <select id="labelBulkCategory" class="input settlement-bulk-select" ${settlementSchemaAvailable ? "" : "disabled"}>${settlementCategoryOptions()}</select>
          <button class="ghost small" type="button" data-apply-label-category disabled>应用到已选</button>
          <button class="primary small" type="button" data-save-label-selection disabled>保存已选</button>
        </div>
      </div>
      </details>
      ${settlementSchemaAvailable ? "" : `<p class="warn">${escapeHtml(settlementMigrationMessage())}</p>`}
      ${washAdjustmentSchemaAvailable ? "" : `<p class="warn">${escapeHtml(washAdjustmentMigrationMessage())}</p>`}
      <div id="labelReviewMessage" aria-live="polite"></div>
      <div class="toolbar wrap" aria-label="水洗标翻页">
        <button id="labelPrevPage" class="ghost small" type="button">上一页</button>
        <span id="labelPageInfo" class="hint" role="status"></span>
        <button id="labelNextPage" class="ghost small" type="button">下一页</button>
        <span class="hint">全选和批量操作覆盖全部筛选结果，翻页保留选择和未保存的品类编辑。</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>选择</th><th>条形编码</th><th>所属商家</th><th>姓名</th><th>电话</th><th>校区</th><th>物品</th><th>结算品类</th><th>确认状态</th><th>实付款</th><th>流转状态</th><th>打印批次</th><th>操作</th></tr></thead>
          <tbody id="labelRows"></tbody>
        </table>
      </div>
    </section>`;
  $("washBatchSelect")?.addEventListener("change", async (event) => {
    captureLabelDrafts();
    $("labelSearch").value = "";
    labelPage = 0;
    if (!scope) return renderLabels(rows, printResult);
    const target = event.target;
    target.disabled = true;
    $("labelSearch").disabled = true;
    try { await loadLabels({ fresh: true, keepDrafts: true, batchDate: target.value }); }
    finally {
      if ($("washBatchSelect") === target) {
        target.disabled = false;
        target.value = scope.batchDate;
        $("labelSearch").disabled = false;
      }
    }
  });
  on("labelPrevPage", "click", () => changeLabelPage(-1));
  on("labelNextPage", "click", () => changeLabelPage(1));
  on("selectUnprintedWashLabelsBtn", "click", () => {
    labelSelectedItems.clear();
    for (const row of labelVisibleRows) {
      if (!row.print_batch_id && pendingWashLabelPrefix(row.条形编码)) labelSelectedItems.add(row.id);
    }
    updateLabelSelectionUi();
  });
  on("createWashPrintBatchBtn", "click", createWashPrintBatch);
  on("washPrintBatchSelect", "change", () => {
    selectedWashPrintBatchId = $("washPrintBatchSelect").value;
    updateLabelSelectionUi();
  });
  on("reprintWashBatchBtn", "click", reprintWashPrintBatch);
  if ($("createWashPrintBatchBtn")) $("createWashPrintBatchBtn").dataset.available = printResult.error ? "false" : "true";
  $("openMergeWashLabelsBtn")?.addEventListener("click", openMergeWashLabelDialog);
  $("confirmSuggestedSettlementBtn")?.addEventListener("click", () => confirmSuggestedSettlementCategories(suggestedRows));
  $("labelSearch")?.addEventListener("compositionstart", () => clearTimeout(labelSearchTimer));
  $("labelSearch")?.addEventListener("input", (event) => {
    clearTimeout(labelSearchTimer);
    if (event.isComposing) return;
    const input = event.target;
    const client = sb;
    const userId = currentUser?.id;
    labelSearchPending = true;
    labelSelectedItems.clear();
    $("labelSearchScope").textContent = "正在搜索全部批次…";
    $("labelRows")?.setAttribute?.("aria-busy", "true");
    updateLabelSelectionUi();
    labelSearchTimer = setTimeout(async () => {
      if (sb !== client || currentUser?.id !== userId || $("labelSearch") !== input) return;
      if (scope && text(input.value)) {
        captureLabelDrafts();
        const loaded = await loadLabels({ fresh: true, full: true, keepDrafts: true });
        if (!loaded && $("labelSearch") === input) {
          labelSearchPending = false;
          $("labelSearchScope").textContent = "历史搜索失败，请重新输入搜索词。";
          renderLabelPage(false);
        }
        return;
      }
      labelSearchPending = false;
      applyLabelFilters();
    }, 220);
  });
  applyLabelFilters(false);
}

function labelSearchText(row) {
  const cached = labelSearchTextCache.get(row);
  // 联系电话和首次编号可原位更新，查询时同时使旧索引失效。
  if (cached && cached.barcode === row.条形编码 && cached.phone === row.电话) return cached.value;
  const value = [row.条形编码, row.所属商家, row.订单号, row.姓名, row.电话, row.校区,
    row.楼栋, row.详细地址, row.物品, row.batch_date, row.batch_label, row.item_status,
    row.settlement_label, row.settlement_other_name, row.下单时间,
    row.route?.school, row.route?.campus, row.route?.building].join(" ").toLowerCase();
  labelSearchTextCache.set(row, { barcode: row.条形编码, phone: row.电话, value });
  return value;
}

function captureLabelDrafts() {
  document.querySelectorAll("#labelRows [data-settlement-select]").forEach((select) => {
    labelSettlementDrafts.set(select.dataset.settlementSelect, settlementValuesFromRow(select.dataset.settlementSelect));
  });
}

function applyLabelFilters(capture = true) {
  if (capture) captureLabelDrafts();
  const keyword = text($("labelSearch")?.value).toLowerCase();
  const batch = $("washBatchSelect")?.value;
  labelVisibleRows = labelReviewRows.filter((row) => keyword
    ? labelSearchText(row).includes(keyword) : row.batch_date === batch);
  labelSelectedItems.clear();
  labelPage = 0;
  renderLabelPage(false);
  const scope = $("labelSearchScope");
  if (scope) scope.textContent = keyword
    ? `全部批次共找到 ${labelVisibleRows.length} 个水洗标。`
    : "输入关键词可查全部批次";
}

function changeLabelPage(delta) {
  if (labelSearchPending) return;
  captureLabelDrafts();
  labelPage += delta;
  renderLabelPage(false);
}

function renderLabelPage(capture = true) {
  if (capture) captureLabelDrafts();
  const pages = Math.max(1, Math.ceil(labelVisibleRows.length / LABEL_PAGE_SIZE));
  labelPage = Math.max(0, Math.min(labelPage, pages - 1));
  const start = labelPage * LABEL_PAGE_SIZE;
  const tbody = $("labelRows");
  if (!tbody) return;
  tbody.innerHTML = renderLabelRows(labelVisibleRows.slice(start, start + LABEL_PAGE_SIZE));
  tbody.setAttribute?.("aria-busy", "false");
  if ($("labelPageInfo")) $("labelPageInfo").textContent = `共 ${labelVisibleRows.length} 个 · 第 ${labelPage + 1} / ${pages} 页 · 每页 ${LABEL_PAGE_SIZE} 个`;
  if ($("labelPrevPage")) $("labelPrevPage").disabled = labelPage === 0;
  if ($("labelNextPage")) $("labelNextPage").disabled = labelPage >= pages - 1;
  updateLabelSelectionUi();
}

function renderLabelRows(rows) {
  return rows.map((row) => {
    const draft = labelSettlementDrafts.get(row.id);
    if (draft) row = { ...row, settlement_selected_key: draft.categoryKey,
      settlement_other_name: draft.details.otherName, settlement_other_unit: draft.details.otherUnit,
      settlement_cost_snapshot: draft.details.cost };
    const supplement = washSupplementAmount(row);
    return `
    <tr data-label-row="${escapeHtml(row.id)}" class="${labelSelectedItems.has(row.id) ? "selected" : ""}">
      <td><label class="label-select-cell"><input type="checkbox" data-label-checkbox="${escapeHtml(row.id)}" ${labelSelectedItems.has(row.id) ? "checked" : ""} aria-label="选择水洗标 ${escapeHtml(displayWashLabelBarcode(row.条形编码))}" /></label></td>
      <td data-wash-label-barcode="${escapeHtml(row.id)}">${escapeHtml(displayWashLabelBarcode(row.条形编码))}</td><td>${escapeHtml(row.所属商家)}</td><td>${escapeHtml(row.姓名)}</td><td data-label-phone-order="${escapeHtml(row.order_id)}">${escapeHtml(row.电话)}</td><td>${escapeHtml(row.校区)}</td><td>${escapeHtml(row.物品)}</td>
      <td><div class="settlement-editor">
        <select class="input settlement-category-select" data-settlement-select="${escapeHtml(row.id)}" ${settlementSchemaAvailable ? "" : "disabled"}>${settlementCategoryOptions(row.settlement_selected_key)}</select>
        <div class="settlement-other-fields ${row.settlement_selected_key === SETTLEMENT_OTHER ? "" : "hidden"}" data-settlement-other-fields="${escapeHtml(row.id)}">
          <input class="input" data-settlement-other-name="${escapeHtml(row.id)}" value="${escapeHtml(row.settlement_other_name)}" placeholder="实际品类名称" maxlength="40" />
          <select class="input compact-input" data-settlement-other-unit="${escapeHtml(row.id)}"><option value="件" ${row.settlement_other_unit !== "双" ? "selected" : ""}>件</option><option value="双" ${row.settlement_other_unit === "双" ? "selected" : ""}>双</option></select>
          <input class="input compact-input" type="number" min="0" step="0.01" data-settlement-other-cost="${escapeHtml(row.id)}" value="${row.settlement_cost_snapshot ?? ""}" placeholder="代工价" />
        </div>
      </div></td>
      <td><div class="settlement-status-stack"><span class="settlement-status ${row.settlement_confirmed ? "confirmed" : validSettlementCategoryKey(row.settlement_suggestion) ? "suggested" : "pending"}" title="${escapeHtml(row.settlement_suggestion_reason || "")}">${row.settlement_confirmed ? "已确认" : validSettlementCategoryKey(row.settlement_suggestion) ? "系统建议，待确认" : "待人工选择"}</span>${row.wash_decision !== WASH_DECISION_NORMAL ? `<span class="wash-decision-badge ${escapeHtml(row.wash_decision)}">${escapeHtml(washDecisionLabel(row))}${supplement > 0 ? ` ¥${escapeHtml(supplement)}` : ""}</span>` : ""}</div></td>
      <td>${escapeHtml(row.实付款)}</td><td>${escapeHtml(row.item_status)}</td>
      <td>${row.print_batch_id && washPrintBatches.has(row.print_batch_id) ? escapeHtml(washPrintBatchLabel(washPrintBatches.get(row.print_batch_id))) : "—"}</td>
      <td><div class="actions compact"><button class="ghost small" type="button" data-select-label-order="${escapeHtml(row.order_id)}" ${settlementSchemaAvailable ? "" : "disabled"}>选择本单</button><button class="ghost small" type="button" data-save-settlement="${escapeHtml(row.id)}" ${settlementSchemaAvailable ? "" : "disabled"}>保存单项</button><button class="ghost small ${row.wash_decision === WASH_DECISION_RETURN_PENDING ? "danger" : ""}" type="button" data-wash-adjustment="${escapeHtml(row.id)}" ${washAdjustmentSchemaAvailable ? "" : "disabled"}>差价/退洗</button><button class="ghost small" type="button" data-detail="${row.order_id}">详情</button></div></td>
    </tr>`;
  }).join("") || '<tr><td colspan="13">暂无水洗标</td></tr>';
}

function updateLabelSelectionUi() {
  const selectedCount = labelSelectedItems.size;
  const count = $("labelSelectedCount");
  if (count) count.textContent = `已选 ${selectedCount} 个水洗标`;
  document.querySelectorAll("[data-label-checkbox]").forEach((checkbox) => {
    checkbox.checked = labelSelectedItems.has(checkbox.dataset.labelCheckbox);
    checkbox.closest("[data-label-row]")?.classList.toggle("selected", checkbox.checked);
  });
  document.querySelectorAll("[data-clear-label-selection]").forEach((control) => {
    control.disabled = !selectedCount || labelBulkSaveBusy;
  });
  document.querySelectorAll("[data-apply-label-category], [data-save-label-selection]").forEach((control) => {
    control.disabled = !selectedCount || labelBulkSaveBusy || !settlementSchemaAvailable;
  });
  const exportButton = document.querySelector("[data-export-selected-labels]");
  if (exportButton) {
    exportButton.disabled = !selectedCount || labelExportBusy || washPrintBatchBusy;
    exportButton.textContent = labelExportBusy ? "正在导出…" : `导出所选水洗标（${selectedCount}）`;
  }
  const createBatchButton = $("createWashPrintBatchBtn");
  if (createBatchButton?.dataset) {
    const unavailable = createBatchButton.dataset.available !== "true";
    const selectedAlreadyBatched = labelVisibleRows.some((row) => labelSelectedItems.has(row.id) && row.print_batch_id);
    const blocked = washPrintBatchBusy || labelExportBusy || mergeWashLabelExportBusy;
    createBatchButton.disabled = unavailable || !selectedCount || selectedAlreadyBatched || blocked;
    createBatchButton.textContent = `新建打印批次并导出（${selectedCount}）`;
    createBatchButton.title = selectedAlreadyBatched ? "已分批的水洗标可在原批次补打" : "";
    $("selectUnprintedWashLabelsBtn").disabled = unavailable || blocked
      || !labelVisibleRows.some((row) => !row.print_batch_id && pendingWashLabelPrefix(row.条形编码));
    $("reprintWashBatchBtn").disabled = blocked || !washPrintBatches.get(selectedWashPrintBatchId)?.count;
  }
  const selectVisibleButton = document.querySelector("[data-select-label-visible]");
  if (selectVisibleButton) {
    selectVisibleButton.disabled = !labelVisibleRows.length;
    selectVisibleButton.textContent = text($("labelSearch")?.value) ? "全选搜索结果" : "全选当前批次";
  }
  const selectPendingButton = document.querySelector("[data-select-label-pending]");
  if (selectPendingButton) {
    const hasVisiblePending = labelVisibleRows.some((row) => !row.settlement_confirmed);
    selectPendingButton.disabled = !hasVisiblePending || !settlementSchemaAvailable;
    selectPendingButton.textContent = text($("labelSearch")?.value)
      ? "全选搜索结果待确认"
      : "全选当前待确认";
  }
  if (labelSearchPending) {
    document.querySelectorAll("#labelPrevPage, #labelNextPage, [data-select-label-visible], [data-select-label-pending], #selectUnprintedWashLabelsBtn, #labelRows button, #labelRows [data-label-checkbox]")
      .forEach((control) => { control.disabled = true; });
  }
}

function selectLabelOrder(orderId) {
  const pendingRows = labelVisibleRows.filter((row) => row.order_id === orderId && !row.settlement_confirmed);
  const rows = pendingRows.length ? pendingRows : labelVisibleRows.filter((row) => row.order_id === orderId);
  rows.forEach((row) => labelSelectedItems.add(row.id));
  updateLabelSelectionUi();
}

function selectVisiblePendingLabels() {
  labelVisibleRows.filter((row) => !row.settlement_confirmed).forEach((row) => labelSelectedItems.add(row.id));
  updateLabelSelectionUi();
}

function selectVisibleLabels() {
  labelVisibleRows.forEach((row) => labelSelectedItems.add(row.id));
  updateLabelSelectionUi();
}

function clearLabelSelection() {
  labelSelectedItems.clear();
  updateLabelSelectionUi();
}

function applyCategoryToSelectedLabels() {
  const categoryKey = $("labelBulkCategory")?.value || SETTLEMENT_UNCONFIRMED;
  if (!validSettlementCategoryKey(categoryKey)) return alert("请先选择要批量应用的结算品类");
  captureLabelDrafts();
  labelSelectedItems.forEach((itemId) => {
    const entry = settlementValuesFromRow(itemId);
    labelSettlementDrafts.set(itemId, { ...entry, categoryKey });
  });
  renderLabelPage(false);
  setMessage("labelReviewMessage", `已将 ${labelSelectedItems.size} 个水洗标设为“${settlementCategoryLabel(categoryKey)}”，确认内容后点击“保存已选”。`, "hint");
}

function settlementValuesFromRow(itemId) {
  const select = document.querySelector(`[data-settlement-select="${itemId}"]`);
  if (!select) {
    const draft = labelSettlementDrafts.get(itemId);
    if (draft) return draft;
    const row = labelRowsById.get(itemId) || labelReviewRows.find((entry) => entry.id === itemId);
    return { itemId, categoryKey: row?.settlement_selected_key || SETTLEMENT_UNCONFIRMED,
      details: { otherName: row?.settlement_other_name || "", otherUnit: row?.settlement_other_unit || "件", cost: row?.settlement_cost_snapshot ?? null } };
  }
  const categoryKey = select.value || SETTLEMENT_UNCONFIRMED;
  return {
    itemId,
    categoryKey,
    details: {
      otherName: document.querySelector(`[data-settlement-other-name="${itemId}"]`)?.value || "",
      otherUnit: document.querySelector(`[data-settlement-other-unit="${itemId}"]`)?.value || "件",
      cost: document.querySelector(`[data-settlement-other-cost="${itemId}"]`)?.value ?? null,
    },
  };
}

async function saveSelectedSettlementCategories() {
  if (labelBulkSaveBusy || !labelSelectedItems.size) return;
  const entries = [...labelSelectedItems].map(settlementValuesFromRow);
  const invalidEntry = entries.find((entry) => !validSettlementCategoryKey(entry.categoryKey)
    || !settlementDetailsAreValid(entry.categoryKey, entry.details.otherName, entry.details.cost));
  if (invalidEntry) {
    const row = labelReviewRows.find((entry) => entry.id === invalidEntry.itemId);
    return alert(`${row?.条形编码 || "所选水洗标"} 的结算品类信息不完整，请先补充后再保存`);
  }
  labelBulkSaveBusy = true;
  updateLabelSelectionUi();
  setMessage("labelReviewMessage", `正在保存 ${entries.length} 个水洗标的结算品类...`, "hint");
  let succeeded = 0;
  let failed = 0;
  for (let index = 0; index < entries.length; index += 15) {
    const group = entries.slice(index, index + 15);
    const results = await Promise.all(group.map((entry) => persistSettlementCategory(entry.itemId, entry.categoryKey, entry.details)));
    results.forEach((result) => {
      if (result.error) failed += 1;
      else succeeded += 1;
    });
  }
  labelBulkSaveBusy = false;
  await loadLabels({ fresh: true });
  setMessage("labelReviewMessage", failed ? `已保存 ${succeeded} 个，失败 ${failed} 个，请重新选择后重试。` : `已一次保存 ${succeeded} 个水洗标的结算品类。`, failed ? "warn" : "success");
}

function washAdjustmentOptionHtml(row, directUnpickedReturn = false) {
  return WASH_DECISION_OPTIONS
    .filter((option) => directUnpickedReturn
      ? option.key === WASH_DECISION_RETURN_CANCELLED
      : option.key !== WASH_DECISION_RETURN_CANCELLED || row.wash_decision === WASH_DECISION_RETURN_CANCELLED)
    .filter((option) => option.key !== WASH_DECISION_RETURNED || row.wash_decision === WASH_DECISION_RETURNED)
    .map((option) => `<option value="${option.key}" ${row.wash_decision === option.key ? "selected" : ""}>${escapeHtml(option.label)}</option>`)
    .join("");
}

function updateWashAdjustmentDialogUi() {
  const decision = $("washAdjustmentDecision")?.value || WASH_DECISION_NORMAL;
  const isReturn = washDecisionIsReturn({ wash_decision: decision });
  const isSupplement = washDecisionDefinition(decision).adjustmentType === "supplement";
  const adjustmentFields = $("washAdjustmentFields");
  adjustmentFields.classList.toggle("hidden", !isReturn && !isSupplement);
  adjustmentFields.classList.toggle("reason-only", isReturn);
  $("washAdjustmentAmountField").classList.toggle("hidden", !isSupplement);
  $("washAdjustmentNoteField").classList.toggle("hidden", isReturn);
  $("washAdjustmentReasonLabel").textContent = isReturn ? "退洗原因（必填）" : "补差原因";
  $("washAdjustmentReason").placeholder = isReturn ? "例如：客户要求原样退回" : "例如：实际为特殊材质，需要补差";
  if ($("washAdjustmentHelp")) {
    $("washAdjustmentHelp").textContent = decision === WASH_DECISION_RETURN_CANCELLED
      ? "物品尚未被取件员取走；保存后本件直接退单完结，不进入工厂和送回流程。若同单还有其他物品，整单会在其他物品也完成后自动完结。"
      : decision === WASH_DECISION_RETURN_PENDING
      ? "保存后该水洗标标记为不清洗；工厂出库后会作为单件退洗物品送回。"
      : decision === WASH_DECISION_RETURNED
      ? "该物品已退洗送回，可更新退洗原因。"
      : decision === WASH_DECISION_SUPPLEMENT_PENDING
        ? "待客户确认并完成补差前，系统禁止该水洗标出库。"
        : decision === WASH_DECISION_SUPPLEMENT_CONFIRMED
          ? "补差已确认，可继续清洗和正常出库。"
          : "该水洗标按当前结算品类正常清洗。";
  }
}

function openWashAdjustmentDialog(itemId, suppliedRow = null, statusSelect = null, directUnpickedReturn = false) {
  if (!washAdjustmentSchemaAvailable) return alert(washAdjustmentMigrationMessage());
  const sourceRow = suppliedRow || labelReviewRows.find((entry) => entry.id === itemId);
  if (!sourceRow) return alert("没有找到这个水洗标");
  const row = {
    ...sourceRow,
    条形编码: sourceRow.条形编码 || sourceRow.barcode,
    姓名: sourceRow.姓名 ?? sourceRow.orders?.customer_name,
    电话: sourceRow.电话 ?? sourceRow.orders?.phone,
    物品: sourceRow.物品 ?? sourceRow.product_name,
    校区: sourceRow.校区 ?? (sourceRow.orders?.campus || sourceRow.orders?.school),
    wash_decision: sourceRow.wash_decision || WASH_DECISION_NORMAL,
  };
  if (directUnpickedReturn) row.wash_decision = WASH_DECISION_RETURN_CANCELLED;
  else if (statusSelect && !washDecisionIsReturn(row)) row.wash_decision = WASH_DECISION_RETURN_PENDING;
  const terminalUnpickedReturn = row.wash_decision === WASH_DECISION_RETURN_CANCELLED;
  const supplement = washSupplementAmount(sourceRow);
  activeWashAdjustmentRow = row;
  activeWashAdjustmentSelect = statusSelect;
  $("orderDialogTitle").textContent = "单个水洗标差价 / 退洗";
  $("orderDialogBody").innerHTML = `
    <div class="wash-adjustment-summary">
      <strong>${escapeHtml(row.条形编码)}</strong>
      <span>${escapeHtml(row.姓名)} · ${escapeHtml(row.电话)}</span>
      <span>${escapeHtml(row.物品)} · ${escapeHtml(row.校区)}</span>
    </div>
    <label class="field-group" for="washAdjustmentDecision">
      <span>处理方式</span>
      <select id="washAdjustmentDecision" class="input" ${directUnpickedReturn || terminalUnpickedReturn ? "disabled" : ""}>${washAdjustmentOptionHtml(row, directUnpickedReturn || terminalUnpickedReturn)}</select>
    </label>
    <div id="washAdjustmentFields" class="wash-adjustment-fields">
      <label id="washAdjustmentAmountField" class="field-group" for="washAdjustmentAmount">
        <span>应补金额（元）</span>
        <input id="washAdjustmentAmount" class="input" type="number" min="0.01" step="0.01" value="${supplement > 0 ? escapeHtml(supplement) : ""}" placeholder="请输入金额" />
      </label>
      <label class="field-group" for="washAdjustmentReason">
        <span id="washAdjustmentReasonLabel">处理原因</span>
        <input id="washAdjustmentReason" class="input" value="${escapeHtml(row.wash_decision_reason)}" maxlength="80" placeholder="例如：实际为绒面鞋，客户不同意补差" />
      </label>
    </div>
    <label id="washAdjustmentNoteField" class="field-group" for="washAdjustmentNote">
      <span>客服沟通备注</span>
      <textarea id="washAdjustmentNote" class="input" rows="3" maxlength="300" placeholder="记录客户确认结果">${escapeHtml(row.wash_decision_note)}</textarea>
    </label>
    <p id="washAdjustmentHelp" class="hint"></p>
    <div id="washAdjustmentMessage" aria-live="polite"></div>
    <div class="actions wash-adjustment-actions"><button type="button" data-save-wash-adjustment="${escapeHtml(itemId)}">保存处理结果</button><button class="ghost" type="button" data-close-wash-adjustment>取消</button></div>`;
  $("washAdjustmentDecision")?.addEventListener("change", updateWashAdjustmentDialogUi);
  updateWashAdjustmentDialogUi();
  $("orderDialog").showModal();
}

async function saveWashAdjustment(itemId) {
  if (!washAdjustmentSchemaAvailable) return setMessage("washAdjustmentMessage", washAdjustmentMigrationMessage(), "warn");
  const row = activeWashAdjustmentRow?.id === itemId ? activeWashAdjustmentRow : null;
  if (!row) return;
  const decision = $("washAdjustmentDecision")?.value || WASH_DECISION_NORMAL;
  const definition = washDecisionDefinition(decision);
  const isReturn = washDecisionIsReturn({ wash_decision: decision });
  const isSupplement = definition.adjustmentType === "supplement";
  const amount = isSupplement ? Number($("washAdjustmentAmount")?.value) : 0;
  const reason = isReturn || isSupplement ? text($("washAdjustmentReason")?.value) : "";
  const note = isReturn ? "" : text($("washAdjustmentNote")?.value);
  if (isSupplement && (!Number.isFinite(amount) || amount <= 0)) {
    return setMessage("washAdjustmentMessage", "请填写正确的补差金额。", "warn");
  }
  if ((isReturn || isSupplement) && !reason) {
    return setMessage("washAdjustmentMessage", isReturn ? "请填写退洗原因。" : "请填写补差原因。", "warn");
  }
  if (decision === WASH_DECISION_RETURN_PENDING && ["已出库", "配送中", "已送达"].includes(row?.item_status)) {
    return setMessage("washAdjustmentMessage", "该物品已经出库，不能再改为待退洗。", "warn");
  }
  if (decision === WASH_DECISION_RETURN_CANCELLED && !UNPICKED_ITEM_STATUSES.has(row?.item_status) && row?.wash_decision !== WASH_DECISION_RETURN_CANCELLED) {
    return setMessage("washAdjustmentMessage", "只有尚未取件的物品可以直接退单，请按退洗送回流程处理。", "warn");
  }
  setMessage("washAdjustmentMessage", "正在保存处理结果...", "hint");
  if (!isReturn && !row?.fromFeeReview) {
    const { categoryKey, details } = settlementValuesFromRow(itemId);
    if (validSettlementCategoryKey(categoryKey) && settlementDetailsAreValid(categoryKey, details.otherName, details.cost)) {
      const settlementResult = await persistSettlementCategory(itemId, categoryKey, details);
      if (settlementResult.error) return setMessage("washAdjustmentMessage", `结算品类保存失败：${settlementResult.error.message}`, "warn");
    }
  }
  const updatedAt = new Date().toISOString();
  const directUnpickedReturn = decision === WASH_DECISION_RETURN_CANCELLED;
  const { error } = await sb.from("order_items").update({
    ...([WASH_DECISION_RETURN_PENDING, WASH_DECISION_RETURN_CANCELLED].includes(decision) ? { item_status: "退洗" } : {}),
    wash_decision: decision,
    price_adjustment_type: definition.adjustmentType,
    price_adjustment_amount: amount,
    wash_decision_reason: reason,
    ...(!isReturn ? { wash_decision_note: note } : {}),
    wash_decision_updated_by: currentProfile?.id || null,
    wash_decision_updated_at: updatedAt,
    updated_at: updatedAt,
  }).eq("id", itemId);
  if (error) return setMessage("washAdjustmentMessage", `保存失败：${error.message}`, "warn");
  if (directUnpickedReturn) {
    const { error: retryCancelError } = await sb.from("pickup_retry_tasks")
      .update({ status: "已取消", updated_at: updatedAt })
      .eq("item_id", itemId)
      .in("status", ["待补取", "未找到"]);
    if (retryCancelError) console.warn("取消退单物品的补取任务失败：", retryCancelError.message);
    const { error: returnCancelError } = await sb.from("return_tasks")
      .update({ status: "已取消", updated_at: updatedAt })
      .eq("item_id", itemId)
      .not("status", "eq", "已送达");
    if (returnCancelError) console.warn("关闭退单物品的送回任务失败：", returnCancelError.message);
  }
  const logStatus = directUnpickedReturn ? "已退单" : isReturn ? "退洗" : isSupplement ? "补差" : "正常洗护";
  await insertLog({
    orderId: row?.order_id,
    itemId,
    barcode: row?.条形编码,
    status: logStatus,
    note: `${directUnpickedReturn ? "未取件退单，直接完结" : definition.label}${amount > 0 ? `，金额 ¥${amount.toFixed(2)}` : ""}${reason ? `，原因：${reason}` : ""}${note ? `，备注：${note}` : ""}`,
  });
  $("orderDialog").close();
  const orderId = row?.order_id;
  activeWashAdjustmentRow = null;
  activeWashAdjustmentSelect = null;
  if (row?.fromFeeReview) {
    labelReviewRows = [];
    if (!$("adminFees")?.classList.contains("hidden")) void loadFeeWarnings();
    if (!$("adminLabels")?.classList.contains("hidden")) await loadLabels({ fresh: true });
  } else await loadLabels({ fresh: true });
  if (orderId) await showOrderDetail(orderId);
  setMessage("labelReviewMessage", `${row?.条形编码 || "水洗标"} 已标记为“${definition.label}”。`, "success");
}

async function persistSettlementCategory(itemId, categoryKey, details = {}) {
  if (!settlementSchemaAvailable) return { error: new Error(settlementMigrationMessage()) };
  if (!validSettlementCategoryKey(categoryKey)) return { error: new Error("请先选择结算品类") };
  const definition = settlementCategoryDefinition(categoryKey);
  const otherName = categoryKey === SETTLEMENT_OTHER ? text(details.otherName) : "";
  const otherUnit = categoryKey === SETTLEMENT_OTHER
    ? (text(details.otherUnit) === "双" ? "双" : "件")
    : (definition?.unit === "双" ? "双" : "件");
  const rawCost = categoryKey === SETTLEMENT_OTHER ? details.cost : (details.cost ?? definition?.costPrice);
  const costSnapshot = rawCost === "" || rawCost === null || rawCost === undefined ? null : Number(rawCost);
  if (!settlementDetailsAreValid(categoryKey, otherName, costSnapshot)) {
    return { error: new Error("其他品类必须填写实际名称和代工价") };
  }
  return sb.from("order_items").update({
    settlement_category: categoryKey,
    settlement_category_confirmed: true,
    settlement_other_name: otherName,
    settlement_other_unit: otherUnit,
    settlement_cost_snapshot: Number.isFinite(costSnapshot) ? costSnapshot : null,
    settlement_category_updated_by: currentProfile?.id || null,
    settlement_category_updated_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }).eq("id", itemId);
}

async function saveSettlementCategoryFromRow(itemId) {
  const { categoryKey, details } = settlementValuesFromRow(itemId);
  if (!validSettlementCategoryKey(categoryKey)) return alert("请先选择结算品类");
  if (!settlementDetailsAreValid(categoryKey, details.otherName, details.cost)) {
    return alert("选择“其他品类”后，请填写实际品类名称和代工价");
  }
  setMessage("labelReviewMessage", "正在保存结算品类...", "hint");
  const { error } = await persistSettlementCategory(itemId, categoryKey, details);
  if (error) return setMessage("labelReviewMessage", `保存失败：${error.message}`, "warn");
  await loadLabels({ fresh: true });
  setMessage("labelReviewMessage", `结算品类已保存为“${settlementCategoryLabel(categoryKey)}”。`, "success");
}

async function confirmSuggestedSettlementCategories(rows) {
  const pendingRows = rows.filter((row) => !row.settlement_confirmed
    && selectableSettlementCategoryKey(row.settlement_suggestion)
    && row.settlement_suggestion !== SETTLEMENT_OTHER);
  if (!pendingRows.length) return;
  setMessage("labelReviewMessage", `正在确认 ${pendingRows.length} 个系统建议...`, "hint");
  let succeeded = 0;
  let failed = 0;
  for (let index = 0; index < pendingRows.length; index += 15) {
    const group = pendingRows.slice(index, index + 15);
    const results = await Promise.all(group.map((row) => persistSettlementCategory(row.id, row.settlement_suggestion)));
    results.forEach((result) => {
      if (result.error) failed += 1;
      else succeeded += 1;
    });
  }
  await loadLabels({ fresh: true });
  setMessage("labelReviewMessage", failed ? `已确认 ${succeeded} 个，失败 ${failed} 个，请逐项重试。` : `已确认 ${succeeded} 个系统建议。`, failed ? "warn" : "success");
}

async function openMergeWashLabelDialog() {
  const dialog = $("mergeWashLabelDialog");
  if (!dialog || dialog.open || mergeWashLabelExportBusy || APP_MODE !== "admin" || currentProfile?.role !== "admin" || !currentUser || !requireClient()) return;
  if (labelLoadedScope) {
    captureLabelDrafts();
    setMessage("labelReviewMessage", "正在读取可合并的批次…", "hint");
    if (!await loadLabels({ fresh: true, full: true, keepDrafts: true }) || dialog.open) return;
  }
  mergeWashLabelDates.clear();
  const currentBatch = $("washBatchSelect")?.value;
  if (currentBatch) mergeWashLabelDates.add(currentBatch);
  mergeWashLabelExcluded.clear();
  $("mergeWashLabelPendingOnly").checked = true;
  $("mergeWashLabelMessage").replaceChildren();
  renderMergeWashLabelBatches();
  renderMergeWashLabelPreview();
  dialog.showModal();
}

function renderMergeWashLabelBatches() {
  const counts = new Map([...mergeWashLabelDates].map((date) => [date, 0]));
  for (const row of labelReviewRows) {
    if (row.batch_date) counts.set(row.batch_date, (counts.get(row.batch_date) || 0) + 1);
  }
  $("mergeWashLabelBatches").innerHTML = [...counts.keys()].sort().reverse().map((date) => `
    <label class="merge-wash-label-batch">
      <input type="checkbox" data-merge-label-batch="${escapeHtml(date)}" ${mergeWashLabelDates.has(date) ? "checked" : ""} />
      <span>${escapeHtml(date)} 批次</span><small class="hint">${counts.get(date)} 个</small>
    </label>`).join("") || '<p class="hint">暂无可选批次。</p>';
}

function selectMondayWashLabelBatches() {
  const now = new Date();
  const monday = addDays(now, 1 - now.getDay());
  mergeWashLabelDates.clear();
  mergeWashLabelDates.add(dateOnly(addDays(monday, -1)));
  mergeWashLabelDates.add(dateOnly(monday));
  renderMergeWashLabelBatches();
  renderMergeWashLabelPreview();
}

function mergeWashLabelNeedsRouteReview(row) {
  return !isDormComplete(row.route) || /未识别/.test(row.route.building);
}

function compareMergedWashLabelRows(left, right) {
  return Number(mergeWashLabelNeedsRouteReview(left)) - Number(mergeWashLabelNeedsRouteReview(right))
    || compareWashLabelRows(left, right);
}

function renderMergeWashLabelPreview() {
  const pendingOnly = $("mergeWashLabelPendingOnly").checked;
  const filtered = labelReviewRows.filter((row) => mergeWashLabelDates.has(row.batch_date)
    && (!pendingOnly || (UNPICKED_ITEM_STATUSES.has(row.item_status) && !washDecisionIsReturn(row))));
  mergeWashLabelRows = [...new Map(filtered.map((row) => [row.id, row])).values()].sort(compareMergedWashLabelRows);
  $("mergeWashLabelMessage").replaceChildren();
  $("mergeWashLabelRows").innerHTML = mergeWashLabelRows.map((row) => `
    <tr>
      <td><input type="checkbox" data-merge-label-checkbox="${escapeHtml(row.id)}" ${mergeWashLabelExcluded.has(row.id) ? "" : "checked"} aria-label="选择水洗标 ${escapeHtml(displayWashLabelBarcode(row.条形编码))}" /></td>
      <td>${escapeHtml(row.batch_date)}</td>
      <td>${escapeHtml(`${row.route.school} / ${row.route.campus} / ${row.route.building}`)}${mergeWashLabelNeedsRouteReview(row) ? ' <small class="warn">地址待核对</small>' : ""}</td>
      <td data-wash-label-barcode="${escapeHtml(row.id)}">${escapeHtml(displayWashLabelBarcode(row.条形编码))}</td>
      <td>${escapeHtml(row.姓名)}</td>
      <td>${escapeHtml(row.物品)}</td>
      <td>${escapeHtml(row.item_status)}</td>
    </tr>`).join("") || '<tr><td colspan="7">所选批次没有符合条件的水洗标。</td></tr>';
  updateMergeWashLabelSelection();
}

function updateMergeWashLabelSelection() {
  const count = mergeWashLabelRows.filter((row) => !mergeWashLabelExcluded.has(row.id)).length;
  $("mergeWashLabelSummary").textContent = `已选 ${mergeWashLabelDates.size} 批 · 符合条件 ${mergeWashLabelRows.length} 个 · 勾选 ${count} 个`;
  const button = $("mergeWashLabelExportBtn");
  button.disabled = !count || mergeWashLabelExportBusy;
  button.textContent = mergeWashLabelExportBusy ? "正在导出…" : `导出所选水洗标（${count}）`;
  $("mergeWashLabelSelectAllBtn").disabled = !mergeWashLabelRows.length || count === mergeWashLabelRows.length;
  $("mergeWashLabelClearBtn").disabled = !count;
}

function setMergeWashLabelSelection(selected) {
  for (const row of mergeWashLabelRows) {
    if (selected) mergeWashLabelExcluded.delete(row.id);
    else mergeWashLabelExcluded.add(row.id);
  }
  $("mergeWashLabelRows").querySelectorAll("[data-merge-label-checkbox]").forEach((checkbox) => { checkbox.checked = selected; });
  updateMergeWashLabelSelection();
}

async function withIssuedWashLabelBarcodes(rows, compareRows, allRows) {
  if (!rows.some((row) => pendingWashLabelPrefix(row.条形编码))) return rows;
  if (washOrderImportBusy) throw new Error("请等订单导入完成后再导出水洗标。");
  if (!isWashLabelBusinessProject()) throw new Error("请切换到当前业务库后再生成水洗标条码。");

  if (!allRows) {
    const latest = await loadWashLabelRows();
    if (latest.error) throw new Error(latest.error.message);
    allRows = latest.rows;
  }
  const latestById = new Map(allRows.map((row) => [row.id, row]));
  const selected = rows.map((row) => latestById.get(row.id));
  if (selected.some((row) => !row)) throw new Error("部分水洗标已移除，请刷新后重新选择。");

  const prefixes = new Set(selected.map((row) => pendingWashLabelPrefix(row.条形编码)).filter(Boolean));
  const pending = allRows.filter((row) => prefixes.has(pendingWashLabelPrefix(row.条形编码))).sort(compareRows);
  const issued = pending.length ? await requestWashLabelBarcodes([...prefixes], pending) : [];
  const barcodes = new Map(issued.map((item) => [item.item_id, item.barcode]));
  const readyRows = selected.map((row) => ({ ...row, 条形编码: barcodes.get(row.id) || row.条形编码 }));
  if (readyRows.some((row) => pendingWashLabelPrefix(row.条形编码))) {
    throw new Error("请刷新水洗标列表后重新导出，以读取已生成的条码。");
  }

  readyRows.forEach((row) => barcodes.set(row.id, row.条形编码));
  for (const row of labelReviewRows) {
    if (barcodes.has(row.id)) row.条形编码 = barcodes.get(row.id);
  }
  document.querySelectorAll("[data-wash-label-barcode]").forEach((cell) => {
    const barcode = barcodes.get(cell.dataset.washLabelBarcode);
    if (barcode) cell.textContent = barcode;
  });
  return readyRows.sort(compareRows);
}

async function exportMergedWashLabels() {
  if (mergeWashLabelExportBusy || washPrintBatchBusy || APP_MODE !== "admin" || currentProfile?.role !== "admin" || !currentUser || !requireClient()) return;
  const rows = mergeWashLabelRows.filter((row) => !mergeWashLabelExcluded.has(row.id)).sort(compareMergedWashLabelRows);
  if (!rows.length) return;
  mergeWashLabelExportBusy = true;
  updateMergeWashLabelSelection();
  try {
    await ensureXlsx();
    const batchCount = new Set(rows.map((row) => row.batch_date)).size;
    const numbered = await withIssuedWashLabelBarcodes(rows, compareMergedWashLabelRows);
    writeWashLabelExport(await withLatestWashLabelPhones(numbered), "合并批次", `事事通水洗标清单-合并${batchCount}批-${todayDate()}-${rows.length}个.xlsx`);
    setMessage("mergeWashLabelMessage", `已导出 ${batchCount} 批、${rows.length} 个水洗标，可使用原打印模板。`, "success");
  } catch (error) {
    setMessage("mergeWashLabelMessage", `导出失败：${error?.message || "请稍后重试"}`, "warn");
  } finally {
    mergeWashLabelExportBusy = false;
    updateMergeWashLabelSelection();
  }
}

async function exportWashLabels() {
  if (washPrintBatchBusy || !requireClient()) return;
  if (!currentUser) return alert("请先登录后台账号");
  const button = $("exportWashLabelsBtn");
  if (button?.disabled) return;
  if (button) button.disabled = true;
  try {
    await ensureXlsx();
    const batchDate = $("washBatchSelect")?.value || currentBusinessBatchDate();
    const { rows: allRows, error } = await loadWashLabelRows();
    if (error) throw new Error(error.message);
    const rows = allRows.filter((row) => row.batch_date === batchDate);
    if (!rows.length) return alert(`当前 ${batchDate} 批次暂无水洗标可导出`);
    const numbered = await withIssuedWashLabelBarcodes(rows, compareWashLabelRows, allRows);
    writeWashLabelExport(numbered, `${batchDate}批次`, `事事通水洗标清单-${batchDate}批次.xlsx`);
  } catch (error) {
    alert(`导出水洗标失败：${error?.message || "请稍后重试"}`);
  } finally {
    if (button) button.disabled = false;
  }
}

async function exportSelectedWashLabels() {
  if (labelExportBusy || washPrintBatchBusy || !requireClient()) return;
  if (!currentUser) return alert("请先登录后台账号");
  const rows = labelVisibleRows.filter((row) => labelSelectedItems.has(row.id)).sort(compareWashLabelRows);
  if (!rows.length) return setMessage("labelReviewMessage", "请先勾选需要补打的水洗标。", "warn");
  labelExportBusy = true;
  updateLabelSelectionUi();
  try {
    await ensureXlsx();
    const numbered = await withIssuedWashLabelBarcodes(rows, compareWashLabelRows);
    writeWashLabelExport(await withLatestWashLabelPhones(numbered), "所选水洗标", `事事通水洗标清单-所选${rows.length}个-${todayDate()}.xlsx`);
    setMessage("labelReviewMessage", `已导出所选 ${rows.length} 个水洗标，可使用原打印模板补打。`, "success");
  } catch (error) {
    setMessage("labelReviewMessage", `导出失败：${error?.message || "请稍后重试"}`, "warn");
  } finally {
    labelExportBusy = false;
    updateLabelSelectionUi();
  }
}

async function createWashPrintBatch() {
  if (washPrintBatchBusy || labelExportBusy || mergeWashLabelExportBusy || !canUseWashPrintBatches() || !requireClient()) return;
  if (washOrderImportBusy) return setMessage("washPrintBatchMessage", "请等本次订单导入完成后再创建打印批次。", "warn");
  const rows = labelVisibleRows.filter((row) => labelSelectedItems.has(row.id)).sort(compareWashLabelRows);
  if (!rows.length || rows.some((row) => row.print_batch_id)) return;
  const ids = rows.map((row) => row.id);
  const selection = JSON.stringify(ids);
  if (washPrintBatchRequest?.selection !== selection) washPrintBatchRequest = { selection, id: crypto.randomUUID() };
  washPrintBatchBusy = true;
  updateLabelSelectionUi();
  setMessage("washPrintBatchMessage", "正在保存打印批次…", "hint");
  let batch;
  let message;
  let type;
  try {
    await ensureXlsx();
    const { data, error } = await sb.rpc("create_wash_label_print_batch", {
      p_batch_id: washPrintBatchRequest.id,
      p_ordered_item_ids: ids,
      p_route_snapshots: Object.fromEntries(rows.map((row) => [row.id, row.route_snapshot])),
    });
    if (error) throw new Error(error.code === "PGRST202" ? "请先在当前业务库启用水洗标打印批次。" : error.message);
    if (!data?.id) throw new Error("未收到批次结果，请重试或刷新已保存的批次。");
    batch = data;
    selectedWashPrintBatchId = batch.id;
    washPrintBatchRequest = null;
    const barcodes = new Map((batch.labels || []).map((label) => [label.item_id, label.barcode]));
    if (rows.some((row) => !barcodes.get(row.id))) throw new Error("未收到完整的条码，请从已保存的批次补打。");
    const numbered = rows.map((row) => ({ ...row, 条形编码: barcodes.get(row.id) }));
    await writeWashPrintBatch(batch, numbered);
    message = `已保存并导出 ${washPrintBatchLabel(batch)}，共 ${rows.length} 个水洗标。`;
    type = "success";
  } catch (error) {
    message = batch
      ? `已保存 ${washPrintBatchLabel(batch)}。本次导出失败，可点「补打整批」。${error.message}`
      : `创建打印批次失败：${error.message}`;
    type = "warn";
  } finally {
    if (batch) {
      try {
        await loadLabels({ fresh: true });
      } catch {
        message += " 请刷新页面读取已保存的批次。";
      }
    }
    washPrintBatchBusy = false;
    updateLabelSelectionUi();
    setMessage("washPrintBatchMessage", message, type);
  }
}

async function reprintWashPrintBatch() {
  if (washPrintBatchBusy || labelExportBusy || mergeWashLabelExportBusy || !canUseWashPrintBatches() || !requireClient()) return;
  const batch = washPrintBatches.get(selectedWashPrintBatchId);
  if (!batch?.count) return;
  washPrintBatchBusy = true;
  updateLabelSelectionUi();
  setMessage("washPrintBatchMessage", "正在读取本批水洗标…", "hint");
  try {
    await ensureXlsx();
    const { rows, error } = await loadWashLabelRows(sb, { printBatchId: batch.id });
    if (error) throw new Error(error.message);
    const batchRows = rows.filter((row) => row.print_batch_id === batch.id).sort((a, b) => a.print_position - b.print_position);
    if (!batchRows.length) throw new Error("本批次已没有可补打的水洗标。");
    await writeWashPrintBatch(batch, batchRows);
    setMessage("washPrintBatchMessage", `已导出 ${washPrintBatchLabel(batch)}，共 ${batchRows.length} 个水洗标。`, "success");
  } catch (error) {
    setMessage("washPrintBatchMessage", `补打失败：${error.message}`, "warn");
  } finally {
    washPrintBatchBusy = false;
    updateLabelSelectionUi();
  }
}

async function writeWashPrintBatch(batch, rows) {
  const name = washPrintBatchLabel(batch);
  writeWashLabelExport(await withLatestWashLabelPhones(rows), name, `事事通水洗标清单-${name}.xlsx`, name);
}

async function withLatestWashLabelPhones(rows) {
  const orderIds = [...new Set(rows.map((row) => row.order_id))];
  const phones = new Map();
  for (const group of chunkArray(orderIds, 80)) {
    const { data, error } = await sb.from("orders").select("id,phone").in("id", group);
    if (error) throw error;
    for (const order of data || []) phones.set(order.id, order.phone || "");
  }
  if (orderIds.some((id) => !phones.has(id))) throw new Error("部分订单已移除或不可读取，请刷新水洗标后重试。");
  return rows.map((row) => ({ ...row, 电话: phones.get(row.order_id) }));
}

function writeWashLabelExport(rows, sheetName, fileName, printBatchLabel = "") {
  if (rows.some((row) => pendingWashLabelPrefix(row.条形编码))) {
    throw new Error("有水洗标尚未分配正式条码，请重新导出。");
  }
  const exportRows = rows.map((row, index) => ({
    序号: printBatchLabel && /^[0-9]{9,}$/.test(row.条形编码) ? Number(row.条形编码.slice(6)) : index + 1,
    批次: printBatchLabel || `${row.batch_date}（${row.batch_label}）`,
    条形编码: row.条形编码,
    所属商家: row.所属商家,
    姓名: row.姓名,
    电话: row.电话,
    校区: row.校区,
    物品: row.物品,
    结算品类: row.settlement_label,
    结算确认状态: row.settlement_confirmed ? "已确认" : "待确认",
    实付款: row.实付款,
    下单时间: row.下单时间,
    售后电话: row.售后电话,
  }));
  const sheet = XLSX.utils.json_to_sheet(exportRows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, sheet, sheetName);
  XLSX.writeFile(workbook, fileName);
}

function canDeleteOrder() {
  return APP_MODE === "admin" && currentProfile?.role === "admin" && Boolean(currentUser) && isWashLabelBusinessProject();
}

const orderDeletesBusy = new Set();

async function deleteOrderFromDialog(order, button) {
  if (!sb || !canDeleteOrder() || !order.id || orderDeletesBusy.has(order.id)) return;
  const voucherNotice = order.source === "douyin" ? "\n此订单的抖音券码仍会保留登记记录。" : "";
  if (!confirm(`确定永久删除订单 ${order.order_no}？\n此订单的物品、水洗标、取送任务和相关记录会一起删除。此操作无法撤销。${voucherNotice}`)) return;

  const dialog = $("orderDialog");
  const activeDeleteButton = () => {
    const current = dialog?.querySelector("[data-delete-order]");
    return dialog?.open && current?.dataset.deleteOrder === order.id ? current : null;
  };
  orderDeletesBusy.add(order.id);
  button.disabled = true;
  setMessage("orderDeleteMessage", "正在删除订单…");
  try {
    const { data, error } = await sb.from("orders").delete().eq("id", order.id).select("id").maybeSingle();
    if (error) throw error;
    if (data?.id !== order.id) throw new Error("未找到可删除的订单，请刷新后核对。");
  } catch (error) {
    const messageId = activeDeleteButton() ? "orderDeleteMessage" : "adminOrderDeleteStatus";
    setMessage(messageId, `未确认删除：${error?.message || "请刷新后核对。"}`, "warn");
    return;
  } finally {
    orderDeletesBusy.delete(order.id);
    button.disabled = false;
    const current = activeDeleteButton();
    if (current) current.disabled = false;
  }

  if (activeDeleteButton()) dialog.close();
  setMessage("adminOrderDeleteStatus", `已删除订单 ${order.order_no}。`, "success");
  try {
    await refreshAll();
  } catch (error) {
    console.error(error);
    setMessage("adminOrderDeleteStatus", `已删除订单 ${order.order_no}，列表刷新失败，请手动刷新。`, "warn");
  }
}

async function showOrderDetail(orderId, { canPaint = () => true, orderResult: savedOrder } = {}) {
  const [orderResult, itemResult, logResult] = await Promise.all([
    savedOrder || sb.from("orders").select("*").eq("id", orderId).maybeSingle(),
    sb.from("order_items").select("*").eq("order_id", orderId).order("barcode"),
    sb.from("status_logs").select("*").eq("order_id", orderId).order("created_at", { ascending: false }).limit(50),
  ]);
  if (!canPaint()) return;
  if (orderResult.error || !orderResult.data) return alert(orderResult.error?.message || "订单不存在");
  const order = orderResult.data;
  const canEditItemStatus = APP_MODE === "admin" && currentProfile?.role === "admin";
  const canEditAddress = canEditItemStatus;
  const orderImages = collectOrderImages({ order_items: itemResult.data || [] });
  const groupedStatusLogs = groupOrderStatusLogs(logResult.data || []);
  $("orderDialogTitle").textContent = `订单详情：${order.order_no}`;
  $("orderDialogBody").innerHTML = `
    <section class="panel order-detail-overview">
      <h3>${escapeHtml(order.customer_name)} · <span data-order-phone-display>${escapeHtml(order.phone)}</span></h3>
      <p class="order-detail-address" data-order-address-display>${escapeHtml(order.address || "")}</p>
      <p class="order-detail-facts"><span data-order-dorm-display>宿舍：${escapeHtml(`${order.school || ""}${orderCampusName(order)}${order.building || ""}`)}</span><span>状态：${escapeHtml(order.order_status || "")}</span><span>金额：${escapeHtml(order.paid_amount ?? "")}</span>${order.source === "douyin" ? "<span>来源：抖音团购</span>" : ""}</p>
      ${order.pay_time || order.order_time ? `<p class="hint order-detail-facts">${order.pay_time ? `<span>付款：${escapeHtml(formatDateTime(order.pay_time, true))}</span>` : ""}${order.order_time ? `<span>下单：${escapeHtml(formatDateTime(order.order_time, true))}</span>` : ""}</p>` : ""}
      <p class="warn${order.exception_note ? "" : " hidden"}" data-order-exception-display>${order.exception_note ? `异常：${escapeHtml(order.exception_note)}` : ""}</p>
      ${canEditItemStatus ? feeMarkup(feeWarnings(itemResult.data)) : ""}
      <div class="order-detail-items">
      <h3 id="orderItemTableTitle">物品 / 水洗标（${(itemResult.data || []).length}）</h3>
      <p class="hint order-item-scroll-hint">左右滑动查看完整表格。</p>
      <div class="table-wrap" role="region" aria-labelledby="orderItemTableTitle" tabindex="0">
        <table class="order-item-table">
          <thead><tr>
            <th scope="col">水洗标</th><th scope="col">商品</th><th scope="col">规格</th>
            <th scope="col">结算品类</th><th scope="col">状态</th><th scope="col">图片</th>
            ${canEditItemStatus ? '<th scope="col">操作</th>' : ""}
          </tr></thead>
          <tbody>${(itemResult.data || []).map((item) => {
            const barcode = displayWashLabelBarcode(item.barcode);
            const awaitingRetry = item.item_status === "待补取";
            const settlement = resolvedSettlementCategory(item);
            const settlementLabel = settlementDisplayLabel(item, false, settlement);
            return `<tr>
              <td class="order-item-nowrap">${escapeHtml(barcode)}</td>
              <td>${escapeHtml(item.product_name)}</td><td>${escapeHtml(item.spec)}</td>
              <td>${escapeHtml(settlementLabel)}${settlement.confirmed || settlementLabel === "待确认" ? "" : "（待确认）"}</td>
              <td class="order-item-nowrap">${canEditItemStatus ? `
                <select class="input compact-input order-item-status-select" aria-label="水洗标 ${escapeHtml(barcode)} 状态"
                  data-order-item-status="${escapeHtml(item.id)}" data-order-id="${escapeHtml(order.id)}"
                  data-item-barcode="${escapeHtml(item.barcode)}" data-original-status="${escapeHtml(item.item_status)}">
                  ${awaitingRetry ? '<option value="待补取" selected disabled>待补取</option>' : ""}
                  ${ITEM_EDITABLE_STATUSES.map((status) => `<option value="${escapeHtml(status)}" ${status === item.item_status ? "selected" : ""}>${escapeHtml(status)}</option>`).join("")}
                </select>
                ${awaitingRetry ? '<small class="hint order-item-status-hint">由补取任务控制</small>' : ""}
              ` : escapeHtml(item.item_status)}</td>
              <td class="order-item-nowrap">${item.image_links ? `<a href="${escapeHtml(item.image_links.split("\n")[0])}" target="_blank">查看</a>` : ""}</td>
              ${canEditItemStatus ? `<td class="order-item-nowrap">${["待取件", "未找到", "待补取", "已取件"].includes(item.item_status)
                ? `<button class="ghost small-btn" type="button" data-schedule-retry-item="${escapeHtml(item.id)}" data-retry-order="${escapeHtml(order.id)}">安排补取</button>`
                : ""}<button class="ghost small-btn" type="button" data-factory-item="${escapeHtml(item.id)}" data-factory-barcode="${escapeHtml(item.barcode || "")}">发给工厂</button></td>` : ""}
            </tr>`;
          }).join("")}</tbody>
        </table>
      </div>
      ${canEditItemStatus ? '<p class="hint order-detail-status-help">修改只影响当前水洗标；整单状态按所有水洗标的最慢进度汇总。</p>' : ""}
      </div>
      ${canEditOrderPhone() || canEditAddress || canDeleteOrder() ? '<details class="order-detail-tools"><summary>订单操作</summary>' : ""}
      ${canEditOrderPhone() ? `<details class="order-address-editor">
        <summary>编辑联系电话</summary>
        <form data-order-phone-form>
          <label class="field-group"><span>客户手机号</span><input class="input" name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="24" value="${escapeHtml(order.phone)}" placeholder="11 位手机号" /></label>
          <div class="actions"><button type="submit">保存手机号</button></div>
          <div data-order-phone-message aria-live="polite"></div>
        </form>
      </details>` : ""}
      ${canEditAddress ? `<details class="order-address-editor">
        <summary>编辑订单地址</summary>
        <div class="edit-grid order-address-grid">
          <label class="field-group order-address-full"><span>完整地址</span><input class="input" data-detail-address="${escapeHtml(order.id)}" value="${escapeHtml(order.address || "")}" placeholder="完整收货地址" /></label>
          <label class="field-group"><span>学校</span><input class="input" data-detail-school="${escapeHtml(order.id)}" value="${escapeHtml(order.school || "")}" placeholder="学校" /></label>
          <label class="field-group"><span>校区</span><input class="input" data-detail-campus="${escapeHtml(order.id)}" value="${escapeHtml(orderCampusName(order))}" placeholder="校区" /></label>
          <label class="field-group"><span>楼栋 / 地点</span><input class="input" data-detail-building="${escapeHtml(order.id)}" value="${escapeHtml(order.building || "")}" placeholder="楼栋或固定取件地点" /></label>
        </div>
        <div class="actions"><button type="button" data-save-order-address="${escapeHtml(order.id)}">保存地址</button></div>
        <div data-order-address-message="${escapeHtml(order.id)}" aria-live="polite"></div>
      </details>` : ""}
      ${canDeleteOrder() ? `<div class="actions"><button class="ghost danger" type="button" data-delete-order="${escapeHtml(order.id)}" ${orderDeletesBusy.has(order.id) ? "disabled" : ""}>删除订单</button></div>
      <div id="orderDeleteMessage" aria-live="polite"></div>` : ""}
      ${canEditOrderPhone() || canEditAddress || canDeleteOrder() ? "</details>" : ""}
    </section>
    <section class="panel order-detail-photos">
      <div class="order-detail-photo-heading"><h3>订单图片（${orderImages.length}）</h3>${previewButton(`detail-${order.id}`, orderImages)}</div>
      ${orderImages.length ? "" : '<p class="hint">暂无订单图片，可由后台补传。</p>'}
      ${canEditItemStatus ? `<details class="order-detail-tools"><summary>补传订单图片</summary><label class="field-group"><span>选择图片</span><input class="input" type="file" accept="image/jpeg,image/png,image/webp" multiple data-order-photo-files="${escapeHtml(order.id)}" /></label>
      <p class="hint">一次最多 6 张，支持 JPG、PNG、WebP；原图每张不超过 10MB，自动压缩后保存不超过 800KB。追加到本单所有物品，保留原图，不改变订单状态。</p>
      <div class="actions"><button type="button" data-upload-order-photos="${escapeHtml(order.id)}">上传订单图片</button></div>
      <div data-order-photo-message="${escapeHtml(order.id)}" aria-live="polite"></div></details>` : ""}
    </section>
    <section class="panel">
      <h3>状态时间线</h3>
      <ul class="timeline order-timeline">${groupedStatusLogs.map((entry) => {
        const itemCount = new Set(entry.logs.map((log) => log.item_id).filter(Boolean)).size;
        const itemLabel = itemCount ? `${itemCount} 件物品` : `${entry.logs.length} 条记录`;
        const mergedLabel = entry.logs.length > 1
          ? entry.status === "已送达" && entry.note.startsWith("配送员整单确认本次送达")
            ? `整单事件 · ${itemLabel} · 已合并旧重复记录`
            : `同一时间合并 ${entry.logs.length} 条记录${itemCount ? ` · ${itemLabel}` : ""}`
          : "";
        return `<li>
          <div class="order-timeline-heading"><strong>${escapeHtml(entry.status)}</strong><time>${escapeHtml(entry.time)}</time></div>
          ${mergedLabel ? `<span class="order-timeline-merged">${escapeHtml(mergedLabel)}</span>` : ""}
          ${renderOrderTimelineNote(entry)}
          ${entry.barcodes.length ? `<small>水洗标：${escapeHtml(entry.barcodes.slice(0, 4).join("、"))}${entry.barcodes.length > 4 ? ` 等 ${entry.barcodes.length} 个` : ""}</small>` : ""}
        </li>`;
      }).join("") || '<li class="order-timeline-empty">暂无记录</li>'}</ul>
    </section>`;
  $("orderDialogBody").querySelector("[data-order-phone-form]")?.addEventListener("submit", (event) => saveOrderPhoneFromDialog(event, order));
  $("orderDialogBody").querySelector("[data-delete-order]")?.addEventListener("click", (event) => deleteOrderFromDialog(order, event.currentTarget));
  if (!$("orderDialog").open) {
    $("orderDialog").showModal();
    $("orderDialog").scrollTop = 0;
  }
}

function deliveryProofFromNote(note) {
  if (!note?.startsWith("配送员整单确认本次送达")) return null;
  const match = /[；;]\s*(送达凭证|送达照片)[：:]\s*(\S+)\s*$/.exec(note);
  if (!match) return null;
  const [, label, value] = match;
  const code = /^[a-f0-9]{10}$/i.test(value) ? value.toLowerCase() : "";
  const url = !code && label === "送达照片" ? legacyDeliveryPhotoUrl(value) : "";
  return code || url ? { code, url, note: note.slice(0, match.index).replace("配送员整单确认本次送达", "配送员整单确认送达") } : null;
}

function renderInlineDeliveryProof(proof) {
  if (!proof) return "";
  return `<details class="inline-delivery-proof" data-inline-delivery-proof data-proof-code="${escapeHtml(proof.code)}" data-proof-url="${escapeHtml(proof.url)}">
    <summary>查看送达凭证</summary>
    <div class="inline-delivery-proof-content" data-inline-proof-content aria-live="polite"></div>
  </details>`;
}

function renderOrderTimelineNote({ status, note }) {
  if (!note) return "";
  const proof = status === "已送达" ? deliveryProofFromNote(note) : null;
  const displayNote = proof?.note || note.replace(/^配送员整单确认本次送达/, "配送员整单确认送达");
  return `<p>${escapeHtml(displayNote)}</p>${renderInlineDeliveryProof(proof)}`;
}

function legacyDeliveryPhotoUrl(value) {
  try {
    const url = new URL(value);
    const bucketPath = `/storage/v1/object/public/${RETURN_DELIVERY_BUCKET}/`;
    return url.protocol === "https:" && !url.username && !url.password &&
      url.origin === new URL(loadConfig().url).origin &&
      url.pathname.startsWith(bucketPath) && url.pathname.length > bucketPath.length
      ? url.href : "";
  } catch {
    return "";
  }
}

function groupOrderStatusLogs(logs) {
  const groups = new Map();
  for (const log of logs) {
    const time = formatDateTime(log.created_at, true) || "时间未知";
    const note = log.note || "";
    const key = JSON.stringify([log.status || "", note, time]);
    const existing = groups.get(key);
    if (existing) {
      existing.logs.push(log);
      if (log.barcode && !existing.barcodes.includes(log.barcode)) existing.barcodes.push(log.barcode);
    } else {
      groups.set(key, {
        status: log.status || "状态更新",
        note,
        time,
        logs: [log],
        barcodes: log.barcode ? [log.barcode] : [],
      });
    }
  }
  return [...groups.values()];
}

const orderPhotoUploadsBusy = new Set();
const preparedPhotos = new WeakMap();
let photoPreparationQueue = Promise.resolve();

function prepareSelectedPhoto(file) {
  if (!file || file.size <= RETURN_DELIVERY_TARGET_BYTES) return Promise.resolve(file);
  if (!preparedPhotos.has(file)) {
    const prepared = photoPreparationQueue.then(() => prepareReturnDeliveryPhoto(file));
    preparedPhotos.set(file, prepared);
    // Only decode one full-resolution image at a time on the phone.
    photoPreparationQueue = prepared.then(() => {}, () => {});
  }
  return preparedPhotos.get(file);
}

async function uploadEvidencePhotos({
  files, bucket, makePath, onProgress, isCurrent, uploadedPaths = [], savedFiles,
}) {
  const paths = new Array(files.length);
  let nextIndex = 0;
  let completed = 0;
  let failure = null;
  async function uploadNext() {
    while (!failure && nextIndex < files.length) {
      const index = nextIndex++;
      const file = files[index];
      try {
        const prepared = await prepareSelectedPhoto(file);
        if (failure || !isCurrent()) return;
        if (prepared.size > RETURN_DELIVERY_STORED_MAX_BYTES) {
          throw new Error(`第 ${index + 1} 张压缩后仍超过 800KB，请换一张图片。`);
        }
        let path = savedFiles?.get(file);
        if (!path) {
          path = makePath(prepared);
          const { error } = await bucket.upload(path, prepared, { contentType: prepared.type || "image/jpeg", upsert: false });
          if (error) throw new Error(`第 ${index + 1} 张上传失败：${error.message || error}`);
          uploadedPaths.push(path);
          savedFiles?.set(file, path);
        }
        paths[index] = path;
        completed += 1;
        if (isCurrent()) onProgress(completed, files.length);
      } catch (error) {
        failure ??= error;
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(2, files.length) }, uploadNext));
  if (failure) throw failure;
  return paths;
}

function validOrderPhoto(file) {
  return ["image/jpeg", "image/png", "image/webp"].includes(file.type) && file.size <= RETURN_DELIVERY_MAX_BYTES;
}

async function uploadOrderPhotosFromDialog(orderId) {
  if (APP_MODE !== "admin" || currentProfile?.role !== "admin" || orderPhotoUploadsBusy.has(orderId)) return;
  const input = document.querySelector(`[data-order-photo-files="${orderId}"]`);
  const button = document.querySelector(`[data-upload-order-photos="${orderId}"]`);
  const message = document.querySelector(`[data-order-photo-message="${orderId}"]`);
  const files = Array.from(input?.files || []);
  const client = sb;
  const profileId = currentProfile?.id;
  const isCurrent = () => sb === client && currentProfile?.id === profileId && currentProfile?.role === "admin";
  const showMessage = (value) => { if (message && isCurrent()) message.textContent = value; };
  if (!files.length || files.length > 6) return showMessage("请选择 1～6 张订单照片。");
  if (!files.every(validOrderPhoto)) {
    return showMessage("请选择 JPG、PNG 或 WebP 图片，每张原图不能超过 10MB。");
  }
  orderPhotoUploadsBusy.add(orderId);
  if (button) button.disabled = true;
  if (input) input.disabled = true;
  const uploadedPaths = [];
  let linksMayBeSaved = false;
  showMessage(`正在准备 ${files.length} 张图片…`);
  try {
    const initial = await client.from("order_items").select("id").eq("order_id", orderId);
    if (!isCurrent()) return;
    if (initial.error) throw initial.error;
    if (!initial.data?.length) throw new Error("此订单没有物品，暂时无法关联图片。");
    const bucket = client.storage.from(RETURN_DELIVERY_BUCKET);
    const paths = await uploadEvidencePhotos({
      files, bucket, isCurrent, uploadedPaths,
      makePath: (file) => `order-photos/${orderId}/${crypto.randomUUID()}-${safeEvidenceFileName(file.name)}`,
      onProgress: (done, total) => showMessage(`已上传 ${done}/${total} 张图片…`),
    });
    if (!isCurrent()) return;
    const urls = paths.map((path) => {
      const url = bucket.getPublicUrl(path)?.data?.publicUrl;
      if (!url) throw new Error("无法生成图片链接。");
      return url;
    });
    showMessage("正在关联订单图片…");
    const latest = await client.from("order_items").select("id,image_links").eq("order_id", orderId);
    if (!isCurrent()) return;
    if (latest.error) throw latest.error;
    if (!latest.data?.length) throw new Error("订单物品已变更，请刷新后重试。");
    for (const item of latest.data) {
      const merged = [...new Set([...text(item.image_links).split(/[\n,，\s]+/).filter(Boolean), ...urls])].join("\n");
      let update = client.from("order_items").update({ image_links: merged }).eq("id", item.id).eq("order_id", orderId);
      update = item.image_links == null ? update.is("image_links", null) : update.eq("image_links", item.image_links);
      // A lost response can occur after a successful write: never delete potentially referenced photos.
      linksMayBeSaved = true;
      const result = await update.select("id");
      if (!isCurrent()) return;
      if (result.error) throw result.error;
      if (!result.data?.length) throw new Error("订单图片刚被其他人修改，请刷新详情核对后再补传。");
    }
    const confirmation = `已补传 ${urls.length} 张图片，配送员和工厂端刷新后即可查看。`;
    showMessage(confirmation);
    await insertLog({ orderId, status: "后台补传订单图片", note: `补传 ${urls.length} 张订单照片，保留原有图片。` });
    if (!isCurrent() || input?.closest?.("dialog")?.open === false || document.querySelector(`[data-order-photo-files="${orderId}"]`) !== input) return;
    await showOrderDetail(orderId);
    const resultMessage = document.querySelector(`[data-order-photo-message="${orderId}"]`);
    if (resultMessage && isCurrent()) {
      resultMessage.textContent = confirmation;
      resultMessage.closest?.("details")?.setAttribute("open", "");
    }
  } catch (error) {
    showMessage(`${linksMayBeSaved ? "部分图片可能已保存，请重新打开详情核对后再操作。" : "上传未完成。"}${error.message || error}`);
  } finally {
    if (!linksMayBeSaved && uploadedPaths.length && isCurrent()) {
      await client.storage.from(RETURN_DELIVERY_BUCKET).remove(uploadedPaths).catch(() => {});
    }
    orderPhotoUploadsBusy.delete(orderId);
    if (button) button.disabled = false;
    if (input) input.disabled = false;
  }
}

function canEditOrderPhone() {
  return APP_MODE === "admin" && currentProfile?.role === "admin"
    && loadConfig().url.replace(/\/+$/, "") === TEMP_SUPABASE_CONFIG.url;
}

const orderPhoneEditsBusy = new Set();

async function saveOrderPhoneFromDialog(event, order) {
  event.preventDefault();
  if (!sb || !currentUser || !canEditOrderPhone() || orderPhoneEditsBusy.has(order.id)) return;
  const form = event.currentTarget;
  const input = form.elements.namedItem("phone");
  const button = form.querySelector('button[type="submit"]');
  const message = form.querySelector("[data-order-phone-message]");
  const showMessage = (value, tone = "hint") => {
    message.className = tone;
    message.textContent = value;
  };
  const phone = normalizeOrderMobile(input.value);
  if (!phone) return showMessage("请输入正确的 11 位手机号。", "warn");
  if (phone === order.phone) return showMessage("手机号没有变化。");

  orderPhoneEditsBusy.add(order.id);
  input.disabled = button.disabled = true;
  showMessage("正在保存手机号…");
  let saved;
  try {
    const update = sb.from("orders").update({ phone, updated_at: new Date().toISOString() }).eq("id", order.id);
    const { data, error } = await (order.phone == null ? update.is("phone", null) : update.eq("phone", order.phone))
      .select("id,phone,updated_at").maybeSingle();
    if (error) throw error;
    if (!data) return showMessage("手机号已被修改或订单不可编辑，请重新打开详情核对。", "warn");
    saved = data;
  } catch (error) {
    return showMessage(`未能确认保存，请重新打开详情核对。${error?.message ? ` ${error.message}` : ""}`, "warn");
  } finally {
    orderPhoneEditsBusy.delete(order.id);
    input.disabled = button.disabled = false;
  }
  Object.assign(order, saved);
  input.value = saved.phone;
  form.closest("section").querySelector("[data-order-phone-display]").textContent = saved.phone;
  const cachedOrder = orderManagementRows.find((row) => row.id === order.id);
  if (cachedOrder) {
    Object.assign(cachedOrder, saved);
    applyOrderFilters();
  }
  for (const row of labelReviewRows) {
    if (row.order_id === order.id) row.电话 = saved.phone;
  }
  for (const cell of document.querySelectorAll("[data-label-phone-order]")) {
    if (cell.dataset.labelPhoneOrder === order.id) cell.textContent = saved.phone;
  }
  showMessage("手机号已保存。客户可用新号码查单，配送员刷新后可看到新号码。", "success");
  await insertLog({ orderId: order.id, status: "后台修改联系电话", note: "已更正订单联系电话。" }).catch(() => {});
}

async function saveOrderAddressFromDialog(orderId) {
  if (APP_MODE !== "admin" || currentProfile?.role !== "admin") return;
  const address = text(document.querySelector(`[data-detail-address="${orderId}"]`)?.value);
  const school = text(document.querySelector(`[data-detail-school="${orderId}"]`)?.value);
  const campus = canonicalCampusName(document.querySelector(`[data-detail-campus="${orderId}"]`)?.value, school);
  const building = text(document.querySelector(`[data-detail-building="${orderId}"]`)?.value);
  const messageTarget = document.querySelector(`[data-order-address-message="${orderId}"]`);
  if (!address || !school || !campus || !building || /未识别/.test(`${school}${campus}${building}`)) {
    if (messageTarget) messageTarget.innerHTML = '<p class="warn">请填写完整地址、学校、校区和楼栋 / 地点。</p>';
    return;
  }
  const saveButton = document.querySelector(`[data-save-order-address="${orderId}"]`);
  if (!saveButton || saveButton.disabled) return;
  const client = sb;
  const userId = currentUser?.id;
  const isCurrent = () => client === sb && userId === currentUser?.id;
  saveButton.disabled = true;
  saveButton.textContent = "保存中…";
  try {
    const { data: currentOrder, error: readError } = await client.from("orders").select("exception_note").eq("id", orderId).maybeSingle();
    if (!isCurrent()) return;
    if (readError || !currentOrder) throw readError || new Error("订单不存在");
    const patch = {
      address, school, campus, building,
      exception_note: cleanRecognitionNote(currentOrder.exception_note || ""),
      updated_at: new Date().toISOString(),
    };
    let update = client.from("orders").update(patch).eq("id", orderId);
    update = currentOrder.exception_note == null ? update.is("exception_note", null) : update.eq("exception_note", currentOrder.exception_note);
    const { data, error } = await update.select("id,address,school,campus,building,exception_note,updated_at").maybeSingle();
    if (!isCurrent()) return;
    if (error || !data) throw error || new Error("订单刚刚被更新，请重新打开详情核对。");
    updateCachedAdminOrder(orderId, data);
    invalidateAdminOrderReads();
    scheduleAdminOrderStats(client, userId);
    if (saveButton.isConnected) {
      const overview = saveButton.closest(".order-detail-overview");
      overview.querySelector("[data-order-address-display]").textContent = data.address;
      overview.querySelector("[data-order-dorm-display]").textContent = `宿舍：${data.school}${orderCampusName(data)}${data.building}`;
      const exception = overview.querySelector("[data-order-exception-display]");
      exception.textContent = data.exception_note ? `异常：${data.exception_note}` : "";
      exception.classList.toggle("hidden", !data.exception_note);
      if (messageTarget) messageTarget.innerHTML = '<p class="success">地址已保存。</p>';
    }
    void insertLog({ orderId, status: "后台编辑地址", note: `${school}/${campus}/${building}；${address}` }).then((result) => {
      if (result?.error) console.warn(result.error);
    }).catch(console.warn);
  } catch (error) {
    if (isCurrent() && messageTarget) messageTarget.innerHTML = `<p class="warn">保存失败：${escapeHtml(error.message || error)}</p>`;
  } finally {
    saveButton.disabled = false;
    saveButton.textContent = "保存地址";
  }
}

function courierSearchKeyword() {
  return text($("courierSearch")?.value).toLowerCase();
}

function matchSearch(content) {
  const keyword = courierSearchKeyword();
  return !keyword || content.toLowerCase().includes(keyword);
}

function smsComposeHref(phone, message) {
  const smsSeparator = /iPad|iPhone|iPod/i.test(navigator.userAgent) ? "&" : "?";
  return `sms:${escapeHtml(phone)}${smsSeparator}body=${encodeURIComponent(message)}`;
}

function contactButtons(phone, message, smsLabel = "发短信") {
  return `<div class="actions"><a class="button-link" href="tel:${escapeHtml(phone)}">打电话</a><a class="button-link" href="${smsComposeHref(phone, message)}">${escapeHtml(smsLabel)}</a></div>`;
}

function areaLabel(value, fallback) {
  return text(value) || fallback;
}

function compareNaturalText(left, right) {
  return naturalTextCollator.compare(text(left), text(right));
}

function orderRouteParts(order = {}) {
  return {
    school: areaLabel(order.school, "学校未识别"),
    campus: areaLabel(orderCampusName(order), "校区未识别"),
    building: areaLabel(order.building, "楼栋未识别"),
  };
}

function orderRouteKey(order = {}) {
  const route = orderRouteParts(order);
  return [route.school, route.campus, route.building].map(encodeURIComponent).join("|");
}

function compareOrderRoute(leftOrder = {}, rightOrder = {}) {
  const left = orderRouteParts(leftOrder);
  const right = orderRouteParts(rightOrder);
  return compareNaturalText(left.school, right.school)
    || compareNaturalText(left.campus, right.campus)
    || compareNaturalText(left.building, right.building);
}

function sortedOrderItems(order = {}) {
  return [...(Array.isArray(order.order_items) ? order.order_items : [])]
    .sort((left, right) => compareNaturalText(left.barcode, right.barcode));
}

function firstOrderBarcode(order = {}) {
  return sortedOrderItems(order)[0]?.barcode || "";
}

function comparePickupRecords(left, right) {
  const leftOrder = left.order || {};
  const rightOrder = right.order || {};
  return compareOrderRoute(leftOrder, rightOrder)
    || Number(Boolean(right.isRetry)) - Number(Boolean(left.isRetry))
    || compareNaturalText(left.task?.pickup_date, right.task?.pickup_date)
    || compareNaturalText(left.items?.[0]?.barcode || firstOrderBarcode(leftOrder), right.items?.[0]?.barcode || firstOrderBarcode(rightOrder))
    || compareNaturalText(leftOrder.order_no, rightOrder.order_no)
    || compareNaturalText(leftOrder.customer_name, rightOrder.customer_name);
}

function pickupAreaAfterCurrent(areas) {
  if (!areas.length) return null;
  const current = courierActivePickupAreaKey.split("|").map((value) => {
    try {
      return decodeURIComponent(value);
    } catch (_) {
      return value;
    }
  });
  if (current.length !== 3) return areas[0];
  const next = areas.find((area) => {
    const schoolComparison = compareNaturalText(area.school, current[0]);
    if (schoolComparison) return schoolComparison > 0;
    const campusComparison = compareNaturalText(area.campus, current[1]);
    if (campusComparison) return campusComparison > 0;
    return compareNaturalText(area.building, current[2]) > 0;
  });
  return next || areas[0];
}

function ensureCourierActivePickupArea(areas) {
  if (!areas.length) {
    courierActivePickupAreaKey = "";
    return null;
  }
  const active = areas.find((area) => area.key === courierActivePickupAreaKey) || pickupAreaAfterCurrent(areas);
  courierActivePickupAreaKey = active.key;
  return active;
}

function pickupAreaLabel(area) {
  return `${area.school} / ${area.campus} / ${area.building}`;
}

function collectOrderImages(order) {
  const items = Array.isArray(order.order_items) ? order.order_items : [];
  return [...new Set(items.flatMap((item) => text(item.image_links).split(/[\n,，\s]+/).filter((url) => /^https?:\/\//i.test(url))))];
}

function previewButton(key, images, label = "看图片") {
  if (!images.length) return "";
  imagePreviewMap.set(key, images);
  return `<button class="ghost" type="button" data-preview-images="${escapeHtml(key)}">${escapeHtml(label)}</button>`;
}

function ensureImageDialog() {
  let dialog = $("imagePreviewDialog");
  if (dialog) return dialog;
  dialog = document.createElement("dialog");
  dialog.id = "imagePreviewDialog";
  dialog.className = "modal image-modal";
  dialog.innerHTML = `
    <div class="modal-head">
      <h2>图片预览</h2>
      <button id="closeImagePreviewBtn" class="ghost" type="button">关闭</button>
    </div>
    <div id="imagePreviewBody" class="image-preview-body"></div>`;
  document.body.appendChild(dialog);
  $("closeImagePreviewBtn").addEventListener("click", () => dialog.close());
  return dialog;
}

function showImagePreview(key) {
  const images = imagePreviewMap.get(key) || [];
  if (!images.length) return alert("这个订单暂无图片");
  const dialog = ensureImageDialog();
  $("imagePreviewBody").innerHTML = `
    <p class="hint">单击查看缩略图，双击图片可在新窗口放大。</p>
    <div class="image-preview-grid">
      ${images.map((url, index) => `<img src="${escapeHtml(url)}" alt="订单图片 ${index + 1}" data-full-image="${escapeHtml(url)}" loading="lazy" />`).join("")}
    </div>`;
  dialog.showModal();
}

function selectedCourierPickupDate() {
  return $("courierPickupDate")?.value || "";
}

function resetCourierPickupDate() {
  courierDashboardFilter = "";
  courierOverdueFilter = "";
  courierActivePickupAreaKey = "";
  const input = $("courierPickupDate");
  if (input) input.value = "";
  const search = $("courierSearch");
  if (search) search.value = "";
  loadCourierTasks();
}

async function loadRowsById(createQuery) {
  const pageSize = 300;
  const rows = [];
  let lastId;
  try {
    for (;;) {
      let query = createQuery().order("id", { ascending: true }).limit(pageSize);
      if (lastId) query = query.gt("id", lastId);
      const { data, error } = await query;
      if (error) throw error;
      const page = data || [];
      rows.push(...page);
      if (page.length < pageSize) return { data: rows, error: null };
      lastId = page.at(-1).id;
    }
  } catch (error) {
    return { data: [], error };
  }
}

const COURIER_ORDER_FIELDS = "id,order_no,customer_name,phone,school,campus,building,address,exception_note";
const COURIER_ITEM_FIELDS = "id,order_id,barcode,image_links,product_name,spec,item_status,item_index";
const COURIER_RETURN_FIELDS = "id,status,outbound_date,updated_at,delivery_photo_path,delivery_short_code,delivered_at";

function courierTaskQuery(client, table, fields, statusFilter, dateColumn, history, date) {
  const query = client.from(table).select(fields);
  if (history) return query;
  const start = new Date(date + "T00:00:00");
  const end = new Date(start);
  end.setDate(end.getDate() + 1);
  return query.or([statusFilter, dateColumn + ".eq." + date,
    "and(updated_at.gte." + start.toISOString() + ",updated_at.lt." + end.toISOString() + ")"].join(","));
}

function courierHistoryReady(keyword) {
  const scope = courierTaskScope;
  return scope?.history && (!scope.historyKeyword || scope.historyKeyword === keyword);
}

async function readCourierHistoryCandidates(client, term, isCurrent) {
  const rows = { pickup: [], retries: [], returns: [] };
  let cursor = null;
  try {
    do {
      const { data, error } = await client.rpc("search_laundry_courier_history", { p_term: term, p_after: cursor });
      if (!isCurrent()) return null;
      if (["PGRST202", "42883"].includes(error?.code)) return { legacy: true };
      if (error) throw error;
      for (const key of Object.keys(rows)) {
        if (!Array.isArray(data?.[key])) throw new Error("配送历史返回格式有误");
        rows[key].push(...data[key]);
      }
      if (data.next_cursor && data.next_cursor === cursor) throw new Error("配送历史分页未前进");
      cursor = data.next_cursor;
    } while (cursor);
    return { rows };
  } catch (error) {
    return { error };
  }
}

function mergeCourierTaskRows(activeRows, historyRows) {
  if (!historyRows?.length) return activeRows;
  return [...new Map([...activeRows, ...historyRows].map((row) => [row.id, row])).values()];
}

function loadCourierTasks({ retryReady } = {}) {
  if (!sb) return;
  const client = sb;
  const userId = currentUser?.id;
  courierTaskReads += 1;
  return readCourierTasks(client, userId, retryReady).finally(() => { courierTaskReads -= 1; });
}

async function readCourierTasks(client, userId, retryReady, legacyHistory = false) {
  const version = ++courierTaskLoadVersion;
  const keyword = courierSearchKeyword();
  const history = Boolean(keyword);
  const candidateTerm = keyword.split(/\s+/).reduce((longest, term) => term.length > longest.length ? term : longest, "");
  const fastHistory = history && LAUNDRY_PERFORMANCE_READS_ENABLED && isWashLabelBusinessProject() && !legacyHistory;
  const isCurrent = () => version === courierTaskLoadVersion && client === sb && userId === currentUser?.id
    && (!fastHistory || keyword === courierSearchKeyword());
  const list = $("courierRouteTaskList");
  const date = selectedCourierPickupDate() || todayDate();
  if (list && !list.innerHTML) setMessage("courierRouteTaskList", "正在读取配送任务…");
  const read = (table, fields, status, dateColumn) =>
    loadRowsById(() => courierTaskQuery(client, table, fields, status, dateColumn, history && !fastHistory, date));
  const returnItemFields = COURIER_ITEM_FIELDS + ",wash_decision,orders(" + COURIER_ORDER_FIELDS + ")";
  if ($("courierOverdue") && (!history || !courierOverdueReady)) {
    loadOrderOverdueSnapshot({ refresh: !history }).then(({ error }) => {
      if (!isCurrent()) return;
      courierOverdueReadFailed = Boolean(error);
      courierOverdueReady = true;
      if (courierTaskScope?.client === client && courierTaskScope.userId === userId) renderCourierRouteTasks();
    });
  }
  const [pickup, retries, returns, historical] = await Promise.all([
    read("pickup_tasks", "id,status,pickup_date,updated_at,orders(" + COURIER_ORDER_FIELDS + ",order_items(" + COURIER_ITEM_FIELDS + "))",
      "status.in.(待取件,未找到)", "pickup_date"),
    Promise.resolve(retryReady).then(() => isCurrent() && retryPickupSchemaAvailable
      ? read("pickup_retry_tasks", "id,status,pickup_date,updated_at,reason,attempt_no,order_items(" + COURIER_ITEM_FIELDS + ",orders(" + COURIER_ORDER_FIELDS + "))",
        "status.in.(待补取,未找到)", "pickup_date")
      : { data: [], error: null }),
    read("return_tasks", COURIER_RETURN_FIELDS + ",order_items(" + returnItemFields + ")",
      "status.not.in.(已送达,已取消,异常)", "outbound_date"),
    fastHistory ? readCourierHistoryCandidates(client, candidateTerm, isCurrent) : null,
  ]);
  if (!isCurrent()) return;
  if (historical?.legacy) return readCourierTasks(client, userId, retryReady, true);
  courierTaskLoadErrors = [];
  for (const [label, result] of [["取件", pickup], ["补取", retries], ["送回", returns], ["历史", historical]]) {
    if (!result?.error) continue;
    courierTaskLoadErrors.push(label);
    console.error(`配送员端${label}任务加载失败`, result.error);
  }
  let pickupRows = mergeCourierTaskRows(pickup.data || [], historical?.rows?.pickup);
  let retryRows = mergeCourierTaskRows(retries.data || [], historical?.rows?.retries);
  let returnRows = mergeCourierTaskRows(returns.data || [], historical?.rows?.returns);
  let activeLabel = "";
  if (courierDashboardFilter === "pickup-today") {
    pickupRows = pickupRows.filter((task) => PICKUP_OPEN_STATUSES.has(text(task.status)));
    retryRows = retryRows.filter((task) => RETRY_PICKUP_OPEN_STATUSES.has(text(task.status)));
    returnRows = [];
    activeLabel = "驾驶舱筛选：全部未完成取件";
  } else if (courierDashboardFilter === "pending-return") {
    pickupRows = [];
    retryRows = [];
    returnRows = returnRows.filter((task) => task.status === "待送回");
    activeLabel = "驾驶舱筛选：待送回";
  }
  renderActiveFilter("courierActiveFilter", activeLabel, "courier");
  courierPickupTaskRows = pickupRows;
  courierRetryTaskRows = retryRows;
  courierReturnTaskRows = returnRows;
  courierTaskScope = courierTaskLoadErrors.length ? null : { client, userId, date, history, historyKeyword: fastHistory ? keyword : "" };
  renderCourierRouteTasks();

  // A partially delivered order still shows earlier returned items and their proof.
  if (history || !returnRows.length || courierDashboardFilter) return;
  const orderIds = [...new Set(returnRows.map((task) => task.order_items?.order_id).filter(Boolean))];
  const knownIds = new Set(returnRows.map(({ id }) => id));
  const related = [];
  for (let offset = 0; offset < orderIds.length; offset += 100) {
    const { data, error } = await loadRowsById(() => client.from("return_tasks")
      .select(COURIER_RETURN_FIELDS + ",order_items!inner(" + returnItemFields + ")")
      .in("order_items.order_id", orderIds.slice(offset, offset + 100))
      .in("status", [...COURIER_RETURN_FINISHED_STATUSES]));
    if (!isCurrent()) return;
    if (error) {
      courierTaskLoadErrors.push("送回历史");
      courierTaskScope = null;
      renderCourierRouteTasks();
      return;
    }
    related.push(...data.filter(({ id }) => !knownIds.has(id)));
  }
  if (related.length) {
    courierReturnTaskRows = returnRows.concat(related);
    renderCourierRouteTasks();
  }
}

function renderPickupCard(record, processed = false) {
  const { task, order, isRetry } = record;
  const sms = `【事事通】同学您好，事事洗护今晚将到${order.school || ""}${orderCampusName(order)}${order.building || ""}取件，请把衣物/鞋子装袋并放好姓名电话纸条。`;
  const images = collectOrderImages(order);
  const previewKey = `pickup-${task.id}`;
  if (images.length) imagePreviewMap.set(previewKey, images);
  const items = record.items || sortedOrderItems(order);
  const isBusy = courierPickupBusyTaskId === task.id;
  const processedClass = task.status === "已取件" ? "done" : task.status === "异常" || task.status === "未找到" ? "alert" : "";
  return `<article class="task-card pickup-task-card courier-route-card courier-pickup-card ${processedClass}" data-pickup-card="${escapeHtml(task.id)}" data-route-task-card="pickup-${escapeHtml(task.id)}" ${isBusy ? 'aria-busy="true"' : ""}>
    <div class="card-head"><h3>${escapeHtml(order.customer_name)} · ${escapeHtml(order.phone)}</h3><span>${escapeHtml(isBusy ? "提交中…" : task.status)}</span></div>
    ${processed ? "" : workOverdueBadge(courierPickupOverdue(record))}
    <p class="pickup-card-route">${isRetry ? `<b class="pickup-retry-tag">补取第 ${escapeHtml(task.attempt_no || 1)} 次</b>　${escapeHtml(task.pickup_date || "")}` : `本单 ${items.length} 件`}</p>
    <div class="courier-card-address courier-pickup-address"><span>取件地址</span><p>${escapeHtml(order.address || "未填写完整地址")}</p></div>
    <ul class="courier-item-list pickup-label-list">${items.map((item) => `<li><strong>${escapeHtml(displayWashLabelBarcode(item.barcode, "无条码"))}</strong><span>${escapeHtml(item.spec || item.product_name || "物品未填写")}</span><em>${escapeHtml(item.item_status || task.status)}</em></li>`).join("") || "<li><span>该订单尚未生成水洗标</span></li>"}</ul>
    ${order.exception_note ? `<p class="warn">备注：${escapeHtml(order.exception_note)}</p>` : ""}
    <div class="pickup-primary-tools">
      ${images.length ? `<button class="pickup-photo-button" type="button" data-preview-images="${escapeHtml(previewKey)}">看图片（${images.length}）</button>` : '<button class="ghost pickup-photo-button" type="button" disabled>暂无图片</button>'}
      <button class="ghost" type="button" data-detail="${escapeHtml(order.id)}">订单详情</button>
    </div>
    <details class="pickup-card-detail"><summary>查看订单号</summary><p>订单号：${escapeHtml(order.order_no || "")}</p></details>
    ${contactButtons(order.phone || "", sms)}
    ${processed ? "" : isRetry
      ? `<div class="actions pickup-status-actions"><button type="button" data-retry-pickup="${escapeHtml(task.id)}" data-item="${escapeHtml(items[0]?.id || "")}" data-order="${escapeHtml(order.id)}" data-status="已补取" ${isBusy ? "disabled" : ""}>补取完成</button><button class="ghost" type="button" data-retry-pickup="${escapeHtml(task.id)}" data-item="${escapeHtml(items[0]?.id || "")}" data-order="${escapeHtml(order.id)}" data-status="未找到" ${isBusy ? "disabled" : ""}>未找到</button><button class="ghost" type="button" data-reschedule-retry="${escapeHtml(task.id)}" ${isBusy ? "disabled" : ""}>改约</button><button class="ghost danger" type="button" data-report-pickup-exception="${escapeHtml(task.id)}" ${isBusy ? "disabled" : ""}>上报异常</button></div>`
      : `<div class="actions pickup-status-actions"><button type="button" data-pickup="${escapeHtml(task.id)}" data-order="${escapeHtml(order.id)}" data-status="已取件" ${isBusy ? "disabled" : ""}>已取到</button><button class="ghost" type="button" data-pickup="${escapeHtml(task.id)}" data-order="${escapeHtml(order.id)}" data-status="未找到" ${isBusy ? "disabled" : ""}>未找到</button><button class="ghost danger" type="button" data-report-pickup-exception="${escapeHtml(task.id)}" ${isBusy ? "disabled" : ""}>上报异常</button></div>`}
  </article>`;
}

function selectCourierPickupArea(areaKey) {
  courierActivePickupAreaKey = areaKey;
  renderCourierRouteTasks();
  requestAnimationFrame(() => {
    document.querySelector(".courier-route-area.active")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function aggregateCourierReturnOrders(records) {
  const groups = new Map();
  records.forEach((record) => {
    const key = text(record.order.id || record.task.id);
    if (!groups.has(key)) groups.set(key, { key, order: record.order, records: [] });
    groups.get(key).records.push(record);
  });
  return [...groups.values()].map((group) => {
    const statuses = group.records.map((record) => record.task.status);
    group.status = statuses.every((status) => status === "已送达")
      ? "已送达"
      : statuses.includes("异常")
        ? "异常"
        : statuses.includes("配送中") || statuses.includes("已送达")
          ? "配送中"
          : "待送回";
    return group;
  });
}

const COURIER_RETURN_FINISHED_STATUSES = new Set(["已送达", "已取消", "异常"]);

function courierLocalDate(value) {
  const date = parseDate(value);
  if (!date) return "";
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function courierReturnRecordFinished(record) {
  return COURIER_RETURN_FINISHED_STATUSES.has(text(record?.task?.status));
}

function courierReturnGroupHasPending(group) {
  return group.records.some((record) => !courierReturnRecordFinished(record));
}

function courierReturnGroupFinishedOnDate(group, dateText) {
  return group.records.some(({ task }) => task.outbound_date === dateText || courierLocalDate(task.updated_at) === dateText);
}

function courierPickupRecordOpen(record) {
  return record.isRetry
    ? RETRY_PICKUP_OPEN_STATUSES.has(text(record.task?.status))
    : PICKUP_OPEN_STATUSES.has(text(record.task?.status));
}

function courierPickupRecordDue(record, today = todayDate()) {
  const dueDate = text(record.task?.pickup_date);
  return !dueDate || dueDate <= today;
}

function courierPickupRecordFinishedOnDate(record, dateText) {
  return record.task?.pickup_date === dateText || courierLocalDate(record.task?.updated_at) === dateText;
}

function courierPickupOverdue({ order, items, task, isRetry }) {
  if (!courierPickupRecordOpen({ task, isRetry }) || !courierPickupRecordDue({ task })) return null;
  if (!items.length) return overdueDetails(order, "overdue-pickup")[0];
  return items.reduce((longest, item) => {
    if (!isRetry && !PICKUP_OPEN_STATUSES.has(text(item.item_status))) return longest;
    const entry = workOverdueItem(item.id, "overdue-pickup");
    return entry && (!longest || entry.hours > longest.hours) ? entry : longest;
  }, null);
}

function courierDeliveryOverdue(record) {
  return courierReturnRecordFinished(record) ? null : workOverdueItem(record.item.id, "overdue-delivery");
}

function filteredCourierPickupRecords(tasks = courierPickupTaskRows, retryTasks = courierRetryTaskRows, search = true) {
  const normalRecords = tasks.filter((task) => {
    if (!search) return true;
    const order = task.orders || {};
    const items = sortedOrderItems(order);
    return matchSearch(`${order.customer_name} ${order.phone} ${order.school} ${order.campus} ${orderCampusName(order)} ${order.building} ${order.address} ${order.order_no} ${items.map((item) => `${item.barcode} ${item.product_name} ${item.spec}`).join(" ")}`);
  }).map((task) => ({ task, order: task.orders || {}, items: sortedOrderItems(task.orders || {}), isRetry: false }));
  const retryRecords = retryTasks.map((task) => {
    const item = relationOne(task.order_items);
    const order = relationOne(item.orders);
    return { task, order, item, items: [item], isRetry: true };
  }).filter(({ task, item, order }) => !search || matchSearch(`${task.reason || ""} ${item.barcode || ""} ${item.product_name || ""} ${item.spec || ""} ${order.order_no || ""} ${order.customer_name || ""} ${order.phone || ""} ${order.school || ""} ${orderCampusName(order)} ${order.building || ""} ${order.address || ""}`));
  return normalRecords.concat(retryRecords).sort(comparePickupRecords);
}

function filteredCourierReturnRecords(tasks = courierReturnTaskRows, search = true) {
  return tasks.filter((task) => {
    if (!search) return true;
    const item = task.order_items || {};
    const order = item.orders || {};
    return matchSearch(`${item.barcode} ${item.spec} ${item.product_name} ${order.order_no} ${order.customer_name} ${order.phone} ${order.school} ${order.campus} ${orderCampusName(order)} ${order.building} ${order.address}`);
  }).map((task) => ({ task, item: task.order_items || {}, order: task.order_items?.orders || {} }));
}

function buildCourierRouteAreas(pickupRecords = [], returnGroups = []) {
  const areas = new Map();
  const ensureArea = (order) => {
    const route = orderRouteParts(order || {});
    const key = orderRouteKey(order || {});
    if (!areas.has(key)) areas.set(key, { key, ...route, pickups: [], returns: [] });
    return areas.get(key);
  };
  pickupRecords.forEach((record) => ensureArea(record.order).pickups.push(record));
  returnGroups.forEach((group) => ensureArea(group.order).returns.push(group));
  return [...areas.values()]
    .map((area) => {
      area.pickups.sort((left, right) => Number(Boolean(courierPickupOverdue(right))) - Number(Boolean(courierPickupOverdue(left))) || comparePickupRecords(left, right));
      area.returns.sort((left, right) => Number(right.records.some(courierDeliveryOverdue)) - Number(left.records.some(courierDeliveryOverdue)) || compareOrderRoute(left.order, right.order)
        || compareNaturalText(firstOrderBarcode({ order_items: left.records.map(({ item }) => item) }), firstOrderBarcode({ order_items: right.records.map(({ item }) => item) }))
        || compareNaturalText(left.order?.customer_name, right.order?.customer_name));
      return area;
    })
    .sort((left, right) => compareNaturalText(left.school, right.school)
      || compareNaturalText(left.campus, right.campus)
      || compareNaturalText(left.building, right.building));
}

function courierAreaTaskCount(area) {
  return area.pickups.length + area.returns.length;
}

function courierRouteBuildingCounts(area, processed = false) {
  const prefix = processed ? "" : "待";
  return `${prefix}送回 ${area.returns.length}单｜${prefix}取件 ${area.pickups.length}单`;
}

function renderCourierRouteCockpit(pendingPickups, futurePickups, pendingReturns, processedPickups, processedReturns, areas, activeArea) {
  const completed = processedPickups.length + processedReturns.length;
  const pending = pendingPickups.length + pendingReturns.length;
  const total = completed + pending;
  const percent = total ? Math.round((completed / total) * 100) : 100;
  const activeIndex = activeArea ? areas.findIndex((area) => area.key === activeArea.key) : -1;
  const nextArea = activeIndex >= 0 ? areas[activeIndex + 1] : null;
  const allOpenPickups = pendingPickups.concat(futurePickups);
  const retryCount = allOpenPickups.filter((record) => record.isRetry).length;
  return `<section class="pickup-cockpit courier-route-cockpit ${pending ? "" : "complete"}">
    <div class="pickup-cockpit-head">
      <div><span class="pickup-eyebrow">当前楼栋</span><strong>${activeArea ? escapeHtml(pickupAreaLabel(activeArea)) : "今日路线已完成"}</strong></div>
      <span class="pickup-current-count">${activeArea ? escapeHtml(courierRouteBuildingCounts(activeArea)) : "全部完成"}</span>
    </div>
    <div class="courier-route-stats">
      <div><strong>${allOpenPickups.length}</strong><span>全部待取</span></div>
      <div><strong>${retryCount}</strong><span>其中补取</span></div>
      <div><strong>${pendingReturns.length}</strong><span>待送回</span></div>
      <div><strong>${completed}</strong><span>今日已完成</span></div>
    </div>
    ${futurePickups.length ? `<p>已到期取件 ${pendingPickups.length} · 未来预约 ${futurePickups.length}</p>` : ""}
    <div class="pickup-progress-track"><i style="width:${percent}%"></i></div>
    <p>${nextArea ? `下一楼栋：${escapeHtml(pickupAreaLabel(nextArea))}` : pending ? "当前是最后一个待处理楼栋" : futurePickups.length ? "未来预约到期后会进入待办路线" : "所有任务均已处理，可在下方查看已处理记录"}</p>
  </section>`;
}

function returnDeliveryPhotoUrl(task) {
  const path = text(task?.delivery_photo_path);
  if (!path || !sb?.storage) return "";
  return sb.storage.from(RETURN_DELIVERY_BUCKET).getPublicUrl(path)?.data?.publicUrl || "";
}

function returnDeliveryShortUrl(code) {
  return text(code) ? `${DELIVERY_PROOF_PUBLIC_URL}${encodeURIComponent(text(code))}` : "";
}

function courierReturnOrderMessage(order, records, photoUrl) {
  const itemCount = records.length;
  return `【事事通】同学您好，您的洗护订单本次共 ${itemCount} 件已送达至${order.school || ""}${orderCampusName(order)}${order.building || ""}。送达照片：${photoUrl} 请及时到约定位置领取并核对。如有问题请联系售后${AFTER_SALES_PHONE}。尚未出库的其他物品将按实际进度另行送回。`;
}

function renderCourierReturnCard(group, processed = false) {
  const { order } = group;
  const records = [...group.records].sort((left, right) => compareNaturalText(left.item?.barcode, right.item?.barcode));
  const deliveredCount = records.filter(({ task }) => task.status === "已送达").length;
  const pendingRecords = records.filter((record) => !courierReturnRecordFinished(record));
  const allDelivered = deliveredCount === records.length;
  const hasException = records.some(({ task }) => task.status === "异常");
  const groupBusy = records.some(({ task }) => courierReturnBusyTaskId === task.id);
  const cardStatus = allDelivered ? "已送达" : pendingRecords.length ? `已送达 ${deliveredCount}/${records.length}件` : hasException ? "异常" : group.status;
  const images = [...new Set(records.flatMap(({ item }) => text(item.image_links).split(/[\n,，\s]+/).filter((url) => /^https?:\/\//i.test(url))))];
  const imageBtn = previewButton(`return-order-${group.key}`, images);
  const proofState = courierReturnProofFiles.get(group.key);
  const deliveredRecord = records.find(({ task }) => text(task.delivery_photo_path));
  const deliveredPhotoUrl = returnDeliveryPhotoUrl(deliveredRecord?.task);
  const deliveredShareUrl = returnDeliveryShortUrl(deliveredRecord?.task?.delivery_short_code) || deliveredPhotoUrl;
  const deliveredBatchRecords = deliveredRecord
    ? records.filter(({ task }) => text(task.delivery_photo_path) === text(deliveredRecord.task.delivery_photo_path))
    : [];
  const deliveredMessage = deliveredPhotoUrl ? courierReturnOrderMessage(order, deliveredBatchRecords, deliveredShareUrl) : "";
  const deliveredProofButton = !pendingRecords.length && deliveredPhotoUrl
    ? previewButton(`return-proof-${group.key}`, [deliveredPhotoUrl], "查看送达照片")
    : "";
  return `<article class="task-card courier-order-card courier-route-card courier-return-card ${allDelivered ? "done" : ""} ${hasException && !pendingRecords.length ? "alert" : ""}" data-route-task-card="return-${escapeHtml(group.key)}" ${groupBusy ? 'aria-busy="true"' : ""}>
    <div class="card-head"><h3>${escapeHtml(order.customer_name)} · ${escapeHtml(order.phone)}</h3><span>${escapeHtml(groupBusy ? "提交中…" : cardStatus)}</span></div>
    <p class="courier-card-summary">本单 ${records.length} 件｜订单号：${escapeHtml(order.order_no || "")}</p>
    <div class="courier-card-address courier-return-address"><span>送达地址</span><p>${escapeHtml(order.address || "未填写完整地址")}</p></div>
    <ul class="courier-item-list courier-return-item-list">${records.map((record) => {
      const { task, item } = record;
      const itemBusy = courierReturnBusyTaskId === task.id;
      const finished = COURIER_RETURN_FINISHED_STATUSES.has(task.status);
      return `<li class="courier-return-item ${task.status === "已送达" ? "done" : task.status === "异常" ? "alert" : ""}">
        <div class="courier-return-item-main"><strong>${escapeHtml(displayWashLabelBarcode(item.barcode, "无条码"))}</strong><span>${washDecisionIsReturn(item) ? '<b class="wash-return-tag">退洗</b>' : ""}${escapeHtml(item.spec || item.product_name || "物品未填写")}</span><em>${escapeHtml(itemBusy ? "提交中…" : task.status || "待送回")}</em></div>
        ${workOverdueBadge(courierDeliveryOverdue(record))}
        ${finished ? "" : `<div class="courier-return-item-actions"><button class="ghost danger" type="button" data-report-return-exception="${escapeHtml(task.id)}" data-item="${escapeHtml(item.id)}" data-order="${escapeHtml(order.id)}" ${itemBusy || groupBusy ? "disabled" : ""}>此件异常</button></div>`}
      </li>`;
    }).join("")}</ul>
    ${pendingRecords.length ? `<div class="courier-return-proof ${proofState ? "ready" : ""}">
      <div class="courier-return-proof-picker">
        ${proofState ? `<img src="${escapeHtml(proofState.previewUrl)}" alt="待上传的送达照片" /><span>照片已选择，上传时自动压缩</span>` : '<div><strong>送达照片</strong><span>整单确认前必须拍摄楼下交付照片，上传后不超过 800KB</span></div>'}
        <label class="button-link ghost"><input type="file" accept="image/*" capture="environment" data-return-proof="${escapeHtml(group.key)}" />${proofState ? "重拍" : "拍照 / 选择照片"}</label>
      </div>
      <button class="courier-return-confirm" type="button" data-confirm-return-order="${escapeHtml(group.key)}" ${proofState && !groupBusy ? "" : "disabled"}>${groupBusy ? "正在上传并确认…" : `上传照片并整单确认送达（${pendingRecords.length}件）`}</button>
      <p>只确认本次已经出库的 ${pendingRecords.length} 件；尚未出库的物品不会提前送达。</p>
    </div>` : deliveredProofButton ? `<div class="courier-return-proof-complete">
      <div><strong>整单已送达</strong><span>送达照片已保存，可再次通知学生。</span></div>
      <div class="courier-return-proof-actions">
        ${deliveredProofButton}
        <a class="button-link" href="${smsComposeHref(order.phone || "", deliveredMessage)}">发送已送达短信</a>
      </div>
    </div>` : ""}
    <div class="actions courier-card-secondary-actions"><a class="button-link" href="tel:${escapeHtml(order.phone || "")}">打电话</a>${imageBtn}<button class="ghost" type="button" data-detail="${escapeHtml(order.id)}">详情</button></div>
  </article>`;
}

function renderCourierRouteAreaContent(area, processed = false) {
  const returnItemCount = area.returns.reduce((sum, group) => sum + group.records.filter((record) => processed || !courierReturnRecordFinished(record)).length, 0);
  return `<div class="courier-route-area-content">
    ${area.returns.length ? `<section class="courier-route-section courier-route-return-section">
      <div class="courier-route-section-head"><div><strong>${processed ? "已处理送回" : "先送回"}</strong><span>${area.returns.length} 单 / ${returnItemCount} 件</span></div></div>
      <div class="card-list">${area.returns.map((group) => renderCourierReturnCard(group, processed)).join("")}</div>
    </section>` : ""}
    ${area.pickups.length ? `<section class="courier-route-section courier-route-pickup-section">
      <div class="courier-route-section-head"><div><strong>${processed ? "已处理取件" : "再取件"}</strong><span>${area.pickups.length} 单</span></div></div>
      <div class="card-list">${area.pickups.map((record) => renderPickupCard(record, processed)).join("")}</div>
    </section>` : ""}
  </div>`;
}

function renderCourierRouteTree(areas, processed = false) {
  const schools = new Map();
  areas.forEach((area) => {
    if (!schools.has(area.school)) schools.set(area.school, { count: 0, campuses: new Map() });
    const school = schools.get(area.school);
    school.count += courierAreaTaskCount(area);
    if (!school.campuses.has(area.campus)) school.campuses.set(area.campus, { count: 0, buildings: [] });
    const campus = school.campuses.get(area.campus);
    campus.count += courierAreaTaskCount(area);
    campus.buildings.push(area);
  });
  return [...schools.entries()].map(([schoolName, school]) => {
    const schoolActive = !processed && school.campuses.values() && [...school.campuses.values()].some((campus) => campus.buildings.some((area) => area.key === courierActivePickupAreaKey));
    return `<details class="delivery-group school-group courier-route-school" ${schoolActive ? "open" : ""}>
      <summary>${escapeHtml(schoolName)} <span>${school.count} 项任务</span></summary>
      <div class="group-nest">${[...school.campuses.entries()].map(([campusName, campus]) => {
        const campusActive = !processed && campus.buildings.some((area) => area.key === courierActivePickupAreaKey);
        return `<details class="delivery-group campus-group courier-route-campus" ${campusActive ? "open" : ""}>
          <summary>${escapeHtml(campusName)} <span>${campus.count} 项任务</span></summary>
          <div class="group-nest">${campus.buildings.map((area) => {
            const active = !processed && area.key === courierActivePickupAreaKey;
            return `<details class="delivery-group building-group courier-route-area ${active ? "active" : ""}" ${active ? "open" : ""} data-route-area="${escapeHtml(area.key)}">
              <summary ${processed ? "" : `data-select-pickup-area="${escapeHtml(area.key)}"`}><strong>${escapeHtml(area.building)}</strong><span>${escapeHtml(courierRouteBuildingCounts(area, processed))}</span></summary>
              ${renderCourierRouteAreaContent(area, processed)}
            </details>`;
          }).join("")}</div>
        </details>`;
      }).join("")}</div>
    </details>`;
  }).join("");
}

function renderCourierRouteTasks() {
  const target = $("courierRouteTaskList");
  if (!target) return;
  const loadWarning = courierTaskLoadErrors.length
    ? `<p class="warn" role="status">${courierTaskLoadErrors.join("、")}任务加载失败，列表可能不完整。请点「刷新任务」重试。</p>`
    : "";
  const pickupRecords = filteredCourierPickupRecords();
  const today = todayDate();
  const openPickups = pickupRecords.filter(courierPickupRecordOpen);
  const pendingPickups = openPickups.filter((record) => courierPickupRecordDue(record, today));
  const futurePickups = openPickups.filter((record) => !courierPickupRecordDue(record, today));
  const selectedDate = selectedCourierPickupDate();
  const activityDate = selectedDate || today;
  const keyword = courierSearchKeyword();
  const hasSearch = Boolean(keyword);
  const historyHint = hasSearch && !courierHistoryReady(keyword) && !courierTaskLoadErrors.length
    ? '<p class="hint" role="status">正在搜索历史任务…</p>' : "";
  const processedPickups = pickupRecords.filter((record) => !courierPickupRecordOpen(record) && (hasSearch || courierPickupRecordFinishedOnDate(record, activityDate)));
  const returnRecords = filteredCourierReturnRecords();
  courierReturnOrderGroups = aggregateCourierReturnOrders(returnRecords);
  const pendingReturns = courierReturnOrderGroups.filter(courierReturnGroupHasPending);
  const processedReturns = courierReturnOrderGroups.filter((group) => !courierReturnGroupHasPending(group) && (hasSearch || courierReturnGroupFinishedOnDate(group, activityDate)));
  const availableKeys = new Set(pendingReturns.map((group) => group.key));
  if (!courierTaskLoadErrors.includes("送回")) {
    [...courierReturnProofFiles.keys()].forEach((key) => {
      if (!availableKeys.has(key)) clearCourierReturnProof(key);
    });
  }
  if ($("courierOverdue")) {
    const pickupTimeouts = filteredCourierPickupRecords(courierPickupTaskRows, courierRetryTaskRows, false).filter(courierPickupOverdue);
    const deliveryTimeouts = filteredCourierReturnRecords(courierReturnTaskRows, false).filter(courierDeliveryOverdue);
    renderWorkOverdueButtons("courier", {
      "overdue-pickup": new Set(pickupTimeouts.map(({ order }) => order.id)).size,
      "overdue-delivery": new Set(deliveryTimeouts.map(({ order }) => order.id)).size,
    }, courierOverdueFilter, courierOverdueReadFailed || courierTaskLoadErrors.length > 0, !courierOverdueReady);
  }
  const pickupOnly = courierOverdueFilter === "overdue-pickup";
  const deliveryOnly = courierOverdueFilter === "overdue-delivery";
  const visiblePickups = pickupOnly ? pendingPickups.filter(courierPickupOverdue) : deliveryOnly ? [] : pendingPickups;
  const visibleReturns = deliveryOnly ? pendingReturns.filter((group) => group.records.some(courierDeliveryOverdue)) : pickupOnly ? [] : pendingReturns;
  const pendingAreas = buildCourierRouteAreas(visiblePickups, visibleReturns);
  const processedAreas = buildCourierRouteAreas(processedPickups, processedReturns);
  const activeArea = ensureCourierActivePickupArea(pendingAreas);
  target.closest?.(".workspace")?.classList.toggle("is-overdue-filtered", Boolean(courierOverdueFilter));
  if (courierOverdueFilter) {
    target.innerHTML = loadWarning + (pendingAreas.length
      ? `<div class="courier-route-list">${renderCourierRouteTree(pendingAreas)}</div>`
      : `<p class="hint">${courierOverdueReadFailed ? "超时提醒读取失败，请刷新任务。" : !courierOverdueReady ? "正在读取超时任务…" : "没有符合条件的超时任务。"}</p>`);
    courierPickupScrollToNext = false;
    return;
  }
  const hasAnyTask = pendingPickups.length || futurePickups.length || processedPickups.length || pendingReturns.length || processedReturns.length;
  if (!hasAnyTask) {
    target.innerHTML = loadWarning || historyHint || `<p class="hint">当前没有未完成取件或送回任务${selectedDate ? `，${escapeHtml(selectedDate)} 也没有处理记录` : ""}。</p>`;
    return;
  }
  const completed = processedPickups.length + processedReturns.length;
  target.innerHTML = `
    ${loadWarning}
    ${historyHint}
    ${renderCourierRouteCockpit(pendingPickups, futurePickups, pendingReturns, processedPickups, processedReturns, pendingAreas, activeArea)}
    <div class="courier-route-list">${pendingAreas.length ? renderCourierRouteTree(pendingAreas) : '<p class="success-note">当前没有到期的未完成任务。</p>'}</div>
    ${futurePickups.length ? `<details class="pickup-processed courier-future-pickups"><summary><strong>未来预约</strong><span>${futurePickups.length} 项</span></summary><div class="pickup-processed-body">${buildCourierRouteAreas(futurePickups, []).map((area) => `<p><strong>${escapeHtml(pickupAreaLabel(area))}</strong> · ${area.pickups.length} 项</p>`).join("")}</div></details>` : ""}
    ${completed ? `<details class="pickup-processed courier-route-processed" ${pendingAreas.length ? "" : "open"}>
      <summary><strong>已处理</strong><span>${completed} 项任务</span></summary>
      <div class="pickup-processed-body">${renderCourierRouteTree(processedAreas, true)}</div>
    </details>` : ""}`;
  if (courierPickupScrollToNext) {
    courierPickupScrollToNext = false;
    requestAnimationFrame(() => {
      document.querySelector(".courier-route-area.active [data-route-task-card]")?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }
}

function markCourierPickupBusy(taskId) {
  courierPickupBusyTaskId = taskId;
  const card = $("courierRouteTaskList")?.querySelector?.(`[data-pickup-card="${CSS.escape(taskId)}"]`);
  if (!card) return;
  card.setAttribute("aria-busy", "true");
  const status = card.querySelector(".card-head span");
  if (status) status.textContent = "提交中…";
  card.querySelectorAll(".pickup-status-actions button").forEach((button) => { button.disabled = true; });
}

function settleCourierTaskUpdate() {
  courierPickupScrollToNext = true;
  renderCourierRouteTasks();
  if (courierTaskReads) loadCourierTasks();
}

async function saveCourierPickup({ taskId, orderId, status, note, itemId = null }) {
  const retry = Boolean(itemId);
  const client = sb;
  const userId = currentUser?.id;
  const isCurrent = () => client === sb && userId === currentUser?.id;
  const now = new Date().toISOString();
  const task = (retry ? courierRetryTaskRows : courierPickupTaskRows).find((row) => row.id === taskId);
  const taskUpdate = { status, operator_id: currentProfile?.id || null, updated_at: now };
  if (!retry) taskUpdate.exception_note = note;
  if (retry && note) taskUpdate.reason = note;
  const itemStatus = retry ? (status === "已补取" ? "已取件" : "待补取") : status;
  markCourierPickupBusy(taskId);

  let usedTransaction = false;
  try {
    const committed = await laundryWriteRpc(client, "save_laundry_pickup_status", {
      p_task_id: taskId, p_order_id: orderId, p_item_id: itemId, p_status: status,
      p_note: note, p_expected_updated_at: task?.updated_at || null,
    });
    if (!isCurrent()) return;
    let changedItems;
    if (committed) {
      if (committed.error) throw committed.error;
      if (!committed.data?.task || !Array.isArray(committed.data.items)) throw new Error("未收到取件保存结果");
      usedTransaction = true;
      Object.assign(taskUpdate, committed.data.task);
      changedItems = committed.data.items;
    } else {
      const itemWrite = client.from("order_items").update({ item_status: itemStatus, updated_at: now });
      const [taskResult, itemResult, orderResult] = await Promise.all([
        client.from(retry ? "pickup_retry_tasks" : "pickup_tasks").update(taskUpdate).eq("id", taskId).select("id").maybeSingle(),
        (retry ? itemWrite.eq("id", itemId) : itemWrite.eq("order_id", orderId).in("item_status", [...PICKUP_OPEN_STATUSES])).select("id,item_status"),
        !retry && note ? client.from("orders").update({ exception_note: note, updated_at: now }).eq("id", orderId) : {},
      ]);
      if (!isCurrent()) return;
      const failure = taskResult.error || itemResult.error || orderResult.error;
      if (failure || !taskResult.data || (retry && !itemResult.data?.length)) {
        throw failure || new Error("这项任务已变化，请核对最新状态。");
      }
      changedItems = itemResult.data || [];
    }

    const currentTask = (retry ? courierRetryTaskRows : courierPickupTaskRows).find((row) => row.id === taskId);
    if (currentTask) {
      Object.assign(currentTask, taskUpdate);
      const updatedItems = new Map(changedItems.map((item) => [item.id, item.item_status]));
      const items = retry ? [relationOne(currentTask.order_items)] : currentTask.orders?.order_items || [];
      for (const item of items) {
        if (updatedItems.has(item.id)) item.item_status = updatedItems.get(item.id);
      }
      if (!retry && note && currentTask.orders) currentTask.orders.exception_note = note;
    }
    courierPickupBusyTaskId = "";
    settleCourierTaskUpdate();

  } catch (error) {
    if (!isCurrent()) return;
    if (courierPickupBusyTaskId === taskId) courierPickupBusyTaskId = "";
    renderCourierRouteTasks();
    loadCourierTasks();
    alert(error?.message || "任务更新失败，正在重新读取。");
    return;
  }
  if (usedTransaction || !isCurrent()) return;
  try {
    const log = await insertLog({ orderId, itemId, status, note: note || (retry ? "单个水洗标补取完成" : "") });
    if (log?.error) throw log.error;
  } catch (error) {
    if (isCurrent()) {
      console.warn("取件操作记录保存失败", error);
      alert("任务状态已更新，操作记录保存失败。");
    }
  }
}

async function updatePickup(taskId, orderId, status) {
  if (courierPickupBusyTaskId) return;
  const note = status === "未找到" || status === "异常" ? prompt("请输入异常备注", status) || status : "";
  return saveCourierPickup({ taskId, orderId, status, note });
}

async function updateRetryPickup(taskId, itemId, orderId, status) {
  if (courierPickupBusyTaskId) return;
  const note = status === "未找到" ? prompt("请输入未找到原因", "补取未找到") : "";
  if (note === null) return;
  return saveCourierPickup({ taskId, orderId, status, note: text(note), itemId });
}

async function rescheduleRetryPickup(taskId) {
  const task = courierRetryTaskRows.find((row) => row.id === taskId);
  if (!task || courierPickupBusyTaskId) return;
  const pickupDate = prompt("新的补取日期（YYYY-MM-DD）", task.pickup_date || todayDate());
  if (pickupDate === null) return;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text(pickupDate))) return alert("补取日期格式不正确");
  const reason = prompt("改约备注", task.reason || "客户改约补取");
  if (reason === null) return;
  const client = sb;
  const userId = currentUser?.id;
  const update = { pickup_date: pickupDate, status: "待补取", reason: text(reason), operator_id: currentProfile?.id || null, updated_at: new Date().toISOString() };
  markCourierPickupBusy(taskId);
  const { error } = await client.from("pickup_retry_tasks").update(update).eq("id", taskId);
  if (client !== sb || userId !== currentUser?.id) return;
  courierPickupBusyTaskId = "";
  if (error) {
    renderCourierRouteTasks();
    return alert(error.message);
  }
  const item = relationOne(task.order_items);
  const order = relationOne(item.orders);
  Object.assign(courierRetryTaskRows.find((row) => row.id === taskId) || task, update);
  settleCourierTaskUpdate();
  await insertLog({ orderId: order.id, itemId: item.id, barcode: item.barcode, status: "补取改约", note: `${pickupDate}；${text(reason)}` });
}

function clearCourierReturnProof(groupKey) {
  const current = courierReturnProofFiles.get(groupKey);
  if (current?.previewUrl) URL.revokeObjectURL(current.previewUrl);
  courierReturnProofFiles.delete(groupKey);
}

function selectCourierReturnProof(groupKey, file) {
  if (!file) return;
  if (!String(file.type || "").startsWith("image/")) return alert("请选择照片文件。");
  if (file.size > RETURN_DELIVERY_MAX_BYTES) return alert("照片不能超过 10MB，请降低清晰度后重拍。");
  clearCourierReturnProof(groupKey);
  courierReturnProofFiles.set(groupKey, {
    file, previewUrl: URL.createObjectURL(file), prepared: prepareSelectedPhoto(file),
  });
  renderCourierRouteTasks();
  requestAnimationFrame(() => document.querySelector(`[data-route-task-card="return-${groupKey}"]`)?.scrollIntoView({ block: "center" }));
}

async function prepareReturnDeliveryPhoto(file) {
  if (!file || file.size <= RETURN_DELIVERY_TARGET_BYTES) return file;
  try {
    let source;
    if (typeof createImageBitmap === "function") {
      source = await createImageBitmap(file);
    } else {
      source = await new Promise((resolve, reject) => {
        const image = new Image();
        const objectUrl = URL.createObjectURL(file);
        image.onload = () => {
          URL.revokeObjectURL(objectUrl);
          resolve(image);
        };
        image.onerror = () => {
          URL.revokeObjectURL(objectUrl);
          reject(new Error("照片读取失败"));
        };
        image.src = objectUrl;
      });
    }
    const sourceWidth = source.width || source.naturalWidth;
    const sourceHeight = source.height || source.naturalHeight;
    const maxSide = 1280;
    const ratio = Math.min(1, maxSide / Math.max(sourceWidth, sourceHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(sourceWidth * ratio));
    canvas.height = Math.max(1, Math.round(sourceHeight * ratio));
    const context = canvas.getContext("2d", { alpha: false });
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(source, 0, 0, canvas.width, canvas.height);
    source.close?.();
    let blob = null;
    for (const quality of [0.72, 0.62, 0.52, 0.44]) {
      blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
      if (blob?.size <= RETURN_DELIVERY_TARGET_BYTES) break;
    }
    return blob ? new File([blob], `${file.name.replace(/\.[^.]+$/, "") || "delivery"}.jpg`, { type: "image/jpeg" }) : file;
  } catch {
    return file;
  }
}

function showReturnDeliverySuccess(order, records, photoUrl, shareUrl) {
  const dialog = $("returnDeliveryDialog");
  const message = courierReturnOrderMessage(order, records, shareUrl || photoUrl);
  if ($("returnDeliveryPhoto")) $("returnDeliveryPhoto").src = photoUrl;
  if ($("returnDeliverySummary")) $("returnDeliverySummary").textContent = `本次 ${records.length} 件已整单送达，照片已保存。`;
  if ($("returnDeliverySmsBtn")) $("returnDeliverySmsBtn").href = smsComposeHref(order.phone || "", message);
  if (dialog && !dialog.open) dialog.showModal();
}

async function confirmCourierReturnOrder(groupKey) {
  if (courierReturnBusyTaskId) return;
  const group = courierReturnOrderGroups.find((entry) => entry.key === groupKey);
  const proofState = courierReturnProofFiles.get(groupKey);
  const pendingRecords = group?.records.filter((record) => !courierReturnRecordFinished(record)) || [];
  if (!group || !pendingRecords.length) return alert("这单已经处理完成，请刷新任务。");
  if (!proofState?.file) return alert("请先拍摄或选择送达照片。");
  courierReturnBusyTaskId = pendingRecords[0].task.id;
  renderCourierRouteTasks();

  const taskIds = pendingRecords.map(({ task }) => task.id).filter(Boolean);
  const itemIds = pendingRecords.map(({ item }) => item.id).filter(Boolean);
  const now = new Date().toISOString();
  const client = sb;
  const userId = currentUser?.id;
  const isCurrent = () => client === sb && userId === currentUser?.id;
  const taskSignature = taskIds.slice().sort().join(",");
  const previousAttempt = proofState.deliveryAttempt;
  let uploadedPath = previousAttempt?.taskSignature === taskSignature ? previousAttempt.path : "";
  let deliveryCommitted = false;
  let transactionMayHaveCommitted = Boolean(uploadedPath);
  const deliveryShortCode = uploadedPath ? previousAttempt.code : crypto.randomUUID().replace(/-/g, "").slice(0, 10);
  try {
    const bucket = client.storage.from(RETURN_DELIVERY_BUCKET);
    if (!uploadedPath) {
      const uploadFile = await (proofState.prepared || prepareSelectedPhoto(proofState.file));
      if (!isCurrent()) return;
      if (uploadFile.size > RETURN_DELIVERY_STORED_MAX_BYTES) {
        throw new Error("照片压缩后仍超过 800KB，请重拍并减少画面内容。");
      }
      const path = `${group.order.id}/${todayDate()}/${crypto.randomUUID()}-${safeEvidenceFileName(uploadFile.name)}`;
      const { error: uploadError } = await bucket.upload(path, uploadFile, {
        contentType: uploadFile.type || "image/jpeg",
        upsert: false,
      });
      if (uploadError) throw new Error(`送达照片上传失败：${uploadError.message}`);
      uploadedPath = path;
    }
    if (!isCurrent()) return;
    const photoUrl = bucket.getPublicUrl(uploadedPath)?.data?.publicUrl || "";
    if (!photoUrl) throw new Error("没有生成送达照片链接");

    const returnUpdate = {
      status: "已送达",
      delivery_photo_path: uploadedPath,
      delivery_short_code: deliveryShortCode,
      delivered_at: now,
      operator_id: currentProfile?.id || null,
      updated_at: now,
    };
    if (canUseLaundryWriteRpcs()) {
      transactionMayHaveCommitted = true;
      proofState.deliveryAttempt = { taskSignature, path: uploadedPath, code: deliveryShortCode };
    }
    const committed = await laundryWriteRpc(client, "commit_laundry_return_delivery", {
      p_order_id: group.order.id, p_task_ids: taskIds, p_photo_path: uploadedPath, p_short_code: deliveryShortCode,
    });
    if (committed) {
      if (committed.error) throw committed.error;
      if (!committed.data?.delivered_at) throw new Error("未收到送达保存结果，请再次确认");
      deliveryCommitted = true;
      returnUpdate.updated_at = returnUpdate.delivered_at = committed.data.delivered_at;
    } else {
      if (previousAttempt?.path === uploadedPath) throw new Error("上次送达提交结果仍待确认，请刷新任务核对");
      transactionMayHaveCommitted = false;
      delete proofState.deliveryAttempt;
      const returnResult = await client.from("return_tasks").update(returnUpdate).in("id", taskIds);
      if (returnResult.error) {
        const missingDeliveryField = /delivery_photo_path|delivery_short_code/i.test(returnResult.error.message);
        throw new Error(missingDeliveryField ? "请先执行送达照片数据库迁移" : returnResult.error.message);
      }
      const itemResult = await client.from("order_items").update({ item_status: "已送达", updated_at: now }).in("id", itemIds);
      if (itemResult.error) {
        await Promise.all(pendingRecords.map(({ task }) => client.from("return_tasks").update({
          status: task.status,
          delivery_photo_path: task.delivery_photo_path || "",
          delivery_short_code: task.delivery_short_code || "",
          delivered_at: task.delivered_at || null,
          updated_at: new Date().toISOString(),
        }).eq("id", task.id)));
        throw new Error(itemResult.error.message);
      }
      deliveryCommitted = true;
      if (washAdjustmentSchemaAvailable && itemIds.length) {
        await client.from("order_items").update({
          wash_decision: WASH_DECISION_RETURNED,
          wash_decision_updated_at: now,
          updated_at: now,
        }).in("id", itemIds).eq("wash_decision", WASH_DECISION_RETURN_PENDING);
      }
      await client.rpc("sync_order_flow_state", { target_order_id: group.order.id });
      if (isCurrent()) await insertLog({
        orderId: group.order.id,
        status: "已送达",
        note: `配送员整单确认本次送达（${itemIds.length}件）；送达照片：${photoUrl}`,
      });
    }
    if (!isCurrent()) return;
    clearCourierReturnProof(groupKey);
    courierReturnBusyTaskId = "";
    const sentIds = new Set(taskIds);
    for (const task of courierReturnTaskRows) {
      if (!sentIds.has(task.id)) continue;
      Object.assign(task, returnUpdate);
      if (task.order_items) {
        task.order_items.item_status = "已送达";
        if (washAdjustmentSchemaAvailable && task.order_items.wash_decision === WASH_DECISION_RETURN_PENDING) {
          task.order_items.wash_decision = WASH_DECISION_RETURNED;
        }
      }
    }
    settleCourierTaskUpdate();
    showReturnDeliverySuccess(group.order, pendingRecords, photoUrl, returnDeliveryShortUrl(deliveryShortCode));
  } catch (error) {
    if (!isCurrent()) return;
    if (uploadedPath && !deliveryCommitted && !transactionMayHaveCommitted) {
      await client.storage.from(RETURN_DELIVERY_BUCKET).remove([uploadedPath]).catch(console.warn);
    }
    courierReturnBusyTaskId = "";
    renderCourierRouteTasks();
    alert(deliveryCommitted
      ? `整单送达已保存，但后续刷新出现异常：${error?.message || "请刷新页面确认"}`
      : error?.message || "整单送达失败，请重试");
  }
}

function renderFactoryPendingItems() {
  const workRows = factoryItemRows.concat(factoryOverdueExtraRows);
  const overdueCounts = { "overdue-record": 0, "overdue-outbound": 0 };
  for (const item of workRows) {
    for (const key of Object.keys(overdueCounts)) {
      if (workOverdueItem(item.id, key)) overdueCounts[key] += 1;
    }
  }
  renderWorkOverdueButtons("factory", overdueCounts, factoryOverdueFilter, factoryOverdueReadFailed, factoryOverduePending);
  const pendingIn = factoryItemRows.filter((item) => item.item_status === "已取件").length;
  const pendingOut = factoryItemRows.filter(factoryItemNeedsOutbound).length;
  const rows = workRows.filter((item) => {
    if (factoryOverdueFilter) return workOverdueItem(item.id, factoryOverdueFilter);
    if (factoryPendingView === "pending-in") return item.item_status === "已取件";
    if (factoryPendingView === "pending-out") return factoryItemNeedsOutbound(item);
    return false;
  });
  const overdueKey = factoryPendingView === "pending-in" ? "overdue-record" : "overdue-outbound";
  rows.sort((left, right) => (workOverdueItem(right.id, overdueKey)?.hours || 0) - (workOverdueItem(left.id, overdueKey)?.hours || 0));
  $("factoryPendingPanel")?.classList.toggle("is-overdue-filtered", Boolean(factoryOverdueFilter));
  const showingReturns = factoryPendingView === "pending-wash-return";
  $("factoryPendingWashReturnSearchLabel")?.classList.toggle("hidden", !showingReturns);
  document.querySelectorAll("[data-factory-pending-view]").forEach((button) => {
    const active = button.dataset.factoryPendingView === factoryPendingView;
    button.setAttribute("aria-pressed", String(active));
    button.classList.toggle("active", active);
  });
  if ($("factoryPendingInQuickCount")) $("factoryPendingInQuickCount").textContent = `${pendingIn} 件`;
  if ($("factoryPendingOutQuickCount")) $("factoryPendingOutQuickCount").textContent = `${pendingOut} 件`;
  if ($("factoryPendingWashReturnCount")) {
    const count = factoryReturnWork?.count;
    $("factoryPendingWashReturnCount").textContent = count == null ? "—" : `${count} 件`;
  }
  if ($("factoryPendingOverviewCount")) $("factoryPendingOverviewCount").textContent = `入 ${pendingIn} / 出 ${pendingOut}`;
  if (showingReturns) return renderFactoryReturnWork();
  if ($("factoryPendingOverviewHint")) {
    const loadedNote = factoryItemTotalCount > factoryItemRows.length ? `，当前加载最近 ${factoryItemRows.length} 件` : "";
    $("factoryPendingOverviewHint").textContent = factoryOverdueFilter
      ? WORK_OVERDUE_LABELS[factoryOverdueFilter][0] + " · " + rows.length + " 件"
      : factoryPendingView
      ? `${factoryPendingView === "pending-in" ? "待入库" : "待出库"}共 ${rows.length} 件${loadedNote}`
      : "选择待办类型查看明细。";
  }
  if (!$("factoryItemList")) return;
  $("factoryItemList").innerHTML = rows.map((item) => {
    const order = Array.isArray(item.orders) ? item.orders[0] || {} : item.orders || {};
    const overdue = workOverdueItem(item.id, overdueKey);
    const mode = overdueKey === "overdue-record" ? "factory_in" : "factory_out";
    const canScan = overdue && item.barcode && !pendingWashLabelPrefix(item.barcode);
    const supplement = washSupplementAmount(item);
    const decisionTag = item.wash_decision && item.wash_decision !== WASH_DECISION_NORMAL
      ? `<p class="factory-wash-decision ${escapeHtml(item.wash_decision)}">${escapeHtml(washDecisionLabel(item))}${supplement > 0 ? ` · ¥${escapeHtml(supplement)}` : ""}</p>`
      : "";
    return `<article class="task-card compact"><div class="card-head"><h3>${escapeHtml(displayWashLabelBarcode(item.barcode, "未绑定水洗标"))}</h3><span>${escapeHtml(item.item_status)}</span></div>${workOverdueBadge(overdue)}<p>${escapeHtml(order.customer_name || "")} · ${escapeHtml(order.phone || "")}</p><p>${escapeHtml(`${order.school || ""}${orderCampusName(order)}${order.building || ""}`)}</p><p>${escapeHtml(item.spec || item.product_name || "")}</p>${decisionTag}<div class="actions factory-item-actions">${canScan ? `<button type="button" data-work-overdue-scan="${mode}">扫码${mode === "factory_in" ? "入库" : "出库"}</button>` : ""}<button class="ghost danger" type="button" data-report-exception="${escapeHtml(item.id)}">上报异常</button></div></article>`;
  }).join("") || `<p class="factory-pending-empty">${factoryOverdueFilter ? (factoryOverduePending ? "正在读取超时物品…" : factoryOverdueReadFailed ? "超时提醒读取失败，请刷新。" : "没有对应的超时物品。") : factoryPendingView ? "当前作业类型暂无待处理物品" : "选择待办类型查看明细。"}</p>`;
}

function selectFactoryPendingView(view) {
  const nextView = ["pending-in", "pending-out", "pending-wash-return"].includes(view) ? view : "";
  factoryPendingView = !factoryOverdueFilter && factoryPendingView === nextView ? "" : nextView;
  factoryOverdueFilter = "";
  if ($("factoryPendingPanel")) $("factoryPendingPanel").open = true;
  if (factoryPendingView === "pending-wash-return") return loadFactoryReturnWork();
  renderFactoryPendingItems();
}

function queryFactoryReturnWork(client, columns, options) {
  return client.from("order_items").select(columns, options)
    .or("wash_decision.eq.return_pending,item_status.eq.退洗")
    .not("wash_decision", "in", "(returned,return_cancelled)")
    .not("item_status", "in", "(已出库,配送中,已送达)");
}

async function loadFactoryReturnWork() {
  if (!$("factoryPendingWashReturnCount") || !canViewFactoryExceptions()) return;
  const client = sb;
  const userId = currentUser.id;
  const withRecords = factoryPendingView === "pending-wash-return";
  const work = { count: factoryReturnWork?.count, rows: null, records: null };
  factoryReturnWork = work;
  const isCurrent = () => factoryReturnWork === work && client === sb && userId === currentUser?.id;
  renderFactoryPendingItems();
  const result = withRecords
    ? await loadRowsById(() => queryFactoryReturnWork(client, "id,order_id,barcode,item_status,product_name,spec,wash_decision_reason,updated_at,orders(id,order_no,customer_name,phone)"))
    : await queryFactoryReturnWork(client, "id", { count: "exact", head: true });
  if (!isCurrent()) return;
  if (result.error) {
    work.count = null;
    work.error = true;
    renderFactoryPendingItems();
    return;
  }
  work.count = withRecords ? result.data.length : result.count;
  if (withRecords) work.rows = result.data.sort((left, right) => Date.parse(right.updated_at) - Date.parse(left.updated_at));
  renderFactoryPendingItems();
  if (!work.rows?.length) return;

  const supportsBatch = await detectFactoryScanBatchSchemaAvailability();
  const records = new Map();
  const columns = `id,item_id,scan_type,created_at${supportsBatch ? ",batch_key" : ""}`;
  for (let offset = 0; offset < work.rows.length; offset += 100) {
    if (!isCurrent()) return;
    const ids = work.rows.slice(offset, offset + 100).map((item) => item.id);
    const { data, error } = await loadRowsById(() => client.from("factory_scans").select(columns).in("item_id", ids));
    if (!isCurrent()) return;
    if (error) {
      work.recordsError = true;
      break;
    }
    for (const record of data) {
      const itemRecords = records.get(record.item_id) || {};
      const previous = itemRecords[record.scan_type];
      if (!previous || Date.parse(record.created_at) > Date.parse(previous.created_at)) itemRecords[record.scan_type] = record;
      records.set(record.item_id, itemRecords);
    }
  }
  work.records = records;
  renderFactoryPendingItems();
}

function renderFactoryReturnWork() {
  const list = $("factoryItemList");
  const hint = $("factoryPendingOverviewHint");
  if (!list || !hint) return;
  const work = factoryReturnWork;
  if (!work?.rows) {
    hint.textContent = "";
    list.innerHTML = work?.error ? '<p class="warn">退洗清单读取失败，请刷新重试。</p>' : '<p class="hint">正在读取退洗件…</p>';
    return;
  }
  const keyword = text($("factoryPendingWashReturnSearch")?.value).normalize("NFKC").toLowerCase();
  const rows = work.rows.filter((item) => exceptionSearchText(relationOne(item.orders), [item.barcode, item.product_name, item.spec]).includes(keyword));
  hint.textContent = `共 ${work.count} 件待退洗${keyword ? `，找到 ${rows.length} 件` : ""}`;
  list.innerHTML = rows.map((item) => {
    const order = relationOne(item.orders);
    const records = work.records?.get(item.id);
    const scanLine = (record, label) => `<p class="factory-return-record">${label} ${escapeHtml(formatDateTime(record.created_at, true))}${record.batch_key ? ` · 批次编号 ${escapeHtml(record.batch_key.slice(0, 8))}` : ""}</p>`;
    const inbound = records?.factory_in;
    const scanning = work.recordsError ? '<p class="warn">部分扫码记录读取失败，请刷新重试。</p>' : !work.records ? '<p class="hint">正在读取扫码记录…</p>' : "";
    return `<article class="task-card compact">
      <div class="card-head"><h3>${escapeHtml(displayWashLabelBarcode(item.barcode, "未绑定水洗标"))}</h3><span class="wash-return-tag">禁止清洗</span></div>
      <p>${escapeHtml(washItemShortName(item))} · ${escapeHtml(order.customer_name || "未填写姓名")}</p>
      <p>退洗原因：${escapeHtml(item.wash_decision_reason || "未记录")}</p>
      ${inbound ? scanLine(inbound, "最近入库") : !scanning ? '<p class="factory-return-record">无入库扫码记录</p>' : ""}
      ${records?.factory_out ? scanLine(records.factory_out, "最近出库记录") : ""}
      ${scanning}
      <p class="hint">订单 ${escapeHtml(order.order_no || "—")}</p>
      ${item.order_id ? `<button class="ghost" type="button" data-detail="${escapeHtml(item.order_id)}">查看订单与图片</button>` : ""}
    </article>`;
  }).join("") || '<p class="factory-pending-empty">没有符合条件的退洗件。</p>';
}

const FACTORY_PENDING_ITEM_FIELDS = "id,order_id,barcode,item_status,spec,product_name,wash_decision,price_adjustment_type,price_adjustment_amount,orders(customer_name,phone,school,campus,building)";

async function loadFactoryItems() {
  const client = sb;
  const userId = currentUser?.id;
  const version = ++factoryItemLoadVersion;
  const isCurrent = () => client === sb && userId === currentUser?.id && version === factoryItemLoadVersion;
  const returnWork = loadFactoryReturnWork();
  const overdueLoad = $("factoryOverdue") ? loadOrderOverdueSnapshot({ refresh: true }) : null;
  factoryOverduePending = Boolean(overdueLoad);
  let query = client.from("order_items").select(FACTORY_PENDING_ITEM_FIELDS, { count: "exact" }).order("updated_at", { ascending: false });
  if (factoryDashboardFilter === "pending-in") {
    query = query.eq("item_status", "已取件");
  } else if (factoryDashboardFilter === "pending-out") {
    query = query.in("item_status", FACTORY_PENDING_OUT_STATUSES);
  } else {
    query = query.in("item_status", ["已取件", ...FACTORY_PENDING_OUT_STATUSES]);
  }
  const { data, error, count } = await query.limit(500);
  if (!isCurrent()) return;
  if (error) {
    factoryOverduePending = false;
    renderWorkOverdueButtons("factory", {}, factoryOverdueFilter, true);
    return setMessage("factoryItemList", error.message, "warn");
  }
  let rows = data || [];
  let activeLabel = "";
  let queueTitle = "待处理概览";
  if (factoryDashboardFilter === "pending-in") {
    rows = rows.filter((item) => item.item_status === "已取件");
    activeLabel = "驾驶舱筛选：待入库";
    queueTitle = "待入库物品";
    factoryPendingView = "pending-in";
  } else if (factoryDashboardFilter === "pending-out") {
    rows = rows.filter(factoryItemNeedsOutbound);
    activeLabel = "驾驶舱筛选：待出库";
    queueTitle = "待出库物品";
    factoryPendingView = "pending-out";
  }
  renderActiveFilter("factoryActiveFilter", activeLabel, "factory");
  if ($("factoryQueueTitle")) $("factoryQueueTitle").textContent = queueTitle;
  factoryItemRows = rows;
  factoryItemTotalCount = count ?? rows.length;
  if (factoryDashboardFilter && $("factoryPendingPanel")) $("factoryPendingPanel").open = true;
  renderFactoryPendingItems();
  const overdue = await overdueLoad;
  if (!isCurrent()) return;
  const extraRows = [];
  let extraFailed = false;
  const existingIds = new Set((data || []).map(({ id }) => id));
  const missingIds = [...(overdue?.items?.values() || [])]
    .filter(({ itemId, key }) => !existingIds.has(itemId) && (key === "overdue-record" || key === "overdue-outbound"))
    .map(({ itemId }) => itemId);
  for (let offset = 0; offset < missingIds.length; offset += 100) {
    const result = await client.from("order_items").select(FACTORY_PENDING_ITEM_FIELDS).in("id", missingIds.slice(offset, offset + 100));
    if (!isCurrent()) return;
    if (result.error) {
      extraFailed = true;
      break;
    }
    extraRows.push(...(result.data || []));
  }
  factoryOverdueExtraRows = extraRows;
  factoryOverdueReadFailed = Boolean(overdue?.error) || extraFailed;
  factoryOverduePending = false;
  renderFactoryPendingItems();
  await returnWork;
}

function canViewFactoryExceptions() {
  return APP_MODE === "factory" && Boolean(sb && currentUser) && ["admin", "factory"].includes(currentProfile?.role);
}

function factoryWorkStageLabel(ticket) {
  if (!EXCEPTION_OPEN_STATUSES.includes(ticket.status)) return `已结案 · ${ticket.status}`;
  return { pending: "待工厂处理", processing: "工厂处理中", replied: "工厂已回复，待后台确认" }[ticket.factory_progress] || "待工厂处理";
}

function factoryWorkNeedsAction(ticket) {
  return ticket.target_team === "factory" && EXCEPTION_OPEN_STATUSES.includes(ticket.status) && ticket.factory_progress !== "replied";
}

function factoryReportedIsOpen(ticket) {
  return ticket.source === "工厂端" && ticket.target_team !== "factory" && EXCEPTION_OPEN_STATUSES.includes(ticket.status);
}

function usesFactoryMobileExceptionLayout() {
  return Boolean($("factoryExceptionNeedsWork") && globalThis.matchMedia?.("(max-width: 760px)").matches);
}

function factoryExceptionReadScope() {
  if (!LAUNDRY_PERFORMANCE_READS_ENABLED || !isWashLabelBusinessProject() || !usesFactoryMobileExceptionLayout()) return "all";
  if ($("factoryExceptionHistoryToggle")?.getAttribute("aria-pressed") !== "true") return "active";
  return $("factoryExceptionNeedsWork")?.getAttribute("aria-pressed") === "true" ? "received-history" : "sent-history";
}

function setFactoryExceptionMobileQueue(queue) {
  $("factoryExceptionNeedsWork")?.setAttribute("aria-pressed", String(queue === "received"));
  $("factoryExceptionReported")?.setAttribute("aria-pressed", String(queue === "sent"));
  const history = $("factoryExceptionHistoryToggle");
  if (history) {
    history.setAttribute("aria-pressed", "false");
    history.textContent = "历史";
  }
}

function renderFactoryWorkReply(ticket) {
  if (!ticket.factory_reply) return "";
  const photos = (ticket.evidencePaths || ticket.evidence_paths || [])
    .filter((path) => path.split("/")[1] === "factory-reply").length;
  return `<div class="factory-work-reply"><strong>${ticket.factory_progress === "replied" ? "工厂处理结果" : "上次工厂回复"}</strong><p>${escapeHtml(ticket.factory_reply)}</p><small>${escapeHtml(formatDateTime(ticket.factory_replied_at, true))}${photos ? ` · 工厂回传 ${photos} 张照片` : ""}</small></div>`;
}

function setFactoryWorkBadge(count) {
  const badge = $("factoryExceptionWorkCount");
  if (!badge) return;
  badge.textContent = count === null ? "待处理需刷新" : `待处理 ${count}`;
  badge.classList.toggle("hidden", count === 0);
}

function openFactoryWorkDialog(ticketId, action) {
  if (factoryWorkBusy || !sb || !currentUser) return;
  const rows = action === "reopen" ? currentExceptionTickets : factoryExceptionRows;
  const ticket = rows.find((row) => row.id === ticketId);
  if (!ticket || ticket.target_team !== "factory" || !EXCEPTION_OPEN_STATUSES.includes(ticket.status)) return;
  if (action === "reopen" ? currentProfile?.role !== "admin" || ticket.factory_progress !== "replied"
    : !canViewFactoryExceptions() || !["pending", "processing"].includes(ticket.factory_progress)
      || (ticket.factory_handler_id && ticket.factory_handler_id !== currentUser.id && currentProfile?.role !== "admin")) return;
  if (action === "start") return performFactoryWorkAction({ client: sb, userId: currentUser.id, ticket: { ...ticket }, action }, "");
  if (!$("factoryWorkDialog")) {
    document.body.insertAdjacentHTML("beforeend", `<dialog id="factoryWorkDialog" class="exception-ticket-dialog" aria-labelledby="factoryWorkTitle"><div class="exception-ticket-form">
      <div class="dialog-heading"><h2 id="factoryWorkTitle"></h2><button class="ghost" type="button" data-close-factory-work>关闭</button></div>
      <p id="factoryWorkSummary" class="hint"></p><p id="factoryWorkProblem" class="factory-work-text"></p>
      <label class="field-group"><span id="factoryWorkMessageLabel"></span><textarea id="factoryWorkMessage" class="input" rows="5" maxlength="4000"></textarea></label>
      <div id="factoryWorkPhotos" class="field-group">
        <label class="file-button ghost-file factory-work-photo-picker"><span>拍照或选择处理照片</span><input id="factoryWorkFiles" type="file" accept="image/*" multiple aria-describedby="factoryWorkFilesHint factoryWorkFilesSelection" /></label>
        <p id="factoryWorkFilesHint" class="hint">可以逐张拍照追加，或从相册多选。</p>
        <div id="factoryWorkFilesSelection" class="ticket-photo-selection"><p class="hint" data-ticket-photo-count role="status"></p><ul></ul></div>
      </div>
      <p id="factoryWorkMessageStatus" role="status" aria-live="polite"></p>
      <div class="actions"><button type="button" data-save-factory-work>提交</button><button class="ghost" type="button" data-close-factory-work>取消</button></div>
    </div></dialog>`);
    $("factoryWorkDialog").addEventListener("cancel", (event) => { if (factoryWorkBusy) event.preventDefault(); });
    $("factoryWorkDialog").addEventListener("close", () => {
      if ($("factoryWorkDialog").open) return;
      resetTicketPhotos("factoryWorkFiles");
      if (!factoryWorkBusy) factoryWorkContext = null;
    });
    bindTicketPhotoPicker("factoryWorkFiles", "factoryWorkFilesSelection");
  }
  factoryWorkContext = { client: sb, userId: currentUser.id, ticket: { ...ticket }, action };
  $("factoryWorkTitle").textContent = action === "reopen" ? "退回工厂重新处理" : "填写工厂处理结果";
  $("factoryWorkSummary").textContent = `${displayWashLabelBarcode(ticket.barcode || relationOne(ticket.order_items).barcode)} · ${ticket.ticket_type}`;
  $("factoryWorkProblem").textContent = ticket.description || "";
  $("factoryWorkMessageLabel").textContent = action === "reopen" ? "重处理原因（必填）" : "处理说明";
  $("factoryWorkMessage").value = action === "reopen" ? "" : ticket.factory_reply || "";
  $("factoryWorkPhotos").classList.toggle("hidden", action !== "reply");
  resetTicketPhotos("factoryWorkFiles");
  setMessage("factoryWorkMessageStatus", "");
  $("factoryWorkDialog").showModal();
  if (action === "reopen") requestAnimationFrame(() => $("factoryWorkMessage")?.focus());
}

function ticketPhotoProblem(files) {
  if (files.length > TICKET_PHOTO_LIMIT) return `每次最多选择 ${TICKET_PHOTO_LIMIT} 张照片。`;
  if (files.some((file) => !String(file.type || "").startsWith("image/") || !file.size || file.size > TICKET_PHOTO_MAX_BYTES)) {
    return "请选择图片文件，每张原图不能超过 100MB。";
  }
  return "";
}

async function performFactoryWorkAction(context, message, files = []) {
  if (factoryWorkBusy || !context || context.client !== sb || context.userId !== currentUser?.id) return;
  const photos = context.action === "reply" ? files : [];
  const photoProblem = ticketPhotoProblem(photos);
  if (photoProblem) return setMessage("factoryWorkMessageStatus", photoProblem, "warn");
  if (context.action !== "start" && !text(message) && !photos.length) {
    return setMessage("factoryWorkMessageStatus", context.action === "reply" ? "请填写处理说明或选择照片。" : "请填写重处理原因。", "warn");
  }
  const isCurrent = () => context.client === sb && context.userId === currentUser?.id;
  factoryWorkBusy = true;
  for (const button of document.querySelectorAll("[data-save-factory-work],[data-close-factory-work],[data-factory-work]")) button.disabled = true;
  setTicketPhotoPickerBusy("factoryWorkFiles", true);
  if (context.action !== "start") setMessage("factoryWorkMessageStatus", "正在保存…");
  const photoPaths = [];
  let photoCommitPossible = false;
  try {
    const evidencePaths = photos.length ? await uploadEvidencePhotos({
      files: photos, bucket: context.client.storage.from("exception-evidence"), isCurrent, uploadedPaths: photoPaths,
      makePath: (file) => `${context.ticket.order_id}/factory-reply/${context.ticket.id}/${crypto.randomUUID()}-${safeEvidenceFileName(file.name)}`,
      onProgress: (done, total) => setMessage("factoryWorkMessageStatus", `已上传 ${done}/${total} 张照片…`),
    }) : [];
    if (photos.length) {
      if (!isCurrent()) return;
      setMessage("factoryWorkMessageStatus", "正在保存处理结果…");
    }
    const request = {
      p_ticket_id: context.ticket.id,
      p_message: message,
      p_expected_updated_at: context.ticket.updated_at || null,
    };
    photoCommitPossible = photoPaths.length > 0;
    const { data, error } = photoCommitPossible
      ? await context.client.rpc("reply_to_factory_exception_with_photos", { ...request, p_evidence_paths: evidencePaths })
      : await context.client.rpc("act_on_factory_exception", { ...request, p_action: context.action });
    if (error) {
      if (["PGRST202", "42883", "40001", "42501", "22023", "P0001"].includes(error.code)) photoCommitPossible = false;
      if (["PGRST202", "42883"].includes(error.code)) {
        throw new Error(photos.length ? "当前业务库尚未启用工厂处理照片。" : "当前业务库尚未启用工厂工单更新。");
      }
      throw new Error(error.message);
    }
    if (!isCurrent()) return;
    const expected = { start: "processing", reply: "replied", reopen: "pending" }[context.action];
    if (data?.ticket_id !== context.ticket.id || data?.factory_progress !== expected) throw new Error("未确认保存结果，请刷新核对。");
    if (factoryWorkContext === context) { $("factoryWorkDialog")?.close(); factoryWorkContext = null; }
    if (APP_MODE === "admin") {
      exceptionActionMessage = "已退回工厂重新处理";
      await loadExceptions();
    } else {
      // A read started before the write must finish before fetching its result.
      if (factoryExceptionLoad?.promise) await factoryExceptionLoad.promise;
      if (context.client !== sb || context.userId !== currentUser?.id) return;
      await loadFactoryExceptionTickets();
      if (context.client === sb && context.userId === currentUser?.id
          && (factoryExceptionRows.some((row) => row.id === context.ticket.id && row.factory_progress === expected)
            || (context.action === "reply" && factoryExceptionContext?.scope === "active"))) {
        setMessage("factoryExceptionMessage", context.action === "reply" ? "处理结果已提交，等待后台确认。" : "已开始处理，请完成后填写处理结果。");
      }
    }
  } catch (error) {
    if (context.client !== sb || context.userId !== currentUser?.id) return;
    if (factoryWorkContext === context) setMessage("factoryWorkMessageStatus", error.message || "保存失败，请重试。", "warn");
    else setMessage("factoryExceptionMessage", error.message || "保存失败，请刷新核对。", "warn");
  } finally {
    if (photoPaths.length && !photoCommitPossible && isCurrent()) {
      try {
        await context.client.storage.from("exception-evidence").remove(photoPaths);
      } catch {
        // Keep the original upload or save error visible.
      }
    }
    factoryWorkBusy = false;
    setTicketPhotoPickerBusy("factoryWorkFiles", false);
    for (const button of document.querySelectorAll("[data-save-factory-work],[data-close-factory-work],[data-factory-work]")) button.disabled = false;
  }
}

function factoryTicketHasFeedback(ticket) {
  return ticket.target_team !== "factory" && (!["pending", "legacy"].includes(exceptionHandlingDecision(ticket)) || Boolean(text(ticket.customer_reply) || text(ticket.resolution)));
}

function setFactoryExceptionBadge(count) {
  const badge = $("factoryExceptionFeedbackCount");
  if (!badge) return;
  badge.textContent = count === null ? "待刷新" : `已反馈 ${count}`;
  badge.classList.toggle("hidden", count === 0);
}

function resetFactoryExceptionView() {
  clearTimeout(factoryExceptionSearchTimer);
  factoryExceptionLoadVersion += 1;
  factoryExceptionBadgeVersion += 1;
  factoryExceptionRows = [];
  factoryExceptionContext = factoryExceptionLoad = null;
  factoryExceptionLoaded = false;
  factoryExceptionSubmission = null;
  factoryExceptionPage = 0;
  setFactoryExceptionMobileQueue("received");
  for (const id of ["factoryExceptionNeedsWorkCount", "factoryExceptionReportedCount"]) {
    if ($(id)) $(id).textContent = "";
  }
  factoryWorkContext = null;
  $("factoryWorkDialog")?.close();
  $("factoryExceptionDialog")?.close();
  if ($("factoryExceptionList")) $("factoryExceptionList").innerHTML = "";
  if ($("factoryExceptionSummary")) $("factoryExceptionSummary").textContent = "工厂上报的工单与客服反馈";
  if ($("factoryExceptionMessage")) $("factoryExceptionMessage").textContent = "";
  for (const key of imagePreviewMap.keys()) {
    if (key.startsWith("factory-exception-")) imagePreviewMap.delete(key);
  }
  setFactoryExceptionBadge(0);
  setFactoryWorkBadge(0);
}

async function loadFactoryExceptionBadge() {
  if (!canViewFactoryExceptions()) return;
  const client = sb, userId = currentUser.id, version = ++factoryExceptionBadgeVersion;
  try {
    const [feedback, work] = await Promise.all([
      client.from("exception_tickets").select("id", { count: "exact", head: true })
        .eq("source", "工厂端").eq("target_team", "customer_service").or("handling_decision.in.(wash_approved,return_wash,rewash,other),customer_reply.neq.,resolution.neq."),
      client.from("exception_tickets").select("id", { count: "exact", head: true })
        .eq("target_team", "factory").in("status", EXCEPTION_OPEN_STATUSES).in("factory_progress", ["pending", "processing"]),
    ]);
    if (client !== sb || userId !== currentUser?.id || version !== factoryExceptionBadgeVersion) return;
    setFactoryExceptionBadge(feedback.error ? null : feedback.count || 0);
    setFactoryWorkBadge(work.error ? null : work.count || 0);
  } catch {
    if (client === sb && userId === currentUser?.id && version === factoryExceptionBadgeVersion) { setFactoryExceptionBadge(null); setFactoryWorkBadge(null); }
  }
}

async function openFactoryExceptionDialog() {
  if (!canViewFactoryExceptions()) return;
  const dialog = $("factoryExceptionDialog");
  if (!dialog) return;
  factoryExceptionPage = 0;
  if ($("factoryExceptionBody")) $("factoryExceptionBody").scrollTop = 0;
  if (!dialog.open) {
    if (usesFactoryMobileExceptionLayout()) dialog.show();
    else dialog.showModal();
  }
  renderFactoryExceptionTickets();
  await loadFactoryExceptionTickets();
}

function factoryExceptionQuery(client, scope) {
  const query = client.from("exception_tickets")
    .select("id,order_id,item_id,barcode,ticket_type,description,proposed_solution,customer_reply,resolution,handling_decision,target_team,factory_progress,factory_reply,factory_handler_id,factory_replied_at,evidence_paths,status,priority,source,created_at,updated_at,resolved_at,orders(id,order_no,customer_name,phone,school,campus,building),order_items(id,barcode,product_name,spec,item_status,wash_decision)");
  const openStatuses = `(${EXCEPTION_OPEN_STATUSES.join(",")})`;
  if (scope === "active") return query.in("status", EXCEPTION_OPEN_STATUSES)
    .or("and(source.eq.工厂端,target_team.eq.customer_service),and(target_team.eq.factory,factory_progress.neq.replied)");
  if (scope === "received-history") return query.eq("target_team", "factory")
    .or(`factory_progress.eq.replied,status.not.in.${openStatuses}`);
  if (scope === "sent-history") return query.eq("source", "工厂端").eq("target_team", "customer_service")
    .not("status", "in", openStatuses);
  return query.or("source.eq.工厂端,target_team.eq.factory");
}

async function loadFactoryExceptionTickets() {
  if (!canViewFactoryExceptions()) return;
  const client = sb, userId = currentUser.id;
  const scope = factoryExceptionReadScope();
  if (factoryExceptionLoad?.client === client && factoryExceptionLoad.userId === userId && factoryExceptionLoad.scope === scope) return factoryExceptionLoad.promise;
  if (factoryExceptionContext?.client !== client || factoryExceptionContext.userId !== userId) {
    factoryExceptionRows = [];
    factoryExceptionLoaded = false;
    factoryExceptionPage = 0;
    factoryExceptionContext = { client, userId, scope: null };
    renderFactoryExceptionTickets();
  }
  const request = { client, userId, scope, version: ++factoryExceptionLoadVersion };
  factoryExceptionLoad = request;
  const isCurrent = () => client === sb && userId === currentUser?.id && request.version === factoryExceptionLoadVersion
    && scope === factoryExceptionReadScope();
  if ($("refreshFactoryExceptionsBtn")) $("refreshFactoryExceptionsBtn").disabled = true;
  setMessage("factoryExceptionMessage", "正在读取最新工单与客服反馈…");
  request.promise = (async () => {
    try {
      await detectExceptionTicketSchemaAvailability(exceptionTicketSchemaAvailable === false);
      if (!isCurrent()) return;
      if (!exceptionTicketSchemaAvailable) throw new Error(exceptionTicketSchemaError || "工单暂时无法读取，请点击刷新重试。");
      let [result, summary] = await Promise.all([
        loadRowsById(() => factoryExceptionQuery(client, scope)),
        scope === "all" ? null : client.rpc("read_laundry_factory_exception_counts"),
      ]);
      if (!isCurrent()) return;
      if (["PGRST202", "42883"].includes(summary?.error?.code)) {
        result = await loadRowsById(() => factoryExceptionQuery(client, "all"));
        summary = null;
      }
      if (!isCurrent()) return;
      if (result.error) throw result.error;
      if (summary?.error) throw summary.error;
      const previous = new Map(factoryExceptionRows.map((row) => [row.id, row]));
      factoryExceptionRows = hydrateExceptionTicketEvidence((result.data || []).filter((row) => row.source === "工厂端" || row.target_team === "factory")).map((ticket) => {
        const order = relationOne(ticket.orders), item = relationOne(ticket.order_items), cached = previous.get(ticket.id);
        if (cached?.evidenceExpiresAt > Date.now() && JSON.stringify(cached.evidencePaths) === JSON.stringify(ticket.evidencePaths)) {
          ticket.evidenceUrls = cached.evidenceUrls;
          ticket.evidenceExpiresAt = cached.evidenceExpiresAt;
        }
        ticket.searchText = exceptionSearchText(order, [ticket.barcode, item.barcode, item.product_name, item.spec,
          ticket.ticket_type, ticket.description, ticket.customer_reply, ticket.resolution, ticket.factory_reply,
          ticket.target_team === "factory" ? factoryWorkStageLabel(ticket) : "工厂上报", exceptionHandlingLabel(effectiveExceptionHandlingDecision(ticket))]);
        ticket.updatedMs = parseDate(ticket.updated_at || ticket.created_at)?.getTime() || 0;
        return ticket;
      }).sort((left, right) => Number(factoryWorkNeedsAction(right)) - Number(factoryWorkNeedsAction(left))
        || Number(right.priority === "紧急") - Number(left.priority === "紧急") || right.updatedMs - left.updatedMs || compareNaturalText(left.id, right.id));
      factoryExceptionLoaded = true;
      factoryExceptionContext.scope = scope;
      factoryExceptionBadgeVersion += 1;
      const { total, feedback, pending, work, reported } = summary?.data || {
        total: factoryExceptionRows.length,
        feedback: factoryExceptionRows.filter(factoryTicketHasFeedback).length,
        pending: factoryExceptionRows.filter((ticket) => EXCEPTION_OPEN_STATUSES.includes(ticket.status)).length,
        work: factoryExceptionRows.filter(factoryWorkNeedsAction).length,
        reported: factoryExceptionRows.filter(factoryReportedIsOpen).length,
      };
      setFactoryExceptionBadge(feedback);
      setFactoryWorkBadge(work);
      if ($("factoryExceptionNeedsWorkCount")) $("factoryExceptionNeedsWorkCount").textContent = String(work);
      if ($("factoryExceptionReportedCount")) $("factoryExceptionReportedCount").textContent = String(reported);
      if ($("factoryExceptionSummary")) $("factoryExceptionSummary").textContent = `共 ${total} 条 · 待工厂 ${work} 条 · 未结案 ${pending} 条 · 客服已反馈 ${feedback} 条`;
      renderFactoryExceptionTickets();
      setMessage("factoryExceptionMessage", `已更新 ${formatDateTime(new Date(), true)}`, "factory-exception-updated");
    } catch (error) {
      if (!isCurrent()) return;
      const retained = factoryExceptionLoaded && factoryExceptionContext?.scope === scope;
      setMessage("factoryExceptionMessage", `读取最新反馈失败。${error.message || error}${retained ? " 以下保留上次读取的记录。" : " 请点击刷新重试。"}`, "warn");
      setFactoryExceptionBadge(null);
      setFactoryWorkBadge(null);
    } finally {
      if (factoryExceptionLoad === request) factoryExceptionLoad = null;
      if (isCurrent() && $("refreshFactoryExceptionsBtn")) $("refreshFactoryExceptionsBtn").disabled = false;
    }
  })();
  return request.promise;
}

function factoryTicketMatchesHandling(ticket, decision) {
  if (!decision) return true;
  if (decision === "return_pending") {
    const item = relationOne(ticket.order_items);
    return item.wash_decision === WASH_DECISION_RETURN_PENDING && !["已出库", "配送中", "已送达"].includes(item.item_status);
  }
  return effectiveExceptionHandlingDecision(ticket) === decision;
}

function renderFactoryExceptionTickets() {
  const list = $("factoryExceptionList");
  if (!list) return;
  const terms = text($("factoryExceptionSearch")?.value).normalize("NFKC").toLowerCase().split(/\s+/).filter(Boolean);
  const statusFilter = $("factoryExceptionStatusFilter");
  const decision = $("factoryExceptionDecisionFilter")?.value || "";
  const dateFilter = readExceptionDateFilter("factoryException");
  const mobile = usesFactoryMobileExceptionLayout();
  const queue = mobile
    ? ($("factoryExceptionNeedsWork").getAttribute("aria-pressed") === "true" ? "received" : "sent")
    : $("factoryExceptionQueueFilter")?.value || "";
  const history = mobile && $("factoryExceptionHistoryToggle").getAttribute("aria-pressed") === "true";
  if (statusFilter?.options) {
    const closed = ["已解决", "已关闭"];
    const allowed = queue === "received"
      ? (history ? ["work_replied", ...closed] : ["work_pending", "work_processing"])
      : (history ? ["feedback", ...closed] : [...EXCEPTION_OPEN_STATUSES, "feedback"]);
    for (const option of statusFilter.options) {
      option.hidden = option.disabled = Boolean(mobile && option.value && !allowed.includes(option.value));
    }
    if (statusFilter.selectedOptions[0]?.disabled) statusFilter.value = "";
  }
  const status = statusFilter?.value || "";
  updateExceptionDateHint("factoryException", dateFilter);
  const displayReady = factoryExceptionLoaded &&
    (!factoryExceptionContext?.scope || factoryExceptionContext.scope === factoryExceptionReadScope());
  const loadedRows = displayReady ? factoryExceptionRows : [];
  const barcodeQuery = terms.length === 1 && /^\d{4,}$/.test(terms[0]) ? terms[0] : "";
  const barcodeMatches = barcodeQuery ? loadedRows.filter((ticket) => {
    const barcode = factoryExceptionBarcode(ticket);
    return barcode === barcodeQuery || (barcodeQuery.length === 4 && /^\d{5,}$/.test(barcode) && barcode.endsWith(barcodeQuery));
  }) : [];
  const matchingBarcodes = barcodeMatches.length || barcodeQuery.length === 4 ? new Set(barcodeMatches.map((ticket) => ticket.id)) : null;
  const matchesSearch = (ticket) => {
    if (matchingBarcodes) return matchingBarcodes.has(ticket.id);
    if (/^\d{9,10}$/.test(barcodeQuery)) return text(relationOne(ticket.orders).order_no) === barcodeQuery;
    return terms.every((term) => ticket.searchText.includes(term));
  };
  const rows = loadedRows.filter((ticket) => factoryExceptionSubmission ? ticket.id === factoryExceptionSubmission.id
    : matchesSearch(ticket)
    && factoryTicketMatchesHandling(ticket, decision)
    && exceptionMatchesDate(ticket, dateFilter)
    && (!queue || (queue === "received" ? ticket.target_team === "factory" : ticket.target_team !== "factory"))
    && (!mobile || (queue === "received" ? factoryWorkNeedsAction(ticket) : factoryReportedIsOpen(ticket)) !== history)
    && (!status || (status.startsWith("work_") ? ticket.target_team === "factory" && EXCEPTION_OPEN_STATUSES.includes(ticket.status) && ticket.factory_progress === status.slice(5) : status === "feedback" ? factoryTicketHasFeedback(ticket) : ticket.status === status)));
  const receipt = $("factoryExceptionReceipt");
  if (receipt) {
    receipt.textContent = factoryExceptionSubmission ? `已提交 · 水洗标 ${factoryExceptionSubmission.barcode}` : "";
    receipt.classList.toggle("hidden", !factoryExceptionSubmission);
  }
  const pages = Math.max(1, Math.ceil(rows.length / FACTORY_EXCEPTION_PAGE_SIZE));
  factoryExceptionPage = Math.min(Math.max(0, factoryExceptionPage), pages - 1);
  list.innerHTML = rows.slice(factoryExceptionPage * FACTORY_EXCEPTION_PAGE_SIZE, (factoryExceptionPage + 1) * FACTORY_EXCEPTION_PAGE_SIZE)
    .map(renderFactoryExceptionCard).join("") || (displayReady ? `<p class="hint factory-exception-empty">${dateFilter.invalid ? "日期范围有误，请调整后查看结果。" : "当前没有符合条件的工单。"}</p>` : "");
  if ($("factoryExceptionPageInfo")) $("factoryExceptionPageInfo").textContent = displayReady ? `${rows.length} 条 · ${factoryExceptionPage + 1} / ${pages} 页` : "";
  if ($("factoryExceptionPrevPage")) $("factoryExceptionPrevPage").disabled = factoryExceptionPage === 0;
  if ($("factoryExceptionNextPage")) $("factoryExceptionNextPage").disabled = factoryExceptionPage >= pages - 1;
}

function factoryExceptionBarcode(ticket) {
  return displayWashLabelBarcode(relationOne(ticket.order_items).barcode || ticket.barcode, "未绑定水洗标");
}

function renderFactoryExceptionCard(ticket) {
  if (ticket.target_team === "factory") return renderFactoryWorkCard(ticket);
  const order = relationOne(ticket.orders), item = relationOne(ticket.order_items);
  const barcode = factoryExceptionBarcode(ticket);
  const resolution = String(ticket.resolution || "").trim(), reply = String(ticket.customer_reply || "").trim();
  const decision = effectiveExceptionHandlingDecision(ticket);
  const feedback = resolution || reply;
  const feedbackTitle = resolution ? "客服处理结论" : reply ? "客户回复 / 已确认方案" : "等待客服反馈";
  const waitingText = EXCEPTION_OPEN_STATUSES.includes(ticket.status) ? "客服反馈后会显示在这里，请点击刷新查看最新进展。" : "工单已结案，暂无文字结论，请联系后台确认。";
  return `<article class="factory-exception-card" data-factory-exception-card="${escapeHtml(ticket.id)}">
    <div class="factory-exception-card-head"><div><h3>${escapeHtml(barcode)}</h3><p>${escapeHtml(order.customer_name || "未知客户")} · ${escapeHtml(factoryMaskedPhone(order.phone))}</p></div><span class="ticket-status ${exceptionStatusClass(ticket.status)}">${escapeHtml(ticket.status)}</span></div>
    <p class="factory-exception-item">${escapeHtml(item.spec || item.product_name || "物品待核对")}<span>物品状态 ${escapeHtml(item.item_status || "待核对")}</span></p>
    <p class="exception-handling-line">处理结论 <strong class="handling-decision ${decision}">${exceptionHandlingLabel(decision)}</strong></p>
    ${item.wash_decision === WASH_DECISION_RETURN_CANCELLED ? '<p class="hint">未取件退单，已直接完结，无需工厂出库。</p>' : item.wash_decision === WASH_DECISION_RETURNED ? '<p class="hint">已退洗送回，工厂流程已完成。</p>' : factoryTicketMatchesHandling(ticket, "return_pending") ? '<p class="warn">退洗待出库，请按退洗流程扫码出库后送回。</p>' : ""}
    ${decision === "return_wash" && exceptionHandlingDecision(ticket) !== "return_wash" ? '<p class="warn">物品已标记退洗，请按退洗流程处理。</p>' : ""}
    ${item.wash_decision === WASH_DECISION_SUPPLEMENT_PENDING ? '<p class="warn">物品仍待补差，确认补差后再继续处理。</p>' : ""}
    <div class="factory-exception-feedback ${feedback ? "has-feedback" : ""} ${decision === "return_wash" ? "is-return" : ""}"><strong>${feedbackTitle}</strong><p>${escapeHtml(feedback || waitingText)}</p>${text(ticket.resolution) && text(ticket.customer_reply) ? `<p class="factory-exception-reply">客户回复：${escapeHtml(ticket.customer_reply)}</p>` : ""}</div>
    <details class="factory-exception-report"><summary>${escapeHtml(ticket.ticket_type)} · 查看上报内容</summary><p>${escapeHtml(ticket.description || "未填写问题说明")}</p>${ticket.proposed_solution ? `<p>工厂建议：${escapeHtml(ticket.proposed_solution)}</p>` : ""}</details>
    <div class="factory-exception-times"><span>订单 ${escapeHtml(order.order_no || "—")}</span><span>上报 ${escapeHtml(formatDateTime(ticket.created_at, true))}</span><span>更新 ${escapeHtml(formatDateTime(ticket.updated_at, true))}</span></div>
    <div class="factory-exception-card-actions">${order.id || ticket.order_id ? `<button class="ghost" type="button" data-detail="${escapeHtml(order.id || ticket.order_id)}">查看订单</button>` : ""}${ticket.evidencePaths.length ? `<button class="ghost" type="button" data-factory-exception-evidence="${escapeHtml(ticket.id)}">异常照片（${ticket.evidencePaths.length}）</button>` : ""}</div>
  </article>`;
}

function renderFactoryWorkCard(ticket) {
  const item = relationOne(ticket.order_items), order = relationOne(ticket.orders);
  const active = factoryWorkNeedsAction(ticket);
  const mine = !ticket.factory_handler_id || ticket.factory_handler_id === currentUser?.id || currentProfile?.role === "admin";
  return `<article class="factory-exception-card factory-work-card" data-factory-exception-card="${escapeHtml(ticket.id)}">
    <div class="factory-exception-card-head"><div><h3>${escapeHtml(factoryExceptionBarcode(ticket))}</h3><p>后台发来 · ${escapeHtml(ticket.ticket_type)}${ticket.priority === "紧急" ? " · 紧急" : ""}</p></div><span class="ticket-status ${active ? "danger" : "done"}">${escapeHtml(factoryWorkStageLabel(ticket))}</span></div>
    <p class="factory-exception-item">${escapeHtml(item.spec || item.product_name || "物品待核对")}<span>物品状态 ${escapeHtml(item.item_status || "待核对")}</span></p>
    <div class="factory-work-problem"><strong>需要工厂处理的问题</strong><p>${escapeHtml(ticket.description)}</p>${ticket.proposed_solution ? `<p>后台要求：${escapeHtml(ticket.proposed_solution)}</p>` : ""}</div>
    <p class="exception-handling-line">后台处理结论 <strong class="handling-decision ${effectiveExceptionHandlingDecision(ticket)}">${exceptionHandlingLabel(effectiveExceptionHandlingDecision(ticket))}</strong></p>
    ${factoryTicketMatchesHandling(ticket, "return_pending") ? '<p class="warn">退洗待出库，请按退洗流程扫码出库后送回。</p>' : ""}
    ${renderFactoryWorkReply(ticket)}
    ${ticket.resolution ? `<p class="factory-work-text"><strong>后台确认：</strong>${escapeHtml(ticket.resolution)}</p>` : ""}
    <p class="hint">${escapeHtml(order.customer_name || "未知客户")} · ${escapeHtml(factoryMaskedPhone(order.phone))}</p>
    <div class="factory-exception-times"><span>订单 ${escapeHtml(order.order_no || "—")}</span><span>发起 ${escapeHtml(formatDateTime(ticket.created_at, true))}</span><span>更新 ${escapeHtml(formatDateTime(ticket.updated_at, true))}</span></div>
    <div class="factory-exception-card-actions">${active && mine ? `${ticket.factory_progress === "pending" ? `<button class="ghost" type="button" data-factory-work="${escapeHtml(ticket.id)}" data-work-action="start">开始处理</button>` : ""}<button type="button" data-factory-work="${escapeHtml(ticket.id)}" data-work-action="reply">填写处理结果 / 传照片</button>` : active ? '<span class="hint">其他工厂同事正在处理</span>' : ""}
    ${order.id || ticket.order_id ? `<button class="ghost" type="button" data-detail="${escapeHtml(order.id || ticket.order_id)}">查看订单</button>` : ""}${ticket.evidencePaths?.length ? `<button class="ghost" type="button" data-factory-exception-evidence="${escapeHtml(ticket.id)}">工单照片（${ticket.evidencePaths.length}）</button>` : ""}</div>
  </article>`;
}

async function loadFactoryExceptionEvidence(ticketId, button) {
  if (!canViewFactoryExceptions() || factoryExceptionPhotosBusy.has(ticketId)) return;
  const ticket = factoryExceptionRows.find((row) => row.id === ticketId);
  if (!ticket?.evidencePaths.length) return;
  const client = sb, userId = currentUser.id, key = `factory-exception-${ticketId}`;
  factoryExceptionPhotosBusy.add(ticketId);
  if (button) button.disabled = true;
  try {
    let urls = ticket.evidenceExpiresAt > Date.now() ? ticket.evidenceUrls : [];
    if (!urls.length) {
      const { data, error } = await client.storage.from("exception-evidence").createSignedUrls(ticket.evidencePaths, 60 * 60);
      if (error) throw error;
      urls = (data || []).map((entry) => entry.signedUrl).filter(Boolean);
      if (!urls.length) throw new Error("未获取到照片，请刷新后重试。");
      if (client !== sb || userId !== currentUser?.id || !factoryExceptionRows.includes(ticket)) return;
      ticket.evidenceUrls = urls;
      ticket.evidenceExpiresAt = Date.now() + 55 * 60 * 1000;
    }
    if (client !== sb || userId !== currentUser?.id) return;
    imagePreviewMap.set(key, urls);
    showImagePreview(key);
  } catch (error) {
    if (client === sb && userId === currentUser?.id) setMessage("factoryExceptionMessage", `异常照片读取失败：${error.message || error}`, "warn");
  } finally {
    factoryExceptionPhotosBusy.delete(ticketId);
    if (button) button.disabled = false;
  }
}

function filterFactoryExceptions() {
  clearTimeout(factoryExceptionSearchTimer);
  factoryExceptionSubmission = null;
  factoryExceptionPage = 0;
  renderFactoryExceptionTickets();
  if ($("factoryExceptionBody")) $("factoryExceptionBody").scrollTop = 0;
  const scope = factoryExceptionReadScope();
  if (LAUNDRY_PERFORMANCE_READS_ENABLED && $("factoryExceptionDialog")?.open
      && (factoryExceptionContext?.scope !== scope || (factoryExceptionLoad && factoryExceptionLoad.scope !== scope))) {
    void loadFactoryExceptionTickets();
  }
}

function changeFactoryExceptionPage(delta) {
  factoryExceptionPage += delta;
  renderFactoryExceptionTickets();
  if ($("factoryExceptionBody")) $("factoryExceptionBody").scrollTop = 0;
}

function factoryMaskedPhone(value) {
  const phone = text(value);
  if (phone.length < 7) return phone || "未留电话";
  return `${phone.slice(0, 3)}****${phone.slice(-4)}`;
}

function factorySearchTerm(value) {
  return text(value).replace(/[,()%'"]/g, " ").replace(/\s+/g, " ").trim();
}

function factorySearchOrderItems(order) {
  return (Array.isArray(order?.order_items) ? order.order_items : [])
    .slice()
    .sort((left, right) => compareNaturalText(left.barcode || "", right.barcode || ""));
}

function renderFactoryOrderSearchResults() {
  const target = $("factoryOrderSearchResults");
  if (!target) return;
  if (!factoryOrderSearchRows.length) {
    target.innerHTML = '<p class="factory-search-empty">没有查到匹配订单，请核对订单号、手机号或水洗标。</p>';
    return;
  }
  target.innerHTML = factoryOrderSearchRows.map((order) => {
    const items = factorySearchOrderItems(order);
    const images = collectOrderImages(order);
    const previewKey = `factory-search-${order.id}`;
    if (images.length) imagePreviewMap.set(previewKey, images);
    const route = [order.school, orderCampusName(order), order.building].map(text).filter(Boolean).join(" · ") || "地址待确认";
    return `<article class="factory-order-search-card" data-factory-search-order="${escapeHtml(order.id)}">
      <div class="factory-order-search-card-head">
        <div><h3>${escapeHtml(order.customer_name || "未填写姓名")} · ${escapeHtml(factoryMaskedPhone(order.phone))}</h3><p>${escapeHtml(route)}</p></div>
        <div class="factory-order-search-tags"><span class="status-tag">${escapeHtml(order.order_status || "状态待更新")}</span><span class="count-tag">共${items.length}件</span></div>
      </div>
      <p class="factory-search-order-no">订单号　${escapeHtml(order.order_no || "—")}</p>
      <div class="factory-search-item-list">${items.map((item) => `<div><strong>${escapeHtml(displayWashLabelBarcode(item.barcode, "未生成条码"))}</strong><span>${escapeHtml(item.spec || item.product_name || "物品未填写")}</span><b>${escapeHtml(item.item_status || "状态待更新")}</b></div>`).join("") || '<p class="hint">订单暂无水洗标</p>'}</div>
      <div class="factory-search-actions">
        <button class="ghost" type="button" data-factory-search-detail="${escapeHtml(order.id)}">订单详情</button>
        <button class="ghost image-action" type="button" ${images.length ? `data-factory-search-images="${escapeHtml(previewKey)}"` : "disabled"}>${images.length ? "查看图片" : "暂无图片"}</button>
        <button class="ghost danger" type="button" data-factory-order-exception="${escapeHtml(order.id)}" ${items.length ? "" : "disabled"}>上报异常</button>
      </div>
    </article>`;
  }).join("");
}

function openFactoryOrderSearchDialog() {
  if (!currentUser) return alert("请先登录工厂账号");
  const dialog = $("factoryOrderSearchDialog");
  if (!dialog) return;
  if (!dialog.open) dialog.showModal();
  requestAnimationFrame(() => $("factoryOrderSearchInput")?.focus());
}

function closeFactoryOrderSearchDialog() {
  if ($("factoryOrderSearchDialog")?.open) $("factoryOrderSearchDialog").close();
}

async function searchFactoryOrders() {
  if (!currentUser || factoryOrderSearchBusy) return;
  const keyword = factorySearchTerm($("factoryOrderSearchInput")?.value);
  if (keyword.length < 2) {
    setMessage("factoryOrderSearchMessage", "请至少输入2个字符。", "warn");
    $("factoryOrderSearchInput")?.focus();
    return;
  }
  factoryOrderSearchBusy = true;
  if ($("factoryOrderSearchSubmitBtn")) {
    $("factoryOrderSearchSubmitBtn").disabled = true;
    $("factoryOrderSearchSubmitBtn").textContent = "查询中…";
  }
  setMessage("factoryOrderSearchMessage", "正在查询订单和水洗标…", "hint");
  try {
    const selectFields = "*, order_items(*)";
    const [ordersResult, itemResult] = await Promise.all([
      sb.from("orders")
        .select(selectFields)
        .or(`order_no.ilike.%${keyword}%,phone.ilike.%${keyword}%,customer_name.ilike.%${keyword}%,address.ilike.%${keyword}%`)
        .order("created_at", { ascending: false })
        .limit(20),
      sb.from("order_items")
        .select("order_id")
        .or(`barcode.ilike.%${keyword}%,product_name.ilike.%${keyword}%,spec.ilike.%${keyword}%`)
        .limit(50),
    ]);
    if (ordersResult.error) throw ordersResult.error;
    if (itemResult.error) throw itemResult.error;
    const merged = new Map((ordersResult.data || []).map((order) => [order.id, order]));
    const missingOrderIds = [...new Set((itemResult.data || []).map((item) => item.order_id).filter(Boolean))]
      .filter((orderId) => !merged.has(orderId));
    if (missingOrderIds.length) {
      const extraResult = await sb.from("orders").select(selectFields).in("id", missingOrderIds).limit(50);
      if (extraResult.error) throw extraResult.error;
      (extraResult.data || []).forEach((order) => merged.set(order.id, order));
    }
    factoryOrderSearchRows = [...merged.values()]
      .sort((left, right) => parseDate(right.created_at) - parseDate(left.created_at))
      .slice(0, 30);
    renderFactoryOrderSearchResults();
    setMessage("factoryOrderSearchMessage", factoryOrderSearchRows.length ? `查到 ${factoryOrderSearchRows.length} 个订单。` : "没有查到匹配订单。", factoryOrderSearchRows.length ? "success" : "hint");
  } catch (error) {
    factoryOrderSearchRows = [];
    renderFactoryOrderSearchResults();
    setMessage("factoryOrderSearchMessage", `查询失败：${error?.message || "请稍后重试"}`, "warn");
  } finally {
    factoryOrderSearchBusy = false;
    if ($("factoryOrderSearchSubmitBtn")) {
      $("factoryOrderSearchSubmitBtn").disabled = false;
      $("factoryOrderSearchSubmitBtn").textContent = "查询";
    }
  }
}

function openFactoryOrderException(orderId) {
  const order = factoryOrderSearchRows.find((row) => row.id === orderId);
  const items = factorySearchOrderItems(order);
  if (!order || !items.length) return alert("这单暂无可绑定的水洗标");
  closeFactoryOrderSearchDialog();
  openExceptionTicketDialog(null, { type: "factory-order-search", orderId, items });
}

function factoryTodayRange(dateText = todayDate()) {
  const normalizedDate = /^\d{4}-\d{2}-\d{2}$/.test(text(dateText)) ? text(dateText) : todayDate();
  const now = new Date(`${normalizedDate}T00:00:00`);
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const end = addDays(start, 1);
  return { start: start.toISOString(), end: end.toISOString() };
}

function normalizeFactoryScanRecord(scan) {
  const item = Array.isArray(scan?.order_items) ? scan.order_items[0] : scan?.order_items || {};
  const order = Array.isArray(item?.orders) ? item.orders[0] : item?.orders || {};
  return { ...scan, item, order };
}

function factoryScanStillApplied(record) {
  const status = text(record?.item?.item_status);
  if (!status) return false;
  if (record.scan_type === "factory_in") return !["待取件", "已取件"].includes(status);
  if (record.scan_type === "factory_out") return !["待取件", "已取件", "已入厂", "清洗中"].includes(status);
  return false;
}

function factoryDailyOrderKey(record) {
  return text(record?.order?.id || record?.item?.order_id || `item-${record?.item_id || record?.id}`);
}

function factoryDailyBatchKey(record) {
  return text(record?._factoryDailyBatchKey || record?.batch_key || `legacy-${record?.scan_type || "scan"}-${record?.id || record?.item_id}`);
}

function factoryDailyBatches(scanType) {
  const persistedBatches = new Map();
  const legacyBatches = [];
  const legacyGapMs = 2 * 60 * 1000;
  let activeLegacyBatch = null;
  factoryDailyScans
    .filter((record) => record.scan_type === scanType)
    .sort((left, right) => new Date(left.created_at) - new Date(right.created_at))
    .forEach((record) => {
      const persistedKey = text(record.batch_key);
      if (persistedKey) {
        if (!persistedBatches.has(persistedKey)) {
          persistedBatches.set(persistedKey, { key: persistedKey, scans: [], firstScannedAt: record.created_at, legacy: false });
        }
        const batch = persistedBatches.get(persistedKey);
        batch.scans.push(record);
        record._factoryDailyBatchKey = batch.key;
        return;
      }
      const scannedAt = new Date(record.created_at).getTime();
      const previousAt = activeLegacyBatch ? new Date(activeLegacyBatch.lastScannedAt).getTime() : 0;
      if (!activeLegacyBatch || !Number.isFinite(scannedAt) || scannedAt - previousAt > legacyGapMs) {
        activeLegacyBatch = {
          key: `legacy-${record.id}`,
          scans: [],
          firstScannedAt: record.created_at,
          lastScannedAt: record.created_at,
          legacy: true,
        };
        legacyBatches.push(activeLegacyBatch);
      }
      activeLegacyBatch.scans.push(record);
      activeLegacyBatch.lastScannedAt = record.created_at;
      record._factoryDailyBatchKey = activeLegacyBatch.key;
    });
  return [...persistedBatches.values(), ...legacyBatches]
    .sort((left, right) => new Date(left.firstScannedAt) - new Date(right.firstScannedAt))
    .map((batch, index) => ({ ...batch, sequence: index + 1 }));
}

function factoryOutboundBatchLabel(batch) {
  return `第 ${batch.sequence} 批 · ${factoryDailyTime(batch.firstScannedAt)} · ${batch.scans.length} 件${batch.legacy ? "（历史记录）" : ""}`;
}

function factoryDailyGroups(scanType, batchKey = "", { records = factoryDailyScans, groupByBatch = true } = {}) {
  const groups = new Map();
  records
    .filter((record) => record.scan_type === scanType && (!batchKey || factoryDailyBatchKey(record) === batchKey))
    .forEach((record) => {
      const recordBatchKey = factoryDailyBatchKey(record);
      const key = groupByBatch ? `${recordBatchKey}:${factoryDailyOrderKey(record)}` : factoryDailyOrderKey(record);
      if (!groups.has(key)) {
        groups.set(key, {
          key,
          batchKey: recordBatchKey,
          order: record.order || {},
          scans: [],
          firstScannedAt: record.created_at,
        });
      }
      groups.get(key).scans.push(record);
    });
  return [...groups.values()]
    .map((group) => ({
      ...group,
      scans: group.scans.sort((left, right) => new Date(left.created_at) - new Date(right.created_at)),
      firstScannedAt: group.scans[0]?.created_at || group.firstScannedAt,
    }))
    .sort((left, right) => new Date(left.firstScannedAt) - new Date(right.firstScannedAt));
}

function factoryDailyTime(value) {
  const date = parseDate(value);
  return date
    ? date.toLocaleTimeString("zh-CN", { timeZone: "Asia/Shanghai", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })
    : "";
}

function compareFactoryBatchScans(left, right) {
  if (left.batch_key && left.batch_key === right.batch_key && left.batch_position && right.batch_position) {
    return left.batch_position - right.batch_position;
  }
  return Date.parse(left.created_at) - Date.parse(right.created_at);
}

function renderFactoryDailyItems(group) {
  return group.scans.map((record) => {
    const item = record.item || {};
    const scannedAt = text(record.created_at || item.updated_at);
    return `<div class="factory-daily-item">
      <code>${escapeHtml(displayWashLabelBarcode(record.barcode || item.barcode))}</code>
      <span>${escapeHtml(item.spec || item.product_name || "物品未填写")}</span>
      <time datetime="${escapeHtml(scannedAt)}">${escapeHtml(factoryDailyTime(scannedAt))}</time>
    </div>`;
  }).join("");
}

function renderFactoryDailyOrder(group, selectable = false) {
  const order = group.order || {};
  const orderNo = text(order.order_no) || `订单 ${group.key.slice(-8)}`;
  const customer = [order.customer_name, order.phone].map(text).filter(Boolean).join(" · ") || "客户信息未填写";
  const address = `${text(order.school)}${orderCampusName(order)}${text(order.building)}` || "地址未识别";
  const selected = selectable && factorySelectedOutboundOrders.has(group.key);
  const content = `<div class="factory-daily-order-body">
    <div class="factory-daily-order-title">
      <strong>${escapeHtml(orderNo)}</strong>
      <span>${group.scans.length} 件 · ${escapeHtml(factoryDailyTime(group.firstScannedAt))}</span>
    </div>
    <p class="factory-daily-customer">${escapeHtml(customer)}</p>
    <p class="factory-daily-address">${escapeHtml(address)}</p>
    <div class="factory-daily-items">${renderFactoryDailyItems(group)}</div>
  </div>`;
  if (!selectable) return `<article class="factory-daily-order">${content}</article>`;
  return `<label class="factory-daily-order selectable ${selected ? "selected" : ""}">
    <input type="checkbox" data-factory-outbound-order="${escapeHtml(group.key)}" ${selected ? "checked" : ""} />
    ${content}
  </label>`;
}

function selectedFactoryOutboundGroups() {
  return factoryDailyOutboundGroups.filter((group) => factorySelectedOutboundOrders.has(group.key));
}

function rebuildFactoryLabelBatchFromSelection() {
  factoryLabelBatch.length = 0;
  const selectedGroupKeys = new Set(selectedFactoryOutboundGroups().map((group) => group.key));
  const activeBatch = factoryDailyOutboundBatches.find((batch) => batch.key === factoryDailyActiveOutboundBatchKey);
  (activeBatch?.scans || [])
    .filter((record) => selectedGroupKeys.has(`${factoryDailyBatchKey(record)}:${factoryDailyOrderKey(record)}`))
    .sort(compareFactoryBatchScans)
    .forEach((record) => {
      factoryLabelBatch.push(factoryLabelData({ ...record.item, orders: record.order }, record.created_at));
    });
  return factoryLabelBatch;
}

function updateFactoryOutboundSelectionUi() {
  const selectedGroups = selectedFactoryOutboundGroups();
  const pageCount = selectedGroups.reduce((total, group) => total + group.scans.length, 0);
  if ($("factorySelectedPrintCount")) {
    $("factorySelectedPrintCount").textContent = `已选 ${selectedGroups.length} 单 / ${pageCount} 页`;
  }
  if ($("printFactoryLabelBtn")) $("printFactoryLabelBtn").disabled = pageCount === 0;
  if ($("downloadFactoryLabelBtn")) $("downloadFactoryLabelBtn").disabled = pageCount === 0;
  if ($("selectAllFactoryOutBtn")) $("selectAllFactoryOutBtn").disabled = factoryDailyOutboundGroups.length === 0;
  if ($("clearFactoryOutSelectionBtn")) $("clearFactoryOutSelectionBtn").disabled = selectedGroups.length === 0;
}

function switchFactoryDailyTab(tabName = "out") {
  factoryDailyActiveTab = ["in", "history"].includes(tabName) ? tabName : "out";
  document.querySelectorAll("[data-factory-daily-tab]").forEach((button) => {
    const active = button.dataset.factoryDailyTab === factoryDailyActiveTab;
    button.setAttribute("aria-selected", String(active));
    button.classList.toggle("ghost", !active);
  });
  document.querySelectorAll("[data-factory-daily-view]").forEach((panel) => {
    panel.classList.toggle("hidden", panel.dataset.factoryDailyView !== factoryDailyActiveTab);
  });
}

async function loadFactoryScanHistoryView({ refresh = false } = {}) {
  const dateInput = $("factoryScanHistoryViewDate");
  const list = $("factoryScanHistoryViewList");
  const summary = $("factoryScanHistoryViewStatus");
  if (!dateInput || !list || !summary || !sb || !currentUser || !canUseCurrentPage()) return;
  const date = dateInput.value;
  const scanType = $("factoryScanHistoryViewType")?.value === "factory_out" ? "factory_out" : "factory_in";
  const scanLabel = scanType === "factory_out" ? "出库" : "入库";
  if (!date || !dateInput.checkValidity()) {
    summary.textContent = "请选择有效的扫码日期。";
    list.replaceChildren();
    return;
  }
  const client = sb;
  const userId = currentUser.id;
  let load = factoryScanHistoryView;
  if (refresh || load?.date !== date || load.scanType !== scanType || load.client !== client || load.userId !== userId || load.error) {
    const start = new Date(date + "T00:00:00+08:00").toISOString();
    const end = new Date(Date.parse(start) + 24 * HOUR_MS).toISOString();
    const promise = loadRowsById(() => client.from("factory_scans")
      .select("id,item_id,barcode,scan_type,created_at,order_items(id,order_id,barcode,product_name,spec,orders(id,order_no,customer_name,phone,school,campus,building))")
      .eq("scan_type", scanType).gte("created_at", start).lt("created_at", end))
      .then(({ data, error }) => {
        const latest = new Map();
        for (const row of data) {
          const previous = latest.get(row.item_id);
          if (!previous || Date.parse(row.created_at) >= Date.parse(previous.created_at)) {
            latest.set(row.item_id, normalizeFactoryScanRecord(row));
          }
        }
        return { scans: [...latest.values()], error };
      });
    load = { date, scanType, client, userId, promise };
    factoryScanHistoryView = load;
  }
  summary.textContent = "正在查询" + scanLabel + "记录…";
  list.replaceChildren();
  const { scans, error } = await load.promise;
  if (factoryScanHistoryView !== load || sb !== client || currentUser?.id !== userId || dateInput.value !== date) return;
  load.error = error;
  if (error) {
    summary.textContent = scanLabel + "记录读取失败，请重试。";
    return;
  }
  const keyword = factorySearchTerm($("factoryScanHistoryViewSearch")?.value).toLowerCase();
  const matching = scans.filter(({ barcode, item, order }) => !keyword || [
    barcode, item.barcode, order.order_no, order.customer_name, order.phone,
  ].some((field) => factorySearchTerm(field).toLowerCase().includes(keyword)));
  const groups = factoryDailyGroups(scanType, "", { records: matching, groupByBatch: false });
  summary.textContent = date + " · " + scanLabel + " · " + groups.length + " 单 / " + matching.length + " 件";
  list.innerHTML = groups.length ? groups.map((group) => renderFactoryDailyOrder(group)).join("")
    : '<p class="hint">没有符合条件的' + scanLabel + '记录。</p>';
}

function openFactoryScanHistoryView() {
  const input = $("factoryScanHistoryViewDate");
  if (!input) return;
  input.max = formatDateTime(new Date()).slice(0, 10);
  if (!input.value) input.value = formatDateTime(new Date(Date.now() - 24 * HOUR_MS)).slice(0, 10);
  loadFactoryScanHistoryView();
}

function renderFactoryDailyLists() {
  factoryDailyBatches("factory_in");
  const inboundGroups = factoryDailyGroups("factory_in");
  factoryDailyOutboundBatches = factoryDailyBatches("factory_out");
  const validBatchKeys = new Set(factoryDailyOutboundBatches.map((batch) => batch.key));
  if (!validBatchKeys.has(factoryDailyActiveOutboundBatchKey)) {
    factoryDailyActiveOutboundBatchKey = factoryDailyOutboundBatches.at(-1)?.key || "";
  }
  factoryDailyOutboundGroups = factoryDailyGroups("factory_out", factoryDailyActiveOutboundBatchKey);
  const validOutboundKeys = new Set(factoryDailyOutboundGroups.map((group) => group.key));
  [...factorySelectedOutboundOrders].forEach((key) => {
    if (!validOutboundKeys.has(key)) factorySelectedOutboundOrders.delete(key);
  });
  const inboundItems = inboundGroups.reduce((total, group) => total + group.scans.length, 0);
  const outboundItems = factoryDailyOutboundBatches.reduce((total, batch) => total + batch.scans.length, 0);
  const outboundOrderCount = new Set(factoryDailyOutboundBatches.flatMap((batch) => batch.scans.map(factoryDailyOrderKey))).size;
  if ($("factoryDailyDate")) $("factoryDailyDate").textContent = `${todayDate()} · 按今日实际完成的扫码记录统计`;
  if ($("factoryTodayInCount")) $("factoryTodayInCount").textContent = `${inboundGroups.length} 单 / ${inboundItems} 件`;
  if ($("factoryTodayOutCount")) $("factoryTodayOutCount").textContent = `${outboundOrderCount} 单 / ${outboundItems} 件`;
  if ($("factoryTodayInTabCount")) $("factoryTodayInTabCount").textContent = `${inboundItems} 件`;
  if ($("factoryTodayOutTabCount")) $("factoryTodayOutTabCount").textContent = `${outboundItems} 件`;
  if ($("factoryDailySummaryIn")) $("factoryDailySummaryIn").textContent = String(inboundItems);
  if ($("factoryDailySummaryOut")) $("factoryDailySummaryOut").textContent = String(outboundItems);
  if ($("factoryTodayInList")) {
    $("factoryTodayInList").innerHTML = inboundGroups.length
      ? inboundGroups.map((group) => renderFactoryDailyOrder(group)).join("")
      : '<p class="hint">今天还没有完成入库的订单。</p>';
  }
  if ($("factoryTodayOutList")) {
    $("factoryTodayOutList").innerHTML = factoryDailyOutboundGroups.length
      ? factoryDailyOutboundGroups.map((group) => renderFactoryDailyOrder(group, true)).join("")
      : '<p class="hint">今天还没有完成出库的订单。</p>';
  }
  if ($("factoryOutboundBatchSelect")) {
    $("factoryOutboundBatchSelect").innerHTML = factoryDailyOutboundBatches.length
      ? factoryDailyOutboundBatches.map((batch) => `<option value="${escapeHtml(batch.key)}" ${batch.key === factoryDailyActiveOutboundBatchKey ? "selected" : ""}>${escapeHtml(factoryOutboundBatchLabel(batch))}</option>`).join("")
      : '<option value="">暂无出库批次</option>';
    $("factoryOutboundBatchSelect").disabled = !factoryDailyOutboundBatches.length;
  }
  const activeBatch = factoryDailyOutboundBatches.find((batch) => batch.key === factoryDailyActiveOutboundBatchKey);
  if ($("factoryOutboundBatchHint")) {
    $("factoryOutboundBatchHint").textContent = activeBatch
      ? `当前打印：${factoryOutboundBatchLabel(activeBatch)}。切换批次会清空已选订单，避免混印。`
      : "完成一批出库后会自动出现在这里，可按批次生成独立打印文件。";
  }
  updateFactoryOutboundSelectionUi();
  switchFactoryDailyTab(factoryDailyActiveTab);
}

function toggleFactoryDailyPanel(forceExpanded = null) {
  const panel = document.querySelector(".factory-daily-panel");
  const button = $("factoryDailyCollapseBtn");
  if (!panel || !button) return;
  const expanded = forceExpanded === null ? panel.classList.contains("is-collapsed") : Boolean(forceExpanded);
  panel.classList.toggle("is-collapsed", !expanded);
  button.setAttribute("aria-expanded", String(expanded));
  button.textContent = expanded ? "收起" : "展开";
}

let factoryDailyScanLoadVersion = 0;

async function loadFactoryDailyScans() {
  if (!$("factoryTodayInList") && !$("factoryTodayOutList")) return;
  const range = factoryTodayRange();
  const client = sb;
  const userId = currentUser?.id;
  const version = ++factoryDailyScanLoadVersion;
  const { data, error } = await client
    .from("factory_scans")
    .select("*,order_items(id,order_id,barcode,spec,product_name,item_status,updated_at,orders(id,order_no,customer_name,phone,school,campus,building))")
    .gte("created_at", range.start)
    .lt("created_at", range.end)
    .order("created_at", { ascending: true })
    .limit(2000);
  if (client !== sb || userId !== currentUser?.id || version !== factoryDailyScanLoadVersion) return;
  if (error) {
    const message = `<p class="warn">今日清单加载失败：${escapeHtml(error.message)}</p>`;
    if ($("factoryTodayInList")) $("factoryTodayInList").innerHTML = message;
    if ($("factoryTodayOutList")) $("factoryTodayOutList").innerHTML = message;
    return;
  }
  const latestByItemAndType = new Map();
  (data || []).map(normalizeFactoryScanRecord).forEach((record) => {
    latestByItemAndType.set(`${record.scan_type}:${record.item_id}`, record);
  });
  factoryDailyScans = [...latestByItemAndType.values()]
    .filter(factoryScanStillApplied)
    .sort((left, right) => new Date(left.created_at) - new Date(right.created_at));
  renderFactoryDailyLists();
}

function toggleFactoryOutboundOrder(key, checked) {
  if (checked) factorySelectedOutboundOrders.add(key);
  else factorySelectedOutboundOrders.delete(key);
  renderFactoryDailyLists();
  const selectedGroups = selectedFactoryOutboundGroups();
  const pages = selectedGroups.reduce((total, group) => total + group.scans.length, 0);
  setFactoryLabelStatus(
    pages ? `已选择 ${selectedGroups.length} 个订单，共生成 ${pages} 页贴纸；打印顺序与水洗标出库扫码顺序一致。` : "请从今日出库清单中勾选需要打印的订单。",
    pages ? "ready" : "",
  );
}

function selectAllFactoryOutboundOrders() {
  factorySelectedOutboundOrders.clear();
  factoryDailyOutboundGroups.forEach((group) => factorySelectedOutboundOrders.add(group.key));
  renderFactoryDailyLists();
  const pages = factoryDailyOutboundGroups.reduce((total, group) => total + group.scans.length, 0);
  setFactoryLabelStatus(`已选择当前批次全部 ${factoryDailyOutboundGroups.length} 个订单，共 ${pages} 页；将按水洗标出库扫码顺序打印。`, "ready");
}

function selectFactoryOutboundBatch(batchKey) {
  if (batchKey === factoryDailyActiveOutboundBatchKey) return;
  factoryDailyActiveOutboundBatchKey = batchKey;
  factorySelectedOutboundOrders.clear();
  factoryLabelBatch.length = 0;
  renderFactoryDailyLists();
  setFactoryLabelStatus("已切换出库批次，请全选本批或按需勾选后生成打印文件。", "ready");
}

function clearFactoryOutboundSelection() {
  factorySelectedOutboundOrders.clear();
  factoryLabelBatch.length = 0;
  renderFactoryDailyLists();
  setFactoryLabelStatus("已取消选择。");
}

function factoryModeLabel(mode = factoryScanMode) {
  return mode === "factory_in" ? "批量入库" : mode === "factory_out" ? "批量出库" : "";
}

function updateFactoryScanModeUi() {
  const inButton = $("factoryInBtn");
  const outButton = $("factoryOutBtn");
  const modeStatus = $("factoryModeStatus");
  if (inButton) inButton.setAttribute("aria-pressed", String(factoryScanMode === "factory_in"));
  if (outButton) outButton.setAttribute("aria-pressed", String(factoryScanMode === "factory_out"));
  if (inButton) inButton.disabled = factoryScanBusy;
  if (outButton) outButton.disabled = factoryScanBusy;
  if ($("manualScanBtn")) $("manualScanBtn").disabled = factoryScanBusy;
  if ($("startScanBtn")) $("startScanBtn").disabled = factoryScanBusy;
  if ($("stopScanBtn")) $("stopScanBtn").disabled = factoryScanBusy;
  if (modeStatus) {
    modeStatus.className = `scan-mode-status ${factoryScanMode === "factory_in" ? "in" : factoryScanMode === "factory_out" ? "out" : ""}`.trim();
    modeStatus.textContent = factoryScanMode
      ? `当前模式：${factoryModeLabel()}。扫码只加入待提交批次，确认整批后才会${factoryScanMode === "factory_in" ? "入库；配送员未点取件也可入库" : "出库；前序状态漏点也可直接出库"}。`
      : "请先选择本轮作业模式";
  }
  if ($("factoryScanCount")) $("factoryScanCount").textContent = `待提交 ${factoryScanQueue.length} 件`;
  if ($("factoryQueueCount")) $("factoryQueueCount").textContent = `${factoryScanQueue.length} 件`;
  if ($("factorySuccessCount")) $("factorySuccessCount").textContent = String(factoryScanSuccessCount);
  if ($("factoryFailureCount")) $("factoryFailureCount").textContent = String(factoryScanFailureCount);
  if ($("factoryPendingCount")) $("factoryPendingCount").textContent = String(factoryScanQueue.length);
  $("factoryCameraPanel")?.classList.toggle("hidden", !factoryScanMode || !factoryCameraExpanded);
  if ($("factoryCameraToggleBtn")) {
    $("factoryCameraToggleBtn").classList.toggle("hidden", !factoryScanMode);
    const cameraLabel = factoryCameraExpanded ? "收起手机摄像头" : "打开手机摄像头扫码";
    $("factoryCameraToggleBtn").innerHTML = `${window.laundryIcon?.("camera") || ""}<span>${cameraLabel}</span>`;
  }
  if ($("submitFactoryScanBatchBtn")) {
    const loadingCount = factoryScanQueue.filter((entry) => entry.loading).length;
    $("submitFactoryScanBatchBtn").disabled = !factoryScanMode || factoryScanQueue.length === 0 || factoryScanBusy || loadingCount > 0;
    $("submitFactoryScanBatchBtn").textContent = factoryScanMode
      ? loadingCount
        ? `正在读取品类（${loadingCount} 件）`
        : `确认整批${factoryScanMode === "factory_in" ? "入库" : "出库"}（${factoryScanQueue.length} 件）`
      : "确认整批处理";
  }
  const queueIsLoading = factoryScanQueue.some((entry) => entry.loading);
  if ($("undoFactoryScanBtn")) $("undoFactoryScanBtn").disabled = factoryScanQueue.length === 0 || factoryScanBusy || queueIsLoading;
  if ($("clearFactoryScanBatchBtn")) $("clearFactoryScanBatchBtn").disabled = factoryScanQueue.length === 0 || factoryScanBusy || queueIsLoading;
}

function renderFactoryScanQueue() {
  const list = $("factoryScanQueue");
  const empty = $("factoryScanQueueEmpty");
  if (list) {
    list.innerHTML = factoryScanQueue.map((entry, index) => `<li>
      <span class="factory-scan-queue-index">${index + 1}</span>
      <div class="factory-scan-queue-main"><strong class="factory-scan-queue-barcode">${escapeHtml(entry.barcode)}</strong>${entry.returnOutbound ? '<span class="wash-return-tag">退洗送回</span>' : ""}<span class="factory-scan-queue-source">${escapeHtml(entry.itemName || entry.source || "扫码")}</span>${workOverdueBadge(entry.overdue)}</div>
      ${entry.loading ? '<span class="factory-scan-queue-source">正在核对洗护状态...</span>' : settlementSchemaAvailable && !entry.returnOutbound ? `<div class="factory-queue-settlement">
        <div class="factory-queue-settlement-heading"><select class="input" data-factory-queue-settlement="${index}">${settlementCategoryOptions(entry.settlementCategory)}</select><span class="settlement-status ${validSettlementCategoryKey(entry.settlementCategory) ? entry.settlementConfirmed ? "confirmed" : "suggested" : "pending"}">${validSettlementCategoryKey(entry.settlementCategory) ? entry.settlementConfirmed ? "已确认" : "提交批次时确认" : "请选择品类"}</span></div>
        <div class="settlement-other-fields ${entry.settlementCategory === SETTLEMENT_OTHER ? "" : "hidden"}" data-factory-other-fields="${index}">
          <input class="input" data-factory-other-name="${index}" value="${escapeHtml(entry.settlementOtherName || "")}" placeholder="实际品类名称" maxlength="40" />
          <select class="input compact-input" data-factory-other-unit="${index}"><option value="件" ${entry.settlementOtherUnit !== "双" ? "selected" : ""}>件</option><option value="双" ${entry.settlementOtherUnit === "双" ? "selected" : ""}>双</option></select>
          <input class="input compact-input" type="number" min="0" step="0.01" data-factory-other-cost="${index}" value="${entry.settlementCostSnapshot ?? ""}" placeholder="代工价" />
        </div>
      </div>` : ""}
    </li>`).join("");
    list.classList.toggle("hidden", factoryScanQueue.length === 0);
  }
  empty?.classList.toggle("hidden", factoryScanQueue.length > 0);
  updateFactoryScanModeUi();
}

function factoryBarcodeText(raw) {
  const original = String(raw ?? "").trim();
  // Only normalise scanner formatting on numeric labels. Never guess missing digits.
  const digits = original.replace(/[０-９]/g, c => String(c.charCodeAt(0) - 0xff10))
    .replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g, "");
  return /^\d+$/.test(digits) ? digits : original;
}

async function lookupFactoryItem(client, userId, barcode, columns = "*") {
  const login = "登录已失效，请重新登录工厂端";
  const network = "查询失败，请检查网络后重试";
  const fail = message => ({ data: null, error: { message } });
  const sameUser = () => !!userId && sb === client && currentUser?.id === userId;
  if (!sameUser()) return fail(login);
  try {
    let result;
    try {
      result = await client.from("order_items").select(columns).eq("barcode", barcode).maybeSingle();
    } catch {
      result = { error: { message: network } };
    }
    if (!sameUser()) return fail(login);
    if (!result.error && result.data?.barcode === barcode) return result;
    const session = await client.auth.getSession();
    if (session.error || session.data?.session?.user?.id !== userId || !sameUser()) return fail(login);
    if (result.status === 401 || result.error?.code === "PGRST301") {
      const refreshed = await client.auth.refreshSession();
      if (refreshed.error || refreshed.data?.session?.user?.id !== userId || !sameUser()) return fail(login);
    }
    // Separate request URL avoids replaying a cached empty result. Keep RLS and exact matching.
    const retry = client.from("order_items").select(columns);
    const { data, error, status } = await (/^\d+$/.test(barcode)
      ? retry.in("barcode", [barcode]) : retry.eq("barcode", barcode)).limit(2);
    if (!sameUser() || status === 401) return fail(login);
    if (status === 403 || error?.code === "42501") return fail("当前账号没有水洗标查询权限，请联系管理员");
    if (error || !Array.isArray(data)) return fail(network);
    if (data.length > 1 || (data.length && data[0].barcode !== barcode)) {
      return fail("水洗标记录不唯一或不匹配，请后台核对");
    }
    if (data.length) return { data: data[0], error: null };
    const profile = await client.from("profiles").select("role").eq("id", userId).maybeSingle();
    if (!sameUser() || profile.status === 401) return fail(login);
    if (profile.error) return fail(network);
    if (!ROLE_ACCESS.factory.includes(profile.data?.role)) return fail("无法验证工厂权限，请重新登录");
    return fail("复查仍未查到，请核对水洗标号码或联系后台");
  } catch {
    return fail(network);
  }
}

async function queueFactoryBarcode(value, source = "扫码") {
  const barcode = factoryBarcodeText(value);
  if (!factoryScanMode) return factoryScanFailure(barcode, "请先选择批量入库或批量出库模式");
  if (!barcode) return factoryScanFailure("", "没有识别到水洗标");
  if (pendingWashLabelPrefix(barcode)) return factoryScanFailure("", "请先由后台生成正式水洗标。");
  if (factoryScanBusy) return false;
  if (factoryProcessedBarcodes.has(barcode)) {
    return factoryScanFailure(barcode, "已经在本批次中，请继续扫描下一件");
  }
  factoryProcessedBarcodes.add(barcode);
  const entry = { barcode, source, loading: true, addedAt: new Date().toISOString() };
  factoryScanQueue.push(entry);
  if ($("barcodeInput")) $("barcodeInput").value = "";
  renderFactoryScanQueue();
  setFactoryScanFeedback(`正在核对 ${barcode} 的洗护状态…`, "processing");
  const client = sb;
  const userId = currentUser?.id;
  let item, error;
  try {
    [{ data: item, error }] = await Promise.all([
      lookupFactoryItem(client, userId, barcode),
      detectSettlementSchemaAvailability(), loadSettlementCatalog(),
    ]);
  } catch {
    error = { message: "读取品类失败，请重试" };
  }
  if (!factoryScanQueue.includes(entry)) return false;
  const discard = () => {
    factoryScanQueue.splice(factoryScanQueue.indexOf(entry), 1);
    factoryProcessedBarcodes.delete(barcode);
    renderFactoryScanQueue();
  };
  if (client !== sb || currentUser?.id !== userId) {
    discard();
    return false;
  }
  if (error || !item) {
    discard();
    const input = $("barcodeInput");
    if (input && !input.value && factoryLastSeenBarcode === barcode) input.value = barcode;
    if (input && !input.value && source === "手动输入") input.value = barcode;
    return factoryScanFailure(barcode, error?.message || "查询失败，请重试");
  }
  const returnLabel = factoryWashReturnLabel(item);
  const returnCheck = factoryReturnScanCheck(factoryScanMode, item);
  if (returnCheck) {
    discard();
    return rejectFactoryReturnScan(item, barcode, returnCheck);
  }
  const check = factoryScanStatusCheck(factoryScanMode, item.item_status, item.wash_decision);
  if (!check.allowed) {
    discard();
    return factoryScanFailure(barcode, check.message);
  }
  const settlement = resolvedSettlementCategory(item);
  const storedDefinition = settlementCategoryDefinition(settlement.storedKey);
  const storedIsActive = selectableSettlementCategoryKey(settlement.storedKey);
  const queueCategory = settlement.confirmed && storedIsActive
    ? settlement.storedKey
    : selectableSettlementCategoryKey(settlement.suggestionKey)
      ? settlement.suggestionKey
      : SETTLEMENT_OTHER;
  Object.assign(entry, {
    itemId: item.id,
    itemName: washItemShortName(item),
    overdue: workOverdueItem(item.id, factoryScanMode === "factory_in" ? "overdue-record" : "overdue-outbound"),
    returnOutbound: factoryScanMode === "factory_out" && returnLabel === "退洗",
    settlementCategory: queueCategory,
    settlementConfirmed: settlement.confirmed && storedIsActive,
    settlementOtherName: queueCategory === SETTLEMENT_OTHER
      ? settlement.otherName || (!storedIsActive && storedDefinition ? storedDefinition.label : "")
      : "",
    settlementOtherUnit: queueCategory === SETTLEMENT_OTHER
      ? settlement.otherUnit || storedDefinition?.unit || "件"
      : (settlementCategoryDefinition(queueCategory)?.unit || "件"),
    settlementCostSnapshot: settlement.costSnapshot ?? storedDefinition?.costPrice ?? null,
    settlementReason: settlement.suggestionReason,
    loading: false,
  });
  factoryScanSuccessCount += 1;
  renderFactoryScanQueue();
  const queuePosition = factoryScanQueue.indexOf(entry) + 1;
  const overdueNotice = entry.overdue ? WORK_OVERDUE_LABELS[entry.overdue.key][0] + " · " : "";
  const message = overdueNotice + (entry.returnOutbound
    ? `${barcode} 退洗送回 · 已加入出库批次，请单独放置。`
    : `${barcode} 已加入第 ${queuePosition} 件，继续扫描；扫完后点击“确认整批处理”。`);
  addFactoryScanHistory(message, "success");
  setFactoryScanFeedback(message, entry.overdue ? "warn" : "success");
  notifyFactoryScan(true);
  return true;
}

function removeLastFactoryQueuedBarcode() {
  if (!factoryScanQueue.length || factoryScanBusy) return;
  const removed = factoryScanQueue.pop();
  factoryProcessedBarcodes.delete(removed.barcode);
  factoryScanSuccessCount = Math.max(0, factoryScanSuccessCount - 1);
  if (factoryLastSeenBarcode === removed.barcode) {
    factoryLastSeenBarcode = "";
    factoryLastSeenAt = 0;
  }
  renderFactoryScanQueue();
  addFactoryScanHistory(`${removed.barcode} 已从待提交批次移除`, "undo");
  setFactoryScanFeedback(`${removed.barcode} 已移除，当前待提交 ${factoryScanQueue.length} 件。`, "idle");
}

function clearFactoryScanQueue(options = {}) {
  if (!factoryScanQueue.length || factoryScanBusy) return;
  if (!options.silent && !confirm(`确定清空当前 ${factoryScanQueue.length} 件待提交扫码吗？尚未修改订单状态。`)) return;
  factoryScanQueue.length = 0;
  factoryProcessedBarcodes.clear();
  factoryLastSeenBarcode = "";
  factoryLastSeenAt = 0;
  factoryScanSuccessCount = 0;
  factoryScanFailureCount = 0;
  renderFactoryScanQueue();
  if (!options.silent) {
    addFactoryScanHistory("已清空待提交批次", "undo");
    setFactoryScanFeedback("待提交批次已清空，可重新扫码。", "idle");
  }
}

function setFactoryScanFeedback(message, state = "idle") {
  const target = $("scanResult");
  if (!target) return;
  target.className = `scan-feedback ${state}`;
  target.textContent = message;
}

function renderFactoryScanHistory() {
  const target = $("factoryScanHistory");
  if (!target) return;
  if (!factoryScanHistory.length) {
    target.innerHTML = '<li class="empty">本轮还没有处理记录</li>';
    return;
  }
  target.innerHTML = factoryScanHistory.slice(0, 8).map((entry) => `
    <li class="${entry.state}">
      <span>${escapeHtml(entry.message)}</span>
      <time>${escapeHtml(entry.time)}</time>
    </li>`).join("");
}

function addFactoryScanHistory(message, state = "success") {
  factoryScanHistory.unshift({
    message,
    state,
    time: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }),
  });
  renderFactoryScanHistory();
}

function factoryLabelData(item, scannedAt = "") {
  const order = Array.isArray(item?.orders) ? item.orders[0] : item?.orders || {};
  return {
    barcode: text(item?.barcode),
    campus: washLabelCampus(order),
    customerName: text(order.customer_name),
    phone: text(order.phone),
    itemName: text(item?.spec || item?.product_name),
    notice: "收到打开包装通风",
    scannedAt: scannedAt || new Date().toISOString(),
  };
}

function setFactoryLabelStatus(message, tone = "") {
  const target = $("factoryLabelStatus");
  if (!target) return;
  target.className = `factory-label-status ${tone}`.trim();
  target.textContent = message;
}

function validFactoryBatchLabel(label) {
  return Boolean(label && typeof label === "object" && text(label.barcode));
}

function factoryLabelFields(label) {
  return [
    ["条码", label.barcode, "barcode-value"],
    ["校区", label.campus, ""],
    ["姓名", label.customerName, ""],
    ["电话", label.phone, ""],
    ["物品", label.itemName, ""],
    ["提示", label.notice, ""],
  ];
}

function factoryLabelPageMarkup(label, index) {
  return `<section class="label-page" aria-label="第 ${index + 1} 页贴纸">
    <table>
      <colgroup><col style="width: 14mm" /><col style="width: 38mm" /></colgroup>
      <tbody>
        <tr><th colspan="2">事事通超级洗护馆</th></tr>
        ${factoryLabelFields(label).map(([name, value, className]) => `<tr><td>${name}</td><td class="${className}">${escapeHtml(value)}</td></tr>`).join("")}
      </tbody>
    </table>
  </section>`;
}

function factoryLabelPrintDocument(labels) {
  const pages = (Array.isArray(labels) ? labels : []).filter(validFactoryBatchLabel);
  return `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <title>出库贴纸批次 - ${pages.length} 页</title>
    <style>
      @page { size: 60mm 60mm; margin: 0; }
      * { box-sizing: border-box; }
      html, body {
        margin: 0;
        padding: 0;
        color: #000;
        font-family: "Microsoft YaHei", "PingFang SC", sans-serif;
      }
      .label-page {
        width: 60mm;
        height: 60mm;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        background: #fff;
        break-after: page;
        page-break-after: always;
      }
      .label-page:last-child {
        break-after: auto;
        page-break-after: auto;
      }
      table {
        width: 52mm;
        border-collapse: collapse;
        table-layout: fixed;
        font-size: 9.5pt;
        font-weight: 700;
      }
      th, td {
        border: 0.35mm solid #000;
        padding: 1.05mm 1mm;
        line-height: 1.15;
        text-align: center;
        overflow-wrap: anywhere;
        word-break: break-all;
      }
      th {
        padding: 1.45mm 1mm;
        font-size: 14pt;
        font-weight: 900;
      }
      td:first-child { width: 14mm; }
      td:last-child { width: 38mm; }
      .barcode-value {
        font-family: Consolas, "Courier New", monospace;
        font-size: 8.3pt;
        letter-spacing: 0.05mm;
        white-space: nowrap;
      }
      @media screen {
        body { padding: 4mm 0; background: #dfe3e6; }
        .label-page {
          margin: 0 auto 4mm;
          box-shadow: 0 2mm 6mm rgba(0, 0, 0, 0.18);
        }
      }
      @media print {
        html, body { background: #fff; }
        .label-page { margin: 0; box-shadow: none; }
      }
    </style>
  </head>
  <body>${pages.map(factoryLabelPageMarkup).join("")}</body>
</html>`;
}

function drawFittedLabelText(context, value, centerX, centerY, maxWidth, options = {}) {
  const family = options.family || '"Microsoft YaHei", "PingFang SC", sans-serif';
  const weight = options.weight || 700;
  const minSize = options.minSize || 13;
  let fontSize = options.maxSize || 20;
  let content = text(value) || "-";
  const setFont = () => {
    context.font = `${weight} ${fontSize}px ${family}`;
  };
  setFont();
  while (fontSize > minSize && context.measureText(content).width > maxWidth) {
    fontSize -= 1;
    setFont();
  }
  if (context.measureText(content).width > maxWidth) {
    let shortened = content;
    while (shortened.length > 1 && context.measureText(`${shortened}…`).width > maxWidth) shortened = shortened.slice(0, -1);
    content = `${shortened}…`;
  }
  context.fillText(content, centerX, centerY);
}

function factoryLabelPaperSize() {
  const selected = text($("factoryLabelPaperSize")?.value) || "60x60";
  const sizes = {
    "60x60": { widthMm: 60, heightMm: 60 },
    "60x50": { widthMm: 60, heightMm: 50 },
    "60x40": { widthMm: 60, heightMm: 40 },
  };
  const size = sizes[selected] || sizes["60x60"];
  return {
    ...size,
    key: `${size.widthMm}x${size.heightMm}`,
    label: `${size.widthMm}×${size.heightMm} mm`,
  };
}

function renderFactoryLabelCanvas(label, paperSize = factoryLabelPaperSize()) {
  const dpi = 203;
  const pixelsPerMillimeter = dpi / 25.4;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(paperSize.widthMm * pixelsPerMillimeter);
  canvas.height = Math.round(paperSize.heightMm * pixelsPerMillimeter);
  const context = canvas.getContext("2d", { alpha: false });
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#000";
  context.strokeStyle = "#000";
  context.lineWidth = Math.max(2, Math.round(pixelsPerMillimeter * 0.32));
  context.textAlign = "center";
  context.textBaseline = "middle";

  // 满版布局：仅保留约 1.8 mm 校准安全边距，其余空间全部用于表格和文字。
  const safeMargin = Math.round(1.8 * pixelsPerMillimeter);
  const tableX = safeMargin;
  const tableY = safeMargin;
  const tableWidth = canvas.width - safeMargin * 2;
  const tableHeight = canvas.height - safeMargin * 2;
  const firstColumnWidth = Math.round(tableWidth * 0.31);
  const titleHeight = Math.round(tableHeight * 0.18);
  const rows = factoryLabelFields(label);
  const rowHeight = (tableHeight - titleHeight) / rows.length;
  const rightColumnWidth = tableWidth - firstColumnWidth;
  const titleFontSize = Math.min(36, Math.floor(titleHeight * 0.48));
  const rowFontSize = Math.min(30, Math.floor(rowHeight * 0.58));

  context.strokeRect(tableX + 1, tableY + 1, tableWidth - 2, tableHeight - 2);
  context.beginPath();
  context.moveTo(tableX, tableY + titleHeight);
  context.lineTo(tableX + tableWidth, tableY + titleHeight);
  for (let index = 1; index < rows.length; index += 1) {
    const y = tableY + titleHeight + rowHeight * index;
    context.moveTo(tableX, y);
    context.lineTo(tableX + tableWidth, y);
  }
  context.moveTo(tableX + firstColumnWidth, tableY + titleHeight);
  context.lineTo(tableX + firstColumnWidth, tableY + tableHeight);
  context.stroke();

  drawFittedLabelText(context, "事事通超级洗护馆", tableX + tableWidth / 2, tableY + titleHeight / 2, tableWidth - 12, {
    maxSize: titleFontSize,
    minSize: Math.max(20, titleFontSize - 8),
    weight: 900,
  });

  rows.forEach(([name, value, className], index) => {
    const centerY = tableY + titleHeight + rowHeight * index + rowHeight / 2;
    drawFittedLabelText(context, name, tableX + firstColumnWidth / 2, centerY, firstColumnWidth - 8, {
      maxSize: Math.max(20, rowFontSize - 2),
      minSize: Math.max(14, rowFontSize - 9),
      weight: 800,
    });
    drawFittedLabelText(context, value, tableX + firstColumnWidth + rightColumnWidth / 2, centerY, rightColumnWidth - 10, {
      maxSize: className === "barcode-value" ? Math.max(20, rowFontSize - 1) : rowFontSize,
      minSize: Math.max(13, rowFontSize - 12),
      family: className === "barcode-value" ? 'Consolas, "Courier New", monospace' : undefined,
      weight: 800,
    });
  });
  return canvas;
}

async function buildFactoryLabelPdfBlob(labels) {
  await ensurePdfLib();
  if (document.fonts?.ready) await document.fonts.ready;
  const pdfDocument = await window.PDFLib.PDFDocument.create();
  const paperSize = factoryLabelPaperSize();
  const pageWidthPoints = paperSize.widthMm * 72 / 25.4;
  const pageHeightPoints = paperSize.heightMm * 72 / 25.4;
  pdfDocument.setTitle(`事事通出库贴纸_${labels.length}页`);
  pdfDocument.setSubject(`XP-420B ${paperSize.label} 出库贴纸`);
  for (const label of labels.filter(validFactoryBatchLabel)) {
    const page = pdfDocument.addPage([pageWidthPoints, pageHeightPoints]);
    const canvas = renderFactoryLabelCanvas(label, paperSize);
    const image = await pdfDocument.embedPng(canvas.toDataURL("image/png"));
    page.drawImage(image, { x: 0, y: 0, width: pageWidthPoints, height: pageHeightPoints });
  }
  const bytes = await pdfDocument.save();
  return new Blob([bytes], { type: "application/pdf" });
}

async function printFactoryLabelBatch() {
  rebuildFactoryLabelBatchFromSelection();
  if (!factoryLabelBatch.length) {
    setFactoryLabelStatus("请先从今日出库清单勾选需要打印的订单。", "error");
    return false;
  }
  const frame = $("factoryLabelPrintFrame");
  if (!frame) {
    setFactoryLabelStatus("打印组件未加载，请刷新页面后重试。", "error");
    return false;
  }
  const labels = factoryLabelBatch.map((label) => ({ ...label }));
  const paperSize = factoryLabelPaperSize();
  setFactoryLabelStatus(`正在生成 ${labels.length} 页 ${paperSize.label} PDF……`, "ready");
  try {
    const blob = await buildFactoryLabelPdfBlob(labels);
    const url = URL.createObjectURL(blob);
    frame.onload = () => {
      window.setTimeout(() => {
        try {
          frame.contentWindow?.focus();
          frame.contentWindow?.print();
          setFactoryLabelStatus(`已打开 ${labels.length} 页 PDF 打印窗口。XP-420B 请选择“${paperSize.label}、实际大小”。`, "printed");
        } catch {
          setFactoryLabelStatus("PDF 已生成，但浏览器阻止了自动打印；请使用“生成 PDF 打印文件”后手动打印。", "error");
        }
      }, 700);
    };
    frame.src = url;
    window.setTimeout(() => URL.revokeObjectURL(url), 120000);
    return true;
  } catch (error) {
    setFactoryLabelStatus(`生成 PDF 失败：${error.message}`, "error");
    return false;
  }
}

function factoryLabelBatchFileName() {
  const now = new Date();
  const paperSize = factoryLabelPaperSize();
  const activeBatch = factoryDailyOutboundBatches.find((batch) => batch.key === factoryDailyActiveOutboundBatchKey);
  const batchPart = activeBatch ? `_第${activeBatch.sequence}批` : "";
  return `出库贴纸${batchPart}_${paperSize.key}mm_${dateOnly(now)}_${pad(now.getHours())}${pad(now.getMinutes())}_${factoryLabelBatch.length}页.pdf`;
}

async function downloadFactoryLabelBatch() {
  rebuildFactoryLabelBatchFromSelection();
  if (!factoryLabelBatch.length) {
    setFactoryLabelStatus("请先从今日出库清单勾选需要生成贴纸的订单。", "error");
    return;
  }
  const paperSize = factoryLabelPaperSize();
  setFactoryLabelStatus(`正在生成 ${factoryLabelBatch.length} 页 ${paperSize.label} PDF……`, "ready");
  try {
    const blob = await buildFactoryLabelPdfBlob(factoryLabelBatch);
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = factoryLabelBatchFileName();
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 30000);
    setFactoryLabelStatus(`已下载 ${factoryLabelBatch.length} 页 PDF。打印时选择 XP-420B、${paperSize.label}、实际大小。`, "printed");
  } catch (error) {
    setFactoryLabelStatus(`生成 PDF 失败：${error.message}`, "error");
  }
}

function playFactoryScanTone(success = true) {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const audioContext = new AudioContextClass();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.frequency.value = success ? 880 : 220;
    gain.gain.setValueAtTime(0.08, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + (success ? 0.12 : 0.28));
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + (success ? 0.12 : 0.28));
    oscillator.addEventListener("ended", () => audioContext.close(), { once: true });
  } catch {
    // 声音反馈不可用时仍保留震动和文字反馈。
  }
}

function notifyFactoryScan(success) {
  playFactoryScanTone(success);
  if (navigator.vibrate) navigator.vibrate(success ? 90 : [120, 70, 120]);
}

async function refreshFactoryAfterScan() {
  await Promise.all([loadFactoryItems(), loadFactoryDailyScans()]);
  if (APP_MODE === "admin") await loadStats();
}

async function activateFactoryScanMode(mode) {
  if (!currentUser) return alert("请先登录工厂账号");
  if (!["factory_in", "factory_out"].includes(mode)) return;
  if (factoryScanQueue.length && factoryScanMode && factoryScanMode !== mode) {
    return alert(`当前还有 ${factoryScanQueue.length} 件待提交，请先确认处理或清空本批，再切换模式。`);
  }
  const changed = factoryScanMode !== mode;
  factoryScanMode = mode;
  if (changed) {
    factoryLastSeenBarcode = "";
    factoryLastSeenAt = 0;
    factoryScanHistory.length = 0;
    factoryScanSuccessCount = factoryScanQueue.length;
    factoryScanFailureCount = 0;
    renderFactoryScanHistory();
  }
  renderFactoryScanQueue();
  updateFactoryScanModeUi();
  const batchNotice = factoryScanQueue.length ? ` 当前已有 ${factoryScanQueue.length} 件，将继续追加。` : "";
  setFactoryScanFeedback(`${factoryModeLabel()}已就绪，可用扫码枪、手动输入或打开手机摄像头。${batchNotice}`, "processing");
  $("barcodeInput")?.focus();
}

function endFactoryScanSession() {
  stopScanner();
  factoryCameraExpanded = false;
  updateFactoryScanModeUi();
  setFactoryScanFeedback(
    factoryScanQueue.length
      ? `摄像头已停止，${factoryScanQueue.length} 件仍在待提交批次中；确认无误后统一处理。`
      : "摄像头已停止，当前没有待提交条码。",
    "idle",
  );
}

function toggleFactoryCamera() {
  if (factoryCameraExpanded || scannerIsActive) endFactoryScanSession();
  else startScanner();
}

async function startScanner() {
  if (!factoryScanMode) {
    setFactoryScanFeedback("请先选择“批量入库”或“批量出库”。", "error");
    return;
  }
  if (!window.isSecureContext) {
    setFactoryScanFeedback("摄像头只能在 HTTPS 页面中使用，请通过已发布的网站地址打开。", "error");
    return;
  }
  if (!navigator.mediaDevices?.getUserMedia) {
    setFactoryScanFeedback("当前浏览器不能持续调用摄像头，请改用 Safari/Chrome，或点击“拍照识别”。", "error");
    return;
  }
  factoryCameraExpanded = true;
  updateFactoryScanModeUi();
  stopScanner();
  const session = scanSession;
  setFactoryScanFeedback("正在请求后置摄像头权限，支持二维码和条形码...", "processing");
  try {
    await startNativeScanner(session);
  } catch (nativeError) {
    if (session !== scanSession) return;
    try {
      await startZxingScanner(session);
    } catch (zxingError) {
      if (session !== scanSession) return;
      setFactoryScanFeedback(cameraErrorMessage(zxingError || nativeError), "error");
    }
  }
}

function stopScanner() {
  scanSession += 1;
  scannerIsActive = false;
  clearInterval(scanTimer);
  scanTimer = null;
  if (scanControls?.stop) scanControls.stop();
  scanControls = null;
  if (scanStream) scanStream.getTracks().forEach((track) => track.stop());
  scanStream = null;
  const video = $("scanVideo");
  if (video) {
    video.pause();
    video.srcObject = null;
  }
  torchEnabled = false;
  const torchButton = $("toggleTorchBtn");
  if (torchButton) {
    torchButton.textContent = "打开补光灯";
    torchButton.classList.add("hidden");
  }
}

function loadZxing() {
  if (window.ZXingBrowser) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const existing = document.querySelector('script[data-zxing-loader="true"]');
    if (existing) {
      if (existing.dataset.state === "loaded") return resolve();
      existing.addEventListener("load", resolve, { once: true });
      existing.addEventListener("error", () => reject(new Error("备用扫码组件加载失败")), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@zxing/browser@0.2.0/umd/zxing-browser.min.js";
    script.dataset.zxingLoader = "true";
    script.onload = () => {
      script.dataset.state = "loaded";
      resolve();
    };
    script.onerror = () => {
      script.remove();
      reject(new Error("扫码组件加载失败，请检查网络后重试"));
    };
    document.head.appendChild(script);
  });
}

function rearCameraConstraints() {
  return {
    audio: false,
    video: {
      facingMode: { ideal: "environment" },
      width: { ideal: 1280 },
      height: { ideal: 720 },
      frameRate: { ideal: 24, max: 30 },
    },
  };
}

async function acceptScannedBarcode(rawValue, source = "摄像头") {
  const value = factoryBarcodeText(rawValue);
  if (!value) return;
  if (factoryScanBusy) return;
  const now = Date.now();
  if (value === factoryLastSeenBarcode && now - factoryLastSeenAt < 2500) return;
  factoryLastSeenBarcode = value;
  factoryLastSeenAt = now;
  if ($("barcodeInput")) $("barcodeInput").value = value;
  if (!factoryScanMode) {
    setFactoryScanFeedback(`${source}已识别 ${value}，请先选择批量入库或批量出库模式。`, "error");
    notifyFactoryScan(false);
    return;
  }
  if (factoryProcessedBarcodes.has(value)) {
    if (source !== "摄像头") {
      setFactoryScanFeedback(`${value} 已经在待提交批次中，请换下一件。`, "error");
      notifyFactoryScan(false);
    }
    return;
  }
  await queueFactoryBarcode(value, source);
}

function cameraErrorMessage(error) {
  const name = error?.name || "";
  const inAppBrowser = /MicroMessenger|QQ\//i.test(navigator.userAgent);
  if (name === "NotAllowedError" || name === "SecurityError") {
    return "摄像头权限被拒绝。请在浏览器的网站设置中允许相机后重试，或使用“拍照识别”。";
  }
  if (name === "NotReadableError" || name === "AbortError") {
    return "摄像头正被其他应用占用。请关闭微信扫一扫、相机等应用后重试。";
  }
  if (name === "NotFoundError" || name === "OverconstrainedError") {
    return "没有找到可用的后置摄像头，请使用“拍照识别”或手动输入水洗标。";
  }
  if (inAppBrowser) {
    return "微信/QQ 内置浏览器的摄像头兼容性受限，请点右上角用 Safari 或 Chrome 打开，或使用“拍照识别”。";
  }
  return `摄像头扫码不可用：${error?.message || "未知错误"}。可使用“拍照识别”或手动输入水洗标。`;
}

function updateTorchButton() {
  const button = $("toggleTorchBtn");
  const track = $("scanVideo")?.srcObject?.getVideoTracks?.()[0];
  const supportsTorch = Boolean(track?.getCapabilities?.().torch && scanControls?.switchTorch);
  button?.classList.toggle("hidden", !supportsTorch);
}

async function toggleTorch() {
  if (!scanControls?.switchTorch) return;
  try {
    await scanControls.switchTorch();
    torchEnabled = !torchEnabled;
    if ($("toggleTorchBtn")) $("toggleTorchBtn").textContent = torchEnabled ? "关闭补光灯" : "打开补光灯";
  } catch {
    $("toggleTorchBtn")?.classList.add("hidden");
    setFactoryScanFeedback("当前手机不支持网页控制补光灯，请保持环境明亮。", "error");
  }
}

async function startZxingScanner(session) {
  setFactoryScanFeedback("正在加载二维码/条形码兼容识别组件...", "processing");
  await loadZxing();
  if (!window.ZXingBrowser?.BrowserMultiFormatReader) throw new Error("备用扫码组件不可用");
  const reader = new ZXingBrowser.BrowserMultiFormatReader();
  const controls = await reader.decodeFromConstraints(rearCameraConstraints(), $("scanVideo"), (result) => {
    const value = result?.getText?.() || "";
    if (value) void acceptScannedBarcode(value);
  });
  if (session !== scanSession) {
    controls.stop();
    return;
  }
  scanControls = controls;
  scannerIsActive = true;
  updateTorchButton();
  setFactoryScanFeedback(`${factoryModeLabel()}进行中，支持二维码和Code-128条形码，请将码放在画面中央。`, "processing");
}

async function startNativeScanner(session) {
  if (!("BarcodeDetector" in window)) throw new Error("当前浏览器不支持条码识别");
  const wantedFormats = ["qr_code", "code_128", "data_matrix", "code_39", "ean_13"];
  const supportedFormats = await BarcodeDetector.getSupportedFormats();
  const formats = wantedFormats.filter((format) => supportedFormats.includes(format));
  if (!formats.length) throw new Error("当前浏览器不支持水洗标条码格式");
  const stream = await navigator.mediaDevices.getUserMedia(rearCameraConstraints());
  if (session !== scanSession) {
    stream.getTracks().forEach((track) => track.stop());
    return;
  }
  scanStream = stream;
  $("scanVideo").srcObject = stream;
  await $("scanVideo").play();
  const detector = new BarcodeDetector({ formats });
  let detecting = false;
  scanTimer = setInterval(async () => {
    if (detecting || session !== scanSession) return;
    detecting = true;
    try {
      const codes = await detector.detect($("scanVideo"));
      if (codes[0]?.rawValue) void acceptScannedBarcode(codes[0].rawValue);
    } catch (error) {
      clearInterval(scanTimer);
      scanTimer = null;
      scannerIsActive = false;
      setFactoryScanFeedback(cameraErrorMessage(error), "error");
    } finally {
      detecting = false;
    }
  }, 250);
  scannerIsActive = true;
  setFactoryScanFeedback(`${factoryModeLabel()}进行中，支持二维码和Code-128条形码，请将码放在画面中央。`, "processing");
}

async function handleBarcodePhoto(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  let objectUrl = "";
  if (!factoryScanMode) {
    setFactoryScanFeedback("请先选择入库或出库模式，再拍照识别。", "error");
    event.target.value = "";
    return;
  }
  setFactoryScanFeedback("正在识别照片中的二维码或条形码...", "processing");
  try {
    await loadZxing();
    if (!window.ZXingBrowser?.BrowserMultiFormatReader) throw new Error("扫码组件不可用");
    objectUrl = URL.createObjectURL(file);
    const reader = new ZXingBrowser.BrowserMultiFormatReader();
    const result = await reader.decodeFromImageUrl(objectUrl);
    await acceptScannedBarcode(result?.getText?.() || "", "照片");
  } catch {
    setFactoryScanFeedback("照片中没有识别到二维码或条形码。请靠近水洗标、保持清晰和光线充足后重拍。", "error");
  } finally {
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    event.target.value = "";
  }
}

function returnTaskPayload(task) {
  if (!task) return null;
  return {
    id: task.id,
    item_id: task.item_id,
    outbound_date: task.outbound_date,
    status: task.status,
    exception_note: task.exception_note || "",
    operator_id: task.operator_id || null,
    updated_at: task.updated_at,
  };
}

async function restoreFactoryState(action) {
  if (!action?.itemId) return;
  await sb.from("order_items").update({ item_status: action.previousItemStatus, updated_at: new Date().toISOString() }).eq("id", action.itemId);
  if (action.scanType !== "factory_out") return;
  if (action.previousReturnTask) {
    await sb.from("return_tasks").upsert(returnTaskPayload(action.previousReturnTask), { onConflict: "item_id" });
  } else {
    await sb.from("return_tasks").delete().eq("item_id", action.itemId);
  }
}

function factoryScanFailure(barcode, message) {
  const prefix = barcode ? `${barcode}：` : "";
  factoryScanFailureCount += 1;
  updateFactoryScanModeUi();
  setFactoryScanFeedback(`${prefix}${message}`, "error");
  addFactoryScanHistory(`${prefix}${message}`, "error");
  notifyFactoryScan(false);
  return false;
}

function factoryReturnScanCheck(scanType, item) {
  const label = factoryWashReturnLabel(item);
  if (label === "已退单") return { title: "已退单", message: "该水洗标已退单，无需出入库。请单独放置并核对实物。" };
  if (label === "已退回") return { title: "已退回", message: "该水洗标已退回，无需重复出入库。" };
  if (label === "退洗" && scanType === "factory_in") return { title: "禁止清洗 · 退洗待送回", message: "请放入退洗筐，找到实物后使用出库模式扫码送回。" };
  if (label === "退洗" && ["已出库", "配送中", "已送达"].includes(item.item_status)) {
    return { title: "退洗件已出库", message: `当前状态为“${item.item_status}”，无需重复出库。` };
  }
  return null;
}

function rejectFactoryReturnScan(item, barcode, check) {
  if ($("factoryReturnScanTitle")) $("factoryReturnScanTitle").textContent = check.title;
  if ($("factoryReturnScanDetail")) {
    const reason = text(item.wash_decision_reason);
    $("factoryReturnScanDetail").textContent = `${barcode} · ${washItemShortName(item)}。${reason ? `退洗原因：${reason}。` : ""}${check.message}`;
  }
  $("factoryReturnScanAlert")?.classList.remove("hidden");
  return factoryScanFailure(barcode, `${check.title}。${check.message}`);
}

function factoryScanStatusCheck(scanType, itemStatus, washDecision = "") {
  const status = text(itemStatus);
  const returnCheck = factoryReturnScanCheck(scanType, { item_status: status, wash_decision: washDecision });
  if (returnCheck) return { allowed: false, message: returnCheck.message };
  if (scanType === "factory_in") {
    if (status === "已入厂" || status === "清洗中") return { allowed: false, message: "已经入库，无需重复操作" };
    if (["已出库", "配送中", "已送达"].includes(status)) return { allowed: false, message: `当前状态为“${status}”，不能倒退为入库` };
    return FACTORY_IN_OVERRIDE_STATUSES.has(status)
      ? { allowed: true, override: status !== "已取件" }
      : { allowed: false, message: `当前状态为“${status || "未知"}”，无法确认能否入库` };
  }
  if (status === "已出库") return { allowed: false, message: "已经出库；如需贴纸，请在今日出库清单中勾选" };
  if (["配送中", "已送达"].includes(status)) return { allowed: false, message: `当前状态为“${status}”，不能重复出库` };
  return FACTORY_OUT_OVERRIDE_STATUSES.has(status)
    ? { allowed: true, override: !["已入厂", "清洗中"].includes(status) }
    : { allowed: false, message: `当前状态为“${status || "未知"}”，无法确认能否出库` };
}

async function factoryScan(scanType, suppliedBarcode = "", options = {}) {
  if (!currentUser) {
    alert("请先登录工厂账号");
    return false;
  }
  const barcode = factoryBarcodeText(suppliedBarcode || $("barcodeInput")?.value);
  if (!barcode) return factoryScanFailure("", "请先扫码或输入水洗标");
  if (pendingWashLabelPrefix(barcode)) return factoryScanFailure("", "请先由后台生成正式水洗标。");
  if (!["factory_in", "factory_out"].includes(scanType)) return factoryScanFailure(barcode, "请先选择入库或出库模式");
  if (factoryScanBusy && !options.batchCommit) return false;

  if (!options.batchCommit) factoryScanBusy = true;
  updateFactoryScanModeUi();
  setFactoryScanFeedback(`${options.source || "整批提交"}：正在处理 ${barcode}...`, "processing");

  let rollbackAction = null;
  try {
    const { data: item, error } = await lookupFactoryItem(sb, currentUser.id, barcode, "*, orders(*)");
    if (error) throw new Error(error.message);
    if (options.entry?.itemId && options.entry.itemId !== item.id) throw new Error("水洗标关联物品已变更，请重新扫码");
    const returningWithoutWash = factoryWashReturnLabel(item) === "退洗";
    const blockReturn = (currentItem, check) => {
      options.onReturnBlocked?.();
      return rejectFactoryReturnScan(currentItem, barcode, check);
    };
    const returnCheck = factoryReturnScanCheck(scanType, item);
    if (returnCheck) return blockReturn(item, returnCheck);

    if (scanType === "factory_out" && item.wash_decision === WASH_DECISION_SUPPLEMENT_PENDING) {
      throw new Error("该水洗标正在等待客户补差，确认已补差后才能出库");
    }

    const statusCheck = factoryScanStatusCheck(scanType, item.item_status, item.wash_decision);
    if (!statusCheck.allowed) throw new Error(statusCheck.message);
    if (settlementSchemaAvailable && options.entry && !returningWithoutWash) {
      const entry = options.entry;
      const categoryResult = await persistSettlementCategory(item.id, entry.settlementCategory, {
        otherName: entry.settlementOtherName,
        otherUnit: entry.settlementOtherUnit,
        cost: entry.settlementCostSnapshot,
      });
      if (categoryResult.error) throw new Error(`结算品类保存失败：${categoryResult.error.message}`);
    }

    let previousReturnTask = null;
    if (scanType === "factory_out") {
      const { data: task, error: taskError } = await sb.from("return_tasks").select("*").eq("item_id", item.id).maybeSingle();
      if (taskError) throw new Error(taskError.message);
      previousReturnTask = task;
    }

    const status = scanType === "factory_in" ? "已入厂" : "已出库";
    rollbackAction = {
      itemId: item.id,
      orderId: item.order_id,
      barcode,
      scanType,
      resultStatus: status,
      previousItemStatus: item.item_status,
      previousReturnTask,
    };

    const updatedAt = new Date().toISOString();
    let update = sb.from("order_items").update({ item_status: status, updated_at: updatedAt })
      .eq("id", item.id).eq("item_status", item.item_status);
    if (item.wash_decision != null) update = update.eq("wash_decision", item.wash_decision);
    const { data: changedItem, error: itemError } = await update.select("id").maybeSingle();
    if (itemError) throw new Error(itemError.message);
    if (!changedItem) {
      const { data: latest } = await sb.from("order_items").select("*").eq("id", item.id).maybeSingle();
      const latestCheck = latest && factoryReturnScanCheck(scanType, latest);
      if (latestCheck) return blockReturn(latest, latestCheck);
      throw new Error("物品状态刚刚发生变化，请核对后重试");
    }

    const { error: flowError } = await sb.rpc("sync_order_flow_state", { target_order_id: item.order_id });
    if (flowError) {
      await restoreFactoryState(rollbackAction);
      rollbackAction = null;
      throw new Error(`订单状态同步失败：${flowError.message}`);
    }

    if (scanType === "factory_out") {
      const { error: returnError } = await sb.from("return_tasks").upsert({
        item_id: item.id,
        outbound_date: todayDate(),
        status: "待送回",
        exception_note: "",
        operator_id: currentProfile?.id || null,
        updated_at: updatedAt,
      }, { onConflict: "item_id" });
      if (returnError) {
        await restoreFactoryState(rollbackAction);
        rollbackAction = null;
        throw new Error(returnError.message);
      }
    }

    await detectFactoryScanBatchSchemaAvailability();
    const scanPayload = {
      item_id: item.id,
      barcode,
      scan_type: scanType,
      operator_id: currentProfile?.id || null,
    };
    if (factoryScanBatchSchemaAvailable) scanPayload.batch_key = options.batchKey || crypto.randomUUID();
    const { error: scanError } = await sb.from("factory_scans").insert(scanPayload);
    if (scanError) {
      await restoreFactoryState(rollbackAction);
      rollbackAction = null;
      throw new Error(scanError.message);
    }

    await insertLog({
      orderId: item.order_id,
      itemId: item.id,
      barcode,
      status,
      note: scanType === "factory_in"
        ? `工厂批量扫码入库${statusCheck.override ? `（工厂优先：原状态 ${item.item_status || "未知"}）` : ""}`
        : returningWithoutWash
          ? `退洗物品批量扫码出库，生成送回任务${statusCheck.override ? `（工厂优先：原状态 ${item.item_status || "未知"}）` : ""}`
          : `工厂批量扫码出库，生成送回任务${statusCheck.override ? `（工厂优先：原状态 ${item.item_status || "未知"}）` : ""}`,
    });

    if ($("barcodeInput")) $("barcodeInput").value = "";
    setFactoryScanFeedback(
      `成功：${barcode} 已${scanType === "factory_in" ? "入库" : returningWithoutWash ? "作为退洗物品出库并进入送回清单" : "出库并进入今日出库清单"}。`,
      "success",
    );
    addFactoryScanHistory(`${barcode} 已${scanType === "factory_in" ? "入库" : "出库"}`, "success");
    if (!options.batchCommit) notifyFactoryScan(true);
    if (!options.suppressRefresh) await refreshFactoryAfterScan();
    return true;
  } catch (error) {
    return factoryScanFailure(barcode, error?.message || "处理失败，请重试");
  } finally {
    if (!options.batchCommit) factoryScanBusy = false;
    updateFactoryScanModeUi();
  }
}

async function processManualFactoryScan() {
  const barcode = factoryBarcodeText($("barcodeInput")?.value);
  await queueFactoryBarcode(barcode, "手动输入");
}

async function commitFactoryScanEntries(client, scanType, queued, accept, isCurrent) {
  let requireBatchRpc = queued.some((entry) => entry.submittedViaBatchRpc);
  const batches = new Map();
  for (const entry of queued) {
    if (!batches.has(entry.submitBatchKey)) batches.set(entry.submitBatchKey, []);
    batches.get(entry.submitBatchKey).push(entry);
  }
  for (const [batchKey, entries] of batches) {
    for (let offset = 0; offset < entries.length; offset += FACTORY_SCAN_COMMIT_CHUNK_SIZE) {
      if (!isCurrent()) return true;
      const chunk = entries.slice(offset, offset + FACTORY_SCAN_COMMIT_CHUNK_SIZE);
      setFactoryScanFeedback(`正在统一${scanType === "factory_in" ? "入库" : "出库"}：${chunk.at(-1).submitPosition} 件已提交，等待确认…`, "processing");
      let response;
      try {
        response = await laundryWriteRpc(client, "commit_factory_scan_batch", {
          p_batch_key: batchKey,
          p_scan_type: scanType,
          p_entries: chunk.map((entry) => ({
            barcode: entry.barcode,
            position: entry.submitPosition,
            settlement_category: entry.settlementCategory,
            settlement_other_name: entry.settlementOtherName,
            settlement_other_unit: entry.settlementOtherUnit,
            settlement_cost: entry.settlementCostSnapshot,
          })),
        });
      } catch (error) {
        chunk.forEach((entry) => { entry.submittedViaBatchRpc = true; });
        throw error;
      }
      if (!response) {
        if (requireBatchRpc) throw new Error("原批次仍待确认，请稍后重试");
        return false;
      }
      requireBatchRpc = true;
      chunk.forEach((entry) => { entry.submittedViaBatchRpc = true; });
      if (response.error) throw response.error;
      if (!Array.isArray(response.data) || response.data.length !== chunk.length || response.data.some((row, index) =>
        row.barcode !== chunk[index].barcode || Number(row.position) !== chunk[index].submitPosition ||
        !["saved", "blocked", "failed"].includes(row.state))) {
        throw new Error("未收到完整提交结果，请使用原批次重试");
      }
      response.data.forEach((row, index) => accept(row, chunk[index]));
    }
  }
  return true;
}

async function submitFactoryScanBatch() {
  if (!factoryScanMode) return factoryScanFailure("", "请先选择批量入库或批量出库模式");
  if (!factoryScanQueue.length || factoryScanBusy) return false;
  if (factoryScanQueue.some((entry) => entry.loading)) {
    setFactoryScanFeedback("还有水洗标正在读取，请稍候再确认整批处理。", "processing");
    return false;
  }
  if (settlementSchemaAvailable) {
    const missingCategories = factoryScanQueue.filter((entry) => !entry.returnOutbound && (
      !validSettlementCategoryKey(entry.settlementCategory)
      || !settlementDetailsAreValid(entry.settlementCategory, entry.settlementOtherName, entry.settlementCostSnapshot)
    ));
    if (missingCategories.length) {
      setFactoryScanFeedback(`还有 ${missingCategories.length} 件未完成结算品类；其他品类需填写实际名称和代工价。`, "error");
      return false;
    }
  }
  const scanType = factoryScanMode;
  const batchKey = crypto.randomUUID();
  const queued = factoryScanQueue.map((entry, index) => ({
    ...entry,
    submitBatchKey: entry.submitBatchKey || batchKey,
    submitPosition: entry.submitPosition || index + 1,
  }));
  const client = sb;
  const userId = currentUser?.id;
  const isCurrent = () => client === sb && userId === currentUser?.id;
  const completed = [];
  const failed = new Set(queued);
  let blockedReturns = 0;
  let unconfirmed = false;
  stopScanner();
  factoryScanBusy = true;
  updateFactoryScanModeUi();
  try {
    const usedBatchRpc = await commitFactoryScanEntries(client, scanType, queued, (row, entry) => {
      if (!isCurrent()) return;
      if (row.state === "saved") {
        completed.push(entry);
        failed.delete(entry);
        addFactoryScanHistory(`${entry.barcode} 已${scanType === "factory_in" ? "入库" : "出库"}`, "success");
      } else if (row.state === "blocked") {
        blockedReturns += 1;
        failed.delete(entry);
        rejectFactoryReturnScan({ spec: row.item_name, wash_decision_reason: row.reason }, entry.barcode, row);
      } else {
        factoryScanFailure(entry.barcode, row.message || "处理失败，请重试");
      }
    }, isCurrent);
    if (!usedBatchRpc && isCurrent()) {
      for (const entry of queued) {
        if (!isCurrent()) break;
        let returnBlocked = false;
        const succeeded = await factoryScan(scanType, entry.barcode, {
          source: "整批提交",
          batchKey: entry.submitBatchKey,
          entry,
          onReturnBlocked: () => { returnBlocked = true; },
          batchCommit: true,
          suppressRefresh: true,
        });
        if (succeeded) completed.push(entry);
        if (returnBlocked) blockedReturns += 1;
        if (succeeded || returnBlocked) failed.delete(entry);
      }
    }
  } catch (error) {
    unconfirmed = true;
    if (isCurrent()) {
      addFactoryScanHistory(error?.message || "请求中断，条码已保留，请使用原批次重试。", "error");
    }
  } finally {
    if (isCurrent()) {
      factoryScanQueue.length = 0;
      factoryScanQueue.push(...failed);
      factoryProcessedBarcodes.clear();
      failed.forEach((entry) => factoryProcessedBarcodes.add(entry.barcode));
      factoryScanSuccessCount = completed.length;
      factoryScanFailureCount = failed.size + blockedReturns;
      factoryScanBusy = false;
      renderFactoryScanQueue();
    }
  }
  if (!isCurrent()) return false;
  factoryDailyActiveTab = scanType === "factory_in" ? "in" : "out";
  if (completed.length && !blockedReturns) notifyFactoryScan(true);
  if (failed.size || blockedReturns) {
    const blockedMessage = blockedReturns ? ` 已拦截并移除 ${blockedReturns} 件退洗或退单物品，请分开放置。` : "";
    const failedMessage = failed.size ? ` ${failed.size} 件${unconfirmed ? "未确认结果，条码已保留，请使用原批次重试" : "处理失败，条码已保留，请查看记录后重试"}。` : "";
    setFactoryScanFeedback(
      `整批结果：成功 ${completed.length} 件。${blockedMessage}${failedMessage}`,
      "error",
    );
  } else {
    setFactoryScanFeedback(
      `整批${scanType === "factory_in" ? "入库" : "出库"}完成，共 ${completed.length} 件。正在更新今日清单。`,
      "success",
    );
  }
  refreshFactoryAfterScan().catch(console.warn);
  return failed.size === 0;
}

function undoLastFactoryScan() {
  removeLastFactoryQueuedBarcode();
}

async function copyText(value) {
  const content = String(value || "");
  if (!content) return;
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(content);
      return;
    } catch {
      // Try the selection-based copy method when clipboard access is unavailable.
    }
  }
  const input = document.createElement("textarea");
  const activeElement = document.activeElement;
  input.value = content;
  input.setAttribute("readonly", "");
  input.style.position = "fixed";
  input.style.opacity = "0";
  document.body.appendChild(input);
  try {
    input.select();
    if (!document.execCommand("copy")) throw new Error("复制失败");
  } finally {
    input.remove();
    activeElement?.focus({ preventScroll: true });
  }
}

function hydrateStaticContent() {
  document.querySelectorAll("[data-service-phone]").forEach((node) => {
    node.textContent = AFTER_SALES_PHONE;
  });
  document.querySelectorAll("[data-service-phone-link]").forEach((node) => {
    node.setAttribute("href", `tel:${AFTER_SALES_PHONE}`);
  });
  document.querySelectorAll("details.student-qr-card").forEach((details) => {
    details.addEventListener("toggle", () => {
      if (!details.open) return;
      const image = details.querySelector("img[data-lazy-src]");
      if (image && !image.getAttribute("src")) image.setAttribute("src", image.dataset.lazySrc);
    });
  });
}

async function loadStudentTimeline(phone) {
  const { data, error } = await studentQueryRpc("track_timeline_by_phone", phone);
  if (error) {
    console.warn("Student order timeline query failed", error);
    return [];
  }
  return data || [];
}

function isFetchNetworkError(error) {
  const message = String(error?.message || error || "");
  return error instanceof TypeError || /failed to fetch|networkerror|network error|fetch failed|load failed/i.test(message);
}

async function studentQueryRpc(functionName, phone) {
  let result;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      result = await sb.rpc(functionName, { query_phone: phone });
    } catch (error) {
      result = { data: null, error };
    }
    if (!result.error || !isFetchNetworkError(result.error) || attempt === 1) return result;
    await new Promise((resolve) => window.setTimeout(resolve, 700));
  }
  return result;
}

function groupStudentOrders(rows, logs) {
  const grouped = new Map();
  rows.forEach((row) => {
    const key = row.order_no || `${row.customer_name}-${row.order_time}`;
    if (!grouped.has(key)) grouped.set(key, { ...row, items: [], logs: [] });
    grouped.get(key).items.push(row);
  });
  logs.forEach((log) => {
    const order = grouped.get(log.order_no);
    if (order) order.logs.push(log);
  });
  return [...grouped.values()];
}

function currentTimelineIndex(order) {
  const status = order.order_status || "";
  if (["已送达", "已退单", "已完结"].includes(status)) return 4;
  if (status === "已出库" || status === "配送中") return 3;
  if (status === "已入厂" || status === "清洗中") return 2;
  if (status === "已取件") return 1;
  return 0;
}

function findStepTime(order, step) {
  if (step.key === "ordered") return order.order_time;
  const hit = (order.logs || [])
    .filter((log) => step.statuses.includes(log.status) || (step.key === "delivered" && log.status === "已退单"))
    .sort((a, b) => parseDate(a.created_at) - parseDate(b.created_at))[0];
  return hit?.created_at || "";
}

function renderStudentTimeline(order) {
  const currentIndex = currentTimelineIndex(order);
  return `<ol class="student-timeline">
    ${STUDENT_TIMELINE_STEPS.map((step, index) => {
      const time = findStepTime(order, step);
      const done = Boolean(time) || index <= currentIndex;
      const current = index === currentIndex;
      return `<li class="${done ? "done" : ""} ${current ? "current" : ""}">
        <span class="timeline-dot"></span>
        <div><strong>${escapeHtml(step.key === "delivered" && order.order_status === "已退单" ? "已退单" : step.key === "delivered" && order.order_status === "已完结" ? "已完结" : step.label)}</strong><time>${escapeHtml(formatDateTime(time) || (done ? "进行中" : "待更新"))}</time></div>
      </li>`;
    }).join("")}
  </ol>`;
}

function renderStudentOrder(order) {
  const uniqueItems = order.items.filter((item, index, array) =>
    array.findIndex((other) => `${other.barcode}-${other.spec}-${other.product_name}` === `${item.barcode}-${item.spec}-${item.product_name}`) === index,
  );
  const proofInNote = deliveryProofFromNote(order.latest_note);
  const proof = proofInNote || (order.logs || []).reduce((latest, log) =>
    (log.status === "已送达" && deliveryProofFromNote(log.note)) || latest, null);
  return `<article class="task-card student-order-card" data-order-status="${escapeHtml(order.order_status || "")}">
    <div class="card-head">
      <h3>${escapeHtml(order.customer_name)} · ${escapeHtml(order.order_no)}</h3>
      <span>${escapeHtml(order.order_status || "状态更新中")}</span>
    </div>
    <p>${escapeHtml(`${order.school || ""}｜${orderCampusName(order)}｜${order.building || ""}`)}</p>
    <div class="student-items">
      ${uniqueItems.map((item) => `<p>水洗标：${escapeHtml(displayWashLabelBarcode(item.barcode, "未生成"))}｜${escapeHtml(item.spec || item.product_name || "")}｜${escapeHtml(item.item_status || "")}</p>`).join("")}
    </div>
    ${renderStudentTimeline(order)}
    ${order.latest_note ? `<p class="hint">最新记录：${escapeHtml(proofInNote?.note || order.latest_note)}</p>` : ""}
    ${renderInlineDeliveryProof(proof)}
    <p>客服电话：<a class="inline-link" href="tel:${AFTER_SALES_PHONE}">${AFTER_SALES_PHONE}</a></p>
  </article>`;
}

async function readDeliveryProof(client, code) {
  const { data, error } = await client.rpc("get_return_delivery_proof", { target_code: code });
  if (error) throw error;
  return Array.isArray(data) ? data[0] : null;
}

async function loadInlineDeliveryProof(details) {
  const content = details.querySelector("[data-inline-proof-content]");
  if (!sb || !details.open || !content || content.dataset.loading || content.querySelector("img")) return;
  const client = sb;
  const isCurrent = () => client === sb && details.isConnected;
  content.dataset.loading = "true";
  content.textContent = "正在读取送达照片…";
  try {
    const proof = details.dataset.proofCode ? await readDeliveryProof(client, details.dataset.proofCode) : null;
    if (!isCurrent() || !details.open) return;
    const url = details.dataset.proofUrl || returnDeliveryPhotoUrl(proof);
    if (!url) {
      content.textContent = "这张送达照片已无法查看。";
      return;
    }
    const image = document.createElement("img");
    image.className = "inline-delivery-proof-photo";
    image.alt = "送达照片";
    const loaded = new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = reject;
    });
    image.src = url;
    await loaded;
    if (isCurrent()) content.replaceChildren(image);
  } catch {
    if (isCurrent()) content.textContent = "照片读取失败，可以收起后重试。";
  } finally {
    delete content.dataset.loading;
  }
}

async function loadDeliveryProof() {
  const code = text(new URLSearchParams(window.location.search).get("c")).toLowerCase();
  const state = $("deliveryProofState");
  if (!state || !sb) return;
  if (!/^[a-f0-9]{10}$/.test(code)) {
    state.textContent = "送达凭证链接无效，请检查短信中的完整链接。";
    state.className = "warn";
    return;
  }
  state.textContent = "正在读取送达照片…";
  const proof = await readDeliveryProof(sb, code).catch(() => null);
  if (!proof?.delivery_photo_path) {
    state.textContent = "没有找到该送达凭证，链接可能有误或照片已失效。";
    state.className = "warn";
    return;
  }
  const photoUrl = sb.storage.from(RETURN_DELIVERY_BUCKET).getPublicUrl(proof.delivery_photo_path)?.data?.publicUrl || "";
  if (!photoUrl) {
    state.textContent = "送达照片暂时无法打开，请稍后重试。";
    state.className = "warn";
    return;
  }
  if ($("deliveryProofPhoto")) {
    $("deliveryProofPhoto").src = photoUrl;
    $("deliveryProofPhoto").classList.remove("hidden");
  }
  if ($("deliveryProofTime")) $("deliveryProofTime").textContent = formatDateTime(proof.delivered_at) || "刚刚送达";
  state.textContent = "该照片由配送员完成送达时上传";
  state.className = "success";
}

async function trackByPhone() {
  if (!requireClient()) return;
  const button = $("trackBtn");
  if (button?.disabled) return;
  const phone = phoneValue($("studentPhone").value);
  if (!phone) return alert("请输入手机号");
  if (button) {
    button.disabled = true;
    button.textContent = "查询中…";
  }
  setMessage("trackResults", "正在查询订单进度...", "hint");
  try {
    const { data, error } = await studentQueryRpc("track_by_phone", phone);
    if (error) throw error;
    const rows = data || [];
    if (!rows.length) {
      $("trackResults").innerHTML = '<p class="hint">没有查到订单，请确认手机号是否与下单手机号一致。</p>';
      return;
    }
    const logs = await loadStudentTimeline(phone);
    $("trackResults").innerHTML = groupStudentOrders(rows, logs).map(renderStudentOrder).join("");
  } catch (error) {
    console.warn("Student order query failed", error);
    const message = isFetchNetworkError(error)
      ? "暂时连接不上订单查询服务，请检查网络后再试；如果反复失败，请联系客服。"
      : "暂时无法查询订单，请稍后重试或联系客服。";
    setMessage("trackResults", message, "warn");
  } finally {
    if (button) {
      button.disabled = false;
      button.textContent = "查询";
    }
  }
}

function bindEvents() {
  document.addEventListener("toggle", (event) => {
    if (event.target.matches?.("[data-inline-delivery-proof]") && event.target.open) {
      void loadInlineDeliveryProof(event.target);
    }
  }, true);
  $("orderDialog")?.addEventListener("close", () => {
    if (activeWashAdjustmentSelect) activeWashAdjustmentSelect.value = activeWashAdjustmentSelect.dataset.originalStatus || "待取件";
    activeWashAdjustmentSelect = null;
    activeWashAdjustmentRow = null;
  });
  on("saveConfigBtn", "click", saveConfig);
  on("loginBtn", "click", login);
  on("signOutBtn", "click", signOut);
  on("fileInput", "change", handleImport);
  on("manualOrderForm", "submit", saveManualOrder);
  on("addManualOrderItemBtn", "click", () => addManualOrderItem(true));
  on("closeManualOrderBtn", "click", () => { if (!manualOrderBusy) $("manualOrderDialog")?.close(); });
  on("manualOrderDialog", "cancel", (event) => { if (manualOrderBusy) event.preventDefault(); });
  on("manualOrderItems", "input", updateManualOrderItems);
  on("manualOrderItems", "click", (event) => {
    const button = event.target.closest("[data-remove-manual-item]");
    if (button && !button.disabled && !manualOrderBusy) {
      button.closest("[data-manual-order-item]")?.remove();
      updateManualOrderItems();
    }
  });
  on("exportWashLabelsBtn", "click", exportWashLabels);
  on("mergeWashLabelCloseBtn", "click", () => $("mergeWashLabelDialog")?.close());
  on("mergeWashLabelMondayBtn", "click", selectMondayWashLabelBatches);
  on("mergeWashLabelPendingOnly", "change", renderMergeWashLabelPreview);
  on("mergeWashLabelBatches", "change", (event) => {
    const date = event.target.dataset.mergeLabelBatch;
    if (!date) return;
    if (event.target.checked) mergeWashLabelDates.add(date);
    else mergeWashLabelDates.delete(date);
    renderMergeWashLabelPreview();
  });
  on("mergeWashLabelRows", "change", (event) => {
    const id = event.target.dataset.mergeLabelCheckbox;
    if (!id) return;
    if (event.target.checked) mergeWashLabelExcluded.delete(id);
    else mergeWashLabelExcluded.add(id);
    updateMergeWashLabelSelection();
  });
  on("mergeWashLabelSelectAllBtn", "click", () => setMergeWashLabelSelection(true));
  on("mergeWashLabelClearBtn", "click", () => setMergeWashLabelSelection(false));
  on("mergeWashLabelExportBtn", "click", exportMergedWashLabels);
  on("refreshAdminBtn", "click", async (event) => {
    const button = event.currentTarget;
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
    try { await refreshAll({ reusePending: true }); }
    finally {
      button.disabled = false;
      button.removeAttribute("aria-busy");
    }
  });
  on("exceptionHandlingDecision", "change", updateExceptionHandlingDialog);
  on("saveExceptionHandlingBtn", "click", saveExceptionHandling);
  on("closeExceptionHandlingBtn", "click", () => { if (!exceptionTicketBusy) $("exceptionHandlingDialog")?.close(); });
  on("exceptionHandlingDialog", "cancel", (event) => { if (exceptionTicketBusy) event.preventDefault(); });
  on("exceptionHandlingDialog", "close", () => { if (!exceptionTicketBusy && !$("exceptionHandlingDialog").open) exceptionHandlingContext = null; });
  on("refreshCourierBtn", "click", () => refreshAll({ reusePending: true }));
  on("refreshFactoryBtn", "click", () => refreshAll({ reusePending: true }));
  on("factoryPendingWashReturnSearch", "input", renderFactoryReturnWork);
  on("dismissFactoryReturnScanAlert", "click", () => $("factoryReturnScanAlert")?.classList.add("hidden"));
  on("factoryExceptionBtn", "click", openFactoryExceptionDialog);
  on("refreshFactoryExceptionsBtn", "click", () => {
    factoryExceptionPage = 0;
    if ($("factoryExceptionBody")) $("factoryExceptionBody").scrollTop = 0;
    loadFactoryExceptionTickets();
  });
  on("closeFactoryExceptionsBtn", "click", () => $("factoryExceptionDialog")?.close());
  on("factoryExceptionDialog", "close", () => {
    clearTimeout(factoryExceptionSearchTimer);
    factoryExceptionSubmission = null;
  });
  on("factoryExceptionSearch", "compositionstart", () => clearTimeout(factoryExceptionSearchTimer));
  on("factoryExceptionSearch", "input", (event) => {
    clearTimeout(factoryExceptionSearchTimer);
    if (event.isComposing) return;
    const client = sb, userId = currentUser?.id;
    factoryExceptionSearchTimer = setTimeout(() => {
      if (client === sb && userId === currentUser?.id) filterFactoryExceptions();
    }, 180);
  });
  on("factoryExceptionStatusFilter", "change", filterFactoryExceptions);
  on("factoryExceptionDecisionFilter", "change", filterFactoryExceptions);
  on("factoryExceptionQueueFilter", "change", filterFactoryExceptions);
  on("factoryExceptionNeedsWork", "click", () => {
    setFactoryExceptionMobileQueue("received");
    filterFactoryExceptions();
  });
  on("factoryExceptionReported", "click", () => {
    setFactoryExceptionMobileQueue("sent");
    filterFactoryExceptions();
  });
  on("factoryExceptionHistoryToggle", "click", (event) => {
    const button = event.currentTarget;
    const history = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(history));
    button.textContent = history ? "待处理" : "历史";
    filterFactoryExceptions();
  });
  on("factoryExceptionFiltersToggle", "click", (event) => {
    const button = event.currentTarget;
    const expanded = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(expanded));
    $("factoryExceptionAdvanced").classList.toggle("is-expanded", expanded);
  });
  if ($("factoryExceptionNeedsWork")) globalThis.matchMedia?.("(max-width: 760px)").addEventListener("change", () => {
    const dialog = $("factoryExceptionDialog");
    if (dialog.open) {
      dialog.close();
      openFactoryExceptionDialog();
    }
  });
  bindExceptionDateFilters("factoryException", filterFactoryExceptions);
  on("clearFactoryExceptionFiltersBtn", "click", () => {
    $("factoryExceptionSearch").value = $("factoryExceptionStatusFilter").value = $("factoryExceptionDecisionFilter").value = "";
    clearExceptionDateFilters("factoryException");
    $("factoryExceptionQueueFilter").value = "";
    filterFactoryExceptions();
  });
  on("factoryExceptionPrevPage", "click", () => changeFactoryExceptionPage(-1));
  on("factoryExceptionNextPage", "click", () => changeFactoryExceptionPage(1));
  on("refreshFactoryDailyBtn", "click", () => {
    if (factoryDailyActiveTab === "history") return loadFactoryScanHistoryView({ refresh: true });
    return loadFactoryDailyScans();
  });
  on("factoryScanHistoryViewForm", "submit", (event) => {
    event.preventDefault();
    loadFactoryScanHistoryView();
  });
  on("factoryScanHistoryViewDate", "change", () => loadFactoryScanHistoryView());
  on("factoryScanHistoryViewType", "change", () => loadFactoryScanHistoryView());
  on("factoryOutboundBatchSelect", "change", () => selectFactoryOutboundBatch($("factoryOutboundBatchSelect")?.value || ""));
  on("factoryDailyCollapseBtn", "click", () => toggleFactoryDailyPanel());
  on("factoryItemSearch", "input", renderFactoryPendingItems);
  on("factoryItemStatusFilter", "change", renderFactoryPendingItems);
  on("courierSearch", "input", (event) => {
    clearTimeout(courierSearchTimer);
    if (event.isComposing) return;
    courierActivePickupAreaKey = "";
    renderCourierRouteTasks();
    const keyword = courierSearchKeyword();
    if (!keyword && courierTaskScope?.historyKeyword) return loadCourierTasks();
    if (!keyword || courierHistoryReady(keyword)) return;
    courierSearchTimer = setTimeout(() => {
      if (keyword === courierSearchKeyword() && !courierHistoryReady(keyword)) loadCourierTasks();
    }, 350);
  });
  on("courierPickupDate", "change", () => {
    courierDashboardFilter = "";
    courierOverdueFilter = "";
    courierActivePickupAreaKey = "";
    loadCourierTasks();
  });
  on("courierTodayBtn", "click", resetCourierPickupDate);
  on("startScanBtn", "click", startScanner);
  on("barcodePhotoInput", "click", stopScanner);
  on("barcodePhotoInput", "change", handleBarcodePhoto);
  on("toggleTorchBtn", "click", toggleTorch);
  on("stopScanBtn", "click", endFactoryScanSession);
  on("factoryCameraToggleBtn", "click", toggleFactoryCamera);
  on("factoryInBtn", "click", () => activateFactoryScanMode("factory_in"));
  on("factoryOutBtn", "click", () => activateFactoryScanMode("factory_out"));
  on("manualScanBtn", "click", processManualFactoryScan);
  on("submitFactoryScanBatchBtn", "click", submitFactoryScanBatch);
  on("undoFactoryScanBtn", "click", undoLastFactoryScan);
  on("clearFactoryScanBatchBtn", "click", () => clearFactoryScanQueue());
  on("printFactoryLabelBtn", "click", () => printFactoryLabelBatch());
  on("downloadFactoryLabelBtn", "click", downloadFactoryLabelBatch);
  on("selectAllFactoryOutBtn", "click", selectAllFactoryOutboundOrders);
  on("clearFactoryOutSelectionBtn", "click", clearFactoryOutboundSelection);
  on("factoryOrderSearchBtn", "click", openFactoryOrderSearchDialog);
  on("factoryPendingOrderSearchBtn", "click", openFactoryOrderSearchDialog);
  on("factoryOrderSearchSubmitBtn", "click", searchFactoryOrders);
  on("factoryOrderSearchInput", "keydown", (event) => {
    if (event.key === "Enter") searchFactoryOrders();
  });
  on("barcodeInput", "keydown", (event) => {
    if (event.key === "Enter") processManualFactoryScan();
  });
  on("trackBtn", "click", trackByPhone);
  on("copyServicePhoneBtn", "click", async () => {
    try {
      await copyText(AFTER_SALES_PHONE);
      alert("客服电话已复制");
    } catch {
      alert(`复制失败，请手动复制：${AFTER_SALES_PHONE}`);
    }
  });
  on("studentPhone", "keydown", (event) => {
    if (event.key === "Enter") trackByPhone();
  });
  on("loginPassword", "keydown", (event) => {
    if (event.key === "Enter") login();
  });
  on("closeOrderDialogBtn", "click", () => $("orderDialog")?.close());
  on("orderNoteForm", "submit", saveOrderNote);
  on("closeOrderNoteBtn", "click", () => { if (!orderNoteSaving) $("orderNoteDialog").close(); });
  on("orderNoteDialog", "cancel", (event) => { if (orderNoteSaving) event.preventDefault(); });
  document.querySelectorAll(".tab").forEach((tab) => tab.addEventListener("click", () => switchView(tab.dataset.view)));
  document.querySelectorAll(".subtab").forEach((tab) => tab.addEventListener("click", () => switchAdminSection(tab.dataset.adminSection)));
  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-close-factory-order-search]")) closeFactoryOrderSearchDialog();
    const factorySearchDetailBtn = event.target.closest("[data-factory-search-detail]");
    if (factorySearchDetailBtn) {
      closeFactoryOrderSearchDialog();
      showOrderDetail(factorySearchDetailBtn.dataset.factorySearchDetail);
    }
    const factorySearchImagesBtn = event.target.closest("[data-factory-search-images]");
    if (factorySearchImagesBtn) {
      closeFactoryOrderSearchDialog();
      showImagePreview(factorySearchImagesBtn.dataset.factorySearchImages);
    }
    const factoryOrderExceptionBtn = event.target.closest("[data-factory-order-exception]");
    if (factoryOrderExceptionBtn) openFactoryOrderException(factoryOrderExceptionBtn.dataset.factoryOrderException);
    const overdueButton = event.target.closest("[data-work-overdue]");
    if (overdueButton) {
      const key = overdueButton.dataset.workOverdue;
      if (APP_MODE === "factory") {
        const view = key === "overdue-record" ? "pending-in" : "pending-out";
        factoryOverdueFilter = factoryOverdueFilter === key ? "" : key;
        factoryPendingView = view;
        const nav = document.querySelector('[data-mobile-tab="pending"]');
        if (nav) nav.click();
        if ($("factoryPendingPanel")) $("factoryPendingPanel").open = true;
        renderFactoryPendingItems();
      } else if (APP_MODE === "courier") {
        courierOverdueFilter = courierOverdueFilter === key ? "" : key;
        courierActivePickupAreaKey = "";
        renderCourierRouteTasks();
      }
    }
    const overdueScan = event.target.closest("[data-work-overdue-scan]");
    if (overdueScan && APP_MODE === "factory") {
      const nav = document.querySelector('[data-mobile-tab="scan"]');
      const mode = overdueScan.dataset.workOverdueScan;
      if (!factoryScanQueue.length || factoryScanMode === mode) nav?.click();
      activateFactoryScanMode(mode);
    }
    const factoryPendingViewBtn = event.target.closest("[data-factory-pending-view]");
    if (factoryPendingViewBtn) selectFactoryPendingView(factoryPendingViewBtn.dataset.factoryPendingView);
    const newExceptionTicketBtn = event.target.closest("[data-new-exception-ticket]");
    if (newExceptionTicketBtn) openExceptionTicketDialog();
    if (event.target.closest("[data-new-factory-exception]")) openExceptionTicketDialog(null, { type: "admin-to-factory" });
    const factoryItemButton = event.target.closest("[data-factory-item]");
    if (factoryItemButton) openExceptionTicketDialog({ id: factoryItemButton.dataset.factoryItem, barcode: factoryItemButton.dataset.factoryBarcode }, { type: "admin-to-factory" });
    const factoryWorkButton = event.target.closest("[data-factory-work]");
    if (factoryWorkButton) openFactoryWorkDialog(factoryWorkButton.dataset.factoryWork, factoryWorkButton.dataset.workAction);
    if (event.target.closest("[data-save-factory-work]")) {
      performFactoryWorkAction(factoryWorkContext, text($("factoryWorkMessage")?.value), selectedTicketPhotos("factoryWorkFiles"));
    }
    if (event.target.closest("[data-close-factory-work]") && !factoryWorkBusy) { $("factoryWorkDialog")?.close(); factoryWorkContext = null; }
    const reportExceptionBtn = event.target.closest("[data-report-exception]");
    if (reportExceptionBtn) openExceptionTicketDialog(factoryItemRows.concat(factoryOverdueExtraRows).find((item) => item.id === reportExceptionBtn.dataset.reportException) || null);
    const pickupExceptionBtn = event.target.closest("[data-report-pickup-exception]");
    if (pickupExceptionBtn) openCourierPickupException(pickupExceptionBtn.dataset.reportPickupException);
    const returnExceptionBtn = event.target.closest("[data-report-return-exception]");
    if (returnExceptionBtn) openCourierReturnException(returnExceptionBtn.dataset.reportReturnException, returnExceptionBtn.dataset.item, returnExceptionBtn.dataset.order);
    if (event.target.closest("[data-submit-exception-ticket]")) submitExceptionTicket();
    if (event.target.closest("[data-close-exception-ticket]")) {
      if (exceptionTicketBusy) return;
      exceptionTicketContext = null;
      $("exceptionTicketDialog")?.close();
    }
    const exceptionStatusBtn = event.target.closest("[data-exception-status]");
    if (exceptionStatusBtn) updateExceptionTicketStatus(exceptionStatusBtn.dataset.exceptionStatus, exceptionStatusBtn.dataset.status);
    const editExceptionHandlingBtn = event.target.closest("[data-edit-exception-handling]");
    if (editExceptionHandlingBtn) openExceptionHandlingDialog(editExceptionHandlingBtn.dataset.editExceptionHandling);
    const claimExceptionBtn = event.target.closest("[data-claim-exception-ticket]");
    if (claimExceptionBtn) claimExceptionTicket(claimExceptionBtn.dataset.claimExceptionTicket);
    const editTextBtn = event.target.closest("[data-edit-customer-text]");
    if (editTextBtn) editCustomerText(editTextBtn);
    const copyExceptionBtn = event.target.closest("[data-copy-exception-message]");
    if (copyExceptionBtn) copyExceptionCustomerMessage(copyExceptionBtn);
    const copyExceptionPhotos = event.target.closest("[data-copy-exception-photos], [data-copy-ticket-photos]");
    if (copyExceptionPhotos) {
      void copyExceptionGroupPhotos(copyExceptionPhotos);
      return;
    }
    const downloadExceptionPhotos = event.target.closest("[data-download-exception-photos]");
    if (downloadExceptionPhotos) {
      downloadExceptionGroupPhotos(downloadExceptionPhotos);
      return;
    }
    const scheduleRetryBtn = event.target.closest("[data-schedule-retry-item]");
    if (scheduleRetryBtn) scheduleRetryPickupFromUi(scheduleRetryBtn.dataset.scheduleRetryItem, scheduleRetryBtn.dataset.retryOrder, scheduleRetryBtn.dataset.retryTicket || null);
    const exceptionEvidenceBtn = event.target.closest("[data-exception-evidence-single]");
    if (exceptionEvidenceBtn) {
      if (exceptionEvidencePreviewTimer) window.clearTimeout(exceptionEvidencePreviewTimer);
      const singleImageKey = exceptionEvidenceBtn.dataset.exceptionEvidenceSingle;
      exceptionEvidencePreviewTimer = window.setTimeout(() => {
        showImagePreview(singleImageKey);
        exceptionEvidencePreviewTimer = null;
      }, 220);
      return;
    }
    const loadExceptionEvidenceBtn = event.target.closest("[data-load-exception-evidence]");
    if (loadExceptionEvidenceBtn) loadExceptionTicketEvidence(loadExceptionEvidenceBtn.dataset.loadExceptionEvidence);
    const factoryExceptionEvidenceBtn = event.target.closest("[data-factory-exception-evidence]");
    if (factoryExceptionEvidenceBtn) loadFactoryExceptionEvidence(factoryExceptionEvidenceBtn.dataset.factoryExceptionEvidence, factoryExceptionEvidenceBtn);
    const fullImageBtn = event.target.closest("[data-full-image]");
    if (fullImageBtn) window.open(fullImageBtn.dataset.fullImage, "_blank", "noopener,noreferrer");
    const dashboardTarget = event.target.closest("[data-dashboard-target]");
    if (dashboardTarget) openDashboardTarget(dashboardTarget.dataset.dashboardTarget);
    const clearDashboardBtn = event.target.closest("[data-clear-dashboard-filter]");
    if (clearDashboardBtn) clearDashboardFilter(clearDashboardBtn.dataset.clearDashboardFilter);
    const pickupBtn = event.target.closest("[data-pickup]");
    if (pickupBtn) updatePickup(pickupBtn.dataset.pickup, pickupBtn.dataset.order, pickupBtn.dataset.status);
    const retryPickupBtn = event.target.closest("[data-retry-pickup]");
    if (retryPickupBtn) updateRetryPickup(retryPickupBtn.dataset.retryPickup, retryPickupBtn.dataset.item, retryPickupBtn.dataset.order, retryPickupBtn.dataset.status);
    const rescheduleRetryBtn = event.target.closest("[data-reschedule-retry]");
    if (rescheduleRetryBtn) rescheduleRetryPickup(rescheduleRetryBtn.dataset.rescheduleRetry);
    const pickupAreaBtn = event.target.closest("[data-select-pickup-area]");
    if (pickupAreaBtn) {
      event.preventDefault();
      selectCourierPickupArea(pickupAreaBtn.dataset.selectPickupArea);
    }
    const confirmReturnOrderBtn = event.target.closest("[data-confirm-return-order]");
    if (confirmReturnOrderBtn) confirmCourierReturnOrder(confirmReturnOrderBtn.dataset.confirmReturnOrder);
    if (event.target.closest("[data-close-return-delivery]")) $("returnDeliveryDialog")?.close();
    const previewBtn = event.target.closest("[data-preview-images]");
    if (previewBtn) showImagePreview(previewBtn.dataset.previewImages);
    const orderNoteButton = event.target.closest("[data-edit-order-note]");
    if (orderNoteButton) openOrderNote(orderNoteButton.closest("[data-order-note-cell]").dataset.orderNoteCell);
    const detailBtn = event.target.closest("[data-detail]");
    if (detailBtn) showOrderDetail(detailBtn.dataset.detail);
    const saveOrderAddressBtn = event.target.closest("[data-save-order-address]");
    if (saveOrderAddressBtn) saveOrderAddressFromDialog(saveOrderAddressBtn.dataset.saveOrderAddress);
    const uploadOrderPhotosBtn = event.target.closest("[data-upload-order-photos]");
    if (uploadOrderPhotosBtn) uploadOrderPhotosFromDialog(uploadOrderPhotosBtn.dataset.uploadOrderPhotos);
    const factoryDailyTab = event.target.closest("[data-factory-daily-tab]");
    if (factoryDailyTab) {
      switchFactoryDailyTab(factoryDailyTab.dataset.factoryDailyTab);
      if (factoryDailyActiveTab === "history") openFactoryScanHistoryView();
    }
    const settlementSaveBtn = event.target.closest("[data-save-settlement]");
    if (settlementSaveBtn) saveSettlementCategoryFromRow(settlementSaveBtn.dataset.saveSettlement);
    const selectLabelOrderBtn = event.target.closest("[data-select-label-order]");
    if (selectLabelOrderBtn) selectLabelOrder(selectLabelOrderBtn.dataset.selectLabelOrder);
    if (event.target.closest("[data-select-label-visible]")) selectVisibleLabels();
    if (event.target.closest("[data-export-selected-labels]")) exportSelectedWashLabels();
    if (event.target.closest("[data-select-label-pending]")) selectVisiblePendingLabels();
    if (event.target.closest("[data-clear-label-selection]")) clearLabelSelection();
    if (event.target.closest("[data-apply-label-category]")) applyCategoryToSelectedLabels();
    if (event.target.closest("[data-save-label-selection]")) saveSelectedSettlementCategories();
    const feeButton = event.target.closest("[data-fee-item]");
    if (feeButton) return reviewFeeItem(feeButton.dataset.feeItem);
    const washAdjustmentBtn = event.target.closest("[data-wash-adjustment]");
    if (washAdjustmentBtn) openWashAdjustmentDialog(washAdjustmentBtn.dataset.washAdjustment);
    const saveWashAdjustmentBtn = event.target.closest("[data-save-wash-adjustment]");
    if (saveWashAdjustmentBtn) saveWashAdjustment(saveWashAdjustmentBtn.dataset.saveWashAdjustment);
    if (event.target.closest("[data-close-wash-adjustment]")) {
      if (activeWashAdjustmentSelect) activeWashAdjustmentSelect.value = activeWashAdjustmentSelect.dataset.originalStatus || "待取件";
      activeWashAdjustmentSelect = null;
      activeWashAdjustmentRow = null;
      $("orderDialog")?.close();
    }
    if (event.target.closest("[data-open-label-review]")) switchAdminSection("labels");
    if (event.target.closest("[data-new-manual-order]")) openManualOrderDialog();
    const confirmDormBtn = event.target.closest("[data-confirm-dorm]");
    if (confirmDormBtn) saveDorm(confirmDormBtn.dataset.confirmDorm, { confirm: true, next: true });
    const saveBtn = event.target.closest("[data-save-dorm]");
    if (saveBtn) saveDorm(saveBtn.dataset.saveDorm);
    const learnBtn = event.target.closest("[data-learn-rule]");
    if (learnBtn) learnRule(learnBtn.dataset.learnRule, learnBtn.dataset.address || "");
    const reprocessBtn = event.target.closest("[data-reprocess-orders]");
    if (reprocessBtn) reprocessUnresolvedOrders();
    const deleteBatchBtn = event.target.closest("[data-delete-batch]");
    if (deleteBatchBtn) deleteBatch(deleteBatchBtn.dataset.deleteBatch);
    const deleteRuleBtn = event.target.closest("[data-delete-rule]");
    if (deleteRuleBtn) deleteRule(deleteRuleBtn.dataset.deleteRule);
  });
  document.addEventListener("dblclick", (event) => {
    const exceptionEvidence = event.target.closest("[data-exception-evidence-all]");
    if (exceptionEvidence) {
      if (exceptionEvidencePreviewTimer) window.clearTimeout(exceptionEvidencePreviewTimer);
      exceptionEvidencePreviewTimer = null;
      showImagePreview(exceptionEvidence.dataset.exceptionEvidenceAll);
      return;
    }
    const image = event.target.closest("[data-full-image]");
    if (image) window.open(image.dataset.fullImage, "_blank", "noopener,noreferrer");
  });
  document.addEventListener("change", (event) => {
    const orderPhotoInput = event.target.closest("[data-order-photo-files]");
    if (orderPhotoInput) {
      const files = Array.from(orderPhotoInput.files || []);
      if (files.length <= 6 && files.every(validOrderPhoto)) files.forEach(prepareSelectedPhoto);
      return;
    }
    const returnProofInput = event.target.closest("[data-return-proof]");
    if (returnProofInput) {
      selectCourierReturnProof(returnProofInput.dataset.returnProof, returnProofInput.files?.[0]);
      return;
    }
    if (event.target.matches("#exceptionTicketType") && exceptionTicketContext?.type === "courier-pickup") {
      $("exceptionTicketRetryDateField")?.classList.toggle("hidden", event.target.value !== "漏取/补取");
    }
    const labelCheckbox = event.target.closest("[data-label-checkbox]");
    if (labelCheckbox) {
      if (labelCheckbox.checked) labelSelectedItems.add(labelCheckbox.dataset.labelCheckbox);
      else labelSelectedItems.delete(labelCheckbox.dataset.labelCheckbox);
      updateLabelSelectionUi();
    }
    const settlementSelect = event.target.closest("[data-settlement-select]");
    if (settlementSelect) {
      document.querySelector(`[data-settlement-other-fields="${settlementSelect.dataset.settlementSelect}"]`)
        ?.classList.toggle("hidden", settlementSelect.value !== SETTLEMENT_OTHER);
    }
    const factoryOutboundOrder = event.target.closest("[data-factory-outbound-order]");
    if (factoryOutboundOrder) {
      toggleFactoryOutboundOrder(factoryOutboundOrder.dataset.factoryOutboundOrder, factoryOutboundOrder.checked);
    }
    const statusSelect = event.target.closest("[data-order-status]");
    if (statusSelect) updateOrderStatus(statusSelect.dataset.orderStatus, statusSelect.value, statusSelect);
    const itemStatusSelect = event.target.closest("[data-order-item-status]");
    if (itemStatusSelect) updateOrderItemStatus(
      itemStatusSelect.dataset.orderItemStatus,
      itemStatusSelect.dataset.orderId,
      itemStatusSelect.dataset.itemBarcode,
      itemStatusSelect.value,
      itemStatusSelect,
    );
    const factorySettlementSelect = event.target.closest("[data-factory-queue-settlement]");
    if (factorySettlementSelect) {
      const entry = factoryScanQueue[Number(factorySettlementSelect.dataset.factoryQueueSettlement)];
      if (entry) {
        entry.settlementCategory = factorySettlementSelect.value;
        entry.settlementConfirmed = false;
        const definition = settlementCategoryDefinition(entry.settlementCategory);
        if (entry.settlementCategory !== SETTLEMENT_OTHER) {
          entry.settlementOtherName = "";
          entry.settlementOtherUnit = definition?.unit || "件";
          entry.settlementCostSnapshot = definition?.costPrice ?? null;
        }
        renderFactoryScanQueue();
      }
    }
    const factoryOtherName = event.target.closest("[data-factory-other-name]");
    if (factoryOtherName) {
      const entry = factoryScanQueue[Number(factoryOtherName.dataset.factoryOtherName)];
      if (entry) entry.settlementOtherName = text(factoryOtherName.value);
    }
    const factoryOtherUnit = event.target.closest("[data-factory-other-unit]");
    if (factoryOtherUnit) {
      const entry = factoryScanQueue[Number(factoryOtherUnit.dataset.factoryOtherUnit)];
      if (entry) entry.settlementOtherUnit = factoryOtherUnit.value === "双" ? "双" : "件";
    }
    const factoryOtherCost = event.target.closest("[data-factory-other-cost]");
    if (factoryOtherCost) {
      const entry = factoryScanQueue[Number(factoryOtherCost.dataset.factoryOtherCost)];
      if (entry) entry.settlementCostSnapshot = factoryOtherCost.value;
    }
  });
  document.addEventListener("input", (event) => {
    const factoryOtherName = event.target.closest("[data-factory-other-name]");
    if (factoryOtherName) {
      const entry = factoryScanQueue[Number(factoryOtherName.dataset.factoryOtherName)];
      if (entry) entry.settlementOtherName = factoryOtherName.value;
    }
    const factoryOtherCost = event.target.closest("[data-factory-other-cost]");
    if (factoryOtherCost) {
      const entry = factoryScanQueue[Number(factoryOtherCost.dataset.factoryOtherCost)];
      if (entry) entry.settlementCostSnapshot = factoryOtherCost.value;
    }
  });
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register(`./sw.js?v=${encodeURIComponent(APP_BUILD)}`, { updateViaCache: "none" })
    .catch(() => {});
}

window.addEventListener("beforeunload", stopScanner);

hydrateStaticContent();
renderFactoryScanQueue();
bindEvents();
if (APP_MODE === "factory") toggleFactoryDailyPanel(!window.matchMedia("(max-width: 640px)").matches);
initSupabase();
applyRouteFromUrl();
