'use client';

import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface GradeChartProps {
  grades: {
    quarter1: number;
    quarter2: number;
    quarter3: number;
    quarter4: number;
  };
  subject: string;
}

export default function GradeChart({ grades, subject }: GradeChartProps) {
  const data = {
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    datasets: [
      {
        label: 'Grades',
        data: [grades.quarter1, grades.quarter2, grades.quarter3, grades.quarter4],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context: any) => `Grade: ${context.raw}%`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        min: 0,
        max: 100,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          callback: (value: any) => `${value}%`,
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        {subject} - Grade Progress
      </h3>
      <div className="h-64">
        <Line data={data} options={options} />
      </div>
      <div className="mt-4 grid grid-cols-4 gap-4 text-center">
        <div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Q1</div>
          <div className="text-lg font-semibold text-gray-900 dark:text-white">
            {grades.quarter1}%
          </div>
        </div>
        <div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Q2</div>
          <div className="text-lg font-semibold text-gray-900 dark:text-white">
            {grades.quarter2}%
          </div>
        </div>
        <div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Q3</div>
          <div className="text-lg font-semibold text-gray-900 dark:text-white">
            {grades.quarter3}%
          </div>
        </div>
        <div>
          <div className="text-sm text-gray-500 dark:text-gray-400">Q4</div>
          <div className="text-lg font-semibold text-gray-900 dark:text-white">
            {grades.quarter4}%
          </div>
        </div>
      </div>
    </div>
  );
}