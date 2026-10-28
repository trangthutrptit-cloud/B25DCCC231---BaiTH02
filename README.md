# B25DCCC231 - BaiTH02: Ứng dụng Dự báo Thời tiết Việt Nam

Ứng dụng xem thời tiết cho 8 thành phố Việt Nam, phát triển bằng React + TypeScript + Vite, dữ liệu từ [Open-Meteo API](https://open-meteo.com/en/docs) (miễn phí, không cần API key).

---

## 📋 Danh sách yêu cầu đã hoàn thành

### 1. Yêu cầu bắt buộc:
- **YC1: Danh sách 8 thành phố:**
  - Hà Nội, Hải Phòng, Huế, Đà Nẵng, Nha Trang, Đà Lạt, TP. Hồ Chí Minh, Cần Thơ.
  - Thành phố đang chọn được làm nổi bật trực quan (`active`).
- **YC2: Thời tiết hiện tại:**
  - Bấm chọn thành phố hiển thị chi tiết: Biểu tượng (WMO Weather Code), mô tả trạng thái, nhiệt độ hiện tại, độ ẩm (%), tốc độ gió (km/h) và thời điểm cập nhật.
- **YC3: Dự báo thời tiết 7 ngày:**
  - Hiển thị thứ (Thứ hai -> Chủ nhật), ngày/tháng, biểu tượng thời tiết, nhiệt độ cao nhất (max) và nhiệt độ thấp nhất (min).
- **YC4: Xử lý đầy đủ các trạng thái:**
  - Trạng thái chưa chọn thành phố (hiển thị thông báo hướng dẫn).
  - Trạng thái đang tải dữ liệu (loading spinner động).
  - Trạng thái lỗi mạng / API kèm nút **Thử lại** (Retry).
- **YC5: Đổi đơn vị °C / °F:**
  - Chuyển đổi nhiệt độ tức thì trên toàn bộ giao diện mà **không gọi lại API**.
- **YC6: Giao diện responsive:**
  - Màn hình desktop/tablet (≥ 768px): bố cục 2 cột (cột danh sách thành phố bên trái, bảng chi tiết bên phải).
  - Màn hình di động (< 768px): bố cục xếp dọc mượt mà.

### 2. Yêu cầu nâng cao:
- 🔍 **Tìm kiếm thành phố không phân biệt dấu:** Hỗ trợ gõ tiếng Việt không dấu (vd: `ha noi`, `da lat`, `sai gon`, `hue`, `tp ho chi minh`...).
- ⭐ **Thành phố yêu thích lưu `localStorage`:** Bấm ngôi sao để đánh dấu yêu thích; danh sách yêu thích được ưu tiên đưa lên đầu và lưu lại qua các phiên truy cập.
- 🎨 **Đổi màu nền (Theme) theo thời tiết:** Màu nền chuyển động nhẹ nhàng theo thời tiết hiện tại (trời quang, nhiều mây, mưa, dông bão).
- ⚡ **Viết bằng TypeScript:** Cấu hình strict mode, types và interfaces chuẩn chỉnh, cấu trúc module theo phong cách chuẩn.

---

## 🚀 Hướng dẫn cài đặt và chạy ứng dụng

```bash
# 1. Cài đặt các gói phụ thuộc
npm install

# 2. Khởi chạy môi trường phát triển (Dev Server)
npm run dev

# 3. Kiểm tra kiểu dữ liệu TypeScript
npm run typecheck

# 4. Đóng gói bản build cho production
npm run build
```

---

## 📁 Cấu trúc thư mục

```
src/
├── api/
│   └── weather.ts             # Gọi API Open-Meteo & danh sách 8 tọa độ thành phố
├── components/
│   ├── CityList.tsx           # Danh sách thành phố, tìm kiếm & đánh dấu yêu thích
│   ├── CurrentWeatherCard.tsx # Thẻ hiển thị thời tiết hiện tại
│   ├── DailyForecastList.tsx  # Danh sách dự báo thời tiết 7 ngày
│   ├── Header.tsx             # Thanh tiêu đề & nút chuyển đổi °C / °F
│   └── WeatherPanel.tsx       # Khung nội dung xử lý các trạng thái (idle, loading, error, success)
├── utils/
│   └── weather.ts             # Giải mã WMO code, chuyển đổi nhiệt độ, xử lý ngày & tiếng Việt không dấu
├── types.ts                   # Định nghĩa interface & type của TypeScript
├── App.tsx                    # Component gốc & quản lý state
├── main.tsx                   # Điểm khởi chạy React 19
└── index.css                  # Toàn bộ mã kiểu dáng CSS & responsive
```

