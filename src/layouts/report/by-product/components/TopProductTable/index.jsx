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

import { useEffect, useState } from "react";

// prop-types is a library for typechecking of props
import PropTypes from "prop-types";

// @mui material components
import Card from "@mui/material/Card";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { Doughnut } from "react-chartjs-2";

// Soft UI Dashboard PRO React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import { fetchTopProductReport } from "mock/api";

// Icon
import SentimentSatisfied from "examples/Icons/SentimentSatisfied";

// mini doughnut config
import miniDoughnutConfig from "layouts/report/by-product/components/TopProductTable/config";

function TopProductTable({ title, categories, height = 300, onCustomerSelect }) {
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
  
  const handleCustomerClick = (custno) => {
    if (onCustomerSelect) {
      onCustomerSelect(custno);
    }
  };

  const [rowsSales, setRowsSales] = useState([]);
  const [rowsProfit, setRowsProfit] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const json = await fetchTopProductReport();
        const salesData = Array.isArray(json?.sales) ? json.sales : [];
        const profitData = Array.isArray(json?.profit) ? json.profit : [];

        // Map sales data - TOP 100 products sorted by Sales (amts)
        const mappedSales = salesData.slice(0, 100).map((item) => {
          const amts = Number(item.amts) || 0;
          const profit = Number(item.profit) || 0; // profit is percentage
          const margin = Number(item.margin) || 0; // margin is percentage
          return {
            name: item.matno || "",
            description: item.matdesc || "",
            margin: margin, // for doughnut graph - margin percentage
            amtsText: amts.toLocaleString("th-TH", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
            profitText: profit.toLocaleString("th-TH", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
          };
        });

        // Map profit data - TOP 100 products sorted by Profit (profit percentage)
        const mappedProfit = profitData.slice(0, 100).map((item) => {
          const profit = Number(item.profit) || 0; // profit is percentage
          const amts = Number(item.amts) || 0;
          const margin = Number(item.margin) || 0; // margin is percentage
          return {
            name: item.matno || "",
            description: item.matdesc || "",
            margin: margin, // for doughnut graph - margin percentage
            amtsText: amts.toLocaleString("th-TH", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
            profitText: profit.toLocaleString("th-TH", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
          };
        });

        setRowsSales(mappedSales);
        setRowsProfit(mappedProfit);
      } catch (e) {
        console.error("Error loading top products:", e);
        setRowsSales(categories || []);
        setRowsProfit([]);
      }
    }
    load();
  }, [categories]);

  const activeRows = tabValue === 0 ? rowsSales : rowsProfit;

  const renderItems = activeRows.map(({ name, description, amtsText, profitText, margin }, key) => {
    const rank = key + 1; // Rank number starting from 1
    return (
    <SoftBox key={`${name}-${key}`}>
      <SoftBox
        component="li"
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        borderRadius="lg"
        py={1.5}
        pr={2}
        pl={1}
        onClick={() => handleCustomerClick(name)}
        sx={{
          borderBottom: key < activeRows.length - 1 ? "1px solid rgba(235, 235, 235, 0.18)" : "none",
          borderBottomLeftRadius: key < activeRows.length - 0 ? 0 : undefined,
          borderBottomRightRadius: key < activeRows.length - 0 ? 0 : undefined,
          borderTopLeftRadius: key < activeRows.length + 1 ? 0 : undefined,
          borderTopRightRadius: key < activeRows.length + 1 ? 0 : undefined,
          cursor: "pointer",
          "&:hover": {
            backgroundColor: "rgba(0,172,193,0.1)",
          }
        }}
      >
      <SoftBox display="flex" alignItems="center" flex={1} minWidth={0}>
        {/* Rank number */}
        <SoftBox 
          display="flex" 
          alignItems="center" 
          justifyContent="center"
          minWidth="2rem"
          mr={1.5}
        >
          <SoftTypography variant="button" color="text" fontWeight="bold">
            {rank}
          </SoftTypography>
        </SoftBox>
        {/* Mini doughnut percentage */}
        <SoftBox position="relative" width="4.5rem" height="4.5rem" mr={1}>
          {(() => {
            const marginValue = Number(margin || 0);
            const percent = Math.min(Math.max(marginValue, 0), 100); // Clamp between 0 and 100
            const { data, options } = miniDoughnutConfig(percent, tabValue === 0 ? "info" : "success");
            return (
              <>
                <SoftBox sx={{ position: "absolute", inset: 0 }}>
                  <Doughnut data={data} options={options} />
                </SoftBox>
                <SoftBox position="absolute" top="50%" left="50%" sx={{ transform: "translate(-50%, -50%)" }}>
                  <SoftTypography variant="caption" fontWeight="bold" color="text">
                    {marginValue.toFixed(2)}%
                  </SoftTypography>
                </SoftBox>
              </>
            );
          })()}
        </SoftBox>
        <SoftBox display="flex" flexDirection="column" flex={1} minWidth={0}>
          <SoftTypography variant="button" color="text" fontWeight="medium" gutterBottom noWrap sx={{ overflow: "hidden", textOverflow: "ellipsis", maxWidth: "100%" }}>
            {name}
          </SoftTypography>
          <SoftTypography variant="caption" color="text" noWrap sx={{ overflow: "hidden", textOverflow: "ellipsis", maxWidth: "100%" }}>
            {description}
          </SoftTypography>
        </SoftBox>
      </SoftBox>
      <SoftBox display="flex" justifyContent="space-between" alignItems="center" minWidth={0} sx={{ flex: "0 0 210px", gap: 1 }}>
        <SoftBox display="flex" justifyContent="center" minWidth={0} sx={{ flex: "0 0 100px" }}>
          <SoftTypography variant="caption" color="text" textAlign="center" sx={{ width: "100%" }}>
            ฿ {amtsText}
          </SoftTypography>
        </SoftBox>
        <SoftBox display="flex" justifyContent="center" minWidth={0} sx={{ flex: "0 0 100px" }}>
          <SoftTypography variant="caption" color="text" textAlign="center" sx={{ width: "100%" }}>
            ฿ {profitText}
          </SoftTypography>
        </SoftBox>
      </SoftBox>
      </SoftBox>
    </SoftBox>
    );
  });

  return (
    <Card>
      <SoftBox pt={1} px={2}>
        <SoftBox mb={1} display="flex" justifyContent="space-between" alignItems="center">
          <SoftTypography variant="h6" color="light">
            {title} <SoftBox component="span" sx={{ position: "relative", top: "5px", display: "inline-block" }}><SentimentSatisfied size="21px" color="warning" /></SoftBox>
          </SoftTypography>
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
      </SoftBox>
      <SoftBox p={2}>
        {/* Fixed column headers for AMTs, Profit (outside scroller) */}
        <SoftBox
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          borderRadius="lg"
          py={1}
          pr={2}
          pl={1}
          sx={{
            borderBottom: "none",
          }}
        >
          <SoftBox flex={1} minWidth={0} />
          <SoftBox display="flex" justifyContent="space-between" alignItems="center" minWidth={0} sx={{ flex: "0 0 210px", gap: 1 }}>
            <SoftBox display="flex" justifyContent="center" minWidth={0} sx={{ flex: "0 0 100px" }}>
              <SoftTypography variant="caption" color="text" textAlign="center" fontWeight="bold" sx={{ width: "100%" }}>
                Sales
              </SoftTypography>
            </SoftBox>
            <SoftBox display="flex" justifyContent="center" minWidth={0} sx={{ flex: "0 0 100px" }}>
              <SoftTypography variant="caption" color="text" textAlign="center" fontWeight="bold" sx={{ width: "100%" }}>
                Profit
              </SoftTypography>
            </SoftBox>
          </SoftBox>
        </SoftBox>
        <SoftBox sx={{ height, overflowY: "auto" }}>
          <SoftBox component="ul" display="flex" flexDirection="column" p={0} m={0}>
            {renderItems}
          </SoftBox>
        </SoftBox>
      </SoftBox>
    </Card>
  );
}

// Typechecking props for the TopProductTable
TopProductTable.propTypes = {
  title: PropTypes.string.isRequired,
  categories: PropTypes.arrayOf(PropTypes.object),
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onCustomerSelect: PropTypes.func,
};

export default TopProductTable;
