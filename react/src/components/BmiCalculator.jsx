import { useState } from "react";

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
    <section className="bmi-card" aria-label={title}>
      <div className="bmi-header">
        <span className="bmi-icon" aria-hidden="true">
          ⚖️
        </span>
        <h2 className="bmi-title">{title}</h2>
      </div>

      <form className="bmi-form" onSubmit={handleSubmit} noValidate>
        <div className="bmi-inputs">
          <div className="bmi-field">
            <label htmlFor="bmi-height">Gjatësia (cm)</label>
            <input
              id="bmi-height"
              type="number"
              min="1"
              step="any"
              placeholder="172"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              required
            />
          </div>

          <div className="bmi-field">
            <label htmlFor="bmi-weight">Pesha (kg)</label>
            <input
              id="bmi-weight"
              type="number"
              min="1"
              step="any"
              placeholder="68.5"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              required
            />
          </div>
        </div>

        <button type="submit" className="bmi-submit">
          Llogarit BMI
        </button>

        {error && (
          <div className="bmi-alert bmi-alert--error" role="alert">
            {error}
          </div>
        )}

        {result && (
          <div className={`bmi-alert bmi-alert--${result.severity}`} role="status">
            BMI yt është <strong>{result.bmi}</strong> ({result.label})
          </div>
        )}
      </form>
    </section>
  );
}