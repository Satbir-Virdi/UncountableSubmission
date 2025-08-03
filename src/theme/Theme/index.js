import React from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';

const theme = createTheme({
  palette: {
    primary: {
      main: '#ffffff', // White
    },
    secondary: {
      main: '#003366', // Dark Blue
    },
    tertiary: {
      main: '#66b2ff', // Light Blue
    },
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
  },
});

const CustomThemeProvider = ({ children }) => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};

export default CustomThemeProvider;