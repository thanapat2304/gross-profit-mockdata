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

// prop-types is a library for typechecking of props
import PropTypes from "prop-types";

// @mui material components
import Card from "@mui/material/Card";

// Soft UI Dashboard PRO React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";
import SoftAvatar from "components/SoftAvatar";

// Image
import jira from "assets/images/small-logos/logo-jira.svg";

function TopBrandTable({ title, categories, height = 300, image = "" }) {
  const renderItems = categories.map(({ name, description, sales, growth }, key) => (
    <SoftBox key={`${name}-${key}`}>
      <SoftBox
        component="li"
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        borderRadius="lg"
        py={1.5}
        pr={2}
        pl={1}
        sx={{
          borderBottom: key < categories.length - 1 ? "1px solid rgba(235, 235, 235, 0.18)" : "none",
          borderBottomLeftRadius: key < categories.length - 1 ? 0 : undefined,
          borderBottomRightRadius: key < categories.length - 1 ? 0 : undefined,
          "&:hover": {
            backgroundColor: "rgba(0,0,0,0.02)",
          }
        }}
      >
      <SoftBox display="flex" alignItems="center" flex={1} minWidth={0}>
        <SoftBox mr={1}>
          <SoftAvatar src={jira} size="sm" alt="title" />
        </SoftBox>
        <SoftBox display="flex" flexDirection="column" flex={1} minWidth={0}>
          <SoftTypography variant="button" color="text" fontWeight="medium" gutterBottom noWrap sx={{ overflow: "hidden", textOverflow: "ellipsis", maxWidth: "100%" }}>
            {name}
          </SoftTypography>
          <SoftTypography variant="caption" color="text" noWrap sx={{ overflow: "hidden", textOverflow: "ellipsis", maxWidth: "100%" }}>
            {description} {growth}
          </SoftTypography>
        </SoftBox>
      </SoftBox>
      <SoftBox display="flex" justifyContent="center" minWidth={0} sx={{ flex: "0 0 90px" }}>
        <SoftTypography variant="caption" color="text" textAlign="right" sx={{ width: "100%" }}>
          ฿ {sales}
        </SoftTypography>
      </SoftBox>
      </SoftBox>
    </SoftBox>
  ));

  return (
    <Card>
      <SoftBox pt={1} px={2}>
        <SoftTypography variant="h6" fontWeight="medium" textTransform="capitalize" color="text">
          {title}
        </SoftTypography>
      </SoftBox>
      <SoftBox p={2}>
        <SoftBox sx={{ height, overflowY: "auto" }}>
          <SoftBox component="ul" display="flex" flexDirection="column" p={0} m={0}>
            {renderItems}
          </SoftBox>
        </SoftBox>
      </SoftBox>
    </Card>
  );
}

// Typechecking props for the TopBrandTable
TopBrandTable.propTypes = {
  title: PropTypes.string.isRequired,
  image: PropTypes.string,
  categories: PropTypes.arrayOf(PropTypes.object).isRequired,
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

export default TopBrandTable;
