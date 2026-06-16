/**
 * Mock data สำหรับ Gross Profit Dashboard
 * ออกแบบให้ตัวเลขสอดคล้องกันข้ามหน้า (ลูกค้า → สินค้า → แบรนด์ → สรุปยอด)
 */

const CURRENT_YEAR = new Date().getFullYear();
const PREV_YEAR = CURRENT_YEAR - 1;
const CURRENT_MONTH = new Date().getMonth() + 1;

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** Deterministic pseudo-random 0..1 จาก string seed */
function hash(seed) {
  let h = 0;
  const s = String(seed);
  for (let i = 0; i < s.length; i += 1) {
    h = (h * 31 + s.charCodeAt(i)) % 10000;
  }
  return (h % 1000) / 1000;
}

function money(n) {
  return Math.round(n * 100) / 100;
}

function marginPct(sales, profit) {
  return sales > 0 ? money((profit / sales) * 100) : 0;
}

function growthPct(current, previous) {
  if (previous === 0) return current > 0 ? 100 : 0;
  return money(((current - previous) / Math.abs(previous)) * 100);
}

// ─── Master data ─────────────────────────────────────────────────────────────

export const CUSTOMERS = [
  { custno: "10001234", custname: "บริษัท โกลเด้นเบเกอรี่ จำกัด (มหาชน)", cust_type: "Bakery", branch: "กรุงเทพ", volume: 1.35 },
  { custno: "10002387", custname: "โรงงานขนมปังสยาม จำกัด", cust_type: "Factory", branch: "กรุงเทพ", volume: 1.1 },
  { custno: "10003456", custname: "โรงเรียนสาธิตมหาวิทยาลัยธรรมศาสตร์", cust_type: "School", branch: "กรุงเทพ", volume: 0.45 },
  { custno: "10004102", custname: "บริษัท คาเฟ่ อเมซอน จำกัด", cust_type: "Bakery & Cafe", branch: "กรุงเทพ", volume: 0.85 },
  { custno: "10005891", custname: "เซ็นทรัล ฟู้ด รีเทล จำกัด (มหาชน)", cust_type: "Chain & KA", branch: "กรุงเทพ", volume: 2.4 },
  { custno: "10006723", custname: "บริษัท สยามแม็คโคร จำกัด (มหาชน)", cust_type: "Wholesale", branch: "กรุงเทพ", volume: 2.1 },
  { custno: "10007234", custname: "ร้านอาหารญี่ปุ่น ซูชิโอ กรุ๊ป", cust_type: "Restaurant", branch: "กรุงเทพ", volume: 0.55 },
  { custno: "10008156", custname: "การบินไทย จำกัด (มหาชน) – In-flight Catering", cust_type: "Airline", branch: "กรุงเทพ", volume: 0.72 },
  { custno: "10009341", custname: "ห้างหุ้นส่วนจำกัด บ้านสวนค้าปลีก", cust_type: "Retail", branch: "นครราชสีมา", volume: 0.28 },
  { custno: "10010467", custname: "บริษัท แคทเทอริ่ง พรีเมียม จำกัด", cust_type: "Catering", branch: "กรุงเทพ", volume: 0.68 },
  { custno: "10011589", custname: "บริษัท ปังเวียง จำกัด", cust_type: "Bakery", branch: "เชียงใหม่", volume: 0.92 },
  { custno: "10012670", custname: "โรงงานขนมขบเคี้ยวภาคอีสาน", cust_type: "Factory", branch: "ขอนแก่น", volume: 0.78 },
  { custno: "10013782", custname: "โรงเรียนนานาชาติเชียงใหม่", cust_type: "School", branch: "เชียงใหม่", volume: 0.38 },
  { custno: "10014893", custname: "คาเฟ่ อเมซอน สาขาเชียงใหม่", cust_type: "Bakery & Cafe", branch: "เชียงใหม่", volume: 0.52 },
  { custno: "10015904", custname: "โลตัสส์ ซูเปอร์สโตร์ ภาคใต้", cust_type: "Chain & KA", branch: "ภูเก็ต", volume: 1.15 },
  { custno: "10016015", custname: "บริษัท ค้าส่งอาหารแห้งภาคใต้", cust_type: "Wholesale", branch: "สงขลา", volume: 0.95 },
  { custno: "10017126", custname: "ร้านอาหารซีฟู้ด ภูเก็ต", cust_type: "Restaurant", branch: "ภูเก็ต", volume: 0.42 },
  { custno: "10018237", custname: "บริษัท ทำอาหารบ้าน (Home Chef)", cust_type: "Home Use", branch: "กรุงเทพ", volume: 0.18 },
  { custno: "10019348", custname: "บริษัท อีเวนท์ แคทเทอริ่ง ภาคอีสาน", cust_type: "Catering", branch: "ขอนแก่น", volume: 0.58 },
  { custno: "10020459", custname: "มินิมาร์ท สาขาหนองคาย", cust_type: "Retail", branch: "ขอนแก่น", volume: 0.22 },
  { custno: "10021560", custname: "โรงแรมเครือ Accor ภาคใต้", cust_type: "Catering", branch: "ภูเก็ต", volume: 0.88 },
  { custno: "10022671", custname: "บริษัท ขนมอบวินเทจ จำกัด", cust_type: "Bakery", branch: "นครราชสีมา", volume: 0.65 },
  { custno: "10023782", custname: "โรงงานบิสกิตสยาม", cust_type: "Factory", branch: "นครราชสีมา", volume: 0.82 },
  { custno: "10024893", custname: "ร้านอาหารตามสั่ง ครัวคุณแม่", cust_type: "Restaurant", branch: "สงขลา", volume: 0.31 },
  { custno: "10025904", custname: "ลูกค้าทั่วไป (Misc.)", cust_type: "Other", branch: "กรุงเทพ", volume: 0.35 },
];

