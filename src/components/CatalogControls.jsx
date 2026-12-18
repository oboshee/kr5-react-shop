import { CATEGORIES } from '../productUtils';

export default function CatalogControls({
  search,
  category,
  sort,
  availableOnly,
  favoritesOnly,
  favoritesCount,
  onSearchChange,
  onCategoryChange,
  onSortChange,
  onAvailableChange,
  onFavoritesChange,
  onReset,
}) {
  return (
    <section className="catalog-controls" aria-label="Поиск, фильтрация и сортировка">
      <div className="catalog-control catalog-control--wide">
        <label htmlFor="catalog-search">Поиск по названию</label>
        <input
          id="catalog-search"
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Например, худи или джинсы..."
          autoComplete="off"
        />
      </div>

      <div className="catalog-control">
        <label htmlFor="filter-category">Категория</label>
        <select
          id="filter-category"
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="all">Все категории</option>
          {CATEGORIES.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>
      </div>

      <div className="catalog-control">
        <label htmlFor="sort-select">Сортировка</label>
        <select
          id="sort-select"
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="default">По умолчанию</option>
          <option value="price-asc">Сначала дешёвые</option>
          <option value="price-desc">Сначала дорогие</option>
          <option value="title-asc">По названию (А–Я)</option>
          <option value="title-desc">По названию (Я–А)</option>
        </select>
      </div>

      <div className="catalog-checks">
        <label className="catalog-check">
          <input
            type="checkbox"
            checked={availableOnly}
            onChange={(e) => onAvailableChange(e.target.checked)}
          />
          Только в наличии
        </label>

        <label className="catalog-check">
          <input
            type="checkbox"
            checked={favoritesOnly}
            onChange={(e) => onFavoritesChange(e.target.checked)}
          />
          Только избранное ({favoritesCount})
        </label>
      </div>

      <div className="catalog-reset-row">
        <button type="button" className="button button--secondary" onClick={onReset}>
          Сбросить фильтры
        </button>
      </div>
    </section>
  );
}