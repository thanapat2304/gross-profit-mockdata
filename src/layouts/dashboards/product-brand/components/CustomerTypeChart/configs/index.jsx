/**
=========================================================
* Customer Type Chart Configurations
=========================================================
*/

/* eslint-disable no-dupe-keys */
// Soft UI Dashboard PRO React base styles
import colors from "assets/theme/base/colors";

const { gradients, dark } = colors;

// Generate blue color palette (สีฟ้าไล่ระดับตามรูปภาพ)
const generateColors = (count) => {
  // สีฟ้าไล่ระดับจากอ่อนไปเข้ม
  const blueShades = [
    "#B3E5FC", // light blue
    "#81D4FA", 
    "#4FC3F7",
    "#29B6F6",
    "#03A9F4",
    "#0288D1", // medium blue
    "#0277BD",
    "#01579B",
    "#014D7A",
    "#013D5F",
    "#012E45",
    "#001F2E", // dark blue
  ];
  
  // ถ้ามีมากกว่า 12 ให้วนซ้ำ
  const colors = [];
  for (let i = 0; i < count; i++) {
    colors.push(blueShades[i % blueShades.length]);
  }
  
  return colors;
};

function configs(labels, datasets, cutout = 0) {
  const backgroundColors = generateColors(labels.length);

  return {
    data: {
      labels,
      datasets: [
        {
          label: datasets.label || "Customer Types",
          weight: 9,
          cutout,
          tension: 0.9,
          pointRadius: 2,
          borderWidth: 1.2,
          borderColor: backgroundColors.map(() => "#ffffff"),
          backgroundColor: backgroundColors,
          fill: false,
          data: datasets.data,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      layout: {
        padding: {
          top: 20,
          right: 40,
          bottom: 20,
          left: 40,
        },
      },
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const label = context.label || "";
              const value = context.parsed || 0;
              const total = context.dataset.data.reduce((a, b) => a + b, 0);
              const percentage = total > 0 ? ((value / total) * 100).toFixed(2) : 0;
              return `${label}: ${value.toLocaleString()} (${percentage}%)`;
            },
          },
        },
      },
      interaction: {
        intersect: false,
        mode: "index",
      },
    },
  };
}

export default configs;
