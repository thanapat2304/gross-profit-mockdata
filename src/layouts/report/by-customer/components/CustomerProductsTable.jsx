import { useEffect, useState, useMemo } from "react";
import PropTypes from "prop-types";
import * as XLSX from "xlsx";

// @mui material components
import Grid from "@mui/material/Grid";

import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftButton from "components/SoftButton";

// Icon
import ArrowUpward from "examples/Icons/ArrowUpward";
import ArrowDownward from "examples/Icons/ArrowDownward";

// Components
import DataTable from "layouts/report/components/DataTable"

import { fetchByCustomer } from "mock/api";

function CustomerProductsTable({ custno, custname }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [yearPrev, setYearPrev] = useState(null);
  const [yearCurr, setYearCurr] = useState(null);

  // Fetch data from API
  useEffect(() => {
    async function load() {
      if (!custno) {
        setData([]);
        return;
      }
      try {
        setLoading(true);
        setError(null);
        const json = await fetchByCustomer(custno);
        setData(Array.isArray(json?.data) ? json.data : []);
        setYearPrev(json?.year_prev || null);
        setYearCurr(json?.year_curr || null);
      } catch (err) {
        setError(err.message || "เกิดข้อผิดพลาดในการโหลดข้อมูล");
        setData([]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [custno]);

  // Function to get filter label
  const getFilterLabel = () => {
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
    return parseFloat(num).toFixed(2) + "%";
  };

  // Format currency (for table cells)
  const currency = (v) => {
    if (v === null || v === undefined || isNaN(v)) return "0.00";
    return parseFloat(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  // Format percentage (for table cells)
  const pct = (v) => {
    if (v === null || v === undefined || isNaN(v)) return "0.00%";
    return `${parseFloat(v).toFixed(2)}%`;
  };

  // Truncate text with ellipsis
  const truncateText = (text, maxLength = 40) => {
    if (!text || text === "-") return text || "-";
    const str = String(text);
    if (str.length <= maxLength) return str;
    return str.substring(0, maxLength) + "...";
  };

  // Calculate totals
  const calculateTotals = useMemo(() => {
    if (!data || data.length === 0) {
      return {
        qtyPrev: 0,
        costPrev: 0,
        salesPrev: 0,
        profitPrev: 0,
        marginPctPrev: 0,
        qtyCurr: 0,
        costCurr: 0,
        salesCurr: 0,
        profitCurr: 0,
        marginPctCurr: 0,
      };
    }

    const totals = data.reduce((acc, item) => {
      acc.qtyPrev += parseFloat(item?.qty_prev || 0);
      acc.costPrev += parseFloat(item?.cost_prev || 0);
      acc.salesPrev += parseFloat(item?.sales_prev || 0);
      acc.profitPrev += parseFloat(item?.profit_prev || 0);
      acc.qtyCurr += parseFloat(item?.qty_curr || 0);
      acc.costCurr += parseFloat(item?.cost_curr || 0);
      acc.salesCurr += parseFloat(item?.sales_curr || 0);
      acc.profitCurr += parseFloat(item?.profit_curr || 0);
      return acc;
    }, {
      qtyPrev: 0,
      costPrev: 0,
      salesPrev: 0,
      profitPrev: 0,
      qtyCurr: 0,
      costCurr: 0,
      salesCurr: 0,
      profitCurr: 0,
    });

    // Calculate margin percentage
    const marginPctPrev = totals.salesPrev !== 0 ? (totals.profitPrev / totals.salesPrev) * 100 : 0;
    const marginPctCurr = totals.salesCurr !== 0 ? (totals.profitCurr / totals.salesCurr) * 100 : 0;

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

    const growthCost = calculateGrowth(totals.costCurr, totals.costPrev);
    const growthSales = calculateGrowth(totals.salesCurr, totals.salesPrev);
    const growthProfit = calculateGrowth(totals.profitCurr, totals.profitPrev);
    let growthMargin = 0;
    if (marginPctPrev === 0) {
      if (marginPctCurr > 0) {
        growthMargin = 100;
      } else if (marginPctCurr < 0) {
        growthMargin = -100;
      } else {
        growthMargin = 0;
      }
    } else if (marginPctPrev < 0) {
      growthMargin = ((marginPctCurr - marginPctPrev) / Math.abs(marginPctPrev)) * 100;
    } else {
      growthMargin = ((marginPctCurr - marginPctPrev) / marginPctPrev) * 100;
    }

    return {
      ...totals,
      marginPctPrev,
      marginPctCurr,
      growthCost,
      growthSales,
      growthProfit,
      growthMargin,
    };
  }, [data]);

  // Create table data structure
  const createTableData = (data) => {
    const columns = [
      { 
        Header: "Mat No", 
        accessor: "matno",
        width: "140px",
        sticky: "left",
        enableHover: false, 
        // eslint-disable-next-line react/prop-types
        Cell: ({ value }) => <div style={{ whiteSpace: 'nowrap' }}>{value || "-"}</div>
      },
      { 
        Header: "Product", 
        accessor: "matname", 
        // eslint-disable-next-line react/prop-types
        Cell: ({ value }) => (
          <div style={{ whiteSpace: 'nowrap' }} title={value || "-"}>
            {truncateText(value)}
          </div>
        )
      },
      { 
        Header: "UOM", 
        accessor: "uom", 
        // eslint-disable-next-line react/prop-types
        Cell: ({ value }) => <div style={{ whiteSpace: 'nowrap' }}>{value || "-"}</div>
      },
      { 
        Header: `${yearCurr || "Curr"} Qty`, 
        accessor: "qty_curr", 
        // eslint-disable-next-line react/prop-types
        Cell: ({ value }) => <div style={{ whiteSpace: 'nowrap', textAlign: 'right' }}>{formatNumber(value)}</div>
      },
      { 
        Header: `${yearCurr || "Curr"} Cost`, 
        accessor: "cost_curr", 
        // eslint-disable-next-line react/prop-types
        Cell: ({ value }) => <div style={{ whiteSpace: 'nowrap', textAlign: 'right' }}>{formatNumber(value)}</div>
      },
      { 
        Header: `${yearCurr || "Curr"} Sales`, 
        accessor: "sales_curr", 
        // eslint-disable-next-line react/prop-types
        Cell: ({ value }) => <div style={{ whiteSpace: 'nowrap', textAlign: 'right' }}>{formatNumber(value)}</div>
      },
      { 
        Header: `${yearCurr || "Curr"} Margin`, 
        accessor: "profit_curr", 
        // eslint-disable-next-line react/prop-types
        Cell: ({ value }) => (
          <div style={{ whiteSpace: 'nowrap', textAlign: 'right' }}>
            <SoftTypography variant="caption" color={Number(value || 0) >= 0 ? "success" : "softRad"}>
              {currency(value || 0)}
            </SoftTypography>
          </div>
        )
      },
      { 
        Header: `${yearCurr || "Curr"} Margin %`, 
        accessor: "margin_pct_curr", 
        // eslint-disable-next-line react/prop-types
        Cell: ({ value }) => (
          <div style={{ whiteSpace: 'nowrap', textAlign: 'right' }}>
            <SoftTypography variant="caption" color={Number(value || 0) >= 0 ? "success" : "softRad"}>
              {pct(value || 0)}
            </SoftTypography>
          </div>
        )
      },
      { 
        Header: `${yearPrev || "Prev"} Qty`, 
        accessor: "qty_prev", 
        // eslint-disable-next-line react/prop-types
        Cell: ({ value }) => <div style={{ whiteSpace: 'nowrap', textAlign: 'right' }}>{formatNumber(value)}</div>
      },
      { 
        Header: `${yearPrev || "Prev"} Cost`, 
        accessor: "cost_prev", 
        // eslint-disable-next-line react/prop-types
        Cell: ({ value }) => <div style={{ whiteSpace: 'nowrap', textAlign: 'right' }}>{formatNumber(value)}</div>
      },
      { 
        Header: `${yearPrev || "Prev"} Sales`, 
        accessor: "sales_prev", 
        // eslint-disable-next-line react/prop-types
        Cell: ({ value }) => <div style={{ whiteSpace: 'nowrap', textAlign: 'right' }}>{formatNumber(value)}</div>
      },
      { 
        Header: `${yearPrev || "Prev"} Margin`, 
        accessor: "profit_prev", 
        // eslint-disable-next-line react/prop-types
        Cell: ({ value, row }) => (
          <div style={{ whiteSpace: 'nowrap', textAlign: 'right' }}>
            <SoftTypography variant="caption" color={Number(value || 0) >= 0 ? "success" : "softRad"}>
              {currency(value || 0)}
            </SoftTypography>
          </div>
        )
      },
      { 
        Header: `${yearPrev || "Prev"} Margin %`, 
        accessor: "margin_pct_prev", 
        // eslint-disable-next-line react/prop-types
        Cell: ({ value }) => (
          <div style={{ whiteSpace: 'nowrap', textAlign: 'right' }}>
            <SoftTypography variant="caption" color={Number(value || 0) >= 0 ? "success" : "softRad"}>
              {pct(value || 0)}
            </SoftTypography>
          </div>
        )
      },
    ];

    if (!Array.isArray(data)) {
      return { columns, rows: [] };
    }

    const rows = data.map((item) => ({
      matno: item?.matno || "-",
      matname: item?.matname || "-",
      uom: item?.uom || "-",
      qty_prev: item?.qty_prev || 0,
      cost_prev: item?.cost_prev || 0,
      sales_prev: item?.sales_prev || 0,
      profit_prev: item?.profit_prev || 0,
      margin_pct_prev: item?.margin_pct_prev || 0,
      qty_curr: item?.qty_curr || 0,
      cost_curr: item?.cost_curr || 0,
      sales_curr: item?.sales_curr || 0,
      profit_curr: item?.profit_curr || 0,
      margin_pct_curr: item?.margin_pct_curr || 0,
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
        <SoftTypography variant="h6" color="error">
          {error}
        </SoftTypography>
      </SoftBox>
    );
  }

  if (!data || data.length === 0) {
    return (
      <SoftBox display="flex" justifyContent="center" alignItems="center" py={4}>
        <SoftTypography variant="h6" color="secondary">
          ไม่พบข้อมูลสินค้าสำหรับลูกค้านี้
        </SoftTypography>
      </SoftBox>
    );
  }

  // Export to Excel
  const exportToExcel = () => {
    if (!data || data.length === 0) return;

    // Prepare data for Excel
    const headers = [
      "Mat No", "Product", "UOM",
      `${yearPrev || "Prev"} Qty`, `${yearPrev || "Prev"} Cost`, `${yearPrev || "Prev"} Sales`, `${yearPrev || "Prev"} Margin`, `${yearPrev || "Prev"} Margin %`,
      `${yearCurr || "Curr"} Qty`, `${yearCurr || "Curr"} Cost`, `${yearCurr || "Curr"} Sales`, `${yearCurr || "Curr"} Margin`, `${yearCurr || "Curr"} Margin %`
    ];
    
    const rows = data.map(item => [
      item.matno || "",
      item.matname || "",
      item.uom || "",
      item.qty_prev || 0,
      item.cost_prev || 0,
      item.sales_prev || 0,
      item.profit_prev || 0,
      item.margin_pct_prev || 0,
      item.qty_curr || 0,
      item.cost_curr || 0,
      item.sales_curr || 0,
      item.profit_curr || 0,
      item.margin_pct_curr || 0
    ]);

    // Create worksheet
    const worksheetData = [headers, ...rows];
    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);

    // Set column widths
    const columnWidths = [
      { wch: 12 }, // Mat No
      { wch: 40 }, // Product
      { wch: 8 },  // UOM
      { wch: 12 }, // Qty Prev
      { wch: 15 }, // Cost Prev
      { wch: 15 }, // Sales Prev
      { wch: 15 }, // Margin Prev
      { wch: 12 }, // Margin % Prev
      { wch: 12 }, // Qty Curr
      { wch: 15 }, // Cost Curr
      { wch: 15 }, // Sales Curr
      { wch: 15 }, // Margin Curr
      { wch: 12 }  // Margin % Curr
    ];
    worksheet['!cols'] = columnWidths;

    // Create workbook and add worksheet
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Customer Products");

    // Generate Excel file and download
    const fileName = `customer-products-${custno}-${new Date().toISOString().split('T')[0]}.xlsx`;
    XLSX.writeFile(workbook, fileName);
  };

  return (
    <>
      {/* Filter Summary, Totals and Export Button */}
      <SoftBox p={3} lineHeight={1}>
        {/* Filter Summary */}
        <SoftBox mt={0}>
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
                      Total ({yearPrev || "Prev"})
                    </SoftTypography>
                    <SoftBox display="flex" flexDirection="column" gap={0.8}>
                      <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                        <SoftTypography variant="caption" color="white" fontWeight="medium">
                          AMTs:
                        </SoftTypography>
                        <SoftTypography variant="caption" color="white" fontWeight="bold">
                          {formatNumber(calculateTotals.salesPrev)}
                        </SoftTypography>
                      </SoftBox>
                      <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                        <SoftTypography variant="caption" color="white" fontWeight="medium">
                          Cost:
                        </SoftTypography>
                        <SoftTypography variant="caption" color="white" fontWeight="bold">
                          {formatNumber(calculateTotals.costPrev)}
                        </SoftTypography>
                      </SoftBox>
                      <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                        <SoftTypography variant="caption" color="white" fontWeight="medium">
                          Profit:
                        </SoftTypography>
                        <SoftTypography 
                          variant="caption" 
                          fontWeight="bold"
                          sx={{ color: calculateTotals.profitPrev >= 0 ? '#82d616' : '#ef9a9a' }}
                        >
                          {formatNumber(calculateTotals.profitPrev)}
                        </SoftTypography>
                      </SoftBox>
                      <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                        <SoftTypography variant="caption" color="white" fontWeight="medium">
                          Margin:
                        </SoftTypography>
                        <SoftTypography 
                          variant="caption" 
                          fontWeight="bold"
                          sx={{ color: calculateTotals.marginPctPrev >= 0 ? '#82d616' : '#ef9a9a' }}
                        >
                          {formatPercent(calculateTotals.marginPctPrev)}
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
                      Total ({yearCurr || "Curr"})
                    </SoftTypography>
                    <SoftBox display="flex" flexDirection="column" gap={0.8}>
                      <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                        <SoftTypography variant="caption" color="white" fontWeight="medium">
                          AMTs:
                        </SoftTypography>
                        <SoftTypography variant="caption" color="white" fontWeight="bold">
                          {formatNumber(calculateTotals.salesCurr)}
                        </SoftTypography>
                      </SoftBox>
                      <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                        <SoftTypography variant="caption" color="white" fontWeight="medium">
                          Cost:
                        </SoftTypography>
                        <SoftTypography variant="caption" color="white" fontWeight="bold">
                          {formatNumber(calculateTotals.costCurr)}
                        </SoftTypography>
                      </SoftBox>
                      <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                        <SoftTypography variant="caption" color="white" fontWeight="medium">
                          Profit:
                        </SoftTypography>
                        <SoftTypography 
                          variant="caption" 
                          fontWeight="bold"
                          sx={{ color: calculateTotals.profitCurr >= 0 ? '#82d616' : '#ef9a9a' }}
                        >
                          {formatNumber(calculateTotals.profitCurr)}
                        </SoftTypography>
                      </SoftBox>
                      <SoftBox display="flex" justifyContent="space-between" alignItems="center">
                        <SoftTypography variant="caption" color="white" fontWeight="medium">
                          Margin:
                        </SoftTypography>
                        <SoftTypography 
                          variant="caption" 
                          fontWeight="bold"
                          sx={{ color: calculateTotals.marginPctCurr >= 0 ? '#82d616' : '#ef9a9a' }}
                        >
                          {formatPercent(calculateTotals.marginPctCurr)}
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
                          {calculateTotals.growthSales >= 0 ? (
                            <ArrowUpward color="success" size="16px" />
                          ) : (
                            <ArrowDownward color="softRad" size="16px" />
                          )}
                          <SoftTypography 
                            variant="caption" 
                            fontWeight="bold"
                            sx={{ color: calculateTotals.growthSales >= 0 ? '#82d616' : '#f83f27' }}
                          >
                            {formatPercent(calculateTotals.growthSales)}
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
                  disabled={!data || data.length === 0}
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
        table={createTableData(data || [])} 
        canSearch 
        bodyHeight="615px"
        enableOverflow={true}
        showVerticalBorders={false}
        tableLayout="auto"
        entriesPerPage={{
          defaultValue: 10,
          entries: [10, 20, 50, 100]
        }}
      />
    </>
  );
}

// Typechecking props
CustomerProductsTable.propTypes = {
  custno: PropTypes.string,
  custname: PropTypes.string,
};

export default CustomerProductsTable;

