import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: 'rgba(22, 27, 38, 0.9)',
      titleColor: '#fff',
      bodyColor: '#a1a1aa',
      borderColor: 'rgba(255, 255, 255, 0.1)',
      borderWidth: 1,
      padding: 12,
      displayColors: false,
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      max: 1,
      grid: {
        color: 'rgba(255, 255, 255, 0.05)', // Subtle grid
      },
      ticks: {
        color: '#6B7280',
        font: { family: 'Inter' }
      }
    },
    x: {
      grid: { display: false },
      ticks: {
        color: '#d1d5db',
        font: { family: 'Inter', weight: '600' }
      }
    }
  }
};

export default function EmotionChart({ data }) {
  const chartData = {
    labels: Object.keys(data).map(l => l.charAt(0).toUpperCase() + l.slice(1)), // Capitalize
    datasets: [{
      data: Object.values(data),
      backgroundColor: (context) => {
        const value = context.raw;
        // Make the highest value purple/blue, others gray-ish blue
        const max = Math.max(...Object.values(data));
        return value === max ? '#8B5CF6' : 'rgba(59, 130, 246, 0.5)';
      },
      borderRadius: 6,
      borderSkipped: false,
    }]
  };

  return (
    <div style={{ height: '300px', width: '100%' }}>
      <Bar data={chartData} options={options} />
    </div>
  );
}