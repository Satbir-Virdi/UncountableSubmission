import React, { useState, useEffect } from 'react';
import ScatterPlot from './components/ScatterPlot';
import Histogram from './components/Histogram';
import DataTable from './components/DataTable'; // Import DataTable
import CustomThemeProvider from './theme/Theme';
import {
  Container,
  Typography,
  Box,
  Button,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  TextField,
} from '@mui/material';


// doing it on one page for simplicity
function App() {
  const [data, setData] = useState(null);
  const [selectedX, setSelectedX] = useState('Viscosity');
  const [selectedY, setSelectedY] = useState('Cure Time');
  const [selectedHistogram, setSelectedHistogram] = useState('Viscosity');
  const [range, setRange] = useState([0, 10000]); // Default range for filtering

  useEffect(() => {
    fetch('/data.json')
      .then((response) => response.json())
      .then((json) => setData(json));
  }, []);

  if (!data) return <div>Loading...</div>;

  // Prepare data for scatterplot
  const experiments = Object.entries(data);

  // Filter experiments based on the selected range
  const filteredExperiments = experiments.filter(
    ([, exp]) =>
      exp.outputs[selectedHistogram] >= range[0] && exp.outputs[selectedHistogram] <= range[1]
  );

  // Scatterplot data
  const scatterData = {
    datasets: [
      {
        label: `${selectedX} vs ${selectedY}`,
        data: experiments.map(([experimentName, exp]) => ({
          x: exp.inputs[selectedX] ?? exp.outputs[selectedX],
          y: exp.outputs[selectedY],
        })),
        backgroundColor: 'blue',
      },
    ],
  };

  return (
    <CustomThemeProvider>
      <Container maxWidth="lg" style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px' }}>
        <Typography variant="h4" align="center" color="secondary" gutterBottom>
          Uncountable Dataset Explorer
        </Typography>

        {/* Data Table */}
        <Box marginBottom="40px">
          <Typography variant="h6" align="center" color="secondary" gutterBottom>
            Experiment Data
          </Typography>
          <DataTable experiments={experiments} />
        </Box>

        {/* Scatterplot Controls */}
        <Box display="flex" justifyContent="space-between" alignItems="center" marginBottom="20px">
          <FormControl variant="outlined" style={{ minWidth: 200 }}>
            <InputLabel>X-Axis</InputLabel>
            <Select value={selectedX} onChange={(e) => setSelectedX(e.target.value)} label="X-Axis">
              {[
                ...Object.keys(experiments[0][1].inputs),
                ...Object.keys(experiments[0][1].outputs),
              ].map((key) => (
                <MenuItem key={key} value={key}>
                  {key}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl variant="outlined" style={{ minWidth: 200 }}>
            <InputLabel>Y-Axis</InputLabel>
            <Select value={selectedY} onChange={(e) => setSelectedY(e.target.value)} label="Y-Axis">
              {Object.keys(experiments[0][1].outputs).map((key) => (
                <MenuItem key={key} value={key}>
                  {key}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* Scatterplot */}
        <Box marginBottom="40px">
          <ScatterPlot data={scatterData} />
        </Box>

        
      </Container>
    </CustomThemeProvider>
  );
}

export default App;