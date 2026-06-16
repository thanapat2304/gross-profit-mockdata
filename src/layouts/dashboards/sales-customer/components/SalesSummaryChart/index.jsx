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
import { fetchSalesSummary } from "mock/api";

// Soft UI Dashboard PRO React example components
import ReportsSalesSummaryChartItem from "layouts/dashboards/sales-customer/components/SalesSummaryChart/ReportsSalesSummaryChartItem";
import SalesSummaryChartChartItem from "layouts/dashboards/sales-customer/components/SalesSummaryChart/SalesSummaryChartChartItem";

// ReportsDoughnutChart configurations
import configs from "layouts/dashboards/sales-customer/components/SalesSummaryChart/configs";

function ReportsDoughnutChartNew({ color = "info", title, count, chart, items = [], tooltip = "", description = "", cutout = 86 }) {
  const [tabsOrientation, setTabsOrientation] = useState("horizontal");
  const [tabValue, setTabValue] = useState(0); // 0: Day, 1: Month, 2: Year
  const [apiRows, setApiRows] = useState(null);
  const [derivedChart, setDerivedChart] = useState(chart);
  const [derivedCount, setDerivedCount] = useState(count);
  const [derivedItems, setDerivedItems] = useState(null);
  const [derivedDescription, setDerivedDescription] = useState(null);

  const formatCompactAmount = (v) => {
    const n = Number(v) || 0;
    const sign = n < 0 ? "-" : "";
    const abs = Math.abs(n);
    if (abs >= 1_000_000) return `${sign}${(abs / 1_000_000).toFixed(1)} M`;
    if (abs >= 1_000) return `${sign}${(abs / 1_000).toFixed(1)} k`;
    return `${sign}${abs.toLocaleString()}`;
  };

  const formatAmount = (v) => {
    const n = Number(v) || 0;
    return n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  useEffect(() => {
    // A function that sets the orientation state of the tabs.
    function handleTabsOrientation() {
      const isSmallScreen = window.innerWidth < 576;
      return isSmallScreen
        ? setTabsOrientation("vertical")
        : setTabsOrientation("horizontal");
    }

    /** 
     The event listener that's calling the handleTabsOrientation function when resizing the window.
    */
    window.addEventListener("resize", handleTabsOrientation);

    // Call the handleTabsOrientation function to set the state with the initial value.
    handleTabsOrientation();

    // Remove event listener on cleanup
    return () => window.removeEventListener("resize", handleTabsOrientation);
  }, []);

  const handleSetTabValue = (event, newValue) => setTabValue(newValue);

  // Load summary rows once
  useEffect(() => {
    async function load() {
      try {
        const json = await fetchSalesSummary();
        setApiRows(json.data || null);
      } catch (e) {
        // keep defaults
      }
    }
    load();
  }, []);

  // Derive chart/count from api by tab
  useEffect(() => {
    if (!apiRows || !Array.isArray(apiRows)) return;
    const typeMap = { 0: "today", 1: "month", 2: "year" };
    const t = typeMap[tabValue];
    const row = apiRows.find((r) => r.type === t) || apiRows[0];
    if (!row) return;
    const amtNum = Number(row.amt) || 0;
    const profitNum = Number(row.profit) || 0;
    const costNum = Number(row.cost) || 0;
    const values = [amtNum, profitNum, costNum];
    const valuesAbs = values.map((v) => Math.abs(Number(v) || 0));
    setDerivedChart({
      labels: ["Sales", "Profit", "Cost"],
      datasets: { data: valuesAbs, raw: values, backgroundColors: ["info", "softGreen", "warning"], label: "Sales" },
    });
    setDerivedCount({ number: formatCompactAmount(amtNum), text: "Sales (THB)" });

    // Build bottom 4 items from API: amt, amt_tx, amt_cn, amt_dn
    const amtTxNum = Number(row.amt_tx) || 0;
    const amtCnNum = Number(row.amt_cn) || 0;
    const amtDnNum = Number(row.amt_dn) || 0;
    const itemValuesAbs = [Math.abs(amtNum), Math.abs(amtTxNum), Math.abs(amtCnNum), Math.abs(amtDnNum)];
    const total = itemValuesAbs.reduce((a, b) => a + b, 0) || 1;
    const toPct = (absVal) => {
      const raw = Math.round((absVal / total) * 100);
      // Ensure a visible bar for any non-zero value
      return absVal > 0 ? Math.max(1, raw) : 0;
    };
    setDerivedItems([
      {
        icon: { color: "primary", component: "library_books" },
        label: "Sales",
        progress: { content: formatCompactAmount(amtNum), percentage: toPct(itemValuesAbs[0]) },
      },
      {
        icon: { color: "info", component: "touch_app" },
        label: "Tax Invoice",
        progress: { content: formatCompactAmount(amtTxNum), percentage: toPct(itemValuesAbs[1]) },
      },
      {
        icon: { color: "warning", component: "payment" },
        label: "Credit Note",
        progress: { content: formatCompactAmount(amtCnNum), percentage: toPct(itemValuesAbs[2]) },
      },
      {
        icon: { color: "error", component: "extension" },
        label: "Debit Note",
        progress: { content: formatCompactAmount(amtDnNum), percentage: toPct(itemValuesAbs[3]) },
      },
    ]);

    // Build description from history_compare if available
    const hc = Number(row.history_compare);
    if (!Number.isNaN(hc)) {
      const sign = hc > 0 ? "+" : "";
      const typeLabel = t === "today" ? "Compared to yesterday" : t === "month" ? "Compared to last month" : "Compared to last year";
      const hcText = `${sign}${hc.toFixed(2)}% ${typeLabel}`;
      setDerivedDescription(hcText);
    } else {
      setDerivedDescription(null);
    }
  }, [apiRows, tabValue]);

  const effectiveChart = derivedChart || chart;
  const effectiveCount = derivedCount || count;
  const effectiveDescription = derivedDescription || description;

  const { data, options } = configs(effectiveChart.labels || [], effectiveChart.datasets || {}, cutout);

  const effectiveItems = derivedItems || items;
  const renderDetail = (effectiveItems || []).map(({ icon, label, progress }) => (
    <Grid item xs={6} sm={3} key={label}>
      <SalesSummaryChartChartItem
        color={color}
        icon={{ color: icon.color, component: icon.component }}
        label={label}
        progress={{ content: progress.content, percentage: progress.percentage }}
      />
    </Grid>
  ));

  const renderItems =
    effectiveChart.labels && effectiveChart.datasets
      ? (() => {
          const raw = effectiveChart.datasets.raw || effectiveChart.datasets.data || [];
          const salesBase = Math.abs(Number(raw[0]) || 0) || 1;
          return effectiveChart.labels.map((label, key) => {
            const amount = Number((effectiveChart.datasets.raw && effectiveChart.datasets.raw[key] !== undefined)
              ? effectiveChart.datasets.raw[key]
              : (effectiveChart.datasets.data ? effectiveChart.datasets.data[key] : 0)) || 0;
            const pct = key === 0 ? 100 : (Math.abs(amount) / salesBase) * 100;
            const rightText = `${formatAmount(amount)} | ${pct.toFixed(1)}%`;
            return (
              <ReportsSalesSummaryChartItem
                color={effectiveChart.datasets.backgroundColors ? effectiveChart.datasets.backgroundColors[key] : "dark"}
                title={label}
                key={label}
                percentage={rightText}
                hasBorder={key !== effectiveChart.labels.length - 1}
              />
            );
          });
        })()
      : null;

  return (
    <Card>
      <SoftBox padding="1rem">
        <SoftBox display="flex" justifyContent="space-between" alignItems="center" pt={1} px={1}>
          <SoftBox width="300px">
            <AppBar position="static">
              <Tabs
                orientation={tabsOrientation}
                value={tabValue}
                onChange={handleSetTabValue}
              >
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
                        {effectiveCount.number}
                      </SoftTypography>
                      <SoftTypography
                        variant="button"
                        color="text"
                        textTransform="uppercase"
                        fontWeight="medium"
                      >
                        {effectiveCount.text}
                      </SoftTypography>
                    </SoftBox>
                  </SoftBox>
                </Grid>
                <Grid item xs={12} sm={7}>
                  {renderItems}
                </Grid>
              </Grid>
            ),
            [effectiveChart, effectiveCount, tabValue]
          )}
        </SoftBox>
        <SoftBox px={1}>
          <SoftBox mb={2}>
            <SoftTypography variant="h6" fontWeight="medium" textTransform="capitalize">
              {title}
            </SoftTypography>
            <SoftTypography component="div" variant="button" color="text" fontWeight="regular">
              {effectiveDescription}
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
  cutout: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

export default ReportsDoughnutChartNew;
