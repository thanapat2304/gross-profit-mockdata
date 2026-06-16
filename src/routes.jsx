import SalesCustomer from "layouts/dashboards/sales-customer";
import ProductBrand from "layouts/dashboards/product-brand";
import ByCustomerOne from "layouts/report/by-customer";
import ByProduct from "layouts/report/by-product";

// Soft UI Dashboard PRO React icons
import Home from "examples/Icons/Home";
import DataThresholding from "examples/Icons/DataThresholding";

const routes = [
  {
    type: "collapse",
    name: "Dashboards",
    key: "dashboards",
    icon: <Home size="12px" />,
    collapse: [
      {
        name: "Sales & Customer",
        key: "sales-customer",
        route: "/dashboards/sales-customer",
        component: <SalesCustomer />,
      },
      {
        name: "Product & Brand",
        key: "product-brand",
        route: "/dashboards/product-brand",
        component: <ProductBrand />,
      },
    ],
  },
  { type: "title", title: "Analyze", key: "title-analyze" },
  {
    type: "collapse",
    name: "Report",
    key: "report",
    icon: <DataThresholding size="12px" />,
    collapse: [
      {
        name: "Tracking Customer",
        key: "by-customer",
        route: "/report/by-customer",
        component: <ByCustomerOne />,
      },
      {
        name: "Tracking Product",
        key: "by-product",
        route: "/report/by-product",
        component: <ByProduct />,
      },
    ],
  },
];

export default routes;
