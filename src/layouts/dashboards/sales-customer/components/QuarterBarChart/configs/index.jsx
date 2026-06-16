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

// Soft UI Dashboard PRO React base styles
import typography from "assets/theme/base/typography";

function configs(labels, datasets, isMobile = false) {
  return {
    data: {
      labels,
      datasets: [...datasets],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      layout: {
        padding: {
          top: isMobile ? 5 : 10,
          right: isMobile ? 5 : 10,
          bottom: isMobile ? 0 : 1,
          left: isMobile ? 5 : 10,
        },
      },
      animation: {
        duration: 1000,
        easing: "easeInOutQuart",
        delay: (context) => {
          let delay = 0;
          if (context.type === "data" && context.mode === "default") {
            delay = context.dataIndex * 100 + context.datasetIndex * 50;
          }
          return delay;
        },
      },
      plugins: {
        legend: {
          display: true,
          position: isMobile ? "bottom" : "top",
          align: isMobile ? "center" : "end",
          labels: {
            usePointStyle: true,
            pointStyle: "circle",
            padding: isMobile ? 10 : 20,
            font: {
              size: isMobile ? 10 : 12,
              family: typography.fontFamily,
              weight: "500",
            },
            color: "#9ca2b7",
            boxWidth: isMobile ? 8 : 12,
            boxHeight: isMobile ? 8 : 12,
            generateLabels: (chart) => {
              const original = chart.constructor.defaults.plugins.legend.labels.generateLabels;
              const labels = original(chart);
              labels.forEach((label, index) => {
                // ใช้สีจาก dataset.legendColor ถ้ามี หรือ fallback ไปใช้ strokeStyle
                const dataset = chart.data.datasets[index];
                if (dataset && dataset.legendColor) {
                  label.fillStyle = dataset.legendColor;
                  label.strokeStyle = dataset.legendColor;
                } else {
                  label.fillStyle = label.strokeStyle;
                }
                label.lineWidth = 0;
              });
              return labels;
            },
          },
        },
        tooltip: {
          enabled: true,
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          padding: isMobile ? 8 : 12,
          titleFont: {
            size: isMobile ? 11 : 13,
            family: typography.fontFamily,
            weight: "600",
          },
          bodyFont: {
            size: isMobile ? 10 : 12,
            family: typography.fontFamily,
          },
          borderColor: "rgba(255, 255, 255, 0.1)",
          borderWidth: 1,
          cornerRadius: 8,
          displayColors: true,
          boxPadding: 6,
          callbacks: {
            title: (context) => {
              return `${context[0].label}`;
            },
            label: (context) => {
              const value = context.parsed.y || 0;
              const formatted = new Intl.NumberFormat("th-TH", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }).format(value);
              return `${context.dataset.label}: ฿ ${formatted}`;
            },
            labelColor: (context) => {
              return {
                borderColor: context.dataset.backgroundColor,
                backgroundColor: context.dataset.backgroundColor,
                borderWidth: 2,
                borderRadius: 2,
              };
            },
          },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            drawBorder: false,
            display: true,
            drawOnChartArea: true,
            drawTicks: false,
            borderDash: [5, 5],
            color: "rgba(178, 185, 191, 0.15)",
            lineWidth: 1,
          },
          ticks: {
            display: true,
            padding: isMobile ? 5 : 12,
            color: "#9ca2b7",
            font: {
              size: isMobile ? 9 : 11,
              family: typography.fontFamily,
              style: "normal",
              lineHeight: 1.5,
              weight: "500",
            },
            maxTicksLimit: isMobile ? 5 : 10,
            callback: function (value) {
              return "฿ " + new Intl.NumberFormat("th-TH", {
                notation: "compact",
                maximumFractionDigits: 1,
              }).format(value);
            },
          },
        },
        x: {
          grid: {
            drawBorder: false,
            display: false,
            drawOnChartArea: false,
            drawTicks: false,
            color: "#b2b9bf36",
          },
          ticks: {
            display: true,
            color: "#9ca2b7",
            padding: isMobile ? 2 : 1,
            font: {
              size: isMobile ? 10 : 12,
              family: typography.fontFamily,
              style: "normal",
              lineHeight: 1.5,
              weight: "600",
            },
            maxRotation: isMobile ? 45 : 0,
            minRotation: isMobile ? 45 : 0,
          },
          // ปรับ spacing ของแท่งกราฟบนหน้าจอเล็ก
          categoryPercentage: isMobile ? 0.5 : 0.8,
          barPercentage: isMobile ? 0.6 : 0.9,
        },
      },
    },
  };
}

export default configs;
