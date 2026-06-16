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
import Card from "@mui/material/Card";

// Soft UI Dashboard PRO React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";

// Icons
import Package from "examples/Icons/Package";
import Paid from "examples/Icons/Paid";
import GraphThree from "examples/Icons/GraphThree";
import Shoppingmode from "examples/Icons/Shoppingmode";
import CreditCardGoogle from "examples/Icons/CreditCardGoogle";
import ShoppingBagSpeed from "examples/Icons/ShoppingBagSpeed";

function KPIDashboard() {
  const kpiData = [
    {
      icon: Package,
      value: "1000",
      label: "PRODUCTS",
    },
    {
      icon: Paid,
      value: "1252",
      label: "SALE",
    },
    {
      icon: GraphThree,
      value: "600",
      label: "QTYs",
    },
    {
      icon: Shoppingmode,
      value: "3550",
      label: "BRANDS",
    },
    {
      icon: CreditCardGoogle,
      value: "3550",
      label: "COST",
    },
    {
      icon: ShoppingBagSpeed,
      value: "100%",
      label: "ORDER",
    },
  ];

  return (
    <Card>
      <SoftBox p={0}>
        <Grid container spacing={0}>
          {kpiData.map((kpi, index) => {
            const IconComponent = kpi.icon;
            const isLastInRow = (index + 1) % 3 === 0;
            const isLastRow = index >= 3;
            
            return (
              <Grid 
                item 
                xs={12} 
                sm={4} 
                key={index}
                sx={{
                  borderRight: isLastInRow ? "none" : "1.2px solid rgba(97, 97, 97, 0.58)",
                }}
              >
                <SoftBox 
                  p={2} 
                  display="flex" 
                  flexDirection="row" 
                  alignItems="center"
                  gap={2}
                >
                  <SoftBox
                    display="flex"
                    justifyContent="center"
                    alignItems="center"
                    width="3.5rem"
                    height="3.5rem"
                    borderRadius="lg"
                  >
                    <IconComponent size="2rem" color="info" />
                  </SoftBox>
                  <SoftBox display="flex" flexDirection="column">
                    <SoftTypography variant="h5" fontWeight="bold" color="text" mb={0}>
                      {kpi.value}
                    </SoftTypography>
                    <SoftTypography variant="caption" color="text" fontWeight="regular" sx={{ opacity: 0.7 }}>
                      {kpi.label}
                    </SoftTypography>
                  </SoftBox>
                </SoftBox>
              </Grid>
            );
          })}
        </Grid>
      </SoftBox>
    </Card>
  );
}

export default KPIDashboard;

