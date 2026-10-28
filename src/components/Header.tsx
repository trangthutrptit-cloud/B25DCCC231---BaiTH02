import type { TempUnit } from "../types";

interface HeaderProps {
  unit: TempUnit;
  onUnitChange: (unit: TempUnit) => void;
}

export default function Header({ unit, onUnitChange }: HeaderProps) {
  return (
    <header className="header">
      <div className="brand">
        <span className="logo-icon" aria-hidden="true">🌦️</span>
        <div className="brand-text">
          <h1>Thời tiết <span>Việt Nam</span></h1>
          <p className="subtitle">Dữ liệu thời gian thực từ Open-Meteo API</p>
        </div>
      </div>

      <div className="unit-switch" role="group" aria-label="Đổi đơn vị nhiệt độ">
        <span className="unit-label">Đơn vị:</span>
        <div className="btn-group">
          <button
            type="button"
            className={`unit-btn ${unit === "C" ? "active" : ""}`}
            onClick={() => onUnitChange("C")}
            aria-pressed={unit === "C"}
          >
            °C
          </button>
          <button
            type="button"
            className={`unit-btn ${unit === "F" ? "active" : ""}`}
            onClick={() => onUnitChange("F")}
            aria-pressed={unit === "F"}
          >
            °F
          </button>
        </div>
      </div>
    </header>
  );
}

