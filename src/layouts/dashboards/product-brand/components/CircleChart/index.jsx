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
import { Pie } from "react-chartjs-2";

// @mui material components
import Card from "@mui/material/Card";

// Soft UI Dashboard PRO React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";

// CircleChart configurations
import configs from "./configs";

function CircleChart({ 
  title = "Customer Satisfaction",
  description = "It takes continuous effort to maintain high customer satisfaction levels Internal and external.",
  chart,
  height = "19.125rem",
  width = "100%"
}) {
  // Default chart data if none provided
  const defaultChart = {
    labels: ["extremely Satisfied", "Satisfied", "Poor", "Very Poor"],
    datasets: {
      label: "Customer Satisfaction",
      // Using blue shades: darkest to lightest
      backgroundColors: ["#1565c0", "#1976d2", "#42a5f5", "#90caf9"],
      data: [35.5, 26.9, 21.5, 16.1],
    },
  };

  const chartToUse = chart || defaultChart;
  const { data, options } = configs(chartToUse.labels || [], chartToUse.datasets || {});

  return (
    <Card>
      <SoftBox p={3}>
        {/* Title */}
        {title && (
          <SoftBox mb={1}>
            <SoftTypography variant="h6" fontWeight="medium" color="text">
              {title}
            </SoftTypography>
          </SoftBox>
        )}

        {/* Description */}
        {description && (
          <SoftBox mb={3}>
            <SoftTypography variant="button" fontWeight="regular" color="text" sx={{ opacity: 0.7 }}>
              {description}
            </SoftTypography>
          </SoftBox>
        )}

        {/* Pie Chart */}
        <SoftBox height={height} width={width} sx={{ minHeight: height, minWidth: width }}>
          {useMemo(
            () => (
              <Pie data={data} options={options} />
            ),
            [data, options, height]
          )}
        </SoftBox>
      </SoftBox>
    </Card>
  );
}

// Typechecking props for the CircleChart
CircleChart.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  chart: PropTypes.shape({
    labels: PropTypes.arrayOf(PropTypes.string),
    datasets: PropTypes.shape({
      label: PropTypes.string,
      backgroundColors: PropTypes.arrayOf(PropTypes.string),
      data: PropTypes.arrayOf(PropTypes.number),
    }),
  }),
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

export default CircleChart;

