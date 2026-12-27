import {
  Container,
  Typography,
  Box,
  Grid,
  ThemeProvider,
  createTheme,
  CssBaseline,
} from "@mui/material";
import BmiCalculator from "./components/BmiCalculator";
import PaceCalculator from './components/PaceCalculator.jsx';
import "./App.css";

const theme = createTheme({
  palette: {
    primary: { main: "#0f3d2e" },
    secondary: { main: "#e9663a" },
    background: { default: "#f6f3ea" },
  },
  typography: {
    fontFamily: '"Figtree", "Segoe UI", sans-serif',
    h3: { fontFamily: '"Bricolage Grotesque", "Figtree", serif' },
    h6: { fontFamily: '"Bricolage Grotesque", "Figtree", serif' },
  },
});

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          py: 8,
          minHeight: "100vh",
          backgroundColor: "background.default",
          backgroundImage:
            "radial-gradient(900px 400px at 90% -10%, rgba(62,207,142,0.18), transparent)",
        }}
      >
        <Container maxwidth="lg" className="calc-shell">
          <Box className="calc-header">
            <span className="calc-kicker">FitPlan360 · React + Material UI</span>
            <Typography variant="h3" fontWeight={800} className="calc-title" gutterBottom>
              Kalkulatorët e shëndetit
            </Typography>
            <Typography variant="body1" color="text.secondary" maxwidth={600}>
              Njih numrat e trupit tënd. Të dhënat llogariten direkt në shfletuesin tënd.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <BmiCalculator title="Indeksi i masës trupore (BMI)" />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <PaceCalculator title="Ritmi i vrapit" />
            </Grid>
          </Grid>
        </Container>
      </Box>
    </ThemeProvider>
  );
}