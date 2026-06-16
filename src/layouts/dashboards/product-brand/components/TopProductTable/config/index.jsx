/**
=========================================================
* Mini Doughnut Config for TopProductTable
=========================================================
*/

// Soft UI Dashboard PRO React base styles
import colors from "assets/theme/base/colors";

const { gradients } = colors;

function miniDoughnutConfig(percent = 0, colorKey = "info") {
  const safePercent = Number.isFinite(percent) ? Math.max(0, Math.min(percent, 100)) : 0;
  const mainColor = gradients[colorKey]?.main || gradients.info.main;

  const data = {
    labels: ["progress", "remaining"],
    datasets: [
      {
        data: [safePercent, 100 - safePercent],
        backgroundColor: [mainColor, "#ebeff4"],
        borderWidth: 0,
        cutout: "75%",
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { enabled: false } },
    elements: { arc: { borderWidth: 0, borderRadius: 0 } },
  };

  return { data, options };
}

export default miniDoughnutConfig;
