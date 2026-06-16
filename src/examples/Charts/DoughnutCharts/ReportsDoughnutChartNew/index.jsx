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
import { Doughnut } from "react-chartjs-2";

// @mui material components
import Card from "@mui/material/Card";
import Tooltip from "@mui/material/Tooltip";
import Grid from "@mui/material/Grid";
import Icon from "@mui/material/Icon";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";

// Soft UI Dashboard PRO React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftButton from "components/SoftButton";

// Soft UI Dashboard PRO React example components
import ReportsDoughnutChartItem from "examples/Charts/DoughnutCharts/ReportsDoughnutChart/ReportsDoughnutChartItem";
import BarReportsChartItem from "examples/Charts/BarCharts/ReportsBarChart/ReportsBarChartItem";

// ReportsDoughnutChart configurations
import configs from "examples/Charts/DoughnutCharts/ReportsDoughnutChart/configs";

function ReportsDoughnutChartNew({ color = "info", title, count, chart, items = [], tooltip = "", description = "" }) {
  const { data, options } = configs(chart.labels || [], chart.datasets || {});

  const renderDetail = items.map(({ icon, label, progress }) => (
    <Grid item xs={6} sm={3} key={label}>
      <BarReportsChartItem
        color={color}
        icon={{ color: icon.color, component: icon.component }}
        label={label}
        progress={{ content: progress.content, percentage: progress.percentage }}
      />
    </Grid>
  ));

  const renderItems =
    chart.labels && chart.datasets
      ? chart.labels.map((label, key) => (
        <ReportsDoughnutChartItem
          color={chart.datasets.backgroundColors ? chart.datasets.backgroundColors[key] : "dark"}
          title={label}
          key={label}
          percentage={`${chart.datasets.data ? chart.datasets.data[key] : 0}%`}
          hasBorder={key !== chart.labels.length - 1}
        />
      ))
      : null;

  return (
    <Card>
      <SoftBox padding="1rem">
        <SoftBox display="flex" justifyContent="space-between" alignItems="center" pt={1} px={1}>
          <SoftTypography variant="h6">{title}</SoftTypography>
          <SoftBox display="flex" alignItems="center" justifyContent="flex-end" gap={1}>
            <SoftBox width="250px">
              <AppBar position="static">
                <Tabs>
                  <Tab label="Day" />
                  <Tab label="Month" />
                  <Tab label="Year" />
                </Tabs>
              </AppBar>
            </SoftBox>
            <Tooltip title={tooltip} placement="bottom" arrow>
              <SoftButton variant="outlined" color="secondary" size="small" circular iconOnly>
                <Icon>priority_high</Icon>
              </SoftButton>
            </Tooltip>
          </SoftBox>
        </SoftBox>
        <SoftBox p={2}>
          {useMemo(
            () => (
              <Grid container spacing={2}>
                <Grid item xs={12} sm={5}>
                  <SoftBox height="100%" textAlign="center" position="relative">
                    <SoftBox height={{ xs: "65%", sm: "100%" }} mt={{ xs: 6, sm: 0 }}>
                      <Doughnut data={data} options={options} />
                    </SoftBox>
                    <SoftBox
                      mt={{ xs: 0, sm: -15.25 }}
                      position="relative"
                      top={{ xs: "-8.25rem", sm: 0 }}
                    >
                      <SoftTypography variant="h4" fontWeight="medium">
                        {count.number}
                      </SoftTypography>
                      <SoftTypography
                        variant="button"
                        color="text"
                        textTransform="uppercase"
                        fontWeight="medium"
                      >
                        {count.text}
                      </SoftTypography>
                    </SoftBox>
                  </SoftBox>
                </Grid>
                <Grid item xs={12} sm={7}>
                  {renderItems}
                </Grid>
              </Grid>
            ),
            [chart]
          )}
        </SoftBox>
        <SoftBox px={1}>
          <SoftBox mb={2}>
            <SoftTypography variant="h6" fontWeight="medium" textTransform="capitalize">
              {title}
            </SoftTypography>
            <SoftTypography component="div" variant="button" color="text" fontWeight="regular">
              {description}
            </SoftTypography>
          </SoftBox>
          <SoftBox py={1} px={0.5}>
            <Grid container spacing={2}>
              {renderDetail}
            </Grid>
          </SoftBox>
        </SoftBox>
      </SoftBox>
    </Card>
  );
}

// Typechecking props for the ReportsDoughnutChartNew
ReportsDoughnutChartNew.propTypes = {
  color: PropTypes.oneOf(["primary", "secondary", "info", "success", "warning", "error", "dark"]),
  title: PropTypes.string.isRequired,
  count: PropTypes.shape({
    number: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    text: PropTypes.string.isRequired,
  }).isRequired,
  chart: PropTypes.shape({
    labels: PropTypes.arrayOf(PropTypes.string).isRequired,
    datasets: PropTypes.objectOf(
      PropTypes.oneOfType([PropTypes.object, PropTypes.array, PropTypes.string])
    ).isRequired,
  }).isRequired,
  tooltip: PropTypes.string,
  items: PropTypes.arrayOf(PropTypes.object),
  description: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
};

export default ReportsDoughnutChartNew;
