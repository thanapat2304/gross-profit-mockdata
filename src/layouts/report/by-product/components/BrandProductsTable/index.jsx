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

// @mui material components
import CircularProgress from "@mui/material/CircularProgress";

// prop-types is a library for typechecking of props
import PropTypes from "prop-types";

// @mui material components
import Card from "@mui/material/Card";

// Soft UI Dashboard PRO React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import { fetchBrandProducts, fetchTopBrands } from "mock/api";

// Icons
import Basket from "examples/Icons/Basket";

function BrandProductsTable({ title = "Brand Products", brand = null, height = "420px" }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [brandName, setBrandName] = useState("");

  useEffect(() => {
    if (!brand) {
      setProducts([]);
      setBrandName("");
      return;
    }

    async function loadProducts() {
      setLoading(true);
      try {
        const json = await fetchBrandProducts(brand);
        const data = Array.isArray(json?.data) ? json.data : [];
        setProducts(data);

        try {
          const brandJson = await fetchTopBrands();
          const allBrands = [...(brandJson?.sales || []), ...(brandJson?.profit || [])];
          const brandData = allBrands.find((b) => b.brand === brand);
          if (brandData) {
            setBrandName(brandData.brand || brand);
          } else {
            setBrandName(brand);
          }
        } catch (e) {
          setBrandName(brand);
        }
      } catch (e) {
        console.error("Error loading brand products:", e);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, [brand]);

  // Show loading state
  if (loading && brand) {
    return (
      <Card>
        <SoftBox pt={1} px={2}>
          <SoftBox mb={1}>
            <SoftTypography variant="h6" color="light">
              {title}
            </SoftTypography>
            {brandName && (
              <SoftTypography variant="caption" color="text" sx={{ opacity: 0.7, mt: 0.5, display: "block" }}>
                Brand: {brandName}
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
              Loading products...
            </SoftTypography>
          </SoftBox>
        </SoftBox>
      </Card>
    );
  }

  const renderItems = products.length > 0 ? (
    products.map((product, key) => {
      const amtsText = (Number(product.amts) || 0).toLocaleString("th-TH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
      const profitText = (Number(product.profit) || 0).toLocaleString("th-TH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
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
                  P:
                </SoftTypography>
                <SoftTypography variant="caption" color={Number(product.profit) >= 0 ? "success" : "error"} fontWeight="medium">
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
          {brand ? (loading ? "Loading..." : "No products found") : "Select a brand to view products"}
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
          {brandName && (
            <SoftTypography variant="caption" color="text" sx={{ opacity: 0.7, mt: 0.5, display: "block" }}>
              Brand: {brandName}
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

// Typechecking props for the BrandProductsTable
BrandProductsTable.propTypes = {
  title: PropTypes.string,
  brand: PropTypes.string,
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

export default BrandProductsTable;

