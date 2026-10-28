export interface City {
  id: string;
  name: string;
  lat: number;
  lon: number;
}

export type TempUnit = "C" | "F";

export type WeatherTheme = "clear" | "cloud" | "rain" | "storm" | "idle";

export interface WeatherInfo {
  icon: string;
  description: string;
  theme: WeatherTheme;
}

export interface CurrentWeather {
  time: string;
  temperature_2m: number;
  relative_humidity_2m: number;
  wind_speed_10m: number;
  weather_code: number;
}

export interface DailyForecast {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
}

export interface OpenMeteoResponse {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  current: CurrentWeather;
  daily: DailyForecast;
}

export type FetchStatus = "idle" | "loading" | "error" | "success";

