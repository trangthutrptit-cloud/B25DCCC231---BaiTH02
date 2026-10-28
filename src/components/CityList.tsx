import type { City } from "../types";
import { removeVietnameseAccents } from "../utils/weather";

interface CityListProps {
  cities: City[];
  selectedCity: City | null;
  onSelectCity: (city: City) => void;
  favorites: string[];
  onToggleFavorite: (cityId: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function CityList({
  cities,
  selectedCity,
  onSelectCity,
  favorites,
  onToggleFavorite,
  searchQuery,
  onSearchChange,
}: CityListProps) {
  // Lọc tìm kiếm không phân biệt dấu và sắp xếp thành phố yêu thích lên đầu
  const normalizedQuery = removeVietnameseAccents(searchQuery);

  const filteredCities = cities
    .filter((c) => removeVietnameseAccents(c.name).includes(normalizedQuery))
    .sort((a, b) => {
      const aFav = favorites.includes(a.id) ? 1 : 0;
      const bFav = favorites.includes(b.id) ? 1 : 0;
      return bFav - aFav;
    });

  return (
    <aside className="city-sidebar" aria-label="Danh sách thành phố">
      <div className="search-box">
        <input
          type="text"
          className="search-input"
          placeholder="Tìm thành phố (vd: ha noi, da lat...)"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Tìm kiếm thành phố"
        />
        {searchQuery && (
          <button
            type="button"
            className="clear-search-btn"
            onClick={() => onSearchChange("")}
            title="Xóa tìm kiếm"
          >
            ✕
          </button>
        )}
      </div>

      <div className="city-list-header">
        <span className="count-label">
          {filteredCities.length} thành phố {favorites.length > 0 && `(★ ${favorites.length} yêu thích)`}
        </span>
      </div>

      <ul className="city-list" role="list">
        {filteredCities.map((city) => {
          const isSelected = selectedCity?.id === city.id;
          const isFavorite = favorites.includes(city.id);

          return (
            <li
              key={city.id}
              className={`city-item ${isSelected ? "active" : ""}`}
            >
              <button
                type="button"
                className="city-btn"
                onClick={() => onSelectCity(city)}
                aria-current={isSelected ? "true" : undefined}
              >
                <span className="city-dot" aria-hidden="true" />
                <span className="city-name">{city.name}</span>
              </button>

              <button
                type="button"
                className={`fav-btn ${isFavorite ? "is-fav" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(city.id);
                }}
                title={isFavorite ? "Bỏ yêu thích" : "Thêm vào yêu thích"}
                aria-label={`Yêu thích ${city.name}`}
              >
                {isFavorite ? "★" : "☆"}
              </button>
            </li>
          );
        })}

        {filteredCities.length === 0 && (
          <li className="empty-city-msg">
            Không tìm thấy thành phố nào khớp với &quot;{searchQuery}&quot;.
          </li>
        )}
      </ul>
    </aside>
  );
}

