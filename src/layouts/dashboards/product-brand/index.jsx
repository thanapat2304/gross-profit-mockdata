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

// @mui material components
import Grid from "@mui/material/Grid";

// Soft UI Dashboard PRO React components
import SoftBox from "components/SoftBox";

// Soft UI Dashboard PRO React example components
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";

// components
import KPIDashboard from "layouts/dashboards/product-brand/components/KPIDashboard";
import PercentLine from "layouts/dashboards/product-brand/components/PercentLine";
import PercentBar from "layouts/dashboards/product-brand/components/PercentBar";
import CircleChart from "layouts/dashboards/product-brand/components/CircleChart";
import SalesReport from "layouts/dashboards/product-brand/components/SalesReport";
import ProfitCard from "layouts/dashboards/product-brand/components/ProfitCard";
import TopProductTable from "layouts/dashboards/product-brand/components/TopProductTable";
import TopBrandTable from "layouts/dashboards/product-brand/components/TopBrandTable";
import CustomerTypeChart from "layouts/dashboards/product-brand/components/CustomerTypeChart";

// Data
import topProductData from "layouts/dashboards/product-brand/data/topProductData";
import topBrandData from "layouts/dashboards/product-brand/data/topBrandData";

// Icon
import Trophy from "examples/Icons/Trophy";
import Factory from "examples/Icons/Factory";
import Category from "examples/Icons/Category";
import Warehouse from "examples/Icons/Warehouse";
import ThumbUp from "examples/Icons/ThumbUp";
import SentimentSatisfied from "examples/Icons/SentimentSatisfied";
import SentimentDissatisfied from "examples/Icons/SentimentDissatisfied";

function ProductBrand() {

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <SoftBox py={3}>
        <SoftBox mb={3}>
          <Grid container spacing={3}>
            <Grid item xs={12} lg={6}>
              <SoftBox mb={3}>
                <KPIDashboard />
              </SoftBox>
              <Grid container spacing={3}>
                <Grid item xs={12} md={12} lg={6}>
                  <PercentLine height="5rem" />
                </Grid>
                <Grid item xs={12} md={12} lg={6}>
                  <PercentBar height="5rem" />
                </Grid>
                <Grid item xs={12} md={12} lg={12}>
                  <CircleChart height="15rem" width="100%" />
                </Grid>
                <Grid item xs={12} md={6} lg={6}>
                  <ProfitCard backgroundColor="#2092ec" label="Good Prodcuts" value="11" icon={ThumbUp} />
                </Grid>
                <Grid item xs={12} md={6} lg={6}>
                  <ProfitCard label="Normal Prodcuts" value="120" icon={SentimentSatisfied} />
                </Grid>
                <Grid item xs={12} md={6} lg={6}>
                  <ProfitCard label="Bad Prodcuts" value="8" icon={SentimentDissatisfied} />
                </Grid>
                <Grid item xs={12} md={6} lg={6}>
                  <ProfitCard backgroundColor="#2092ec" label="Other Brands" value="139" icon={Warehouse} />
                </Grid>
                <Grid item xs={12} md={12} lg={12}>
                  <TopProductTable title="Total Prodcuts" categories={topProductData} height={420}/>
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12} md={12} lg={6}>
              <SoftBox mb={3}>
                <SalesReport height="22.2rem" />
              </SoftBox>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6} lg={6}>
                  <ProfitCard label="TOP 5 Brands" value="$5,000" icon={Trophy} />
                </Grid>
                <Grid item xs={12} md={6} lg={6}>
                  <ProfitCard backgroundColor="#2092ec" label="Other Brands" value="$5,000" icon={Category} />
                </Grid>
                <Grid item xs={12} md={6} lg={6}>
                  <ProfitCard backgroundColor="#2092ec" label="AEP Products" value="$5,000" icon={Factory} />
                </Grid>
                <Grid item xs={12} md={6} lg={6}>
                  <ProfitCard label="Total Brands" value="$5,000" icon={Warehouse} />
                </Grid>
                <Grid item xs={12} md={12} lg={12}>
                  <CustomerTypeChart
                    title="Sales by Customer Type"
                    height="308px"
                  />
                </Grid>
                <Grid item xs={12} lg={12}>
                  <TopBrandTable title="Top Brands" categories={topBrandData} height={420}/>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </SoftBox>
      </SoftBox>
      <Footer />
    </DashboardLayout>
  );
}

export default ProductBrand;
