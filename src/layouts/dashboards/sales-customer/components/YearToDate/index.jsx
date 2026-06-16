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

import { useState, useEffect } from "react";

// prop-types is a library for typechecking of props
import PropTypes from "prop-types";

// @mui material components
import Card from "@mui/material/Card";
import Icon from "@mui/material/Icon";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";

// Soft UI Dashboard PRO React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";

import { fetchYearToDate } from "mock/api";

// Icon
import TrendingUp from "examples/Icons/TrendingUp";
import TrendingDown from "examples/Icons/TrendingDown";
import ArrowUpward from "examples/Icons/ArrowUpward";
import ArrowDownward from "examples/Icons/ArrowDownward";

function YearToDate({ title }) {
  const [salesCategories, setSalesCategories] = useState([]);
  const [profitCategories, setProfitCategories] = useState([]);
  const [tabValue, setTabValue] = useState(0);

  const handleSetTabValue = (event, newValue) => setTabValue(newValue);

  useEffect(() => {
    fetchYearToDate()
      .then((data) => {
        if (data && data.data) {
          const salesData = [];
          const profitData = [];

          const filteredData = data.data.filter((item) => item.type !== "three_year");
          
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1); // Set to yesterday
          const day = String(yesterday.getDate()).padStart(2, "0");
          const month = String(yesterday.getMonth() + 1).padStart(2, "0");
          const dateRangeDescription = `01/01 - ${day}/${month}`;

          const getDisplayName = (type) => {
            const currentYear = new Date().getFullYear();
            switch (type) {
              case "now":
                return currentYear.toString();
              case "one_year":
                return (currentYear - 1).toString();
              case "two_year":
                return (currentYear - 2).toString();
              default:
                return type;
            }
          };

          filteredData.forEach((item) => {
            salesData.push({
              name: getDisplayName(item.type),
              description: dateRangeDescription,
              sales: item.amt.toLocaleString("th-TH", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }),
              growth: `${item.amt_growth.toFixed(2)}%`,
              isGrowthPositive: item.amt_growth >= 0,
            });
            profitData.push({
              name: getDisplayName(item.type),
              description: dateRangeDescription,
              sales: item.profit.toLocaleString("th-TH", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }),
              growth: `${item.profit_growth.toFixed(2)}%`,
              isGrowthPositive: item.profit_growth >= 0,
            });
          });

          setSalesCategories(salesData);
          setProfitCategories(profitData);
        }
      })
      .catch((error) => console.error("Error fetching year-to-date data:", error));
  }, []);

  const renderItems = (items) =>
    items.length > 0 ? (
      items.map(({ name, description, sales, growth, isGrowthPositive }, key) => (
        <SoftBox
          key={`${name}-${key}`}
          component="li"
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          borderRadius="lg"
          py={1}
          pr={2}
          mb={items.length - 1 === key ? 0 : 1}
        >
          <SoftBox display="flex" alignItems="center">
            <SoftBox
              display="grid"
              alignItems="center"
              justifyContent="center"
              borderRadius="md"
              width="2.5rem"
              height="2.5rem"
              mr={2}
              sx={{
                backgroundColor: isGrowthPositive ? "rgb(54, 72, 63)" : "rgb(80, 43, 46)",
              }}
            >
              <Icon
                sx={{
                  display: "grid",
                  placeItems: "center",
                }}
              >
                {isGrowthPositive ? (
                  <TrendingUp size="21px" color="success" />
                ) : (
                  <TrendingDown size="21px" color="softRad" />
                )}
              </Icon>
            </SoftBox>
            <SoftBox display="flex" flexDirection="column">
              <SoftTypography variant="button" color="text" fontWeight="medium" gutterBottom>
                {name}
              </SoftTypography>
              <SoftTypography variant="caption" color="text">
                {description}
              </SoftTypography>
            </SoftBox>
          </SoftBox>
          <SoftBox display="flex">
            <SoftTypography variant="caption" color="text">
              ฿ {sales}
            </SoftTypography>
          </SoftBox>
          <SoftBox display="flex" alignItems="center" gap={0.5}>
            {isGrowthPositive ? (
              <ArrowUpward size="16px" color="success" />
            ) : (
              <ArrowDownward size="16px" color="softRad" />
            )}
            <SoftTypography variant="caption" color={isGrowthPositive ? "success" : "softRad"}>
              {growth}
            </SoftTypography>
          </SoftBox>
        </SoftBox>
      ))
    ) : (
      <SoftTypography variant="body2" color="text" sx={{ textAlign: "center", opacity: 0.6 }}>
        Loading data...
      </SoftTypography>
    );

  return (
    <Card>
      <SoftBox display="flex" justifyContent="space-between" alignItems="center" pt={1} px={2}>
        <SoftTypography variant="h6" fontWeight="medium" textTransform="capitalize" color="text">
          {title}
        </SoftTypography>
        <SoftBox width="150px">
          <AppBar position="static">
            <Tabs value={tabValue} onChange={handleSetTabValue}>
              <Tab label="Sales" />
              <Tab label="Profit" />
            </Tabs>
          </AppBar>
        </SoftBox>
      </SoftBox>
      <SoftBox p={2} pt={0.3}>
        <SoftBox component="ul" display="flex" flexDirection="column" p={0} m={0}>
          {tabValue === 0 ? renderItems(salesCategories) : renderItems(profitCategories)}
        </SoftBox>
      </SoftBox>
    </Card>
  );
}

// Typechecking props for the YearToDate
YearToDate.propTypes = {
  title: PropTypes.string.isRequired,
};

export default YearToDate;