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

import { useRef, useEffect, useState, useMemo } from "react";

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

// Soft UI Dashboard PRO React helper functions
import gradientChartLine from "assets/theme/functions/gradientChartLine";

// PercentLine configurations
import configs from "./configs";

// Soft UI Dashboard PRO React base styles
import colors from "assets/theme/base/colors";

function PercentLine({ 
  value = "53.94%", 
  label = "Yearly Margin Overview", 
  description = "Displays the annual gross margin percentage for each year.",
  chart,
  historicalData = [
    { value: "35%", year: "2024" },
    { value: "31%", year: "2023" },
    { value: "24%", year: "2022" },
  ],
  height = "12rem"
}) {
  const chartRef = useRef(null);
  const [chartData, setChartData] = useState({});
  const { data, options } = chartData;

  // Default chart data if none provided
  const defaultChart = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    datasets: [
      {
        label: "Conversion Rate",
        color: "info",
        data: [10, 13, 12, 15, 18, 19, 16, 18, 15, 15, 18, 15],
      },
    ],
  };

  useEffect(() => {
    const chartToUse = chart || defaultChart;
    
    if (!chartToUse || !chartToUse.datasets) {
      setChartData({ data: { labels: [], datasets: [] }, options: {} });
      return;
    }

    // Wait for the chart to render before creating gradient
    const updateChartData = () => {
      const canvas = chartRef.current?.querySelector?.('canvas') || chartRef.current?.children?.[0];
      
      const chartDatasets = chartToUse.datasets.map((dataset) => {
        const colorHex = colors[dataset.color] 
          ? colors[dataset.color || "info"].main 
          : colors.info.main;

        const baseConfig = {
          ...dataset,
          tension: 0.4,
          pointRadius: 0,
          borderWidth: 2,
          borderColor: colorHex,
          fill: true,
          maxBarThickness: 6,
        };

        // Only create gradient if canvas is ready
        if (canvas && typeof canvas.getContext === 'function') {
          baseConfig.backgroundColor = gradientChartLine(
            canvas,
            colorHex
          );
        } else {
          // Fallback to solid color with opacity
          baseConfig.backgroundColor = `${colorHex}40`;
        }

        return baseConfig;
      });

      setChartData(configs(chartToUse.labels || [], chartDatasets));
    };

    // Initial setup
    updateChartData();

    // Update again after a short delay to ensure canvas is rendered
    const timer = setTimeout(() => {
      updateChartData();
    }, 150);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chart]);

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

      {/* Chart */}
      <SoftBox mb={0} sx={{ height, minHeight: height, mx: 0 }}>
        {useMemo(
          () => (
            <SoftBox ref={chartRef} sx={{ height: "100%", width: "100%", position: "relative" }}>
              {data && data.datasets && data.datasets.length > 0 ? (
                <Line data={data} options={options} />
              ) : null}
            </SoftBox>
          ),
          [chartData, height]
        )}
      </SoftBox>

      {/* Historical Data Points */}
      <SoftBox 
        sx={{ backgroundColor: "#2092ec" }}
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
                  {item.year}
                </SoftTypography>
              </SoftBox>
            </Grid>
          ))}
        </Grid>
      </SoftBox>
    </Card>
  );
}

// Typechecking props for the PercentLine
PercentLine.propTypes = {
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
      year: PropTypes.string,
    })
  ),
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

export default PercentLine;

