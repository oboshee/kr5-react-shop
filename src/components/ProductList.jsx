import ProductCard from './ProductCard';

export default function ProductList({
  products,
  onAddToCart,
  favorites,
  onToggleFavorite,
  emptyTitle = 'Товары не найдены',
  emptyText = 'Попробуйте изменить параметры поиска или сбросить фильтры.',
  onReset,
}) {
  if (!products.length) {
    return (
      <div className="empty-state">
        <div className="empty-state__icon" aria-hidden="true">
          🔍
        </div>
        <h2>{emptyTitle}</h2>
        <p>{emptyText}</p>
        <div className="empty-state__actions">
          {onReset && (
            <button type="button" className="button button--primary" onClick={onReset}>
              Сбросить фильтры
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          isFavorite={favorites.includes(product.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}