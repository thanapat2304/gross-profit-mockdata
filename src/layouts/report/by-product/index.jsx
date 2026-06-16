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

// Soft UI Dashboard PRO React components
import SoftBox from "components/SoftBox";

// Soft UI Dashboard PRO React example components
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";

// components
import TopProductTable from "layouts/report/by-product/components/TopProductTable";
import ProductCustomersTable from "layouts/report/by-product/components/ProductCustomersTable";
import TopBrandTable from "layouts/report/by-product/components/TopBrandTable";
import BrandProductsTable from "layouts/report/by-product/components/BrandProductsTable";

function ByProduct() {
  const [selectedMatno, setSelectedMatno] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState(null);

  const handleProductSelect = (matno) => {
    setSelectedMatno(matno);
  };

  const handleBrandSelect = (brand) => {
    setSelectedBrand(brand);
  };

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <SoftBox py={3}>
        <SoftBox mb={3}>
          <Grid container spacing={3}>
            <Grid item xs={12} lg={8}>
              <TopProductTable 
                title="Top 100 Products" 
                height={420}
                onCustomerSelect={handleProductSelect}
              />
            </Grid>
            <Grid item xs={12} lg={4}>
              <ProductCustomersTable 
                title="Product Customers" 
                matno={selectedMatno}
                height={selectedMatno ? 400 : 465}
              />
            </Grid>
            <Grid item xs={12} lg={8}>
              <TopBrandTable 
                title="Top 100 Brands" 
                height={420}
                onCustomerSelect={handleBrandSelect}
              />
            </Grid>
            <Grid item xs={12} lg={4}>
              <BrandProductsTable 
                title="Brand Products" 
                brand={selectedBrand}
                height={selectedBrand ? 400 : 465}
              />
            </Grid>
          </Grid>
        </SoftBox>
      </SoftBox>
      <Footer />
    </DashboardLayout>
  );
}

export default ByProduct;
