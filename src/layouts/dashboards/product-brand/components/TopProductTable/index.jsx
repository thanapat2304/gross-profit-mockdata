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
import Icon from "@mui/material/Icon";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { Doughnut } from "react-chartjs-2";

// Soft UI Dashboard PRO React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import { fetchTopProducts } from "mock/api";

// Icon
import ArrowDownward from "examples/Icons/ArrowDownward";
import ArrowUpward from "examples/Icons/ArrowUpward";
import EditorChoice from "examples/Icons/EditorChoice";

// mini doughnut config
import miniDoughnutConfig from "layouts/dashboards/product-brand/components/TopProductTable/config";

function TopTable({ title, categories, height = 300 }) {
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

  const [rowsSales, setRowsSales] = useState([]);
  const [rowsProfit, setRowsProfit] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const json = await fetchTopProducts();
        const salesData = Array.isArray(json?.sales) ? json.sales : [];
        const profitData = Array.isArray(json?.profit) ? json.profit : [];

        const mappedSales = salesData.slice(0, 10).map((item) => {
          const amt = Number(item.amts) || 0;
          return {
            name: item.matno,
            description: item.matdesc || "",
            amount: amt,
            sales: amt.toLocaleString("th-TH", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
            growth: `${(Number(item.compare_growth) || 0).toFixed(2)}%`,
            isGrowthPositive: (Number(item.compare_growth) || 0) >= 0,
          };
        });

        const mappedProfit = profitData.slice(0, 10).map((item) => {
          const amt = Number(item.amts) || 0; // in profit payload we overloaded Amts with profit value
          return {
            name: item.matno,
            description: item.matdesc || "",
            amount: amt,
            sales: amt.toLocaleString("th-TH", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
            growth: `${(Number(item.compare_growth) || 0).toFixed(2)}%`,
            isGrowthPositive: (Number(item.compare_growth) || 0) >= 0,
          };
        });

        setRowsSales(mappedSales);
        setRowsProfit(mappedProfit);
      } catch (e) {
        setRowsSales(categories || []);
        setRowsProfit([]);
      }
    }
    load();
  }, [categories]);

  const activeRows = tabValue === 0 ? rowsSales : rowsProfit;
  const totalAmount = activeRows.reduce((sum, r) => sum + (Number(r.amount) || 0), 0);

  const renderItems = activeRows.map(({ name, description, sales, growth, isGrowthPositive, amount }, key) => (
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
        sx={{
          borderBottom: key < activeRows.length - 1 ? "1px solid rgba(235, 235, 235, 0.18)" : "none",
          borderBottomLeftRadius: key < activeRows.length - 1 ? 0 : undefined,
          borderBottomRightRadius: key < activeRows.length - 1 ? 0 : undefined,
          "&:hover": {
            backgroundColor: "rgba(0,0,0,0.02)",
          }
        }}
      >
      <SoftBox display="flex" alignItems="center" flex={1} minWidth={0}>
        {/* Mini doughnut */}
        <SoftBox position="relative" width="3.5rem" height="3.5rem" mr={1}>
          {(() => {
            const percent = totalAmount > 0 ? Math.min((Number(amount || 0) / totalAmount) * 100, 100) : 0;
            const { data, options } = miniDoughnutConfig(percent, tabValue === 0 ? "info" : "success");
            return (
              <>
                <SoftBox sx={{ position: "absolute", inset: 0 }}>
                  <Doughnut data={data} options={options} />
                </SoftBox>
                <SoftBox position="absolute" top="50%" left="50%" sx={{ transform: "translate(-50%, -60%)" }}>
                  <SoftTypography variant="caption" fontWeight="bold" color="text">
                    {Math.round(percent)}%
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
      <SoftBox display="flex" justifyContent="center" minWidth={0} sx={{ flex: "0 0 100px" }}>
        <SoftTypography variant="caption" color="text" textAlign="center" sx={{ width: "100%" }}>
          ฿ {sales}
        </SoftTypography>
      </SoftBox>
      <SoftBox display="flex" justifyContent="flex-end" minWidth={0} sx={{ flex: "0 0 90px" }}>
        <SoftTypography variant="caption" color={isGrowthPositive ? "success" : "softRad"} textAlign="right" sx={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 0.25 }}>
          {isGrowthPositive ? (
            <ArrowUpward size="16px" color="success" />
          ) : (
            <ArrowDownward size="16px" color="softRad" />
          )}
          {growth}
        </SoftTypography>
      </SoftBox>
      </SoftBox>
    </SoftBox>
  ));

  return (
    <Card>
      <SoftBox pt={1} px={2}>
        <SoftBox mb={1} display="flex" justifyContent="space-between" alignItems="center">
          <SoftTypography variant="h6" color="light">
            {title} <SoftBox component="span" sx={{ position: "relative", top: "4px", display: "inline-block" }}><EditorChoice size="21px" color="warning" /></SoftBox>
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
        <SoftBox sx={{ height, overflowY: "auto" }}>
          <SoftBox component="ul" display="flex" flexDirection="column" p={0} m={0}>
            {renderItems}
          </SoftBox>
        </SoftBox>
      </SoftBox>
    </Card>
  );
}

// Typechecking props for the TopTable
TopTable.propTypes = {
  title: PropTypes.string.isRequired,
  categories: PropTypes.arrayOf(PropTypes.object),
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

export default TopTable;
