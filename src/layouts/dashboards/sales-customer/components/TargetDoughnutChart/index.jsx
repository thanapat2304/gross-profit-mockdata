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

// porp-types is a library for typechecking of props
import PropTypes from "prop-types";

// react-chartjs-2 components
import { Doughnut } from "react-chartjs-2";

// @mui material components
import Card from "@mui/material/Card";
import Icon from "@mui/material/Icon";
import Tooltip from "@mui/material/Tooltip";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";

// Soft UI Dashboard PRO React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftBadgeDot from "components/SoftBadgeDot";
import SoftButton from "components/SoftButton";

// ProgressDoughnutChart configurations
import configs from "layouts/dashboards/sales-customer/components/TargetDoughnutChart/config";
import { fetchTarget, fetchSalesSummary } from "mock/api";

function TargetDoughnutChart({ color = "info", icon, title, target = 0, sales = 0, height = "100%", chart, iconColor, tooltip = "" }) {
  // State for menu and period selection
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [selectedPeriod, setSelectedPeriod] = useState("Monthly");
  const [derivedTarget, setDerivedTarget] = useState(target);
  const [derivedSales, setDerivedSales] = useState(sales);
  const [cachedTargets, setCachedTargets] = useState({ monthly: null, yearly: null });
  const [cachedSalesRows, setCachedSalesRows] = useState(null);

  // Handle menu open
  const handleMenuOpen = (event) => {
    setMenuAnchor(event.currentTarget);
  };

  // Handle menu close
  const handleMenuClose = () => {
    setMenuAnchor(null);
  };

  // Handle period selection
  const handlePeriodChange = (period) => {
    setSelectedPeriod(period);
    setMenuAnchor(null);
  };

  // Extract base title (remove Monthly/Yearly prefix)
  const getBaseTitle = (title) => {
    return title.replace(/^(Monthly|Yearly)\s+/i, '');
  };

  // Get dynamic title based on selected period
  const getDynamicTitle = () => {
    const baseTitle = getBaseTitle(title);
    return `${selectedPeriod} ${baseTitle}`;
  };

  // Load target and sales once, cache both monthly/yearly + sales-summary
  useEffect(() => {
    async function loadOnce() {
      try {
        const [tMonthlyRes, tYearlyRes, sRes] = await Promise.all([
          fetchTarget("monthly"),
          fetchTarget("yearly"),
          fetchSalesSummary(),
        ]);
        const monthly = tMonthlyRes && tMonthlyRes.data ? Number(tMonthlyRes.data.target) || 0 : 0;
        const yearly = tYearlyRes && tYearlyRes.data ? Number(tYearlyRes.data.target) || 0 : 0;
        setCachedTargets({ monthly, yearly });
        setCachedSalesRows((sRes && sRes.data) || []);
      } catch (e) {
        setCachedTargets({ monthly: null, yearly: null });
        setCachedSalesRows([]);
      }
    }
    loadOnce();
  }, []);

  // Derive values when period changes (from cache)
  useEffect(() => {
    const isMonthly = selectedPeriod === "Monthly";
    // target
    const t = isMonthly ? cachedTargets.monthly : cachedTargets.yearly;
    if (t !== null && t !== undefined) setDerivedTarget(t);
    // sales from cached rows
    if (Array.isArray(cachedSalesRows)) {
      const key = isMonthly ? "month" : "year";
      const row = cachedSalesRows.find((r) => r.type === key) || cachedSalesRows[0];
      const s = row ? Number(row.amt) || 0 : 0;
      setDerivedSales(s);
    }
  }, [selectedPeriod, cachedTargets, cachedSalesRows]);

  // dropdown
  const renderMenu = () => (
    <Menu
      anchorEl={menuAnchor}
      transformOrigin={{ vertical: "top", horizontal: "center" }}
      open={Boolean(menuAnchor)}
      onClose={handleMenuClose}
      keepMounted
      disableAutoFocusItem
    >
      <MenuItem onClick={() => handlePeriodChange("Monthly")}>Monthly</MenuItem>
      <MenuItem onClick={() => handlePeriodChange("Yearly")}>Yearly</MenuItem>
    </Menu>
  );

  // Calculate progress percentage (prefer derived values)
  const effectiveTarget = derivedTarget ?? target ?? 0;
  const effectiveSales = derivedSales ?? sales ?? 0;
  const progressPercentage = effectiveTarget > 0 ? Math.min((effectiveSales / effectiveTarget) * 100, 100) : 0;
  const remainingPercentage = 100 - progressPercentage;
  
  // Create progress data
  const progressData = {
    labels: ["Achieved", "Remaining"],
    datasets: {
      data: [progressPercentage, remainingPercentage],
      backgroundColors: [color, "light"],
      label: "Progress"
    }
  };
  
  const { data, options } = configs(progressData.labels, progressData.datasets);

  const renderBadgeDots = [
    <SoftBadgeDot
      key="achieved"
      variant="gradient"
      color={color}
      size="xs"
      badgeContent={`${progressPercentage.toFixed(1)}%`}
      font={{ color: "text", weight: "medium" }}
      px={0}
    />,
    <SoftBadgeDot
      key="remaining"
      variant="gradient"
      color="light"
      size="xs"
      badgeContent={`${remainingPercentage.toFixed(1)}%`}
      font={{ color: "text", weight: "medium" }}
      px={0}
    />
  ];

  return (
    <Card>
      <SoftBox display="flex" justifyContent="space-between" alignItems="flex-start" pt={2} px={2} position="relative">
        <SoftBox width="45%">
          <SoftBox display="flex" alignItems="center">
            <SoftBox
              width="2.5rem"
              height="2.5rem"
              display="grid"
              justifyContent="center"
              alignItems="center"
              borderRadius="md"
              shadow="md"
              color="white"
              bgColor={iconColor || color}
            >
              <Icon fontSize="default">{icon}</Icon>
            </SoftBox>
            <SoftBox ml={1.5} lineHeight={1}>
              <SoftTypography
                variant="button"
                fontWeight="medium"
                textTransform="capitalize"
                color="text"
                sx={{ 
                  cursor: "pointer",
                  "&:hover": {
                    textDecoration: "underline"
                  }
                }}
                onClick={handleMenuOpen}
              >
                {getDynamicTitle()}
              </SoftTypography>
              {effectiveTarget ? (
                <SoftTypography variant="h6" fontWeight="bold">
                  {effectiveTarget.toLocaleString()}
                </SoftTypography>
              ) : null}
            </SoftBox>
          </SoftBox>
          <SoftBox display="flex" flexDirection="column" mt={1}>
            <SoftTypography variant="caption" color="text" mb={0.5}>
              Sales / Target
            </SoftTypography>
            <SoftBox display="flex" flexDirection="row" gap={1}>
              {renderBadgeDots}
            </SoftBox>
          </SoftBox>
          <SoftBox display="flex" flexDirection="column" mt={1}>
            <SoftTypography variant="caption" color="text" mb={0.5}>
              Actual
            </SoftTypography>
            <SoftTypography variant="h5" fontWeight="bold">
              {effectiveSales.toLocaleString()}
            </SoftTypography>
          </SoftBox>
        </SoftBox>
        {useMemo(
          () => (
            <SoftBox width="55%" mb={2} position="relative">
              <Doughnut data={data} options={options} sx={{ height }} />
              <SoftBox
                position="absolute"
                top="50%"
                left="50%"
                sx={{
                  transform: "translate(-50%, -50%)",
                  textAlign: "center"
                }}
              >
                <SoftTypography variant="h6" fontWeight="bold" color="text">
                  {progressPercentage.toFixed(1)}%
                </SoftTypography>
                <SoftTypography variant="caption" color="text">
                  Achieve
                </SoftTypography>
              </SoftBox>
            </SoftBox>
          ),
          [progressPercentage, height]
        )}
        {tooltip && (
          <Tooltip title={tooltip} placement="right">
            <SoftButton 
              variant="outlined" 
              color="secondary" 
              size="small" 
              circular 
              iconOnly
              sx={{ 
                position: "absolute",
                top: 8,
                right: 8,
                minWidth: "auto",
                width: "24px",
                height: "24px",
                zIndex: 1
              }}
            >
              <Icon>priority_high</Icon>
            </SoftButton>
          </Tooltip>
        )}
      </SoftBox>
      {renderMenu()}
    </Card>
  );
}


// Typechecking props for the TargetDoughnutChart
TargetDoughnutChart.propTypes = {
  color: PropTypes.oneOf(["primary", "secondary", "info", "success", "warning", "error", "dark"]),
  icon: PropTypes.node.isRequired,
  title: PropTypes.string.isRequired,
  target: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  sales: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  chart: PropTypes.objectOf(PropTypes.oneOfType([PropTypes.array, PropTypes.object])).isRequired,
  iconColor: PropTypes.string,
  tooltip: PropTypes.string,
};

export default TargetDoughnutChart;
