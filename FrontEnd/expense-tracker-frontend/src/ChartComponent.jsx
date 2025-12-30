import { Bar } from "react-chartjs-2";

const ChartComponent = ({ expenses }) => {
  if (!expenses || expenses.length === 0) {
    return <p style={{ textAlign: "center" }}>No data to display</p>;
  }

  // Each bar different gradient color
  const barColors = [
    ["#ff6384", "#ffb1c1"],
    ["#36a2eb", "#9bd0f5"],
    ["#ffcd56", "#fff3c4"],
    ["#4bc0c0", "#b2f1f1"],
    ["#9966ff", "#d1c4ff"],
  ];

  const data = (canvas) => {
    const ctx = canvas.getContext("2d");

    const gradients = expenses.map((_, index) => {
      const gradient = ctx.createLinearGradient(0, 0, 0, 400);
      const colors = barColors[index % barColors.length];
      gradient.addColorStop(0, colors[0]);
      gradient.addColorStop(1, colors[1]);
      return gradient;
    });

    return {
      labels: expenses.map((e) => e.title),
      datasets: [
        {
          label: "Expenses",
          data: expenses.map((e) => e.amount),
          backgroundColor: gradients,
          borderRadius: 12,
          borderSkipped: false,
        },
      ],
    };
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 1500,
      easing: "easeInOutQuart",
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "#1f2937",
        titleColor: "#fff",
        bodyColor: "#fff",
        padding: 10,
        cornerRadius: 6,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: "#e5e7eb",
        },
      },
    },
  };

  return (
    <div style={{ height: "400px", width: "100%" }}>
      <Bar data={data} options={options} />
    </div>
  );
};

export default ChartComponent;
