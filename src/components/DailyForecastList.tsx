import type { DailyForecast, TempUnit } from "../types";
import { formatDayAndDate, formatTemp, getWeatherInfo } from "../utils/weather";

interface DailyForecastListProps {
  daily: DailyForecast;
  unit: TempUnit;
}

export default function DailyForecastList({ daily, unit }: DailyForecastListProps) {
  return (
    <section className="forecast-section" aria-label="Dự báo thời tiết 7 ngày">
      <h3 className="forecast-title">📅 Dự báo thời tiết 7 ngày tới</h3>

      <div className="forecast-list" role="list">
        {daily.time.map((timeStr, index) => {
          const { weekday, formattedDate } = formatDayAndDate(timeStr);
          const weather = getWeatherInfo(daily.weather_code[index]);
          const maxTemp = formatTemp(daily.temperature_2m_max[index], unit);
          const minTemp = formatTemp(daily.temperature_2m_min[index], unit);
          const isToday = index === 0;

          return (
            <div key={timeStr} className={`forecast-row ${isToday ? "today-row" : ""}`} role="listitem">
              <div className="forecast-day-info">
                <span className="forecast-weekday">
                  {isToday ? `${weekday} (Hôm nay)` : weekday}
                </span>
                <span className="forecast-date">{formattedDate}</span>
              </div>

              <div className="forecast-weather">
                <span className="forecast-icon" title={weather.description}>
                  {weather.icon}
                </span>
                <span className="forecast-desc">{weather.description}</span>
              </div>

              <div className="forecast-temps">
                <span className="temp-max" title="Nhiệt độ cao nhất">
                  ↑ {maxTemp}
                </span>
                <span className="temp-divider">/</span>
                <span className="temp-min" title="Nhiệt độ thấp nhất">
                  ↓ {minTemp}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