export const PRODUCTS = [
  { matno: "FG-11020001", matdesc: "แป้งสาลี HIGH GLUTEN 25 กก.", brand: "แม่โจ้", category: "flour", uom: "BAG", unit_price: 485, cost_rate: 0.812 },
  { matno: "FG-11020015", matdesc: "แป้งสาลี CAKE 25 กก.", brand: "แม่โจ้", category: "flour", uom: "BAG", unit_price: 462, cost_rate: 0.818 },
  { matno: "FG-11030008", matdesc: "แป้งข้าวโพด 25 กก.", brand: "แม่โจ้", category: "flour", uom: "BAG", unit_price: 398, cost_rate: 0.825 },
  { matno: "FG-21010022", matdesc: "น้ำตาลทรายขาวบริสุทธิ์ 50 กก.", brand: "ไทยรุ่งเรือง", category: "sugar", uom: "BAG", unit_price: 1285, cost_rate: 0.868 },
  { matno: "FG-21010035", matdesc: "น้ำตาลทรายแดง 50 กก.", brand: "ไทยรุ่งเรือง", category: "sugar", uom: "BAG", unit_price: 1190, cost_rate: 0.872 },
  { matno: "FG-32040011", matdesc: "เนยเคี่ยว 20 กก.", brand: "โกลด์เดอร์รี่", category: "dairy", uom: "CTN", unit_price: 3280, cost_rate: 0.845 },
  { matno: "FG-32040028", matdesc: "ครีมเทียม 1 ลิตร x12", brand: "โกลด์เดอร์รี่", category: "dairy", uom: "CTN", unit_price: 864, cost_rate: 0.838 },
  { matno: "FG-32050006", matdesc: "นมผงทำขนม 10 กก.", brand: "โกลด์เดอร์รี่", category: "dairy", uom: "BAG", unit_price: 2150, cost_rate: 0.851 },
  { matno: "FG-41020003", matdesc: "ผงฟู 1 กก. x10", brand: "เบคโปร", category: "leavening", uom: "CTN", unit_price: 720, cost_rate: 0.792 },
  { matno: "FG-41020017", matdesc: "ยีสต์แห้ง 500 กรัม x20", brand: "เบคโปร", category: "leavening", uom: "CTN", unit_price: 1580, cost_rate: 0.788 },
  { matno: "FG-52010009", matdesc: "ช็อกโกแลตชิป 5 กก.", brand: "ช็อกโกแม็กซ์", category: "chocolate", uom: "BAG", unit_price: 1890, cost_rate: 0.776 },
  { matno: "FG-52010021", matdesc: "โกโก้ผง 1 กก. x12", brand: "ช็อกโกแม็กซ์", category: "chocolate", uom: "CTN", unit_price: 2340, cost_rate: 0.781 },
  { matno: "FG-61030004", matdesc: "น้ำมันปาล์ม 18 ลิตร", brand: "ออยล์เบสต์", category: "oil", uom: "CAN", unit_price: 745, cost_rate: 0.891 },
  { matno: "FG-61030018", matdesc: "น้ำมันทานตะวัน 20 ลิตร", brand: "ออยล์เบสต์", category: "oil", uom: "CAN", unit_price: 920, cost_rate: 0.886 },
  { matno: "FG-71010007", matdesc: "วานิลลาเอ็กซ์แทรกต์ 500 มล.", brand: "วานิลลาพיวร์", category: "flavor", uom: "BTL", unit_price: 385, cost_rate: 0.724 },
  { matno: "FG-71010019", matdesc: "กลิ่นผลไม้รวม 1 ลิตร", brand: "วานิลลาพיวร์", category: "flavor", uom: "BTL", unit_price: 268, cost_rate: 0.731 },
  { matno: "FG-81020002", matdesc: "ถั่วลิสงคั่ว 1 กก. x10", brand: "นัทส์พลัส", category: "nuts", uom: "CTN", unit_price: 1450, cost_rate: 0.803 },
  { matno: "FG-81020014", matdesc: "อัลมอนด์ sliced 1 กก.", brand: "นัทส์พลัส", category: "nuts", uom: "BAG", unit_price: 890, cost_rate: 0.798 },
  { matno: "FG-91010005", matdesc: "ไซรัปกลูโคส 25 กก.", brand: "ไทยรุ่งเรือง", category: "sugar", uom: "CAN", unit_price: 680, cost_rate: 0.855 },
  { matno: "FG-91010011", matdesc: "เกลือบริโภค 25 กก.", brand: "ไทยรุ่งเรือง", category: "sugar", uom: "BAG", unit_price: 195, cost_rate: 0.902 },
];

