/**
=========================================================
* Customer Type Chart Component
=========================================================
*/

import { useMemo, useRef, useEffect, useState } from "react";

// prop-types is a library for typechecking of props
import PropTypes from "prop-types";

// react-chartjs-2 components
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

// @mui material components
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";

// Soft UI Dashboard PRO React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";

// CustomerTypeChart configurations
import configs from "layouts/dashboards/sales-customer/components/CustomerTypeChart/configs";
import { fetchCustType } from "mock/api";

// Register Chart.js components (only register once globally)
ChartJS.register(ArcElement, Tooltip, Legend);

function CustomerTypeChart({ 
  title = "Sales by Customer Type",
  height = "400px",
  useMockData = true,
  data = null,
}) {
  const [tabsOrientation, setTabsOrientation] = useState("horizontal");
  const [tabValue, setTabValue] = useState(0); // 0: Sales, 1: Profit
  const [custTypeData, setCustTypeData] = useState([]);

  useEffect(() => {
    function handleTabsOrientation() {
      const isSmallScreen = window.innerWidth < 576;
      setTabsOrientation(isSmallScreen ? "vertical" : "horizontal");
    }
    window.addEventListener("resize", handleTabsOrientation);
    handleTabsOrientation();
    return () => window.removeEventListener("resize", handleTabsOrientation);
  }, []);

  // Load customer type data from mock
  useEffect(() => {
    if (data) return;

    async function loadCustTypeData() {
      try {
        const json = await fetchCustType();
        setCustTypeData(Array.isArray(json.data) ? json.data : []);
      } catch (e) {
        console.error("Failed to load customer type data:", e);
        setCustTypeData([]);
      }
    }
    loadCustTypeData();
  }, [data]);

  const handleSetTabValue = (event, newValue) => setTabValue(newValue);

  // Prepare chart data based on tabValue and data source
  const chartData = useMemo(() => {
    if (data && Array.isArray(data)) {
      // Ensure data has amts and profit
      return data.map((item) => ({
        type: item.type || "",
        amount: tabValue === 0 ? Number(item.amts || item.amount) || 0 : Number(item.profit || item.amount * 0.2) || 0,
        amts: Number(item.amts || item.amount) || 0,
        profit: Number(item.profit || (item.amts || item.amount) * 0.2) || 0,
      }));
    }
    // Use API data, map to { type, amount } format
    return custTypeData.map((item) => ({
      type: item.cust_type || "",
      amount: tabValue === 0 ? Number(item.amts) || 0 : Number(item.profit) || 0,
      amts: Number(item.amts) || 0,
      profit: Number(item.profit) || 0,
    }));
  }, [data, custTypeData, tabValue]);

  // Prepare chart labels and values
  const labels = chartData.map((item) => item.type || "");
  const values = chartData.map((item) => item.amount || 0);

  const chartRef = useRef(null);
  
  // Generate chart configuration
  const { data: chartConfigData, options: baseOptions } = useMemo(
    () => configs(
      labels,
      {
        label: tabValue === 0 ? "Sales by Customer Type" : "Profit by Customer Type",
        data: values,
      },
      0
    ),
    [labels, values, tabValue]
  );

  // Calculate total for percentage
  const total = chartData.reduce((sum, item) => sum + (item.amount || 0), 0);
  const maxValue = Math.max(...values, 1);

  // Custom plugin for outer labels with leader lines (เฉพาะ component นี้เท่านั้น)
  const outLabelsPlugin = useMemo(() => ({
    id: 'customerTypeOutLabels',
    afterDraw: (chart) => {
      const ctx = chart.ctx;
      const chartArea = chart.chartArea;
      const centerX = chartArea.left + (chartArea.right - chartArea.left) / 2;
      const centerY = chartArea.top + (chartArea.bottom - chartArea.top) / 2;
      const radius = Math.min(
        (chartArea.right - chartArea.left) / 2,
        (chartArea.bottom - chartArea.top) / 2
      );
      const outerRadius = radius * 0.85;
      const labelRadius = radius * 1.15;
      
      const meta = chart.getDatasetMeta(0);
      const data = chart.data;
      
      if (!meta || !data || !data.datasets || !data.datasets[0]) return;
      
      ctx.save();
      ctx.font = '11px Roboto, Arial, sans-serif';
      ctx.textBaseline = 'middle';
      
      meta.data.forEach((arc, i) => {
        if (!arc) return;
        
        try {
          const startAngle = arc.startAngle || 0;
          const endAngle = arc.endAngle || 0;
          const midAngle = (startAngle + endAngle) / 2;
          
          // Draw line from chart to label
          const lineStartX = centerX + Math.cos(midAngle) * outerRadius;
          const lineStartY = centerY + Math.sin(midAngle) * outerRadius;
          const lineEndX = centerX + Math.cos(midAngle) * (labelRadius - 10);
          const lineEndY = centerY + Math.sin(midAngle) * (labelRadius - 10);
          
          // Draw leader line
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(lineStartX, lineStartY);
          ctx.lineTo(lineEndX, lineEndY);
          ctx.stroke();
          
          // Draw color dot
          ctx.fillStyle = data.datasets[0].backgroundColor[i] || '#ffffff';
          ctx.beginPath();
          ctx.arc(lineEndX, lineEndY, 4, 0, Math.PI * 2);
          ctx.fill();
          
          // Draw label text
          const textX = lineEndX + (Math.cos(midAngle) > 0 ? 8 : -8);
          const textY = lineEndY;
          
          ctx.textAlign = Math.cos(midAngle) > 0 ? 'left' : 'right';
          ctx.fillStyle = '#ffffff';
          ctx.fillText(data.labels[i] || '', textX, textY);
        } catch (e) {
          console.error('Error drawing label:', e);
        }
      });
      
      ctx.restore();
    },
  }), []);

  // MiniBar component for displaying customer type data
  const MiniBar = ({ label, value, max, color, amts, profit, isProfitTab }) => {
    // Calculate percentage: margin % for Profit tab, ratio % for Sales tab
    let percentage = 0;
    if (isProfitTab && amts && amts > 0) {
      // Margin % = (profit / amts) * 100
      percentage = ((profit || 0) / amts * 100).toFixed(2);
    } else {
      // Ratio % = (value / total) * 100
      percentage = total > 0 ? ((value / total) * 100).toFixed(2) : 0;
    }
    
    return (
      <SoftBox mb={1.2}>
        <SoftBox display="flex" justifyContent="space-between" mb={0.25}>
          <SoftBox display="flex" alignItems="center">
            <SoftBox
              width="12px"
              height="12px"
              borderRadius="50%"
              bgColor={color}
              mr={1}
            />
            <SoftBox display="flex" flexDirection="column">
              <SoftTypography variant="caption" color="text">{label}</SoftTypography>
              <SoftTypography variant="caption" color="text" sx={{ opacity: 0.7 }}>
                {percentage}%
              </SoftTypography>
            </SoftBox>
          </SoftBox>
          <SoftTypography variant="caption" color="text">{value.toLocaleString()}</SoftTypography>
        </SoftBox>
      </SoftBox>
    );
  };

  MiniBar.propTypes = {
    label: PropTypes.string.isRequired,
    value: PropTypes.number,
    max: PropTypes.number,
    color: PropTypes.string,
    amts: PropTypes.number,
    profit: PropTypes.number,
    isProfitTab: PropTypes.bool,
  };

  return (
    <Card>
      <SoftBox p={2}>
        <SoftBox mb={1} display="flex" justifyContent="space-between" alignItems="center">
          <SoftTypography variant="h6" color="light">{title}</SoftTypography>
          <SoftBox width="160px">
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
        
        <Grid container spacing={2}>
          <Grid item xs={12} md={7} lg={7}>
            <SoftBox height={height} display="flex" alignItems="center" justifyContent="center" sx={{ background: "linear-gradient(180deg, rgba(0,172,193,0.06), rgba(0,172,193,0.02))", borderRadius: "6px" }}>
              <SoftBox sx={{ width: "100%", height: "100%", display: "grid", placeItems: "center" }}>
                <Doughnut 
                  ref={chartRef}
                  data={chartConfigData} 
                  options={baseOptions}
                  plugins={[outLabelsPlugin]}
                />
              </SoftBox>
            </SoftBox>
          </Grid>
          
          <Grid item xs={12} md={5} lg={5}>
            <SoftBox height={height} display="flex" flexDirection="column" sx={{ overflow: 'hidden' }}>
              <SoftBox display="flex" justifyContent="space-between" mb={1} flexShrink={0}>
                <SoftTypography variant="button" color="text">Customer Type</SoftTypography>
                <SoftTypography variant="button" color="text">{tabValue === 0 ? "Sales" : "Profit"}</SoftTypography>
              </SoftBox>
              <SoftBox 
                flexGrow={1}
                flexShrink={1}
                minHeight={0}
                pr={1}
                mb={0}
                sx={{
                  overflowY: 'auto',
                  overflowX: 'hidden',
                  maxHeight: '400px',
                  '&::-webkit-scrollbar': {
                    width: '6px',
                  },
                  '&::-webkit-scrollbar-track': {
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '3px',
                  },
                  '&::-webkit-scrollbar-thumb': {
                    background: 'rgba(255, 255, 255, 0.3)',
                    borderRadius: '3px',
                    '&:hover': {
                      background: 'rgba(255, 255, 255, 0.5)',
                    },
                  },
                }}
              >
                {chartData
                  .map((item, index) => ({
                    ...item,
                    color: chartConfigData.datasets[0].backgroundColor[index],
                  }))
                  .sort((a, b) => (b.amount || 0) - (a.amount || 0))
                  .map((item, idx) => (
                    <MiniBar 
                      key={item.type || idx} 
                      label={item.type} 
                      value={Number(item.amount) || 0} 
                      max={maxValue} 
                      color={item.color || "info"}
                      amts={Number(item.amts) || 0}
                      profit={Number(item.profit) || 0}
                      isProfitTab={tabValue === 1}
                    />
                  ))}
              </SoftBox>
            </SoftBox>
          </Grid>
        </Grid>
      </SoftBox>
    </Card>
  );
}

// Typechecking props for the CustomerTypeChart
CustomerTypeChart.propTypes = {
  title: PropTypes.string,
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  useMockData: PropTypes.bool,
  data: PropTypes.arrayOf(
    PropTypes.shape({
      type: PropTypes.string.isRequired,
      amount: PropTypes.number.isRequired,
    })
  ),
};

export default CustomerTypeChart;
