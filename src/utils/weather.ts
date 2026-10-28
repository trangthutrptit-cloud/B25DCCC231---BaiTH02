import type { TempUnit, WeatherInfo } from "../types";

export function getWeatherInfo(code: number): WeatherInfo {
  if (code === 0) {
    return { icon: "☀️", description: "Trời quang", theme: "clear" };
  }
  if (code <= 2) {
    return { icon: "🌤️", description: "Ít mây", theme: "clear" };
  }
  if (code === 3) {
    return { icon: "☁️", description: "Nhiều mây", theme: "cloud" };
  }
  if (code === 45 || code === 48) {
    return { icon: "🌫️", description: "Sương mù", theme: "cloud" };
  }
  if (code >= 51 && code <= 57) {
    return { icon: "🌦️", description: "Mưa phùn", theme: "rain" };
  }
  if (code >= 61 && code <= 67) {
    return { icon: "🌧️", description: "Mưa", theme: "rain" };
  }
  if (code >= 71 && code <= 77) {
    return { icon: "❄️", description: "Tuyết rơi", theme: "cloud" };
  }
  if (code >= 80 && code <= 82) {
    return { icon: "🌦️", description: "Mưa rào", theme: "rain" };
  }
  if (code >= 85 && code <= 86) {
    return { icon: "🌨️", description: "Mưa tuyết", theme: "rain" };
  }
  if (code >= 95) {
    return { icon: "⛈️", description: "Dông bão", theme: "storm" };
  }
  return { icon: "🌡️", description: "Thời tiết ổn định", theme: "cloud" };
}

export function toFahrenheit(celsius: number): number {
  return (celsius * 9) / 5 + 32;
}

export function formatTemp(celsius: number, unit: TempUnit): string {
  const value = unit === "C" ? celsius : toFahrenheit(celsius);
  return `${Math.round(value)}°${unit}`;
}

export function removeVietnameseAccents(str: string): string {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}

const WEEKDAYS = [
  "Chủ nhật",
  "Thứ hai",
  "Thứ ba",
  "Thứ tư",
  "Thứ năm",
  "Thứ sáu",
  "Thứ bảy",
];

export function formatDayAndDate(isoDate: string): {
  weekday: string;
  formattedDate: string;
} {
  const d = new Date(isoDate);
  const weekday = WEEKDAYS[d.getDay()];
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  return {
    weekday,
    formattedDate: `${day}/${month}`,
  };
}

export function formatUpdateTime(isoTime: string): string {
  const d = new Date(isoTime);
  if (isNaN(d.getTime())) return isoTime;
  return d.toLocaleString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

