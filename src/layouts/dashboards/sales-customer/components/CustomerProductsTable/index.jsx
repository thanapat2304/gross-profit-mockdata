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

// Soft UI Dashboard PRO React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import { fetchCustomerProducts, fetchTopCustomers } from "mock/api";

// Icons
import Basket from "examples/Icons/Basket";

/** Margin % = profit / amts × 100 (amts = 0 → 0) */
function computeMarginPercent(amts, profit) {
  const a = Number(amts) || 0;
  if (a === 0) return 0;
  return ((Number(profit) || 0) / a) * 100;
}

function CustomerProductsTable({ title = "Customer Products", custno = null, height = "420px" }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [customerName, setCustomerName] = useState("");

  useEffect(() => {
    if (!custno) {
      setProducts([]);
      setCustomerName("");
      return;
    }

    async function loadProducts() {
      setLoading(true);
      try {
        const json = await fetchCustomerProducts(custno);
        const data = Array.isArray(json?.data) ? json.data : [];
        setProducts(data);

        try {
          const custJson = await fetchTopCustomers();
          const allCustomers = [...(custJson?.sales || []), ...(custJson?.profit || [])];
          const customer = allCustomers.find((c) => c.custno === custno);
          if (customer) {
            setCustomerName(customer.custname || customer.custno);
          } else {
            setCustomerName(custno);
          }
        } catch (e) {
          setCustomerName(custno);
        }
      } catch (e) {
        console.error("Error loading customer products:", e);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, [custno]);

  const renderItems = products.length > 0 ? (
    products.map((product, key) => {
      const amtsText = (Number(product.amts) || 0).toLocaleString("th-TH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
      const marginPct = computeMarginPercent(product.amts, product.profit);
      const marginText =
        Math.abs(marginPct) >= 100 ? `${marginPct.toFixed(0)}%` : `${marginPct.toFixed(1)}%`;
      const qtysText = (Number(product.qtys) || 0).toLocaleString("th-TH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });

      return (
        <SoftBox key={`${product.matno}-${key}`}>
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
              borderBottom: key < products.length - 1 ? "1px solid rgba(235, 235, 235, 0.18)" : "none",
              borderBottomLeftRadius: key < products.length - 1 ? 0 : undefined,
              borderBottomRightRadius: key < products.length - 1 ? 0 : undefined,
              "&:hover": {
                backgroundColor: "rgba(0,0,0,0.02)",
              },
            }}
          >
            <SoftBox display="flex" flexDirection="column" flex={1} minWidth={0} sx={{ pr: 1, overflow: "hidden" }}>
              <SoftTypography variant="button" color="text" fontWeight="medium" gutterBottom noWrap sx={{ overflow: "hidden", textOverflow: "ellipsis" }}>
                {product.matno}
              </SoftTypography>
              <SoftTypography variant="caption" color="text" noWrap sx={{ overflow: "hidden", textOverflow: "ellipsis" }}>
                {product.matdesc || "-"}
              </SoftTypography>
              {product.brands && (
                <SoftTypography variant="caption" color="text" noWrap sx={{ opacity: 0.7, mt: 0.25, overflow: "hidden", textOverflow: "ellipsis" }}>
                  Brand: {product.brands}
                </SoftTypography>
              )}
            </SoftBox>
            <SoftBox display="flex" flexDirection="column" alignItems="flex-end" minWidth={0} sx={{ flexShrink: 0, gap: 0.5 }}>
              <SoftBox display="flex" alignItems="center" gap={0.5} mb={0.5}>
                <SoftTypography variant="caption" color="text" sx={{ opacity: 0.7 }}>
                  Q:
                </SoftTypography>
                <SoftTypography variant="caption" color="text" fontWeight="medium">
                  {qtysText} {product.uoms || ""}
                </SoftTypography>
              </SoftBox>
              <SoftBox display="flex" alignItems="center" gap={0.5} mb={0.5}>
                <SoftTypography variant="caption" color="text" sx={{ opacity: 0.7 }}>
                  A:
                </SoftTypography>
                <SoftTypography variant="caption" color="text" fontWeight="medium">
                  ฿ {amtsText}
                </SoftTypography>
              </SoftBox>
              <SoftBox display="flex" alignItems="center" gap={0.5}>
                <SoftTypography variant="caption" color="text" sx={{ opacity: 0.7 }}>
                  Margin:
                </SoftTypography>
                <SoftTypography variant="caption" color={marginPct >= 0 ? "success" : "error"} fontWeight="medium">
                  {marginText}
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
          {custno ? (loading ? "Loading..." : "No products found") : "Select a customer to view products"}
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
          {customerName && (
            <SoftTypography variant="caption" color="text" sx={{ opacity: 0.7, mt: 0.5, display: "block" }}>
              Customer: {customerName} ({custno})
            </SoftTypography>
          )}
        </SoftBox>
      </SoftBox>
      <SoftBox p={2}>
        {/* Fixed column headers */}
        {products.length > 0 && (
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
                Product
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

// Typechecking props for the CustomerProductsTable
CustomerProductsTable.propTypes = {
  title: PropTypes.string,
  custno: PropTypes.string,
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

export default CustomerProductsTable;