/** น้ำหนักความต้องการสินค้าตามประเภทลูกค้า (0–1) */
const TYPE_PRODUCT_WEIGHT = {
  Bakery:         { flour: 1, sugar: 0.85, dairy: 0.9, leavening: 0.95, chocolate: 0.5, oil: 0.4, flavor: 0.35, nuts: 0.3 },
  Factory:        { flour: 1, sugar: 0.95, dairy: 0.5, leavening: 0.7, chocolate: 0.6, oil: 0.85, flavor: 0.2, nuts: 0.4 },
  School:         { flour: 0.7, sugar: 0.75, dairy: 0.4, leavening: 0.5, chocolate: 0.3, oil: 0.35, flavor: 0.15, nuts: 0.1 },
  "Bakery & Cafe":{ flour: 0.8, sugar: 0.7, dairy: 0.85, leavening: 0.6, chocolate: 0.75, oil: 0.3, flavor: 0.55, nuts: 0.45 },
  "Chain & KA":   { flour: 1, sugar: 1, dairy: 0.9, leavening: 0.85, chocolate: 0.8, oil: 0.75, flavor: 0.5, nuts: 0.55 },
  Wholesale:      { flour: 1, sugar: 1, dairy: 0.85, leavening: 0.8, chocolate: 0.7, oil: 0.9, flavor: 0.4, nuts: 0.5 },
  Restaurant:     { flour: 0.35, sugar: 0.4, dairy: 0.55, leavening: 0.2, chocolate: 0.15, oil: 0.95, flavor: 0.45, nuts: 0.25 },
  Airline:        { flour: 0.25, sugar: 0.3, dairy: 0.8, leavening: 0.15, chocolate: 0.4, oil: 0.5, flavor: 0.35, nuts: 0.2 },
  Retail:         { flour: 0.4, sugar: 0.45, dairy: 0.35, leavening: 0.35, chocolate: 0.5, oil: 0.4, flavor: 0.3, nuts: 0.35 },
  Catering:       { flour: 0.65, sugar: 0.6, dairy: 0.75, leavening: 0.45, chocolate: 0.35, oil: 0.7, flavor: 0.4, nuts: 0.3 },
  "Home Use":     { flour: 0.5, sugar: 0.45, dairy: 0.4, leavening: 0.4, chocolate: 0.55, oil: 0.35, flavor: 0.25, nuts: 0.2 },
  Other:          { flour: 0.45, sugar: 0.4, dairy: 0.35, leavening: 0.3, chocolate: 0.3, oil: 0.35, flavor: 0.2, nuts: 0.2 },
};

