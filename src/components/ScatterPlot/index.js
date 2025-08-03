import React, { forwardRef } from 'react';
import { Scatter } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(LinearScale, PointElement, Tooltip, Legend);

const ScatterPlot = forwardRef(({ data, onPointClick }, ref) => {
  return (
    <div>
      <h2>Scatterplot</h2>
      <Scatter
        ref={ref}
        data={data}
        options={{
          onClick: onPointClick,
          plugins: {
            tooltip: {
              enabled: true, // Enable tooltips for hover, showing the x and y values
            },
          },
        }}
      />
    </div>
  );
});

export default ScatterPlot;