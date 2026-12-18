import { Link, useParams } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { assetUrl, formatPrice, getCategoryLabel } from '../productUtils';

export default function ProductPage() {
  const { productId } = useParams();
  const {
    products,
    loading,
    error,
    reloadProducts,
    addToCart,
    favorites,
    toggleFavorite,
  } = useShop();

  if (loading) {
    return <p className="state-box">Загрузка товара...</p>;
  }

  if (error) {
    return (
      <div className="state-box state-box--error">
        <p>{error}</p>
        <button type="button" className="button button--primary" onClick={reloadProducts}>
          Повторить загрузку
        </button>
      </div>
    );
  }

  const product = products.find((item) => item.id === Number(productId));

  if (!product) {
    return (
      <div className="empty-state">
        <div className="empty-state__icon" aria-hidden="true">
          🧭
        </div>
        <h1>Товар не найден</h1>
        <p>Возможно, товар был удалён или ссылка содержит неверный идентификатор.</p>
        <div className="empty-state__actions">
          <Link to="/catalog" className="button button--primary">
            Вернуться в каталог
          </Link>
          <Link to="/" className="button button--secondary">
            На главную
          </Link>
        </div>
      </div>
    );
  }

  const isFavorite = favorites.includes(product.id);

  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/">Главная</Link>
        <span>/</span>
        <Link to="/catalog">Каталог</Link>
        <span>/</span>
        <span aria-current="page">{product.title}</span>
      </nav>

      <article className="product-detail">
        <div className="product-detail__media">
          <img
            src={assetUrl(product.image)}
            srcSet={product.imageSrcSet || undefined}
            sizes="(min-width: 900px) 50vw, 100vw"
            alt={product.title}
            className="product-detail__img"
          />
        </div>

        <div className="product-detail__info">
          <h1 className="product-detail__title">{product.title}</h1>

          <div className="product-detail__meta">
            <span>Категория: {getCategoryLabel(product.category)}</span>
            <span>Рейтинг: ★ {product.rating}</span>
            <span>Артикул: LC-{String(product.id).padStart(3, '0')}</span>
          </div>

          <p className="product-detail__price">
            {formatPrice(product.price)}
            {product.oldPrice && (
              <span className="product-detail__old-price">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </p>

          <p className={`product-detail__availability ${product.isAvailable ? 'in' : 'out'}`}>
            {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
          </p>

          <p className="product-detail__description">{product.description}</p>

          <div className="product-detail__actions">
            <button
              type="button"
              className="button button--primary"
              onClick={() => addToCart(product.id)}
              disabled={!product.isAvailable}
            >
              В корзину
            </button>

            <Link to={`/order?productId=${product.id}`} className="button button--secondary">
              Оформить заявку
            </Link>

            <button
              type="button"
              className={`button button--secondary ${isFavorite ? 'is-active-fav' : ''}`}
              onClick={() => toggleFavorite(product.id)}
              aria-pressed={isFavorite}
            >
              {isFavorite ? '♥ В избранном' : '♡ В избранное'}
            </button>
          </div>

          {Array.isArray(product.specs) && product.specs.length > 0 && (
            <div className="table-wrapper">
              <table className="specs-table" aria-label="Характеристики товара">
                <caption>Характеристики товара</caption>
                <thead>
                  <tr>
                    <th scope="col">Параметр</th>
                    <th scope="col">Значение</th>
                  </tr>
                </thead>
                <tbody>
                  {product.specs.map((spec) => (
                    <tr key={spec.label}>
                      <td data-label="Параметр">{spec.label}</td>
                      <td data-label="Значение">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <p className="product-detail__back">
            <Link to="/catalog" className="text-link">
              ← Назад в каталог
            </Link>
          </p>
        </div>
      </article>
    </>
  );
}