/** ปัจจัยฤดูกาลต่อยอดขายรายเดือน (ธุรกิจวัตถุดิบเบเกอรี่) */
const SEASONAL_FACTORS = [0.88, 0.96, 0.93, 1.09, 0.84, 0.95, 1.03, 1.06, 0.97, 0.89, 1.14, 1.38];
const YOY_GROWTH_RATE = 1.078;
const MONTHLY_BASE_SALES = 9_847_500;

// ─── Transaction ledger (คำนวณจาก master data) ───────────────────────────────

function buildLine(cust, product, yoyFactor = 1) {
  const weights = TYPE_PRODUCT_WEIGHT[cust.cust_type] || TYPE_PRODUCT_WEIGHT.Other;
  const weight = weights[product.category] ?? 0.2;
  if (weight < 0.18) return null;

  const seed = `${cust.custno}-${product.matno}`;
  const qtyBase = Math.round(
    (420 + hash(seed) * 680) * weight * cust.volume * (0.92 + hash(seed + "q") * 0.16)
  );
  if (qtyBase < 12) return null;

  const priceVar = 0.985 + hash(seed + "p") * 0.03;
  const unitPrice = money(product.unit_price * priceVar);
  const qtyCurr = qtyBase;
  const qtyPrev = Math.round(qtyBase * (0.86 + hash(seed + "y") * 0.12) / yoyFactor);

  const salesCurr = money(qtyCurr * unitPrice);
  const salesPrev = money(qtyPrev * unitPrice);
  const costCurr = money(salesCurr * product.cost_rate);
  const costPrev = money(salesPrev * product.cost_rate);
  const profitCurr = money(salesCurr - costCurr);
  const profitPrev = money(salesPrev - costPrev);

  return {
    custno: cust.custno,
    custname: cust.custname,
    cust_type: cust.cust_type,
    branch: cust.branch,
    matno: product.matno,
    matdesc: product.matdesc,
    brand: product.brand,
    uom: product.uom,
    unit_price: unitPrice,
    qty_curr: qtyCurr,
    qty_prev: qtyPrev,
    sales_curr: salesCurr,
    sales_prev: salesPrev,
    cost_curr: costCurr,
    cost_prev: costPrev,
    profit_curr: profitCurr,
    profit_prev: profitPrev,
    margin_pct_curr: marginPct(salesCurr, profitCurr),
    margin_pct_prev: marginPct(salesPrev, profitPrev),
  };
}

