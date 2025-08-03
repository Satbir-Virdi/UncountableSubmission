import React, { useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { FormControl, InputLabel, Select, MenuItem, Box } from '@mui/material';

// DataTable component to display experiment data in a table format
// We can filter the data, order the data desc or ascending, and select which measurement to display
// The table will dynamically adjust to the number of inputs and outputs in the data
const DataTable = ({ experiments }) => {
  const [selectedMeasurement, setSelectedMeasurement] = useState(
    Object.keys(experiments[0][1].outputs)[0] // Default to the first measurement
  );

  // Dynamically create columns for inputs
  const inputColumns = Object.keys(experiments[0][1].inputs).map((inputKey) => ({
    field: inputKey,
    headerName: inputKey,
    width: 150,
  }));

  const columns = [
    { field: 'id', headerName: 'Experiment ID', width: 150 },
    { field: 'output', headerName: selectedMeasurement, width: 150 },
    ...inputColumns, // Add all input columns dynamically
  ];

  const rows = experiments.map(([id, exp]) => ({
    id,
    output: exp.outputs[selectedMeasurement], // Show only the selected measurement
    ...exp.inputs, // Spread all inputs as separate columns - this allows dynamic addition of inputs
  }));

  return (
    <Box>
      {/* Dropdown to select measurement */}
      <FormControl style={{ marginBottom: '20px', minWidth: 200 }}>
        <InputLabel>Measurement</InputLabel>
        <Select
          value={selectedMeasurement}
          onChange={(e) => setSelectedMeasurement(e.target.value)}
        >
          {Object.keys(experiments[0][1].outputs).map((measurement) => (
            <MenuItem key={measurement} value={measurement}>
              {measurement}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* DataGrid to display the table */}
      <div style={{ height: 400, width: '100%' }}>
        <DataGrid rows={rows} columns={columns} pageSize={5} />
      </div>
    </Box>
  );
};

export default DataTable;