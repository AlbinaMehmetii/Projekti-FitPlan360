import { useState } from "react";
import { Paper, Typography, TextField, Button, Stack, Alert } from "@mui/material";
import MonitorWeightIcon from "@mui/icons-material/MonitorWeight";

export default function BmiCalculator({ title = "Indeksi i masës trupore (BMI)" }) {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const parseDecimal = (value) => Number.parseFloat(String(value).replace(",", ".").trim());

  const handleSubmit = (e) => {
    e.preventDefault();
    const heightCm = parseDecimal(height);
    const weightKg = parseDecimal(weight);

    if (!Number.isFinite(heightCm) || !Number.isFinite(weightKg) || heightCm <= 0 || weightKg <= 0) {
      setError("Ju lutem shkruani gjatësinë dhe peshën e vlefshme.");
      setResult(null);
      return;
    }

    const heightMeters = heightCm / 100;
    const bmiValue = weightKg / (heightMeters * heightMeters);
    const bmi = Number(bmiValue.toFixed(1));

    let label = "Obezitet";
    let severity = "error";

    if (bmi < 18.5) {
      label = "Nën peshë";
      severity = "info";
    } else if (bmi < 25) {
      label = "Normale";
      severity = "success";
    } else if (bmi < 30) {
      label = "Mbi peshë";
      severity = "warning";
    }

    setError("");
    setResult({ bmi: bmi.toFixed(1), label, severity });
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3.5,
        borderRadius: 4,
        border: "1px solid rgba(15, 61, 46, 0.14)",
        backgroundColor: "#fcfbf6",
      }}
    >
<Stack direction="row" spacing={1.5} sx={{ alignItems: "center", mb: 2 }}>        <MonitorWeightIcon sx={{ color: "#1d7a55" }} />
<Typography variant="h6" sx={{ fontWeight: 800, color: "#0b2e23" }}>          {title}
        </Typography>
      </Stack>

      <Stack component="form" onSubmit={handleSubmit} spacing={2.5} noValidate>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
          <TextField
            label="Gjatësia (cm)"
            type="number"
            placeholder="172"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            slotProps={{ htmlInput: { min: 1, step: "any" } }}
            fullWidth
            required
          />
          <TextField
            label="Pesha (kg)"
            type="number"
            placeholder="68.5"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            slotProps={{ htmlInput: { min: 1, step: "any" } }}
            fullWidth
            required
          />
        </Stack>

        <Button
          type="submit"
          variant="contained"
          size="large"
          sx={{ borderRadius: 99, fontWeight: 700, alignSelf: "flex-start", px: 4 }}
        >
          Llogarit BMI
        </Button>

        {error && <Alert severity="error">{error}</Alert>}
        {result && (
          <Alert severity={result.severity}>
            BMI yt është <strong>{result.bmi}</strong> ({result.label})
          </Alert>
        )}
      </Stack>
    </Paper>
  );
}