const LEDGER = CUSTOMERS.flatMap((cust) =>
  PRODUCTS.map((p) => buildLine(cust, p, YOY_GROWTH_RATE)).filter(Boolean)
);

// ─── Aggregates ──────────────────────────────────────────────────────────────

const customerTotals = CUSTOMERS.map((c) => {
  const lines = LEDGER.filter((l) => l.custno === c.custno);
  const amtsNow = money(lines.reduce((s, l) => s + l.sales_curr, 0));
  const profitNow = money(lines.reduce((s, l) => s + l.profit_curr, 0));
  const costNow = money(lines.reduce((s, l) => s + l.cost_curr, 0));
  const amtsLate = money(lines.reduce((s, l) => s + l.sales_prev, 0));
  const profitLate = money(lines.reduce((s, l) => s + l.profit_prev, 0));
  const costLate = money(lines.reduce((s, l) => s + l.cost_prev, 0));
  return {
    custno: c.custno,
    custname: c.custname,
    cust_type: c.cust_type,
    branch: c.branch,
    amts_now: amtsNow,
    cost_now: costNow,
    profit_now: profitNow,
    margin_now: marginPct(amtsNow, profitNow),
    amts_late: amtsLate,
    cost_late: costLate,
    profit_late: profitLate,
    margin_late: marginPct(amtsLate, profitLate),
  };
});

const productTotals = PRODUCTS.map((p) => {
  const lines = LEDGER.filter((l) => l.matno === p.matno);
  const amts = money(lines.reduce((s, l) => s + l.sales_curr, 0));
  const profit = money(lines.reduce((s, l) => s + l.profit_curr, 0));
  const amtsLate = money(lines.reduce((s, l) => s + l.sales_prev, 0));
  return {
    matno: p.matno,
    matdesc: p.matdesc,
    brand: p.brand,
    amts,
    profit,
    margin: marginPct(amts, profit),
    compare_growth: growthPct(amts, amtsLate),
  };
});

const brandNames = [...new Set(PRODUCTS.map((p) => p.brand))];
const brandTotals = brandNames.map((brand) => {
  const lines = LEDGER.filter((l) => l.brand === brand);
  const amts = money(lines.reduce((s, l) => s + l.sales_curr, 0));
  const profit = money(lines.reduce((s, l) => s + l.profit_curr, 0));
  return { brand, amts, profit, margin: marginPct(amts, profit) };
});

const custTypeNames = [...new Set(CUSTOMERS.map((c) => c.cust_type))];
const custTypeTotals = custTypeNames.map((type) => {
  const lines = LEDGER.filter((l) => l.cust_type === type);
  const amts = money(lines.reduce((s, l) => s + l.sales_curr, 0));
  const profit = money(lines.reduce((s, l) => s + l.profit_curr, 0));
  return { cust_type: type, amts, profit };
});

const branchNames = [...new Set(CUSTOMERS.map((c) => c.branch))];
const BRANCH_PROVINCE = {
  กรุงเทพ: "TH-10",
  เชียงใหม่: "TH-50",
  ขอนแก่น: "TH-40",
  ภูเก็ต: "TH-83",
  สงขลา: "TH-90",
  นครราชสีมา: "TH-30",
};
const branchTotals = branchNames.map((branch) => {
  const lines = LEDGER.filter((l) => l.branch === branch);
  const amts = money(lines.reduce((s, l) => s + l.sales_curr, 0));
  const profit = money(lines.reduce((s, l) => s + l.profit_curr, 0));
  return { branch, amts, profit, province_id: BRANCH_PROVINCE[branch] };
}).sort((a, b) => b.amts - a.amts);

// ─── Monthly & YTD (สอดคล้องกับปฏิทินจริง) ───────────────────────────────────

