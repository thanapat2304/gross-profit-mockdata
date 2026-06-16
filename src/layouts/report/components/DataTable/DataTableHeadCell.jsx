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
import Icon from "@mui/material/Icon";

// Soft UI Dashboard PRO React components
import SoftBox from "components/SoftBox";

// Soft UI Dashboard PRO React base styles
import colors from "assets/theme/base/colors";
import borders from "assets/theme/base/borders";

const stickyStyles = (position) => {
  if (position === "left") {
    return {
      position: "sticky",
      left: 0,
      zIndex: 15,
      backgroundColor: "dark.main",
      boxShadow: "2px 0 4px rgba(0, 0, 0, 0.12)",
    };
  }
  if (position === "right") {
    return {
      position: "sticky",
      right: 0,
      zIndex: 15,
      backgroundColor: "dark.main",
      boxShadow: "-2px 0 4px rgba(0, 0, 0, 0.12)",
    };
  }
  return {};
};

function DataTableHeadCell({
  width = "auto",
  children,
  sorted = "none",
  align = "left",
  sticky = null,
  stickyOffset = 0,
  ...rest
}) {
  const { light } = colors;
  const { borderWidth } = borders;

  return (
    <SoftBox
      component="th"
      width={width}
      borderBottom={`${borderWidth[1]} solid ${light.main}`}
      py={1.5}
      px={3}
      sx={{
        minWidth: typeof width === 'object' ? width.xs : undefined,
        maxWidth: typeof width === 'object' ? width.xs : undefined,
        ...(sticky && { ...stickyStyles(sticky), ...(sticky === "left" ? { left: stickyOffset } : { right: stickyOffset }) }),
      }}
    >
      <SoftBox
        {...rest}
        position="relative"
        textAlign={align}
        color="light"
        sx={({ typography: { size, fontWeightBold } }) => ({
          fontSize: size.xxs,
          fontWeight: fontWeightBold,
          textTransform: "uppercase",
          cursor: sorted && "pointer",
          userSelect: sorted && "none",
          fontSize: size.xxs,
          fontWeight: fontWeightBold,
          textTransform: "uppercase",
          cursor: sorted && "pointer",
          userSelect: sorted && "none",
        })}
      >
        {children}
        {sorted && (
          <SoftBox
            position="absolute"
            top={0}
            right={align !== "right" ? "16px" : 0}
            left={align === "right" ? "-5px" : "unset"}
            sx={({ typography: { size } }) => ({
              fontSize: size.lg,
            })}
          >
            <SoftBox
              position="absolute"
              top={-6}
              color={sorted === "asce" ? "text" : "secondary"}
              opacity={sorted === "asce" ? 1 : 0.5}
            >
              <Icon>arrow_drop_up</Icon>
            </SoftBox>
            <SoftBox
              position="absolute"
              top={0}
              color={sorted === "desc" ? "text" : "secondary"}
              opacity={sorted === "desc" ? 1 : 0.5}
            >
              <Icon>arrow_drop_down</Icon>
            </SoftBox>
          </SoftBox>
        )}
      </SoftBox>
    </SoftBox>
  );
}


// Typechecking props for the DataTableHeadCell
DataTableHeadCell.propTypes = {
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number, PropTypes.object]),
  children: PropTypes.node.isRequired,
  sorted: PropTypes.oneOf([false, "none", "asce", "desc"]),
  align: PropTypes.oneOf(["left", "right", "center"]),
  sticky: PropTypes.oneOf(["left", "right", null]),
  stickyOffset: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
};

export default DataTableHeadCell;
