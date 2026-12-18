import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { filterAndSortProducts } from '../productUtils';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';

export default function CatalogPage() {
  const {
    products,
    loading,
    error,
    reloadProducts,
    addToCart,
    favorites,
    toggleFavorite,
  } = useShop();

  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || 'all';
  const sort = searchParams.get('sort') || 'default';
  const availableOnly = searchParams.get('available') === '1';
  const favoritesOnly = searchParams.get('favorites') === '1';

  const updateParam = (key, value, defaultValue) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === defaultValue) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(products, {
        search,
        category,
        sort,
        availableOnly,
        favoritesOnly,
        favorites,
      }),
    [products, search, category, sort, availableOnly, favoritesOnly, favorites]
  );

  let emptyTitle = 'Ничего не найдено';
  let emptyText = 'Попробуйте изменить поисковый запрос или сбросить фильтры.';

  if (favoritesOnly && favorites.length === 0) {
    emptyTitle = 'В избранном пока пусто';
    emptyText = 'Нажмите на сердечко на карточке товара, чтобы сохранить его в избранное.';
  } else if (availableOnly && filteredProducts.length === 0) {
    emptyTitle = 'Нет товаров в наличии по выбранным условиям';
    emptyText = 'Попробуйте снять фильтр «Только в наличии» или изменить категорию.';
  }

  return (
    <>
      <h1 className="page-title">Каталог товаров</h1>

      <CatalogControls
        search={search}
        category={category}
        sort={sort}
        availableOnly={availableOnly}
        favoritesOnly={favoritesOnly}
        favoritesCount={favorites.length}
        onSearchChange={(value) => updateParam('search', value, '')}
        onCategoryChange={(value) => updateParam('category', value, 'all')}
        onSortChange={(value) => updateParam('sort', value, 'default')}
        onAvailableChange={(checked) =>
          updateParam('available', checked ? '1' : '', '')
        }
        onFavoritesChange={(checked) =>
          updateParam('favorites', checked ? '1' : '', '')
        }
        onReset={resetFilters}
      />

      {loading && <p className="state-box">Загрузка каталога...</p>}

      {error && !loading && (
        <div className="state-box state-box--error">
          <p>{error}</p>
          <button type="button" className="button button--primary" onClick={reloadProducts}>
            Повторить загрузку
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          <p className="catalog-count" aria-live="polite">
            Найдено товаров: {filteredProducts.length}
          </p>

          <ProductList
            products={filteredProducts}
            onAddToCart={addToCart}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            emptyTitle={emptyTitle}
            emptyText={emptyText}
            onReset={resetFilters}
          />
        </>
      )}
    </>
  );
}