function buildMonthlyRevenue() {
  return SEASONAL_FACTORS.map((factor, i) => {
    const m = i + 1;
    const noise = 0.978 + hash(`month-${m}`) * 0.044;
    const amtNow = money(MONTHLY_BASE_SALES * factor * noise);
    const amtOne = money(amtNow / YOY_GROWTH_RATE * (0.985 + hash(`prev-${m}`) * 0.03));
    const amtTwo = money(amtOne / 1.065 * (0.98 + hash(`prev2-${m}`) * 0.04));

    const marginNow = 0.168 + hash(`mgn-${m}`) * 0.024;
    const marginOne = marginNow - 0.008;
    const marginTwo = marginOne - 0.006;

    const profitNow = money(amtNow * marginNow);
    const profitOne = money(amtOne * marginOne);
    const profitTwo = money(amtTwo * marginTwo);

    return {
      mnt: m,
      amt_now: amtNow,
      amt_one_year: amtOne,
      amt_two_year: amtTwo,
      profit_now: profitNow,
      profit_one_year: profitOne,
      profit_two_year: profitTwo,
      margin_now: money(marginNow * 100),
      margin_one_year: money(marginOne * 100),
      margin_two_year: money(marginTwo * 100),
    };
  });
}

const monthlyRows = buildMonthlyRevenue();

function ytdSum(rows, field, throughMonth) {
  return money(rows.filter((r) => r.mnt <= throughMonth).reduce((s, r) => s + r[field], 0));
}

const ytdAmtNow = ytdSum(monthlyRows, "amt_now", CURRENT_MONTH);
const ytdAmtOne = ytdSum(monthlyRows, "amt_one_year", CURRENT_MONTH);
const ytdAmtTwo = ytdSum(monthlyRows, "amt_two_year", CURRENT_MONTH);
const ytdProfitNow = ytdSum(monthlyRows, "profit_now", CURRENT_MONTH);
const ytdProfitOne = ytdSum(monthlyRows, "profit_one_year", CURRENT_MONTH);
const ytdProfitTwo = ytdSum(monthlyRows, "profit_two_year", CURRENT_MONTH);

const annualAmtNow = ytdSum(monthlyRows, "amt_now", 12);
const annualProfitNow = ytdSum(monthlyRows, "profit_now", 12);

// ─── Quarter (ผลรวมจากรายเดือน) ─────────────────────────────────────────────

function quarterFromMonths(rows, field) {
  const get = (months) =>
    money(months.reduce((s, m) => s + (rows[m - 1]?.[field] || 0), 0));
  return {
    qone: get([1, 2, 3]),
    qtwo: get([4, 5, 6]),
    qthree: get([7, 8, 9]),
    qfour: get([10, 11, 12]),
  };
}

const qCurrAmts = quarterFromMonths(monthlyRows, "amt_now");
const qPrevAmts = quarterFromMonths(monthlyRows, "amt_one_year");
const qCurrProfit = quarterFromMonths(monthlyRows, "profit_now");
const qPrevProfit = quarterFromMonths(monthlyRows, "profit_one_year");

// ─── Sales summary (today ≈ 1/22 ของเดือน) ─────────────────────────────────

const monthRow = monthlyRows[CURRENT_MONTH - 1] || monthlyRows[0];
const workdaysInMonth = 22;
const todayFactor = 0.92 + hash(`today-${CURRENT_MONTH}`) * 0.18;

const todayAmt = money((monthRow.amt_now / workdaysInMonth) * todayFactor);
const todayProfit = money(todayAmt * (monthRow.margin_now / 100));
const todayCost = money(todayAmt - todayProfit);

const prevMonthRow = monthlyRows[CURRENT_MONTH - 2] || monthlyRows[11];
const prevDayAmt = money((prevMonthRow.amt_now / workdaysInMonth) * todayFactor * 0.97);

// ─── Builders for API shapes ─────────────────────────────────────────────────

