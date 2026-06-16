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

import { useMemo, useEffect, useState } from "react";
import { fetchYoySalesGrowth } from "mock/api";

// porp-types is a library for typechecking of props
import PropTypes from "prop-types";

// react-chartjs-2 components
import { Doughnut } from "react-chartjs-2";

// @mui material components
import Card from "@mui/material/Card";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";

// Soft UI Dashboard PRO React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";

// GrowthYearActual configurations
import configs from "layouts/dashboards/sales-customer/components/GrowthYearActual/configs";
import colors from "assets/theme/base/colors";

// Icon
import Celebration from "examples/Icons/Celebration";
import Fire from "examples/Icons/Fire";

function GrowthYearActual({
  title = "",
  chart,
  height = "19.125rem"
}) {
  const [growth, setGrowth] = useState(null);
  useEffect(() => {
    fetchYoySalesGrowth()
      .then(json => Array.isArray(json.data) ? setGrowth(json.data) : setGrowth(null))
      .catch(() => setGrowth(null));
  }, []);

  const [tabsOrientation, setTabsOrientation] = useState("horizontal");
  const [tabValue, setTabValue] = useState(0); // 0: Sales, 1: Profit

  useEffect(() => {
    function handleTabsOrientation() {
      const isSmallScreen = window.innerWidth < 576;
      setTabsOrientation(isSmallScreen ? "vertical" : "horizontal");
    }
    window.addEventListener("resize", handleTabsOrientation);
    handleTabsOrientation();
    return () => window.removeEventListener("resize", handleTabsOrientation);
  }, []);
  const handleSetTabValue = (event, newValue) => setTabValue(newValue);

  let actual = chart?.sales || 0;
  let target = chart?.target || 0;
  const isProfit = tabValue === 1;
  if (growth) {
    const now = growth.find(r => r.type === "now");
    const last = growth.find(r => r.type === "late_year");
    if (isProfit) {
      actual = now?.profit || 0;
      target = last?.profit || 0;
    } else {
      actual = now?.amt || 0;
      target = last?.amt || 0;
    }
  }

  const progressPercentage = target > 0 ? Math.min((actual / target) * 100, 100) : 0;
  const remainingPercentage = 100 - progressPercentage;
  const progressData = {
    labels: ["Achieved", "Remaining"],
    datasets: {
      data: [progressPercentage, remainingPercentage],
      backgroundColors: [chart?.color || "info", "light"],
      label: "Progress"
    }
  };
  const { data, options } = useMemo(
    () => configs(progressData.labels, progressData.datasets),
    [progressPercentage, remainingPercentage, chart?.color, tabValue]
  );

  const { gradients } = colors;

  return (
    <Card sx={{ height: "100%" }}>
      <SoftBox p={2.5} display="flex" flexDirection="column" height="100%">
        {/* Header */}
        {title && (
          <SoftBox>
            <SoftBox mb={1} display="flex" justifyContent="space-between" alignItems="center">
              <SoftTypography variant="h6" color="light">{title}</SoftTypography>
              <SoftBox width="100px">
                <AppBar position="static">
                  <Tabs
                    orientation={tabsOrientation}
                    value={tabValue}
                    onChange={handleSetTabValue}
                  >
                    <Tab label="Sales" />
                    <Tab label="Profit" />
                  </Tabs>
                </AppBar>
              </SoftBox>
            </SoftBox>
          </SoftBox>
        )}
        
        {/* Chart Container */}
        <SoftBox 
          flex={1}
          display="flex" 
          flexDirection="column"
          alignItems="center" 
          justifyContent="center"
          position="relative"
          minHeight="200px"
        >
          {/* Doughnut Chart */}
          <SoftBox 
            width="170px" 
            height="170px" 
            position="relative"
            mb={2}
          >
            <Doughnut data={data} options={options} />
            
            {/* Center text */}
            <SoftBox
              position="absolute"
              display="flex"
              flexDirection="column"
              alignItems="center"
              justifyContent="center"
              top="50%"
              left="50%"
              sx={{ transform: "translate(-50%, -50%)" }}
            >
              <SoftTypography variant="h4" fontWeight="bold" color="text" mb={0.5}>
                {progressPercentage.toFixed(1)}%
              </SoftTypography>
              <SoftTypography variant="caption" fontWeight="medium" color="text" textTransform="uppercase">
                Achieved
              </SoftTypography>
            </SoftBox>
          </SoftBox>
        </SoftBox>

        {/* Data Section */}
        <SoftBox mt="auto">
          {/* Stats Grid */}
          <SoftBox display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <SoftBox textAlign="left" flex={1}>
              <SoftTypography variant="caption" color="text" fontWeight="medium" mb={0.5} display="block">
                Actual Sales
              </SoftTypography>
              <SoftTypography variant="button" fontWeight="bold" color="text">
                ฿{actual.toLocaleString()}
              </SoftTypography>
            </SoftBox>
            
            <SoftBox 
              width="1px" 
              height="30px" 
              sx={{ backgroundColor: "rgba(0,0,0,0.1)" }}
              mx={2}
            />
            
            <SoftBox textAlign="right" flex={1}>
              <SoftTypography variant="caption" color="text" fontWeight="medium" mb={0.5} display="block">                
                Yearly Target
              </SoftTypography>
              <SoftTypography variant="button" fontWeight="bold" color="text">
                ฿{target.toLocaleString()}
              </SoftTypography>
            </SoftBox>
          </SoftBox>

          {/* Progress Indicator */}
          <SoftBox display="flex" alignItems="center" gap={1}>
            <SoftBox
              display="grid"
              alignItems="center"
              justifyContent="center"
              borderRadius="md"
              width="2.5rem"
              height="2.5rem"
              mr={0.5}
              sx={{
                backgroundColor: progressPercentage >= 100
                  ? "rgb(54, 72, 63)"
                  : "rgb(76, 64, 55)"
              }}
            >
              {progressPercentage >= 100 ? (
                <Celebration size="21px" color="success" />
              ) : (
                <Fire size="21px" color="warning" />
              )}
            </SoftBox>
            <SoftBox flex={1}>
              <SoftTypography variant="caption" color="text" fontWeight="medium">
                {progressPercentage >= 100
                  ? "Congrats! Outstanding year-over-year growth!"
                  : "Keep going, you’re on the way!"}
              </SoftTypography>
            </SoftBox>
          </SoftBox>
        </SoftBox>
      </SoftBox>
    </Card>
  );
}

GrowthYearActual.propTypes = {
  title: PropTypes.string,
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  chart: PropTypes.shape({
    target: PropTypes.number,
    sales: PropTypes.number,
    color: PropTypes.string,
  })
};

export default GrowthYearActual;

