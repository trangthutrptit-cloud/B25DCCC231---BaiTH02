import type {
  City,
  FetchStatus,
  OpenMeteoResponse,
  TempUnit,
} from "../types";
import CurrentWeatherCard from "./CurrentWeatherCard";
import DailyForecastList from "./DailyForecastList";

interface WeatherPanelProps {
  status: FetchStatus;
  selectedCity: City | null;
  weatherData: OpenMeteoResponse | null;
  errorMessage: string;
  unit: TempUnit;
  onRetry: () => void;
}

export default function WeatherPanel({
  status,
  selectedCity,
  weatherData,
  errorMessage,
  unit,
  onRetry,
}: WeatherPanelProps) {
  return (
    <main className="weather-panel" aria-live="polite">
      {status === "idle" && (
        <div className="panel-state-box idle-state">
          <div className="state-icon">🗺️</div>
          <h2>Chưa chọn thành phố</h2>
          <p>
            Vui lòng chọn một thành phố từ danh sách bên trái để xem dự báo thời tiết chi tiết.
          </p>
        </div>
      )}

      {status === "loading" && (
        <div className="panel-state-box loading-state">
          <div className="spinner" aria-hidden="true" />
          <h2>Đang tải dữ liệu…</h2>
          <p>
            Đang lấy thông tin thời tiết cho{" "}
            <strong>{selectedCity?.name || "thành phố"}</strong>
          </p>
        </div>
      )}

      {status === "error" && (
        <div className="panel-state-box error-state">
          <div className="state-icon">⚠️</div>
          <h2>Không thể tải dữ liệu thời tiết</h2>
          <p className="error-text">
            {errorMessage || "Đã xảy ra sự cố khi kết nối đến API Open-Meteo. Vui lòng kiểm tra kết nối mạng."}
          </p>
          <button
            type="button"
            className="retry-btn"
            onClick={onRetry}
          >
            🔄 Thử lại
          </button>
        </div>
      )}

      {status === "success" && weatherData && selectedCity && (
        <div className="weather-content">
          <CurrentWeatherCard
            city={selectedCity}
            current={weatherData.current}
            unit={unit}
          />

          <DailyForecastList
            daily={weatherData.daily}
            unit={unit}
          />
        </div>
      )}
    </main>
  );
}

