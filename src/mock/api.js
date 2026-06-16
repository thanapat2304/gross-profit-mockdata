import {
  yearToDate,
  totalRevenue,
  topCustomers,
  topProducts,
  topProductReport,
  topBrands,
  salesSummary,
  branch,
  target,
  quarter,
  yoySalesGrowth,
  custType,
  byCustomerSummary,
  getByCustomer,
  getCustomerProducts,
  getBrandProducts,
  getProductCustomers,
} from "./data";

const delay = (ms = 80) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchYearToDate() {
  await delay();
  return yearToDate;
}

export async function fetchTotalRevenue() {
  await delay();
  return totalRevenue;
}

export async function fetchTopCustomers() {
  await delay();
  return topCustomers;
}

export async function fetchTopProducts() {
  await delay();
  return topProducts;
}

export async function fetchTopProductReport() {
  await delay();
  return topProductReport;
}

export async function fetchTopBrands() {
  await delay();
  return topBrands;
}

export async function fetchSalesSummary() {
  await delay();
  return salesSummary;
}

export async function fetchBranch() {
  await delay();
  return branch;
}

export async function fetchTarget(period) {
  await delay();
  return period === "yearly" ? target.yearly : target.monthly;
}

export async function fetchQuarter() {
  await delay();
  return quarter;
}

export async function fetchYoySalesGrowth() {
  await delay();
  return yoySalesGrowth;
}

export async function fetchCustType() {
  await delay();
  return custType;
}

export async function fetchByCustomerSummary() {
  await delay();
  return byCustomerSummary;
}

export async function fetchByCustomer(custno) {
  await delay();
  return getByCustomer(custno);
}

export async function fetchCustomerProducts(custno) {
  await delay();
  return getCustomerProducts(custno);
}

export async function fetchBrandProducts(brand) {
  await delay();
  return getBrandProducts(brand);
}

export async function fetchProductCustomers(matno) {
  await delay();
  return getProductCustomers(matno);
}
