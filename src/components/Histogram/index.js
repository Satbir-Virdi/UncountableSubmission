import React, { forwardRef } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const Histogram = forwardRef(({ data }, ref) => {
  return (
    <div>
      <h2>Filtered Histogram</h2>
      <Bar ref={ref} data={data} />
    </div>
  );
});

export default Histogram;