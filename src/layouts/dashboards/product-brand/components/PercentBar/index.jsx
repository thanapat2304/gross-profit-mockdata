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

import { useMemo } from "react";

// prop-types is a library for typechecking of props
import PropTypes from "prop-types";

// react-chartjs-2 components
import { Bar } from "react-chartjs-2";

// @mui material components
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";

// Soft UI Dashboard PRO React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";

// PercentBar configurations
import configs from "./configs";

// Soft UI Dashboard PRO React base styles
import colors from "assets/theme/base/colors";

function PercentBar({ 
  value = "1432", 
  label = "Brand Margin Performance", 
  description = "An overview of brand profitability categorized by margin levels.",
  chart,
  historicalData = [
    { value: "130", month: "Good" },
    { value: "251", month: "Normal" },
    { value: "235", month: "Bad" },
  ],
  height = "12rem"
}) {
  // Default chart data if none provided
  const defaultChart = {
    labels: ["Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock", "Mock"],
    datasets: [
      {
        label: "Order Delivered",
        color: "info",
        data: [25, 66, 41, 89, 63, 25, 44, 12, 36, 9, 54, 44, 12, 36, 9, 54, 25, 66, 41, 89, 63, 25, 44, 12, 36, 9, 25, 44, 12, 36, 9, 54],
      },
    ],
  };

  const chartToUse = chart || defaultChart;
  
  const chartDatasets = chartToUse.datasets
    ? chartToUse.datasets.map((dataset) => ({
        ...dataset,
        weight: 5,
        borderWidth: 0,
        borderRadius: 0,
        backgroundColor: colors[dataset.color]
          ? colors[dataset.color || "info"].main
          : colors.info.main,
        fill: false,
        maxBarThickness: 6,
      }))
    : [];

  const { data, options } = configs(chartToUse.labels || [], chartDatasets);

  return (
    <Card>
      {/* Main KPI Display */}
      <SoftBox p={2} pb={0}>
        <SoftBox mb={0}>
          <SoftTypography variant="h3" fontWeight="bold" color="text" mb={0.5}>
            {value}
          </SoftTypography>
          <SoftTypography variant="button" fontWeight="regular" color="info" sx={{ opacity: 0.8 }} mb={1}>
            {label}
          </SoftTypography>
          <Grid container direction="column" spacing={0} sx={{ py: 2 }}>
            <Grid item sx={{ mt: -1, lineHeight: 1.1 }}>
              <SoftTypography variant="caption" color="text" fontWeight="regular" sx={{ opacity: 0.7 }}>
                {description}
              </SoftTypography>
            </Grid>
          </Grid>
        </SoftBox>
      </SoftBox>

      {/* Historical Data Points */}
      <SoftBox 
        mx={0}
      >
        <Grid container spacing={2} justifyContent="space-around" sx={{ py: 2 }}>
          {historicalData.map((item, index) => (
            <Grid item key={index}>
              <SoftBox display="flex" flexDirection="column" alignItems="center">
                <SoftTypography variant="body1" fontWeight="bold" color="light" mb={0.5}>
                  {item.value}
                </SoftTypography>
                <SoftTypography variant="body2" color="light" fontWeight="regular" sx={{ opacity: 0.6 }}>
                  {item.month}
                </SoftTypography>
              </SoftBox>
            </Grid>
          ))}
        </Grid>
      </SoftBox>

      {/* Bar Chart */}
      <SoftBox mb={0} sx={{ height, minHeight: height, mx: 0 }}>
        {useMemo(
          () => (
            <SoftBox sx={{ height: "100%", width: "100%", position: "relative" }}>
              {data && data.datasets && data.datasets.length > 0 ? (
                <Bar data={data} options={options} />
              ) : null}
            </SoftBox>
          ),
          [data, options, height]
        )}
      </SoftBox>
    </Card>
  );
}

// Typechecking props for the PercentBar
PercentBar.propTypes = {
  value: PropTypes.string,
  label: PropTypes.string,
  description: PropTypes.string,
  chart: PropTypes.shape({
    labels: PropTypes.arrayOf(PropTypes.string),
    datasets: PropTypes.arrayOf(
      PropTypes.shape({
        label: PropTypes.string,
        color: PropTypes.string,
        data: PropTypes.arrayOf(PropTypes.number),
      })
    ),
  }),
  historicalData: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string,
      month: PropTypes.string,
    })
  ),
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

export default PercentBar;

