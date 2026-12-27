import { useState } from "react";
import { Paper, Typography, TextField, Button, Stack, Alert } from "@mui/material";
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
function PaceCalculator({ title = "Ritmi i vrapit" }) {
  const [distance, setDistance] = useState("");
  const [time, setTime] = useState("");
  const [pace, setPace] = useState("");
  const [error, setError] = useState("");

const handleSubmit = (e) => {
  e.preventDefault();
  const dist = Number.parseFloat(distance.replace(",", ".").trim());
  const rawParts = time.trim().split(":");

  if (rawParts.length < 2 || rawParts.length > 3 || rawParts.some((p) => p === "")) {
    setError("Shkruaj distancën dhe kohën në formatin mm:ss ose h:mm:ss (p.sh. 52:30).");
    setPace("");
    return;
  }

  const parts = rawParts.map(Number);
  const invalidNumber = !Number.isFinite(dist) || dist <= 0 || parts.some((n) => !Number.isFinite(n) || n < 0);

  // Kontrollo kufijtë e minutave/sekondave (p.sh. 01:90 ose 1:75:00)
  const lastIsSecValid = parts[parts.length - 1] < 60;
  const midMinValid = parts.length === 3 ? parts[1] < 60 : true;

  if (invalidNumber || !lastIsSecValid || !midMinValid) {
    setError("Kontrollo distancën (> 0) dhe kohën (p.sh. 52:30 ose 1:12:05).");
    setPace("");
    return;
  }

  const totalSec =
    parts.length === 3
      ? parts[0] * 3600 + parts[1] * 60 + parts[2]
      : parts[0] * 60 + parts[1];

  if (totalSec <= 0) {
    setError("Koha duhet të jetë më e madhe se 0.");
    setPace("");
    return;
  }

  const paceSec = Math.round(totalSec / dist);
  const min = Math.floor(paceSec / 60);
  const sec = String(paceSec % 60).padStart(2, "0");

  setError("");
  setPace(`${min}:${sec} min/km`);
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
    <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", mb: 2 }}>
      <DirectionsRunIcon sx={{ color: "#1d7a55" }} />
<Typography variant="h6" sx={{ fontWeight: 800, color: "#0b2e23" }}>        {title}
      </Typography>
    </Stack>

    <Stack component="form" onSubmit={handleSubmit} spacing={2.5} noValidate>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        <TextField
          label="Distanca (km)"
          value={distance}
          onChange={(e) => setDistance(e.target.value)}
          placeholder="p.sh. 10"
          fullWidth
          required
        />
        <TextField
          label="Koha (mm:ss ose h:mm:ss)"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          placeholder="p.sh. 52:30"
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
        Llogarit Pace
      </Button>

      {error && <Alert severity="error">{error}</Alert>}
      {pace && <Alert severity="success">Pace: {pace}</Alert>}
    </Stack>
  </Paper>
);
}

export default PaceCalculator;