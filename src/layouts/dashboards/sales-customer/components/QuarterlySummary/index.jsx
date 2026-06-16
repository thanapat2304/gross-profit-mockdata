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
import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";

// Soft UI Dashboard PRO React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import { fetchQuarter } from "mock/api";

// Icon
import ArrowUpward from "examples/Icons/ArrowUpward";
import ArrowDownward from "examples/Icons/ArrowDownward";

function QuarterlySummary({ title = "Quarterly Summary" }) {
  const [tabsOrientation, setTabsOrientation] = useState("horizontal");
  const [tabValue, setTabValue] = useState(0); // 0: Sales, 1: Profit
  const [selectedQuarter, setSelectedQuarter] = useState(1); // 1: Q1, 2: Q2, 3: Q3, 4: Q4
  const [quarterData, setQuarterData] = useState([]);
  const [loading, setLoading] = useState(true);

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
  const handleQuarterChange = (quarter) => setSelectedQuarter(quarter);

  // คำนวณยอดของไตรมาศที่เลือกและเปอร์เซ็นต์เติบโต
  const calculateSummary = () => {
    const currentYear = new Date().getFullYear();
    const currentYearData = quarterData.find((d) => d.yr === currentYear);
    const lastYearData = quarterData.find((d) => d.yr === currentYear - 1);

    if (!currentYearData) {
      return {
        amount: 0,
        lastYearAmount: 0,
        growth: 0,
        isGrowthPositive: true,
        quarterLabel: `Q${selectedQuarter}`,
      };
    }

    // เลือกข้อมูลตามไตรมาศที่เลือก
    const getQuarterValue = (data, quarter) => {
      if (tabValue === 0) {
        // Sales
        switch (quarter) {
          case 1: return data.qone_amts || 0;
          case 2: return data.qtwo_amts || 0;
          case 3: return data.qthree_amts || 0;
          case 4: return data.qfour_amts || 0;
          default: return 0;
        }
      } else {
        // Profit
        switch (quarter) {
          case 1: return data.qone_profit || 0;
          case 2: return data.qtwo_profit || 0;
          case 3: return data.qthree_profit || 0;
          case 4: return data.qfour_profit || 0;
          default: return 0;
        }
      }
    };

    const currentAmount = getQuarterValue(currentYearData, selectedQuarter);
    const lastYearAmount = lastYearData ? getQuarterValue(lastYearData, selectedQuarter) : 0;

    // คำนวณเปอร์เซ็นต์เติบโต
    const growth = lastYearAmount > 0
      ? ((currentAmount - lastYearAmount) / lastYearAmount) * 100
      : 0;

    return {
      amount: currentAmount,
      lastYearAmount,
      growth,
      isGrowthPositive: growth >= 0,
      quarterLabel: `Q${selectedQuarter}`,
    };
  };

  const summary = calculateSummary();
  const formattedAmount = summary.amount.toLocaleString("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const formattedGrowth = Math.abs(summary.growth).toFixed(2);

  return (
    <Card>
      <SoftBox p={2}>
        <SoftBox mb={2} display="flex" justifyContent="space-between" alignItems="center">
          <SoftTypography variant="h6" color="light">
            {title}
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

        {loading ? (
          <SoftBox display="flex" alignItems="center" justifyContent="center" py={4}>
            <SoftTypography variant="body2" color="text" sx={{ opacity: 0.6 }}>
              Loading data...
            </SoftTypography>
          </SoftBox>
        ) : (
          <SoftBox>
            {/* เลือกไตรมาศ */}
            <SoftBox mb={1}>
              <SoftTypography variant="caption" color="text" fontWeight="medium" mb={1} display="block">
                Select Quarter
              </SoftTypography>
              <ButtonGroup
                variant="outlined"
                aria-label="quarter selection"
                sx={{
                  width: "100%",
                  "& .MuiButton-root": {
                    flex: 1,
                    borderColor: "rgba(255, 255, 255, 0.2)",
                    color: "text.main",
                    "&:hover": {
                      borderColor: "rgba(255, 255, 255, 0.4)",
                      backgroundColor: "rgba(255, 255, 255, 0.05)",
                    },
                    "&.Mui-selected": {
                      backgroundColor: "rgba(0, 172, 193, 0.2)",
                      borderColor: "rgba(0, 172, 193, 0.5)",
                      color: "info.main",
                    },
                  },
                }}
              >
                {[1, 2, 3, 4].map((q) => (
                  <Button
                    key={q}
                    onClick={() => handleQuarterChange(q)}
                    variant={selectedQuarter === q ? "contained" : "outlined"}
                    sx={{
                      backgroundColor: selectedQuarter === q
                        ? "rgba(0, 172, 193, 0.2)"
                        : "transparent",
                      borderColor: selectedQuarter === q
                        ? "rgba(0, 172, 193, 0.5)"
                        : "rgba(255, 255, 255, 0.2)",
                      color: selectedQuarter === q ? "info.main" : "text.main",
                      fontWeight: selectedQuarter === q ? "bold" : "normal",
                      "&:hover": {
                        backgroundColor: selectedQuarter === q
                          ? "rgba(0, 172, 193, 0.3)"
                          : "rgba(255, 255, 255, 0.05)",
                        borderColor: selectedQuarter === q
                          ? "rgba(0, 172, 193, 0.7)"
                          : "rgba(255, 255, 255, 0.4)",
                      },
                    }}
                  >
                    Q{q}
                  </Button>
                ))}
              </ButtonGroup>
            </SoftBox>

            {/* ยอดของไตรมาศที่เลือก */}
            <SoftBox mb={1}>
              <SoftTypography variant="caption" color="text" fontWeight="medium" mb={1}>
                {summary.quarterLabel} Amount
              </SoftTypography>
              <SoftTypography variant="h4" color="light" fontWeight="bold">
                ฿ {formattedAmount}
              </SoftTypography>
            </SoftBox>

            {/* การเติบโต */}
            <SoftBox
              display="flex"
              alignItems="center"
              justifyContent="space-between"
              p={1.5}
              sx={{
                borderRadius: "12px",
                background: summary.isGrowthPositive
                  ? "linear-gradient(135deg, rgba(54, 72, 63, 0.3) 0%, rgba(54, 72, 63, 0.1) 100%)"
                  : "linear-gradient(135deg, rgba(80, 43, 46, 0.3) 0%, rgba(80, 43, 46, 0.1) 100%)",
                border: `1px solid ${summary.isGrowthPositive ? "rgba(54, 72, 63, 0.2)" : "rgba(80, 43, 46, 0.2)"}`,
              }}
            >
              <SoftBox display="flex" alignItems="center" gap={1.5}>
                <SoftBox
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  width="40px"
                  height="40px"
                  borderRadius="10px"
                  sx={{
                    backgroundColor: summary.isGrowthPositive
                      ? "rgba(54, 72, 63, 0.5)"
                      : "rgba(80, 43, 46, 0.5)",
                  }}
                >
                  {summary.isGrowthPositive ? (
                    <ArrowUpward size="24px" color="success" />
                  ) : (
                    <ArrowDownward size="24px" color="softRad" />
                  )}
                </SoftBox>
                <SoftBox>
                  <SoftTypography variant="caption" color="text" fontWeight="medium">
                    Growth vs Last Year
                  </SoftTypography>
                  <SoftTypography
                    variant="h5"
                    color={summary.isGrowthPositive ? "success" : "softRad"}
                    fontWeight="bold"
                  >
                    {summary.isGrowthPositive ? "+" : "-"}
                    {formattedGrowth}%
                  </SoftTypography>
                </SoftBox>
              </SoftBox>
            </SoftBox>

            {/* ข้อมูลเพิ่มเติม */}
            {summary.lastYearAmount > 0 && (
              <SoftBox mt={2} pt={2} sx={{ borderTop: "1px solid rgba(255, 255, 255, 0.1)" }}>
                <SoftBox display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                  <SoftTypography variant="caption" color="text" sx={{ opacity: 0.7 }}>
                    Last Year {summary.quarterLabel}
                  </SoftTypography>
                  <SoftTypography variant="caption" color="text" fontWeight="medium">
                    ฿ {summary.lastYearAmount.toLocaleString("th-TH", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </SoftTypography>
                </SoftBox>
                <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                  <SoftTypography variant="caption" color="text" sx={{ opacity: 0.7 }}>
                    Difference
                  </SoftTypography>
                  <SoftTypography
                    variant="caption"
                    color={summary.isGrowthPositive ? "success" : "softRad"}
                    fontWeight="medium"
                  >
                    ฿ {summary.isGrowthPositive ? "+" : ""} 
                    {(summary.amount - summary.lastYearAmount).toLocaleString("th-TH", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </SoftTypography>
                </SoftBox>
              </SoftBox>
            )}
          </SoftBox>
        )}
      </SoftBox>
    </Card>
  );
}

// Typechecking props for the QuarterlySummary
QuarterlySummary.propTypes = {
  title: PropTypes.string,
};

export default QuarterlySummary;

