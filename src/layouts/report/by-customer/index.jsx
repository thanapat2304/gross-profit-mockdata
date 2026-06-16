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

import { useState, useEffect, useMemo } from "react";
import * as XLSX from "xlsx";

// @mui material components
import Card from "@mui/material/Card";

// Soft UI Dashboard PRO React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";

// Soft UI Dashboard PRO React example components
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";

import { fetchByCustomerSummary } from "mock/api";

// Components
import ByCustomerTable from "./components/ByCustomerTable";
import CustomerProductsTable from "./components/CustomerProductsTable";

function ByCustomerOne() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSalesman, setSelectedSalesman] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await fetchByCustomerSummary();
        setData(result.data || []);
      } catch (err) {
        setError(err.message || "เกิดข้อผิดพลาดในการโหลดข้อมูล");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Get unique customer types for filter
  const salesmanOptions = useMemo(() => {
    const types = [...new Set(data.map(item => item.cust_type).filter(Boolean))];
    return types.map(type => ({ value: type, label: type }));
  }, [data]);

  // Filter data based on selected customer type
  const filteredTableData = useMemo(() => {
    if (!selectedSalesman) {
      return data;
    }
    return data.filter(item => item.cust_type === selectedSalesman);
  }, [data, selectedSalesman]);

  // Handle salesman change
  const handleSalesmanChange = (option) => {
    setSelectedSalesman(option ? option.value : null);
  };

  // Handle row click
  const handleRowClick = (row) => {
    if (row && row.custno) {
      setSelectedCustomer({ value: row.custno, label: `${row.custno} - ${row.custname || ""}`.trim() });
    }
  };

  // Export to Excel
  const exportToExcel = () => {
    if (!filteredTableData || filteredTableData.length === 0) return;

    // Prepare data for Excel
    const headers = [
      "รหัสลูกค้า", "ชื่อลูกค้า", "ประเภทลูกค้า",
      "ยอดขาย (ปีปัจจุบัน)", "ต้นทุน (ปีปัจจุบัน)", "กำไร (ปีปัจจุบัน)", "Margin % (ปีปัจจุบัน)",
      "ยอดขาย (ปีที่แล้ว)", "ต้นทุน (ปีที่แล้ว)", "กำไร (ปีที่แล้ว)", "Margin % (ปีที่แล้ว)"
    ];
    
    const rows = filteredTableData.map(item => [
      item.custno || "",
      item.custname || "",
      item.cust_type || "",
      item.amts_now || 0,
      item.cost_now || 0,
      item.profit_now || 0,
      item.margin_now || 0,
      item.amts_late || 0,
      item.cost_late || 0,
      item.profit_late || 0,
      item.margin_late || 0
    ]);

    // Create worksheet
    const worksheetData = [headers, ...rows];
    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);

    // Set column widths
    const columnWidths = [
      { wch: 15 }, // รหัสลูกค้า
      { wch: 40 }, // ชื่อลูกค้า
      { wch: 20 }, // ประเภทลูกค้า
      { wch: 18 }, // ยอดขาย (ปีปัจจุบัน)
      { wch: 18 }, // ต้นทุน (ปีปัจจุบัน)
      { wch: 18 }, // กำไร (ปีปัจจุบัน)
      { wch: 15 }, // Margin % (ปีปัจจุบัน)
      { wch: 18 }, // ยอดขาย (ปีที่แล้ว)
      { wch: 18 }, // ต้นทุน (ปีที่แล้ว)
      { wch: 18 }, // กำไร (ปีที่แล้ว)
      { wch: 15 }  // Margin % (ปีที่แล้ว)
    ];
    worksheet['!cols'] = columnWidths;

    // Create workbook and add worksheet
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "By Customer Summary");

    // Generate Excel file and download
    const fileName = `by-customer-summary-${new Date().toISOString().split('T')[0]}.xlsx`;
    XLSX.writeFile(workbook, fileName);
  };

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <SoftBox pt={6} pb={3}>
        <Card>
          <SoftBox p={3} lineHeight={1} textAlign="center">
            <SoftTypography variant="h5" fontWeight="medium">
              OverAll Margin Report
            </SoftTypography>
            <SoftTypography variant="button" fontWeight="regular" color="text">
              รายงานสรุปภาพรวมกำไรขั้นต้น (Margin)
            </SoftTypography>
          </SoftBox>
          <ByCustomerTable
            data={data}
            loading={loading}
            error={error}
            filteredTableData={filteredTableData}
            selectedSalesman={selectedSalesman}
            handleSalesmanChange={handleSalesmanChange}
            salesmanOptions={salesmanOptions}
            exportToExcel={exportToExcel}
            onRowClick={handleRowClick}
          />
        </Card>
        
        {/* Product List Table */}
        {selectedCustomer && (
          <Card sx={{ mt: 3 }}>
            <SoftBox p={3} lineHeight={1} textAlign="center">
              <SoftTypography variant="h5" fontWeight="medium">
                Products Purchased By The Customer (รายการสินค้าที่ลูกค้าซื้อ)
              </SoftTypography>
              <SoftTypography variant="button" fontWeight="regular" color="text">
                {selectedCustomer.label}
              </SoftTypography>
            </SoftBox>
            <CustomerProductsTable 
              custno={selectedCustomer.value} 
              custname={selectedCustomer.label}
            />
          </Card>
        )}
      </SoftBox>
      <Footer />
    </DashboardLayout>
  );
}

export default ByCustomerOne;
