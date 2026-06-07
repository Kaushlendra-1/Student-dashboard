import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function ResultChart({ subjects }) {
  if (subjects.length === 0) {
    return (
      <div className="card">
        <h2 className="card-title">Performance Chart</h2>
        <p className="empty">Add subjects to see your chart.</p>
      </div>
    );
  }

  const data = {
    labels: subjects.map((s) => s.name),
    datasets: [
      {
        label: 'Marks out of 100',
        data: subjects.map((s) => s.marks),
        backgroundColor: subjects.map((s) =>
          s.marks >= 80 ? '#1D9E75' :
          s.marks >= 60 ? '#378ADD' :
          s.marks >= 40 ? '#EF9F27' : '#E24B4A'
        ),
        borderRadius: 6,
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => ` ${context.parsed.y} / 100`
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: { stepSize: 20 },
        grid: { color: '#f0f0f0' }
      },
      x: {
        grid: { display: false }
      }
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">Performance Chart</h2>
      <Bar data={data} options={options} />
    </div>
  );
}

export default ResultChart;