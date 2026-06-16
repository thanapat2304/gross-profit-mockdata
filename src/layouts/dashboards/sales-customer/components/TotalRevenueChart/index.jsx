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

import { useMemo, useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import Card from "@mui/material/Card";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftBadgeDot from "components/SoftBadgeDot";
import configs from "layouts/dashboards/sales-customer/components/TotalRevenueChart/configs";
import colors from "assets/theme/base/colors";
import { fetchTotalRevenue } from "mock/api";
import PropTypes from "prop-types";

function hexToRgba(hex, alpha = 1) {
  const h = hex.replace('#','');
  const bigint = parseInt(h.length === 3 ? h.split('').map(c=>c+c).join('') : h, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function TotalRevenueChart({ title = "", description = "", height = "19.125rem", smooth = true }) {
  const [tabsOrientation, setTabsOrientation] = useState("horizontal");
  const [tabValue, setTabValue] = useState(0); // 0: Sales, 1: Profit, 2: Margin %
  const [chartData, setChartData] = useState({ labels: [], datasets: [] });
  const [rawRows, setRawRows] = useState([]); // cache rows fetched once
  const nowYear = (new Date()).getFullYear();
  const badgeYears = [
    { year: nowYear, color: "warning" },
    { year: nowYear - 1, color: "info" },
    { year: nowYear - 2, color: "softGreen" },
  ];
  const renderBadgeDots = (
    <SoftBox display="flex" gap={2} alignItems="center" ml={2}>
      {badgeYears.map(obj => (
        <SoftBadgeDot
          key={obj.year}
          color={obj.color}
          badgeContent={obj.year.toString()}
          variant="gradient"
          size="sm"
          font={{ color: "text", weight: "medium" }}
        />
      ))}
    </SoftBox>
  );

  useEffect(() => {
    function handleTabsOrientation() {
      const isSmallScreen = window.innerWidth < 576;
      setTabsOrientation(isSmallScreen ? "vertical" : "horizontal");
    }
    window.addEventListener("resize", handleTabsOrientation);
    handleTabsOrientation();
    return () => window.removeEventListener("resize", handleTabsOrientation);
  }, []);

  useEffect(() => {
    // Fetch data from API once and cache
    async function loadDataOnce() {
      try {
        const json = await fetchTotalRevenue();
        const rows = Array.isArray(json.data) ? json.data : [];
        rows.sort((a, b) => a.mnt - b.mnt);
        setRawRows(rows);
      } catch (e) {
        setRawRows([]);
      }
    }
    loadDataOnce();
  }, []);

  // Derive chartData from cached rows + active tab
  useEffect(() => {
    if (!Array.isArray(rawRows) || rawRows.length === 0) {
      setChartData({ labels: [], datasets: [] });
      return;
    }
    const monthLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const labels = rawRows.map(r => monthLabels[(r.mnt || 1) - 1]);

    const systemMonth = (new Date()).getMonth() + 1;
    const cropFuture = (arr) => arr.map((v, i) => (i + 1) > systemMonth ? null : (v === null || v === 0 ? null : v));
    const clean = (arr) => arr.map(v => (v === null || v === 0) ? null : v);

    const salesDatasets = [
      {
        label: `Sales : ${nowYear}`,
        color: "warning",
        data: cropFuture(rawRows.map(r => r.amt_now))
      },
      {
        label: `Sales : ${nowYear-1}`,
        color: "info",
        data: clean(rawRows.map(r => r.amt_one_year))
      },
      {
        label: `Sales : ${nowYear-2}`,
        color: "softGreen",
        data: clean(rawRows.map(r => r.amt_two_year))
      },
    ];

    const profitDatasets = [
      {
        label: `Profit : ${nowYear}`,
        color: "warning",
        data: cropFuture(rawRows.map(r => r.profit_now))
      },
      {
        label: `Profit : ${nowYear-1}`,
        color: "info",
        data: clean(rawRows.map(r => r.profit_one_year))
      },
      {
        label: `Profit : ${nowYear-2}`,
        color: "softGreen",
        data: clean(rawRows.map(r => r.profit_two_year))
      },
    ];

    const marginDatasets = [
      {
        label: `Margin % : ${nowYear}`,
        color: "warning",
        data: cropFuture(rawRows.map(r => r.margin_now ?? 0))
      },
      {
        label: `Margin % : ${nowYear-1}`,
        color: "info",
        data: clean(rawRows.map(r => r.margin_one_year ?? 0))
      },
      {
        label: `Margin % : ${nowYear-2}`,
        color: "softGreen",
        data: clean(rawRows.map(r => r.margin_two_year ?? 0))
      },
    ];

    const datasets =
      tabValue === 0 ? salesDatasets : tabValue === 1 ? profitDatasets : marginDatasets;
    setChartData({ labels, datasets });
  }, [rawRows, tabValue]);

  const handleSetTabValue = (event, newValue) => setTabValue(newValue);

  const chartDatasets = chartData.datasets.map(dataset => ({
    ...dataset,
    tension: smooth ? 0.4 : 0,
    borderWidth: 3,
    pointRadius: 2,
    pointBackgroundColor: colors[dataset.color]
      ? colors[dataset.color || "dark"].main
      : colors.dark.main,
    borderColor: colors[dataset.color]
      ? colors[dataset.color || "dark"].main
      : colors.dark.main,
    fill: true,
    backgroundColor: (ctx) => {
      const colorHex = colors[dataset.color] ? colors[dataset.color].main : colors.dark.main;
      const { chart } = ctx;
      const { ctx: c, chartArea } = chart || {};
      if (!c || !chartArea) return hexToRgba(colorHex, 0.15);
      const gradient = c.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
      gradient.addColorStop(0, hexToRgba(colorHex, 0.35));
      gradient.addColorStop(1, hexToRgba(colorHex, 0));
      return gradient;
    },
    maxBarThickness: 6,
  }));
  const { data, options } = configs(chartData.labels || [], chartDatasets, tabValue);

  const renderChart = (
    <SoftBox p={2}>
      {title ? (
        <SoftBox>
          <SoftBox mb={1} display="flex" justifyContent="space-between" alignItems="center">
            <SoftTypography variant="h6" color="light">{title}</SoftTypography>
            <SoftBox width="320px">
              <AppBar position="static">
                <Tabs
                  orientation={tabsOrientation}
                  value={tabValue}
                  onChange={handleSetTabValue}
                >
                  <Tab label="Sales" />
                  <Tab label="Profit" />
                  <Tab label="Margin %" />
                </Tabs>
              </AppBar>
            </SoftBox>
          </SoftBox>
        </SoftBox>
      ) : null}
      {useMemo(
        () => (
          <SoftBox height={height}>
            {renderBadgeDots}
            <Line data={data} options={options} />
          </SoftBox>
        ),
        [data, options, height]
      )}
    </SoftBox>
  );

  return title || description ? <Card>{renderChart}</Card> : renderChart;
}

TotalRevenueChart.propTypes = {
  title: PropTypes.string,
  description: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.node,
  ]),
  height: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
  ]),
  smooth: PropTypes.bool,
};

export default TotalRevenueChart;
