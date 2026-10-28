import { useCallback, useEffect, useRef, useState } from "react";
import { fetchCityWeather, VIETNAM_CITIES } from "./api/weather";
import CityList from "./components/CityList";
import Header from "./components/Header";
import WeatherPanel from "./components/WeatherPanel";
import type { City, FetchStatus, OpenMeteoResponse, TempUnit, WeatherTheme } from "./types";
import { getWeatherInfo } from "./utils/weather";

const STORAGE_FAVS_KEY = "vietnam_weather_favs";
const STORAGE_UNIT_KEY = "vietnam_weather_unit";

export default function App() {
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [weatherData, setWeatherData] = useState<OpenMeteoResponse | null>(null);
  const [status, setStatus] = useState<FetchStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Lưu đơn vị nhiệt độ vào localStorage
  const [unit, setUnit] = useState<TempUnit>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_UNIT_KEY);
      return saved === "F" ? "F" : "C";
    } catch {
      return "C";
    }
  });

  // Lưu danh sách thành phố yêu thích vào localStorage
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_FAVS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FAVS_KEY, JSON.stringify(favorites));
    } catch {
      // Ignored if localStorage is unavailable
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_UNIT_KEY, unit);
    } catch {
      // Ignored
    }
  }, [unit]);

  const abortControllerRef = useRef<AbortController | null>(null);

  // Tải thời tiết cho một thành phố
  const loadWeather = useCallback(async (city: City) => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setStatus("loading");
    setErrorMessage("");

    try {
      const data = await fetchCityWeather(city, controller.signal);
      setWeatherData(data);
      setStatus("success");
    } catch (err: unknown) {
      if ((err as Error)?.name === "AbortError") {
        return;
      }
      setErrorMessage(
        (err as Error)?.message || "Không thể tải dữ liệu thời tiết. Vui lòng thử lại."
      );
      setStatus("error");
    }
  }, []);

  const handleSelectCity = useCallback(
    (city: City) => {
      setSelectedCity(city);
      loadWeather(city);
    },
    [loadWeather]
  );

  const handleRetry = useCallback(() => {
    if (selectedCity) {
      loadWeather(selectedCity);
    }
  }, [selectedCity, loadWeather]);

  const handleToggleFavorite = useCallback((cityId: string) => {
    setFavorites((prev) =>
      prev.includes(cityId) ? prev.filter((id) => id !== cityId) : [...prev, cityId]
    );
  }, []);

  // Tính màu nền (theme) theo trạng thái thời tiết hiện tại
  const currentTheme: WeatherTheme =
    status === "success" && weatherData
      ? getWeatherInfo(weatherData.current.weather_code).theme
      : "idle";

  return (
    <div className={`app-container theme-${currentTheme}`}>
      <div className="app-shell">
        <Header unit={unit} onUnitChange={setUnit} />

        <div className="layout-content">
          <CityList
            cities={VIETNAM_CITIES}
            selectedCity={selectedCity}
            onSelectCity={handleSelectCity}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />

          <WeatherPanel
            status={status}
            selectedCity={selectedCity}
            weatherData={weatherData}
            errorMessage={errorMessage}
            unit={unit}
            onRetry={handleRetry}
          />
        </div>

        <footer className="app-footer">
          <p>
            Ứng dụng Dự báo Thời tiết 8 thành phố Việt Nam • Nguồn dữ liệu:{" "}
            <a
              href="https://open-meteo.com/"
              target="_blank"
              rel="noreferrer"
            >
              Open-Meteo API
            </a>{" "}
            (không cần API key)
          </p>
        </footer>
      </div>
    </div>
  );
}

