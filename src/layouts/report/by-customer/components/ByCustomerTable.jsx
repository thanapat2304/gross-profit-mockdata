import { useMemo } from "react";
import PropTypes from "prop-types";

// @mui material components
import Grid from "@mui/material/Grid";

import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftSelect from "components/SoftSelect";
import SoftButton from "components/SoftButton";

// Components
import DataTable from "layouts/report/components/DataTable"

// Icon
import ArrowUpward from "examples/Icons/ArrowUpward";
import ArrowDownward from "examples/Icons/ArrowDownward";

function ByCustomerTable({ 
  data, 
  loading, 
  error,
  filteredTableData,
  selectedSalesman,
  handleSalesmanChange,
  salesmanOptions,
  exportToExcel,
  onRowClick
}) {
  // Get current year and previous year
  const currentYear = new Date().getFullYear();
  const previousYear = currentYear - 1;

  // Function to get filter label
  const getFilterLabel = () => {
    const parts = [];
    if (selectedSalesman) parts.push(`Customer type: ${selectedSalesman}`);
    if (parts.length > 0) {
      return `Display results after filtering: ${filteredTableData?.length || 0} records (${parts.join(', ')})`;
    }
    return `Display a summary of all customers (${data?.length || 0} records)`;
  };

  // Format number with commas
  const formatNumber = (num) => {
    if (num === null || num === undefined || isNaN(num)) return "0.00";
    return parseFloat(num).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  // Format percentage
  const formatPercent = (num) => {
    if (num === null || num === undefined || isNaN(num)) return "0.00";
    return parseFloat(num).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "%";
  };

  // Truncate text with ellipsis
  const truncateText = (text, maxLength = 50) => {
    if (!text || text === "-") return text || "-";
    const str = String(text);
    if (str.length <= maxLength) return str;
    return str.substring(0, maxLength) + "...";
  };

  // Calculate totals
  const calculateTotals = useMemo(() => {
    if (!filteredTableData || filteredTableData.length === 0) {
      return {
        amtsNow: 0,
        costNow: 0,
        profitNow: 0,
        marginNow: 0,
        amtsLate: 0,
        costLate: 0,
        profitLate: 0,
        marginLate: 0,
      };
    }

    const totals = filteredTableData.reduce((acc, item) => {
      acc.amtsNow += parseFloat(item?.amts_now || 0);
      acc.costNow += parseFloat(item?.cost_now || 0);
      acc.profitNow += parseFloat(item?.profit_now || 0);
      acc.amtsLate += parseFloat(item?.amts_late || 0);
      acc.costLate += parseFloat(item?.cost_late || 0);
      acc.profitLate += parseFloat(item?.profit_late || 0);
      return acc;
    }, {
      amtsNow: 0,
      costNow: 0,
      profitNow: 0,
      amtsLate: 0,
      costLate: 0,
      profitLate: 0,
    });

    // Calculate margin
    const marginNow = totals.amtsNow !== 0 ? (totals.profitNow / totals.amtsNow) * 100 : 0;
    const marginLate = totals.amtsLate !== 0 ? (totals.profitLate / totals.amtsLate) * 100 : 0;

    // Calculate growth percentages
    const calculateGrowth = (current, previous) => {
      if (previous === 0) {
        if (current > 0) return 100;
        if (current < 0) return -100;
        return 0;
      }
      if (previous < 0) {
        const base = Math.abs(previous);
        return ((current - previous) / base) * 100;
      }
      return ((current - previous) / previous) * 100;
    };

    const growthAmts = calculateGrowth(totals.amtsNow, totals.amtsLate);
    const growthCost = calculateGrowth(totals.costNow, totals.costLate);
    const growthProfit = calculateGrowth(totals.profitNow, totals.profitLate);
    let growthMargin = 0;
    if (marginLate === 0) {
      if (marginNow > 0) {
        growthMargin = 100;
      } else if (marginNow < 0) {
        growthMargin = -100;
      } else {
        growthMargin = 0;
      }
    } else if (marginLate < 0) {
      growthMargin = ((marginNow - marginLate) / Math.abs(marginLate)) * 100;
    } else {
      growthMargin = ((marginNow - marginLate) / marginLate) * 100;
    }

    return {
      ...totals,
      marginNow,
      marginLate,
      growthAmts,
      growthCost,
      growthProfit,
      growthMargin,
    };
  }, [filteredTableData]);

  // Create table data structure
  const createTableData = (data) => {
    const columns = [
      { 
        Header: "CustNo", 
        accessor: "custno", 
        width: "140px",
        sticky: "left",
        hoverColor: "rgba(39, 58, 77)",
        enableHover: true,
        // eslint-disable-next-line react/prop-types
        Cell: ({ value }) => <div style={{ whiteSpace: 'nowrap' }}>{value || "-"}</div>
      },
      { 
        Header: "CustName", 
        accessor: "custname", 
        // eslint-disable-next-line react/prop-types
        Cell: ({ value }) => (
          <div style={{ whiteSpace: 'nowrap' }} title={value || "-"}>
            {truncateText(value)}
          </div>
        )
      },
      { 
        Header: "CustType", 
        accessor: "cust_type", 
        // eslint-disable-next-line react/prop-types
        Cell: ({ value }) => <div style={{ whiteSpace: 'nowrap' }}>{value || "-"}</div>
      },
      { 
        Header: `AMTs (${currentYear})`, 
        accessor: "amts_now", 
        // eslint-disable-next-line react/prop-types
        Cell: ({ value }) => <div style={{ whiteSpace: 'nowrap', textAlign: 'right' }}>{formatNumber(value)}</div>
      },
      { 
        Header: `Cost (${currentYear})`, 
        accessor: "cost_now", 
        // eslint-disable-next-line react/prop-types
        Cell: ({ value }) => <div style={{ whiteSpace: 'nowrap', textAlign: 'right' }}>{formatNumber(value)}</div>
      },
      { 
        Header: `Profit (${currentYear})`, 
        accessor: "profit_now", 
        // eslint-disable-next-line react/prop-types
        Cell: ({ value }) => (
          <div style={{ whiteSpace: 'nowrap', textAlign: 'right' }}>
            <SoftTypography variant="caption" color={Number(value || 0) >= 0 ? "success" : "softRad"}>
              {formatNumber(value)}
            </SoftTypography>
          </div>
        )
      },
      { 
        Header: `Margin % (${currentYear})`, 
        accessor: "margin_now", 
        // eslint-disable-next-line react/prop-types
        Cell: ({ value }) => (
          <div style={{ whiteSpace: 'nowrap', textAlign: 'right' }}>
            <SoftTypography variant="caption" color={Number(value || 0) >= 0 ? "success" : "softRad"}>
              {formatPercent(value)}
            </SoftTypography>
          </div>
        )
      },
      { 
        Header: `AMTs (${previousYear})`, 
        accessor: "amts_late", 
        // eslint-disable-next-line react/prop-types
        Cell: ({ value }) => <div style={{ whiteSpace: 'nowrap', textAlign: 'right' }}>{formatNumber(value)}</div>
      },
      { 
        Header: `Cost (${previousYear})`, 
        accessor: "cost_late", 
        // eslint-disable-next-line react/prop-types
        Cell: ({ value }) => <div style={{ whiteSpace: 'nowrap', textAlign: 'right' }}>{formatNumber(value)}</div>
      },
      { 
        Header: `Profit (${previousYear})`, 
        accessor: "profit_late", 
        // eslint-disable-next-line react/prop-types
        Cell: ({ value }) => (
          <div style={{ whiteSpace: 'nowrap', textAlign: 'right' }}>
            <SoftTypography variant="caption" color={Number(value || 0) >= 0 ? "success" : "softRad"}>
              {formatNumber(value)}
            </SoftTypography>
          </div>
        )
      },
      { 
        Header: `Margin % (${previousYear})`, 
        accessor: "margin_late", 
        // eslint-disable-next-line react/prop-types
        Cell: ({ value }) => (
          <div style={{ whiteSpace: 'nowrap', textAlign: 'right' }}>
            <SoftTypography variant="caption" color={Number(value || 0) >= 0 ? "success" : "softRad"}>
              {formatPercent(value)}
            </SoftTypography>
          </div>
        )
      },
    ];

    if (!Array.isArray(data)) {
      return { columns, rows: [] };
    }

    const rows = data.map((item) => ({
      custno: item?.custno || "-",
      custname: item?.custname || "-",
      cust_type: item?.cust_type || "-",
      amts_now: item?.amts_now || 0,
      cost_now: item?.cost_now || 0,
      profit_now: item?.profit_now || 0,
      margin_now: item?.margin_now || 0,
      amts_late: item?.amts_late || 0,
      cost_late: item?.cost_late || 0,
      profit_late: item?.profit_late || 0,
      margin_late: item?.margin_late || 0,
    }));

    return { columns, rows };
  };


  if (loading) {
    return (
      <SoftBox display="flex" justifyContent="center" alignItems="center" py={4}>
        <SoftTypography variant="h6" color="secondary">
          กำลังโหลดข้อมูล...
        </SoftTypography>
      </SoftBox>
    );
  }

  if (error) {
    return (
      <SoftBox display="flex" justifyContent="center" alignItems="center" py={4}>
        <SoftTypography variant="h6" color="softRad">
          {error}
        </SoftTypography>
      </SoftBox>
    );
  }

  if (!data || data.length === 0) {
    return (
      <SoftBox display="flex" justifyContent="center" alignItems="center" py={4}>
        <SoftTypography variant="h6" color="secondary">
          ไม่พบข้อมูลสำหรับการค้นหานี้
        </SoftTypography>
      </SoftBox>
    );
  }

  return (
    <>
      {/* Filter Dropdowns */}
      <SoftBox p={3} lineHeight={1}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} lg={12}>
            <SoftBox display="flex" flexDirection="column">
              <SoftBox mb={1} ml={0.5} lineHeight={0} display="inline-block">
                <SoftTypography
                  component="label"
                  variant="caption"
                  fontWeight="bold"
                  textTransform="capitalize"
                >
                  Filter by customer type
                </SoftTypography>
              </SoftBox>
              <SoftSelect
                placeholder="Select Customer Type"
                options={salesmanOptions}
                value={selectedSalesman ? { value: selectedSalesman, label: selectedSalesman } : null}
                onChange={handleSalesmanChange}
                isClearable={true}
                isSearchable={true}
                size="small"
              />
            </SoftBox>
          </Grid>
        </Grid>
        
        {/* Filter Summary */}
        <SoftBox mt={2}>
          <SoftTypography variant="caption" color="text">
            {getFilterLabel()}
          </SoftTypography>
        </SoftBox>
        
        {/* Totals Summary and Export Button */}
        <SoftBox mt={2}>
          <Grid container spacing={2} alignItems="flex-start">
            <Grid item xs={12} md={8}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={4}>
                  <SoftBox
                    p={2}
                    borderRadius="lg"
                    sx={{
                      background: 'linear-gradient(135deg, #2a3043 0%, #2a3043 100%)',
                      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                    }}
                  >
                    <SoftTypography variant="caption" fontWeight="bold" color="white" mb={1}>
                      Total ({previousYear})
                    </SoftTypography>
                    <SoftBox display="flex" flexDirection="column" gap={0.8}>
                      <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                        <SoftTypography variant="caption" color="white" fontWeight="medium">
                          AMTs:
                        </SoftTypography>
                        <SoftTypography variant="caption" color="white" fontWeight="bold">
                          {formatNumber(calculateTotals.amtsLate)}
                        </SoftTypography>
                      </SoftBox>
                      <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                        <SoftTypography variant="caption" color="white" fontWeight="medium">
                          Cost:
                        </SoftTypography>
                        <SoftTypography variant="caption" color="white" fontWeight="bold">
                          {formatNumber(calculateTotals.costLate)}
                        </SoftTypography>
                      </SoftBox>
                      <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                        <SoftTypography variant="caption" color="white" fontWeight="medium">
                          Profit:
                        </SoftTypography>
                        <SoftTypography 
                          variant="caption" 
                          fontWeight="bold"
                          sx={{ color: calculateTotals.profitLate >= 0 ? '#82d616' : '#ef9a9a' }}
                        >
                          {formatNumber(calculateTotals.profitLate)}
                        </SoftTypography>
                      </SoftBox>
                      <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                        <SoftTypography variant="caption" color="white" fontWeight="medium">
                          Margin:
                        </SoftTypography>
                        <SoftTypography 
                          variant="caption" 
                          fontWeight="bold"
                          sx={{ color: calculateTotals.marginLate >= 0 ? '#82d616' : '#ef9a9a' }}
                        >
                          {formatPercent(calculateTotals.marginLate)}
                        </SoftTypography>
                      </SoftBox>
                    </SoftBox>
                  </SoftBox>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <SoftBox
                    p={2}
                    borderRadius="lg"
                    sx={{
                      background: 'linear-gradient(135deg, #2a3043 0%, #2a3043 100%)',
                      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                    }}
                  >
                    <SoftTypography variant="caption" fontWeight="bold" color="white" mb={1}>
                      Total ({currentYear})
                    </SoftTypography>
                    <SoftBox display="flex" flexDirection="column" gap={0.8}>
                      <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                        <SoftTypography variant="caption" color="white" fontWeight="medium">
                          AMTs:
                        </SoftTypography>
                        <SoftTypography variant="caption" color="white" fontWeight="bold">
                          {formatNumber(calculateTotals.amtsNow)}
                        </SoftTypography>
                      </SoftBox>
                      <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                        <SoftTypography variant="caption" color="white" fontWeight="medium">
                          Cost:
                        </SoftTypography>
                        <SoftTypography variant="caption" color="white" fontWeight="bold">
                          {formatNumber(calculateTotals.costNow)}
                        </SoftTypography>
                      </SoftBox>
                      <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                        <SoftTypography variant="caption" color="white" fontWeight="medium">
                          Profit:
                        </SoftTypography>
                        <SoftTypography 
                          variant="caption" 
                          fontWeight="bold"
                          sx={{ color: calculateTotals.profitNow >= 0 ? '#82d616' : '#ef9a9a' }}
                        >
                          {formatNumber(calculateTotals.profitNow)}
                        </SoftTypography>
                      </SoftBox>
                      <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                        <SoftTypography variant="caption" color="white" fontWeight="medium">
                          Margin:
                        </SoftTypography>
                        <SoftTypography 
                          variant="caption" 
                          fontWeight="bold"
                          sx={{ color: calculateTotals.marginNow >= 0 ? '#82d616' : '#ef9a9a' }}
                        >
                          {formatPercent(calculateTotals.marginNow)}
                        </SoftTypography>
                      </SoftBox>
                    </SoftBox>
                  </SoftBox>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <SoftBox
                    p={2}
                    borderRadius="lg"
                    sx={{
                      background: 'linear-gradient(135deg, #2a3043 0%, #2a3043 100%)',
                      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                    }}
                  >
                    <SoftTypography variant="caption" fontWeight="bold" color="white" mb={1}>
                      Growth % ( YoY )
                    </SoftTypography>
                    <SoftBox display="flex" flexDirection="column" gap={0.8}>
                      <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                        <SoftTypography variant="caption" color="white" fontWeight="medium">
                          AMTs:
                        </SoftTypography>
                        <SoftBox display="flex" alignItems="center" gap={0.5}>
                          {calculateTotals.growthAmts >= 0 ? (
                            <ArrowUpward color="success" size="16px" />
                          ) : (
                            <ArrowDownward color="softRad" size="16px" />
                          )}
                          <SoftTypography 
                            variant="caption" 
                            fontWeight="bold"
                            sx={{ color: calculateTotals.growthAmts >= 0 ? '#82d616' : '#f83f27' }}
                          >
                            {formatPercent(calculateTotals.growthAmts)}
                          </SoftTypography>
                        </SoftBox>
                      </SoftBox>
                      <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                        <SoftTypography variant="caption" color="white" fontWeight="medium">
                          Cost:
                        </SoftTypography>
                        <SoftBox display="flex" alignItems="center" gap={0.5}>
                          {calculateTotals.growthCost >= 0 ? (
                            <ArrowUpward color="softRad" size="16px" />
                          ) : (
                            <ArrowDownward color="success" size="16px" />
                          )}
                          <SoftTypography 
                            variant="caption" 
                            fontWeight="bold"
                            sx={{ color: calculateTotals.growthCost >= 0 ? '#f83f27' : '#82d616' }}
                          >
                            {formatPercent(calculateTotals.growthCost)}
                          </SoftTypography>
                        </SoftBox>
                      </SoftBox>
                      <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                        <SoftTypography variant="caption" color="white" fontWeight="medium">
                          Profit:
                        </SoftTypography>
                        <SoftBox display="flex" alignItems="center" gap={0.5}>
                          {calculateTotals.growthProfit >= 0 ? (
                            <ArrowUpward color="success" size="16px" />
                          ) : (
                            <ArrowDownward color="softRad" size="16px" />
                          )}
                          <SoftTypography 
                            variant="caption" 
                            fontWeight="bold"
                            sx={{ color: calculateTotals.growthProfit >= 0 ? '#82d616' : '#f83f27' }}
                          >
                            {formatPercent(calculateTotals.growthProfit)}
                          </SoftTypography>
                        </SoftBox>
                      </SoftBox>
                      <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                        <SoftTypography variant="caption" color="white" fontWeight="medium">
                          Margin:
                        </SoftTypography>
                        <SoftBox display="flex" alignItems="center" gap={0.5}>
                          {calculateTotals.growthMargin >= 0 ? (
                            <ArrowUpward color="success" size="16px" />
                          ) : (
                            <ArrowDownward color="softRad" size="16px" />
                          )}
                          <SoftTypography 
                            variant="caption" 
                            fontWeight="bold"
                            sx={{ color: calculateTotals.growthMargin >= 0 ? '#82d616' : '#f83f27' }}
                          >
                            {formatPercent(calculateTotals.growthMargin)}
                          </SoftTypography>
                        </SoftBox>
                      </SoftBox>
                    </SoftBox>
                  </SoftBox>
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12} md={4}>
              <SoftBox display="flex" justifyContent="flex-end" alignItems="flex-start">
                <SoftButton
                  onClick={exportToExcel}
                  disabled={!filteredTableData || filteredTableData.length === 0}
                  sx={{ 
                    minWidth: '35px', 
                    height: '16px', 
                    fontSize: '0.6em',
                    fontWeight: 300,
                    backgroundColor: '#097640',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    boxShadow: '0 2px 4px rgba(9, 118, 64, 0.2)',
                    transition: 'all 0.2s ease-in-out',
                    '&:hover': {
                      backgroundColor: '#075a32',
                      boxShadow: '0 4px 8px rgba(9, 118, 64, 0.3)',
                      transform: 'translateY(-1px)'
                    },
                    '&:active': {
                      transform: 'translateY(0px)',
                      boxShadow: '0 2px 4px rgba(9, 118, 64, 0.2)'
                    },
                    '&:disabled': {
                      backgroundColor: '#cccccc',
                      color: '#666666',
                      boxShadow: 'none',
                      transform: 'none'
                    }
                  }}
                >
                  Excel
                </SoftButton>
              </SoftBox>
            </Grid>
          </Grid>
        </SoftBox>
      </SoftBox>
      
      <DataTable 
        table={createTableData(filteredTableData || [])} 
        canSearch 
        bodyHeight="615px"
        enableOverflow={true}
        showVerticalBorders={false}
        tableLayout="auto"
        entriesPerPage={{
          defaultValue: 10,
          entries: [10, 20, 50, 100]
        }}
        onRowClick={onRowClick}
      />
    </>
  );
}

// Typechecking props
ByCustomerTable.propTypes = {
  data: PropTypes.array,
  loading: PropTypes.bool,
  error: PropTypes.string,
  filteredTableData: PropTypes.array,
  selectedSalesman: PropTypes.string,
  handleSalesmanChange: PropTypes.func,
  salesmanOptions: PropTypes.array,
  exportToExcel: PropTypes.func,
  onRowClick: PropTypes.func,
};

export default ByCustomerTable;
