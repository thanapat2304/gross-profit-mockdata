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

import { useState } from "react";

// @mui material components
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";

// Soft UI Dashboard PRO React components
import SoftBox from "components/SoftBox";

// Soft UI Dashboard PRO React example components
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";

// components
import YearToDate from "layouts/dashboards/sales-customer/components/YearToDate";
import GrowthYearActual from "layouts/dashboards/sales-customer/components/GrowthYearActual";
import SalesSummaryChart from "layouts/dashboards/sales-customer/components/SalesSummaryChart";
import TargetDoughnutChart from "layouts/dashboards/sales-customer/components/TargetDoughnutChart";
import TotalRevenueChart from "layouts/dashboards/sales-customer/components/TotalRevenueChart";
import TopCustomerTable from "layouts/dashboards/sales-customer/components/TopCustomerTable";
import CustomerProductsTable from "layouts/dashboards/sales-customer/components/CustomerProductsTable";
import ThailandMapCard from "layouts/dashboards/sales-customer/components/ThailandMapCard";
import CustomerTypeChart from "layouts/dashboards/sales-customer/components/CustomerTypeChart";
import QuarterBarChart from "layouts/dashboards/sales-customer/components/QuarterBarChart";
import QuarterlySummary from "layouts/dashboards/sales-customer/components/QuarterlySummary";

// Data
import defaultLineChartData from "layouts/dashboards/sales-customer/data/defaultLineChartData";
import monthlySalesData from "layouts/dashboards/sales-customer/data/monthlySalesData";
import reportsDoughnutChartData from "layouts/dashboards/sales-customer/data/reportsDoughnutChartData";
import defaultDoughnutChartData from "layouts/dashboards/sales-customer/data/defaultDoughnutChartData";
import categoriesListData from "layouts/dashboards/sales-customer/data/categoriesListData";
import topCustomerData from "layouts/dashboards/sales-customer/data/topCustomerData";
import verticalBarChartData from "layouts/dashboards/sales-customer/data/verticalBarChartData";

function SalesCustomer() {
  const { chart, items } = reportsDoughnutChartData;
  const [selectedCustno, setSelectedCustno] = useState(null);

  const handleCustomerSelect = (custno) => {
    setSelectedCustno(custno);
  };

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <SoftBox py={3}>
        <SoftBox mb={3}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={12} lg={7}>
              <SalesSummaryChart
                title="Sales Summary"
                count={{ number: 0, text: "Sales (THB)" }}
                chart={chart}
                items={items}
                cutout={70}
                tooltip="See the consumption per room"
              />
            </Grid>
            <Grid item xs={12} md={12} lg={5}>
              <SoftBox mb={3}>
                <TargetDoughnutChart
                  icon="workspace_premium"
                  title="Monthly Target"
                  target={50000}
                  sales={12554}
                  chart={monthlySalesData}
                  tooltip="This shows the annual sales trend over the past year"
                />
              </SoftBox>
              <YearToDate title="Year To Date" categories={categoriesListData} />
            </Grid>
          </Grid>
        </SoftBox>
        <SoftBox mb={3}>
          <Card sx={{ p: 0 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={12} lg={8} sx={{ 
                  position: "relative",
                  pl: { lg: 1.5 },
                  pr: { lg: 1.5 },
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    left: 0,
                    top: "5%",
                    bottom: "5%",
                    width: "1px",
                    backgroundColor: "rgba(206, 196, 196, 0.34)",
                    display: { xs: "none", lg: "block" }
                  },
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    right: 0,
                    top: "10%",
                    bottom: "5%",
                    width: "1px",
                    backgroundColor: "rgba(206, 196, 196, 0.34)",
                    display: { xs: "none", lg: "block" }
                  }
                }}>
                <TotalRevenueChart title="Total Revenue" chart={defaultLineChartData} smooth={false} height={295} />
              </Grid>
              <Grid item xs={12} md={12} lg={4}>
                <GrowthYearActual title="YoY Sales Growth" chart={defaultDoughnutChartData} />
              </Grid>
            </Grid>
          </Card>
        </SoftBox>
        <SoftBox mb={3}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={12} lg={8}>
              <QuarterBarChart title="Quarterly Overview" chart={verticalBarChartData} />
            </Grid>
            <Grid item xs={12} md={12} lg={4}>
              <QuarterlySummary title="Quarterly Summary" />
            </Grid>
          </Grid>
        </SoftBox>
        <SoftBox mb={3}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={12} lg={6}>
              <ThailandMapCard
                title="Total Branch"
                mapWidth="95%"
                mapHeight="95%"
                height={300}
              />
            </Grid>
            <Grid item xs={12} md={12} lg={6}>
              <CustomerTypeChart
                title="Sales by Customer Type"
                height="308px"
              />
            </Grid>
          </Grid>
        </SoftBox>
        <SoftBox mb={3}>
          <Grid container spacing={3}>
            <Grid item xs={12} lg={8}>
              <TopCustomerTable 
                title="Top Customer" 
                categories={topCustomerData} 
                height={420}
                onCustomerSelect={handleCustomerSelect}
              />
            </Grid>
            <Grid item xs={12} lg={4}>
              <CustomerProductsTable 
                title="Customer Products" 
                custno={selectedCustno}
                height={selectedCustno ? 400 : 465}
              />
            </Grid>
          </Grid>
        </SoftBox>
      </SoftBox>
      <Footer />
    </DashboardLayout>
  );
}

export default SalesCustomer;
