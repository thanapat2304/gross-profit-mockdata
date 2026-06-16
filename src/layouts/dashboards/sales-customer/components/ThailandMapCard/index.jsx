/**
=========================================================
* Thailand Map Card (Reusable)
=========================================================
*/
import { useEffect, useState } from "react";

import PropTypes from "prop-types";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";

import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import ThailandMap from "examples/Icons/ThailandMap";
import { fetchBranch } from "mock/api";

// A compact bar component
function MiniBar({ label, value = 0, total = 0, color = "info" }) {
  const percentage = total > 0 ? ((value / total) * 100).toFixed(2) : 0;
  return (
    <SoftBox mb={1.2}>
      <SoftBox display="flex" justifyContent="space-between" mb={0.25}>
        <SoftBox display="flex" alignItems="center">
          <SoftBox width="12px" height="12px" borderRadius="50%" bgColor={color} mr={1} />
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
}

MiniBar.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.number,
  total: PropTypes.number,
  color: PropTypes.oneOf(["primary","secondary","info","success","warning","error","dark","light"]) ,
};

function ThailandMapCard({
  title = "Thailand",
  onTabChange,
  mapContent, // ReactNode (SVG/Image/Canvas) - optional; defaults to ThailandMap
  regions: propRegions = [], // [{ name, value }] - optional, will be overridden if useApiData is true
  rightTitle: propRightTitle = "",
  rightItems: propRightItems = [], // [{ label, value }] - optional, will be overridden if useApiData is true
  height = 360,
  // Optional sizing for internal ThailandMap
  mapWidth = "100%",
  mapHeight = "100%",
  mapSize,
  mapPreserveAspectRatio = "xMidYMid meet",
  valuesByProvinceId: propValuesByProvinceId,
  useApiData = true, // if true, fetch data from API
}) {
  const [tabsOrientation, setTabsOrientation] = useState("horizontal");
  const [tabValue, setTabValue] = useState(0); // 0: Sales, 1: Profit
  const [branchData, setBranchData] = useState([]);

  // Fetch branch data from API
  useEffect(() => {
    if (!useApiData) return;
    
    async function loadBranchData() {
      try {
        const json = await fetchBranch();
        setBranchData(Array.isArray(json.data) ? json.data : []);
      } catch (e) {
        console.error("Failed to load branch data:", e);
        setBranchData([]);
      }
    }
    loadBranchData();
  }, [useApiData]);

  // Derive regions, valuesByProvinceId, and rightItems from branchData based on tabValue
  const derivedRegions = useApiData && branchData.length > 0
    ? branchData
        .map((b) => ({
          name: b.branch || "",
          value: tabValue === 0 ? Number(b.amts) || 0 : Number(b.profit) || 0,
        }))
        .sort((a, b) => b.value - a.value)
    : propRegions;

  const derivedValuesByProvinceId = useApiData && branchData.length > 0
    ? branchData.reduce((acc, b) => {
        if (b.province_id) {
          acc[b.province_id] = tabValue === 0 ? Number(b.amts) || 0 : Number(b.profit) || 0;
        }
        return acc;
      }, {})
    : propValuesByProvinceId || {};

  const totalValue = useApiData && branchData.length > 0
    ? derivedRegions.reduce((sum, r) => sum + (Number(r.value) || 0), 0)
    : derivedRegions.reduce((sum, r) => sum + (Number(r.value) || 0), 0);

  const derivedRightTitle = useApiData ? (tabValue === 0 ? "Sales" : "Profit") : propRightTitle;
  const derivedRightItems = useApiData
    ? [{ label: "Total", value: totalValue.toLocaleString() }]
    : propRightItems;

  const maxValue = derivedRegions.reduce((m, r) => Math.max(m, Number(r.value) || 0), 0);

  useEffect(() => {
    function handleTabsOrientation() {
      const isSmallScreen = window.innerWidth < 576;
      setTabsOrientation(isSmallScreen ? "vertical" : "horizontal");
    }
    window.addEventListener("resize", handleTabsOrientation);
    handleTabsOrientation();
    return () => window.removeEventListener("resize", handleTabsOrientation);
  }, []);

  const handleSetTabValue = (event, newValue) => {
    setTabValue(newValue);
    if (onTabChange) onTabChange(newValue);
  };

  return (
    <Card>
      <SoftBox p={2}>
        <SoftBox mb={2} display="flex" justifyContent="space-between" alignItems="center">
          <SoftTypography variant="h6" color="light">
            {title} <SoftBox component="span" sx={{ position: "relative", top: "5px", display: "inline-block" }}></SoftBox>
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
        <Grid container spacing={2}>
          <Grid item xs={12} md={7} lg={7}>
            <SoftBox height={height} display="flex" alignItems="center" justifyContent="center" sx={{ background: "linear-gradient(180deg, rgba(0,172,193,0.06), rgba(0,172,193,0.02))", borderRadius: "6px" }}>
              {/* Map slot */}
              <SoftBox sx={{ width: "100%", height: "100%", display: "grid", placeItems: "center" }}>
                {mapContent ?? (
                  <ThailandMap width={mapSize ?? mapWidth} height={mapSize ?? mapHeight} preserveAspectRatio={mapPreserveAspectRatio} valuesById={derivedValuesByProvinceId} />
                )}
              </SoftBox>
            </SoftBox>
          </Grid>
          <Grid item xs={12} md={5} lg={5}>
            <SoftBox height={height} display="flex" flexDirection="column">
              <SoftBox display="flex" justifyContent="space-between" mb={1}>
                <SoftTypography variant="button" color="text">Branch</SoftTypography>
                {derivedRightTitle ? (
                  <SoftTypography variant="button" color="text">{derivedRightTitle}</SoftTypography>
                ) : null}
              </SoftBox>
              <SoftBox>
                {derivedRegions.map((r, idx) => (
                  <MiniBar key={r.name || idx} label={r.name} value={Number(r.value) || 0} total={totalValue} color="info" />
                ))}
              </SoftBox>
              {Array.isArray(derivedRightItems) && derivedRightItems.length > 0 && (
                <SoftBox mt="auto" pt={2}>
                  {derivedRightItems.map((it, idx) => (
                    <SoftBox key={it.label || idx} display="flex" justifyContent="space-between" mb={0.6}>
                      <SoftTypography variant="caption" color="text">{it.label}</SoftTypography>
                      <SoftTypography variant="caption" color="text" fontWeight="bold" fontSize="0.8rem">{it.value}</SoftTypography>
                    </SoftBox>
                  ))}
                </SoftBox>
              )}
            </SoftBox>
          </Grid>
        </Grid>
      </SoftBox>
    </Card>
  );
}

ThailandMapCard.propTypes = {
  title: PropTypes.string,
  tabs: PropTypes.arrayOf(PropTypes.string),
  activeTab: PropTypes.number,
  onTabChange: PropTypes.func,
  mapContent: PropTypes.node,
  regions: PropTypes.arrayOf(PropTypes.shape({ name: PropTypes.string.isRequired, value: PropTypes.number })),
  rightTitle: PropTypes.string,
  rightItems: PropTypes.arrayOf(PropTypes.shape({ label: PropTypes.string.isRequired, value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]) })),
  height: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  mapWidth: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  mapHeight: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  mapSize: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  mapPreserveAspectRatio: PropTypes.string,
  valuesByProvinceId: PropTypes.object,
  useApiData: PropTypes.bool,
};

export default ThailandMapCard;
