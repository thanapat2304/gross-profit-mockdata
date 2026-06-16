/**
=========================================================
* Soft UI Dashboard PRO React - v4.0.3
=========================================================

* Product Page: https://www.creative-tim.com/product/soft-ui-dashboard-pro-react
* Copyright 2024 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

const reportsDoughnutChartData = {
  chart: {
    labels: ["Tax Invoice", "Credit Note", "Dredit Note"],
    datasets: {
      label: "Consumption",
      backgroundColors: ["primary", "secondary", "info"],
      data: [15, 20, 13],
    },
  },
  items: [
    {
      icon: { color: "primary", component: "library_books" },
      label: "Sales",
      progress: { content: "36K", percentage: 60 },
    },
    {
      icon: { color: "info", component: "touch_app" },
      label: "Tax Invoice",
      progress: { content: "2M", percentage: 90 },
    },
    {
      icon: { color: "warning", component: "payment" },
      label: "Credit Note",
      progress: { content: "$435", percentage: 30 },
    },
    {
      icon: { color: "error", component: "extension" },
      label: "Dredit Note",
      progress: { content: "43", percentage: 50 },
    },
  ],
};

export default reportsDoughnutChartData;
