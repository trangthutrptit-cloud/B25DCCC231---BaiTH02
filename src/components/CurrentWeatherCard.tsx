import type { City, CurrentWeather, TempUnit } from "../types";
import { formatTemp, formatUpdateTime, getWeatherInfo } from "../utils/weather";

interface CurrentWeatherCardProps {
  city: City;
  current: CurrentWeather;
  unit: TempUnit;
}

export default function CurrentWeatherCard({
  city,
  current,
  unit,
}: CurrentWeatherCardProps) {
  const weather = getWeatherInfo(current.weather_code);

  return (
    <section className="current-weather-card" aria-label="Thời tiết hiện tại">
      <div className="card-top">
        <div>
          <span className="location-badge">📍 Việt Nam</span>
          <h2 className="current-city-name">{city.name}</h2>
          <p className="update-time">
            Cập nhật: {formatUpdateTime(current.time)}
          </p>
        </div>
        <div className="weather-icon-huge" title={weather.description}>
          {weather.icon}
        </div>
      </div>

      <div className="temp-summary">
        <div className="current-temp">{formatTemp(current.temperature_2m, unit)}</div>
        <div className="weather-desc-badge">
          <span className="desc-icon">{weather.icon}</span>
          <span className="desc-text">{weather.description}</span>
        </div>
      </div>

      <div className="weather-details-grid">
        <div className="detail-item">
          <span className="detail-icon">💧</span>
          <div>
            <span className="detail-label">Độ ẩm</span>
            <span className="detail-value">{current.relative_humidity_2m}%</span>
          </div>
        </div>

        <div className="detail-item">
          <span className="detail-icon">💨</span>
          <div>
            <span className="detail-label">Tốc độ gió</span>
            <span className="detail-value">{current.wind_speed_10m} km/h</span>
          </div>
        </div>

        <div className="detail-item">
          <span className="detail-icon">🌐</span>
          <div>
            <span className="detail-label">Tọa độ</span>
            <span className="detail-value">
              {city.lat}°B, {city.lon}°Đ
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

