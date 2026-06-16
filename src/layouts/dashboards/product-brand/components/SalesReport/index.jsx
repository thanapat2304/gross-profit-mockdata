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
import { Line } from "react-chartjs-2";

// @mui material components
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";

// Soft UI Dashboard PRO React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";

// SalesReport configurations
import configs from "./configs";

// Soft UI Dashboard PRO React base styles
import colors from "assets/theme/base/colors";

function SalesReport({ 
  title = "Monthly Orders Overview",
  totalSales = "$21,356.46",
  average = "$1935.6",
  chart,
  height = "19.125rem"
}) {
  // Default chart data if none provided
  const defaultChart = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    datasets: [
      {
        label: "Total Order",
        chartType: "bar",
        color: "info",
        data: [23, 12, 21, 27, 13, 22, 37, 20, 44, 21, 30, 40],
      },
      {
        label: "Average",
        chartType: "default-line",
        color: "warning",
        data: [28, 25, 35, 30, 45, 35, 62, 48, 58, 37, 42, 50],
      },
    ],
  };

  const chartToUse = chart || defaultChart;
  
  const chartDatasets = chartToUse.datasets
    ? chartToUse.datasets.map((dataset) => {
        let finalConfigs;

        // Determine color based on label
        let datasetColor = colors[dataset.color]
          ? colors[dataset.color].main
          : colors.info.main;

        const defaultLine = {
          ...dataset,
          type: "line",
          tension: 0.4,
          borderWidth: 3,
          pointRadius: 2,
          pointBackgroundColor: datasetColor,
          borderColor: datasetColor,
          maxBarThickness: 6,
        };

        const bar = {
          ...dataset,
          type: "bar",
          weight: 5,
          borderWidth: 0,
          borderRadius: 0,
          backgroundColor: datasetColor,
          fill: false,
          maxBarThickness: 35,
        };

        if (dataset.chartType === "default-line") {
          finalConfigs = defaultLine;
        } else {
          finalConfigs = bar;
        }

        return { ...finalConfigs };
      })
    : [];

  const { data, options } = configs(chartToUse.labels || [], chartDatasets);

  return (
    <Card>
      <SoftBox p={3}>
        {/* Title */}
        {title && (
          <SoftBox mb={3}>
            <SoftTypography variant="h6" fontWeight="medium" color="text">
              {title}
            </SoftTypography>
          </SoftBox>
        )}

        {/* KPIs */}
        <SoftBox mb={3}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <SoftBox>
                <SoftTypography variant="caption" color="text" fontWeight="regular" sx={{ opacity: 0.7 }} mb={0.5}>
                  Total Oder
                </SoftTypography>
                <SoftTypography variant="h5" fontWeight="bold" color="text">
                  {totalSales}
                </SoftTypography>
              </SoftBox>
            </Grid>
            <Grid item xs={12} sm={6}>
              <SoftBox>
                <SoftTypography variant="caption" color="text" fontWeight="regular" sx={{ opacity: 0.7 }} mb={0.5}>
                  Average
                </SoftTypography>
                <SoftTypography variant="h5" fontWeight="bold" color="text">
                  {average}
                </SoftTypography>
              </SoftBox>
            </Grid>
          </Grid>
        </SoftBox>

        {/* Mixed Chart */}
        <SoftBox height={height} sx={{ minHeight: height }}>
          {useMemo(
            () => (
              <Line data={data} options={options} />
            ),
            [data, options, height]
          )}
        </SoftBox>
      </SoftBox>
    </Card>
  );
}

// Typechecking props for the SalesReport
SalesReport.propTypes = {
  title: PropTypes.string,
  totalSales: PropTypes.string,
  average: PropTypes.string,
  chart: PropTypes.shape({
    labels: PropTypes.arrayOf(PropTypes.string),
    datasets: PropTypes.arrayOf(
      PropTypes.shape({
        label: PropTypes.string,
        chartType: PropTypes.string,
        color: PropTypes.string,
        data: PropTypes.arrayOf(PropTypes.number),
      })
    ),
  }),
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

export default SalesReport;

