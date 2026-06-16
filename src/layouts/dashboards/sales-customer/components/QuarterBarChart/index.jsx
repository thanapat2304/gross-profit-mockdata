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

import { useMemo, useEffect, useState, useRef } from "react";

// porp-types is a library for typechecking of props
import PropTypes from "prop-types";

// react-chartjs-2 components
import { Bar } from "react-chartjs-2";

// @mui material components
import Card from "@mui/material/Card";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";

// Soft UI Dashboard PRO React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import { fetchQuarter } from "mock/api";

// QuarterBarChart configurations
import configs from "layouts/dashboards/sales-customer/components/QuarterBarChart/configs";

// Soft UI Dashboard PRO React base styles
import colors from "assets/theme/base/colors";
import rgba from "assets/theme/functions/rgba";

function QuarterBarChart({ title = "Quarterly Sales & Profit", description = "", height = "19.525rem" }) {
  const [tabsOrientation, setTabsOrientation] = useState("horizontal");
  const [tabValue, setTabValue] = useState(0); // 0: Sales, 1: Profit
  const [quarterData, setQuarterData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const chartRef = useRef(null);

  useEffect(() => {
    function handleResize() {
      const isSmallScreen = window.innerWidth < 576;
      setTabsOrientation(isSmallScreen ? "vertical" : "horizontal");
      setIsMobile(isSmallScreen);
    }
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    async function loadData() {
      try {
        const json = await fetchQuarter();
        const data = Array.isArray(json?.data) ? json.data : [];
        setQuarterData(data);
      } catch (e) {
        console.error("Error loading quarter data:", e);
        setQuarterData([]);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleSetTabValue = (event, newValue) => setTabValue(newValue);

  // จัดเตรียมข้อมูลสำหรับกราฟ
  const chartData = useMemo(() => {
    if (!quarterData || quarterData.length === 0) {
      return {
        labels: ["Quarter 1", "Quarter 2", "Quarter 3", "Quarter 4"],
        datasets: [],
      };
    }

    // หาปีปัจจุบันและปีที่แล้ว
    const currentYear = new Date().getFullYear();
    const currentYearData = quarterData.find((d) => d.yr === currentYear);
    const lastYearData = quarterData.find((d) => d.yr === currentYear - 1);

    const labels = ["Quarter 1", "Quarter 2", "Quarter 3", "Quarter 4"];
    const datasets = [];

    // Dataset สำหรับปีปัจจุบัน (แสดงก่อน)
    if (currentYearData) {
      const currentYearValues = tabValue === 0
        ? [
            currentYearData.qone_amts || 0,
            currentYearData.qtwo_amts || 0,
            currentYearData.qthree_amts || 0,
            currentYearData.qfour_amts || 0,
          ]
        : [
            currentYearData.qone_profit || 0,
            currentYearData.qtwo_profit || 0,
            currentYearData.qthree_profit || 0,
            currentYearData.qfour_profit || 0,
          ];

      datasets.push({
        label: `${currentYearData.yr}`,
        data: currentYearValues,
        color: "info",
        legendColor: colors.info.main, // สีสำหรับ legend
        weight: 5,
        borderWidth: 0,
        borderRadius: { topLeft: 8, topRight: 8, bottomLeft: 0, bottomRight: 0 },
        backgroundColor: (ctx) => {
          const chart = ctx.chart;
          const { ctx: chartCtx, chartArea } = chart;
          if (!chartArea) return colors.info.main;
          const gradient = chartCtx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
          gradient.addColorStop(0, rgba(colors.info.main, 0.6));
          gradient.addColorStop(0.5, colors.info.main);
          gradient.addColorStop(1, rgba(colors.info.main, 0.9));
          return gradient;
        },
        fill: false,
        maxBarThickness: isMobile ? 20 : 40,
        barThickness: isMobile ? 20 : 40,
        shadowOffsetX: 0,
        shadowOffsetY: 4,
        shadowBlur: 8,
        shadowColor: rgba(colors.info.main, 0.3),
      });
    }

    // Dataset สำหรับปีที่แล้ว (แสดงหลัง)
    if (lastYearData) {
      const lastYearValues = tabValue === 0
        ? [
            lastYearData.qone_amts || 0,
            lastYearData.qtwo_amts || 0,
            lastYearData.qthree_amts || 0,
            lastYearData.qfour_amts || 0,
          ]
        : [
            lastYearData.qone_profit || 0,
            lastYearData.qtwo_profit || 0,
            lastYearData.qthree_profit || 0,
            lastYearData.qfour_profit || 0,
          ];

      datasets.push({
        label: `${lastYearData.yr}`,
        data: lastYearValues,
        color: "secondary",
        legendColor: colors.secondary.main, // สีสำหรับ legend
        weight: 5,
        borderWidth: 0,
        borderRadius: { topLeft: 8, topRight: 8, bottomLeft: 0, bottomRight: 0 },
        backgroundColor: (ctx) => {
          const chart = ctx.chart;
          const { ctx: chartCtx, chartArea } = chart;
          if (!chartArea) return colors.secondary.main;
          const gradient = chartCtx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
          gradient.addColorStop(0, rgba(colors.secondary.main, 0.6));
          gradient.addColorStop(0.5, colors.secondary.main);
          gradient.addColorStop(1, rgba(colors.secondary.main, 0.9));
          return gradient;
        },
        fill: false,
        maxBarThickness: isMobile ? 20 : 40,
        barThickness: isMobile ? 20 : 40,
        shadowOffsetX: 0,
        shadowOffsetY: 4,
        shadowBlur: 8,
        shadowColor: rgba(colors.secondary.main, 0.3),
      });
    }

    return {
      labels,
      datasets,
    };
  }, [quarterData, tabValue]);

  const { data, options } = useMemo(
    () => configs(chartData.labels || [], chartData.datasets || [], isMobile),
    [chartData, isMobile]
  );

  const chartContent = useMemo(
    () => (
      <SoftBox 
        ref={chartRef}
        height={isMobile ? "300px" : height}
        sx={{
          position: "relative",
          background: "linear-gradient(180deg, rgba(0,172,193,0.03) 0%, rgba(0,0,0,0) 100%)",
          borderRadius: "12px",
          p: isMobile ? 0.5 : 1,
          pb: isMobile ? 0 : 0.5,
        }}
      >
        <Bar data={data} options={options} />
      </SoftBox>
    ),
    [data, options, height, isMobile]
  );

  const renderChart = (
    <SoftBox p={isMobile ? 1 : 2}>
      {title || description ? (
        <SoftBox px={description ? (isMobile ? 0.5 : 1) : 0} pt={description ? (isMobile ? 0.5 : 1) : 0}>
          {title && (
            <SoftBox mb={isMobile ? 0.5 : 1} display="flex" justifyContent="space-between" alignItems="center" flexDirection={isMobile ? "column" : "row"} gap={isMobile ? 1 : 0}>
              <SoftTypography variant={isMobile ? "button" : "h6"} color="light">{title}</SoftTypography>
              <SoftBox width={isMobile ? "100%" : "160px"}>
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
          )}
          {description && (
            <SoftBox mb={isMobile ? 1 : 2}>
              <SoftTypography component="div" variant="button" fontWeight="regular" color="text">
                {description}
              </SoftTypography>
            </SoftBox>
          )}
        </SoftBox>
      ) : null}
      {loading ? (
        <SoftBox height={height} display="flex" alignItems="center" justifyContent="center">
          <SoftTypography variant="body2" color="text" sx={{ opacity: 0.6 }}>
            Loading data...
          </SoftTypography>
        </SoftBox>
      ) : (
        chartContent
      )}
    </SoftBox>
  );

  return title || description ? <Card>{renderChart}</Card> : renderChart;
}


// Typechecking props for the QuarterBarChart
QuarterBarChart.propTypes = {
  title: PropTypes.string,
  description: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

export default QuarterBarChart;
