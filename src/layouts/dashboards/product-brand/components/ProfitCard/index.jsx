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

// @mui icons-material
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";

// Icons
import ShoppingBagSpeed from "examples/Icons/ShoppingBagSpeed";

// Soft UI Dashboard PRO React components
import SoftBox from "components/SoftBox";
import SoftTypography from "components/SoftTypography";

// Soft UI Dashboard PRO React base styles
import colors from "assets/theme/base/colors";

function ProfitCard({ 
  label = "Total Profit",
  value = "$1,783",
  backgroundColor,
  icon: IconComponent = ShoppingBagSpeed
}) {
  // Determine background color
  let cardBgColor = "white";
  if (backgroundColor) {
    if (colors[backgroundColor]) {
      cardBgColor = colors[backgroundColor].main;
    } else if (typeof backgroundColor === 'string' && backgroundColor.startsWith('#')) {
      cardBgColor = backgroundColor;
    } else {
      cardBgColor = backgroundColor;
    }
  }

  return (
    <Card sx={{ backgroundColor: cardBgColor }}>
      <SoftBox p={3} display="flex" justifyContent="space-between" alignItems="center">
        {/* Left side - Text */}
        <SoftBox display="flex" flexDirection="column">
          <SoftTypography variant="h6" color="light" fontWeight="regular" sx={{ opacity: 0.7 }} mb={0.5}>
            {label}
          </SoftTypography>
          <SoftTypography variant="h4" fontWeight="bold" color="text">
            {value}
          </SoftTypography>
        </SoftBox>

        {/* Right side - Icon */}
        <SoftBox
          display="flex"
          justifyContent="center"
          alignItems="center"
        >
          {(() => {
            // Check if it's a custom icon (has size prop in propTypes) or is ShoppingBagSpeed
            const isCustomIcon = IconComponent === ShoppingBagSpeed || 
              (IconComponent && IconComponent.propTypes && IconComponent.propTypes.size);
            
            if (isCustomIcon) {
              // Custom icon (like ShoppingBagSpeed) - uses size and color props
              return <IconComponent size="2.5rem" color="light" />;
            } else {
              // Material-UI icon - uses sx prop
              return <IconComponent sx={{ width: "2.5rem", height: "2.5rem", color: "#dadadaff" }} />;
            }
          })()}
        </SoftBox>
      </SoftBox>
    </Card>
  );
}

// Typechecking props for the ProfitCard
ProfitCard.propTypes = {
  label: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  backgroundColor: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.oneOf(["primary", "secondary", "info", "success", "warning", "error", "dark", "light", "white"]),
  ]),
  icon: PropTypes.elementType,
};

export default ProfitCard;

