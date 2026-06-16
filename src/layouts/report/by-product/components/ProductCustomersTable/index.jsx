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
import CircularProgress from "@mui/material/CircularProgress";

// Soft UI Dashboard PRO React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import { fetchProductCustomers, fetchTopProductReport } from "mock/api";

// Icons
import Basket from "examples/Icons/Basket";

function ProductCustomersTable({ title = "Product Customers", matno = null, height = "420px" }) {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [productName, setProductName] = useState("");

  useEffect(() => {
    if (!matno) {
      setCustomers([]);
      setProductName("");
      return;
    }

    async function loadCustomers() {
      setLoading(true);
      try {
        const json = await fetchProductCustomers(matno);
        const data = Array.isArray(json?.data) ? json.data : [];
        setCustomers(data);

        try {
          const productJson = await fetchTopProductReport();
          const allProducts = [...(productJson?.sales || []), ...(productJson?.profit || [])];
          const product = allProducts.find((p) => p.matno === matno);
          if (product) {
            setProductName(product.matdesc || product.matno);
          } else {
            setProductName(matno);
          }
        } catch (e) {
          setProductName(matno);
        }
      } catch (e) {
        console.error("Error loading product customers:", e);
        setCustomers([]);
      } finally {
        setLoading(false);
      }
    }

    loadCustomers();
  }, [matno]);

  // Show loading state
  if (loading && matno) {
    return (
      <Card>
        <SoftBox pt={1} px={2}>
          <SoftBox mb={1}>
            <SoftTypography variant="h6" color="light">
              {title}
            </SoftTypography>
            {productName && (
              <SoftTypography variant="caption" color="text" sx={{ opacity: 0.7, mt: 0.5, display: "block" }}>
                Product: {productName} ({matno})
              </SoftTypography>
            )}
          </SoftBox>
        </SoftBox>
        <SoftBox 
          p={2}
          sx={{ 
            height: typeof height === "number" ? `${height}px` : height,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            minHeight: typeof height === "number" ? `${height}px` : height,
          }}
        >
          <SoftBox
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            gap={2}
          >
            <CircularProgress color="info" size={48} />
            <SoftTypography variant="body2" color="text" sx={{ opacity: 0.7, textAlign: "center", fontWeight: "medium" }}>
              Loading customers...
            </SoftTypography>
          </SoftBox>
        </SoftBox>
      </Card>
    );
  }

  const renderItems = customers.length > 0 ? (
    customers.map((customer, key) => {
      const profitText = (Number(customer.profit) || 0).toLocaleString("th-TH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
      const qtysText = (Number(customer.qtys) || 0).toLocaleString("th-TH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
      // Calculate margin percentage: (profit / amts) * 100
      const amts = Number(customer.amts) || 0;
      const profit = Number(customer.profit) || 0;
      const marginPercent = amts > 0 ? (profit / amts) * 100 : 0;
      const marginText = marginPercent.toLocaleString("th-TH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }) + "%";

      return (
        <SoftBox key={`${customer.custno}-${key}`}>
          <SoftBox
            component="li"
            display="flex"
            justifyContent="space-between"
            alignItems="flex-start"
            borderRadius="lg"
            py={1.5}
            pr={2}
            pl={1}
            sx={{
              borderBottom: key < customers.length - 1 ? "1px solid rgba(235, 235, 235, 0.18)" : "none",
              borderBottomLeftRadius: key < customers.length - 1 ? 0 : undefined,
              borderBottomRightRadius: key < customers.length - 1 ? 0 : undefined,
              "&:hover": {
                backgroundColor: "rgba(0,0,0,0.02)",
              },
            }}
          >
            <SoftBox display="flex" flexDirection="column" flex={1} minWidth={0} sx={{ pr: 1, overflow: "hidden" }}>
              <SoftTypography variant="button" color="text" fontWeight="medium" gutterBottom noWrap sx={{ overflow: "hidden", textOverflow: "ellipsis" }}>
                {customer.custno}
              </SoftTypography>
              <SoftTypography variant="caption" color="text" noWrap sx={{ overflow: "hidden", textOverflow: "ellipsis" }}>
                {customer.custname || "-"}
              </SoftTypography>
              {customer.end_customer_type && (
                <SoftTypography variant="caption" color="text" noWrap sx={{ opacity: 0.7, mt: 0.25, overflow: "hidden", textOverflow: "ellipsis" }}>
                  Type: {customer.end_customer_type}
                </SoftTypography>
              )}
            </SoftBox>
            <SoftBox display="flex" flexDirection="column" alignItems="flex-end" minWidth={0} sx={{ flexShrink: 0, gap: 0.5 }}>
              <SoftBox display="flex" alignItems="center" gap={0.5} mb={0.5}>
                <SoftTypography variant="caption" color="text" sx={{ opacity: 0.7 }}>
                  Q:
                </SoftTypography>
                <SoftTypography variant="caption" color="text" fontWeight="medium">
                  {qtysText} {customer.uoms || ""}
                </SoftTypography>
              </SoftBox>
              <SoftBox display="flex" alignItems="center" gap={0.5} mb={0.5}>
                <SoftTypography variant="caption" color="text" sx={{ opacity: 0.7 }}>
                  M:
                </SoftTypography>
                <SoftTypography variant="caption" color="text" fontWeight="medium">
                  {marginText}
                </SoftTypography>
              </SoftBox>
              <SoftBox display="flex" alignItems="center" gap={0.5}>
                <SoftTypography variant="caption" color="text" sx={{ opacity: 0.7 }}>
                  P:
                </SoftTypography>
                <SoftTypography variant="caption" color={Number(customer.profit) >= 0 ? "success" : "error"} fontWeight="medium">
                  ฿ {profitText}
                </SoftTypography>
              </SoftBox>
            </SoftBox>
          </SoftBox>
        </SoftBox>
      );
    })
  ) : (
    <SoftBox 
      sx={{ 
        height: typeof height === "number" ? `${height}px` : height,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: typeof height === "number" ? `${height}px` : height,
      }}
    >
      <SoftBox
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        sx={{
          opacity: 0.5,
        }}
      >
        <SoftBox mb={2}>
          <Basket size="64px" color="light" />
        </SoftBox>
        <SoftTypography variant="body2" color="text" sx={{ opacity: 0.7, textAlign: "center", fontWeight: "medium" }}>
          {matno ? (loading ? "Loading..." : "No customers found") : "Select a product to view customers"}
        </SoftTypography>
      </SoftBox>
    </SoftBox>
  );

  return (
    <Card>
      <SoftBox pt={1} px={2}>
        <SoftBox mb={1}>
          <SoftTypography variant="h6" color="light">
            {title}
          </SoftTypography>
          {productName && (
            <SoftTypography variant="caption" color="text" sx={{ opacity: 0.7, mt: 0.5, display: "block" }}>
              Product: {productName} ({matno})
            </SoftTypography>
          )}
        </SoftBox>
      </SoftBox>
      <SoftBox p={2}>
        {/* Fixed column headers */}
        {customers.length > 0 && (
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
            <SoftBox flex={1} minWidth={0} sx={{ overflow: "hidden" }}>
              <SoftTypography variant="caption" color="text" fontWeight="bold">
                Customer
              </SoftTypography>
            </SoftBox>
            <SoftBox display="flex" flexDirection="column" alignItems="flex-end" minWidth={0} sx={{ flexShrink: 0 }}>
              <SoftTypography variant="caption" color="text" fontWeight="bold" textAlign="right">
                Details
              </SoftTypography>
            </SoftBox>
          </SoftBox>
        )}
        <SoftBox sx={{ height, overflowY: "auto" }}>
          <SoftBox component="ul" display="flex" flexDirection="column" p={0} m={0}>
            {renderItems}
          </SoftBox>
        </SoftBox>
      </SoftBox>
    </Card>
  );
}

// Typechecking props for the ProductCustomersTable
ProductCustomersTable.propTypes = {
  title: PropTypes.string,
  matno: PropTypes.string,
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

export default ProductCustomersTable;