function buildTopCustomers() {
  const sales = customerTotals.map((c) => ({
    custno: c.custno,
    custname: c.custname,
    amts: c.amts_now,
    profit: c.profit_now,
  }));
  return {
    sales: [...sales].sort((a, b) => b.amts - a.amts),
    profit: [...sales].sort((a, b) => b.profit - a.profit),
  };
}

function buildTopProducts(includeGrowth) {
  const items = productTotals.map((p) => {
    const item = {
      matno: p.matno,
      matdesc: p.matdesc,
      amts: p.amts,
      profit: p.profit,
      margin: p.margin,
    };
    if (includeGrowth) item.compare_growth = p.compare_growth;
    return item;
  });
  return {
    sales: [...items].sort((a, b) => b.amts - a.amts),
    profit: [...items].sort((a, b) => b.profit - a.profit),
  };
}

function buildTopBrands() {
  const items = brandTotals.map((b) => ({
    brand: b.brand,
    amts: b.amts,
    profit: b.profit,
    margin: b.margin,
  }));
  return {
    sales: [...items].sort((a, b) => b.amts - a.amts),
    profit: [...items].sort((a, b) => b.profit - a.profit),
  };
}

// ─── Exported API responses ──────────────────────────────────────────────────

export const yearToDate = {
  data: [
    {
      type: "now",
      amt: ytdAmtNow,
      profit: ytdProfitNow,
      amt_growth: growthPct(ytdAmtNow, ytdAmtOne),
      profit_growth: growthPct(ytdProfitNow, ytdProfitOne),
    },
    {
      type: "one_year",
      amt: ytdAmtOne,
      profit: ytdProfitOne,
      amt_growth: growthPct(ytdAmtOne, ytdAmtTwo),
      profit_growth: growthPct(ytdProfitOne, ytdProfitTwo),
    },
    {
      type: "two_year",
      amt: ytdAmtTwo,
      profit: ytdProfitTwo,
      amt_growth: -1.84,
      profit_growth: -2.11,
    },
    { type: "three_year", amt: ytdAmtTwo * 1.02, profit: ytdProfitTwo * 1.01, amt_growth: 0, profit_growth: 0 },
  ],
};

export const totalRevenue = { data: monthlyRows };

export const topCustomers = buildTopCustomers();

export const topProducts = buildTopProducts(true);

export const topProductReport = buildTopProducts(false);

export const topBrands = buildTopBrands();

export const salesSummary = {
  data: [
    {
      type: "today",
      amt: todayAmt,
      profit: todayProfit,
      cost: todayCost,
      amt_tx: money(todayAmt * 0.943),
      amt_cn: money(todayAmt * 0.028),
      amt_dn: money(todayAmt * 0.031),
      history_compare: growthPct(todayAmt, prevDayAmt),
    },
    {
      type: "month",
      amt: monthRow.amt_now,
      profit: monthRow.profit_now,
      cost: money(monthRow.amt_now - monthRow.profit_now),
      amt_tx: money(monthRow.amt_now * 0.931),
      amt_cn: money(monthRow.amt_now * 0.034),
      amt_dn: money(monthRow.amt_now * 0.038),
      history_compare: growthPct(monthRow.amt_now, prevMonthRow.amt_now),
    },
    {
      type: "year",
      amt: annualAmtNow,
      profit: annualProfitNow,
      cost: money(annualAmtNow - annualProfitNow),
      amt_tx: money(annualAmtNow * 0.934),
      amt_cn: money(annualAmtNow * 0.031),
      amt_dn: money(annualAmtNow * 0.033),
      history_compare: growthPct(annualAmtNow, annualAmtNow / YOY_GROWTH_RATE),
    },
  ],
};

export const branch = { data: branchTotals };

export const target = {
  monthly: { data: { target: money(monthRow.amt_now * 1.085) } },
  yearly: { data: { target: money(annualAmtNow * 1.092) } },
};

export const quarter = {
  data: [
    {
      yr: CURRENT_YEAR,
      qone_amts: qCurrAmts.qone,
      qtwo_amts: qCurrAmts.qtwo,
      qthree_amts: qCurrAmts.qthree,
      qfour_amts: qCurrAmts.qfour,
      qone_profit: qCurrProfit.qone,
      qtwo_profit: qCurrProfit.qtwo,
      qthree_profit: qCurrProfit.qthree,
      qfour_profit: qCurrProfit.qfour,
    },
    {
      yr: PREV_YEAR,
      qone_amts: qPrevAmts.qone,
      qtwo_amts: qPrevAmts.qtwo,
      qthree_amts: qPrevAmts.qthree,
      qfour_amts: qPrevAmts.qfour,
      qone_profit: qPrevProfit.qone,
      qtwo_profit: qPrevProfit.qtwo,
      qthree_profit: qPrevProfit.qthree,
      qfour_profit: qPrevProfit.qfour,
    },
  ],
};

export const yoySalesGrowth = {
  data: [
    { type: "now", amt: annualAmtNow, profit: annualProfitNow },
    { type: "late_year", amt: money(annualAmtNow / YOY_GROWTH_RATE), profit: money(annualProfitNow / YOY_GROWTH_RATE) },
  ],
};

export const custType = { data: custTypeTotals };

export const byCustomerSummary = { data: customerTotals };

// ─── Detail lookups (จาก ledger จริง) ────────────────────────────────────────

function buildCustomerProducts(custno) {
  return LEDGER
    .filter((l) => l.custno === custno)
    .sort((a, b) => b.sales_curr - a.sales_curr)
    .map((l) => ({
      matno: l.matno,
      matname: l.matdesc,
      uom: l.uom,
      qty_prev: l.qty_prev,
      cost_prev: l.cost_prev,
      sales_prev: l.sales_prev,
      profit_prev: l.profit_prev,
      margin_pct_prev: l.margin_pct_prev,
      qty_curr: l.qty_curr,
      cost_curr: l.cost_curr,
      sales_curr: l.sales_curr,
      profit_curr: l.profit_curr,
      margin_pct_curr: l.margin_pct_curr,
    }));
}

function buildDashboardCustomerProducts(custno) {
  return LEDGER
    .filter((l) => l.custno === custno)
    .sort((a, b) => b.sales_curr - a.sales_curr)
    .slice(0, 12)
    .map((l) => ({
      matno: l.matno,
      matdesc: l.matdesc,
      amts: l.sales_curr,
      profit: l.profit_curr,
      qtys: l.qty_curr,
    }));
}

function buildBrandProducts(brand) {
  return LEDGER
    .filter((l) => l.brand === brand)
    .sort((a, b) => b.sales_curr - a.sales_curr)
    .map((l) => ({
      matno: l.matno,
      matdesc: l.matdesc,
      brands: l.brand,
      amts: l.sales_curr,
      profit: l.profit_curr,
      qtys: l.qty_curr,
      uoms: l.uom,
    }));
}

function buildProductCustomers(matno) {
  return LEDGER
    .filter((l) => l.matno === matno)
    .sort((a, b) => b.sales_curr - a.sales_curr)
    .map((l) => ({
      custno: l.custno,
      custname: l.custname,
      end_customer_type: l.cust_type,
      amts: l.sales_curr,
      profit: l.profit_curr,
      qtys: l.qty_curr,
    }));
}

export function getByCustomer(custno) {
  return {
    data: buildCustomerProducts(custno),
    year_prev: PREV_YEAR,
    year_curr: CURRENT_YEAR,
  };
}

export function getCustomerProducts(custno) {
  return { data: buildDashboardCustomerProducts(custno) };
}

export function getBrandProducts(brand) {
  return { data: buildBrandProducts(brand) };
}

export function getProductCustomers(matno) {
  return { data: buildProductCustomers(matno) };
}
