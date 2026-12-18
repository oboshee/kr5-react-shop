import { Link } from 'react-router-dom';
import { assetUrl, formatPrice, getCategoryLabel } from '../productUtils';

export default function ProductCard({
  product,
  onAddToCart,
  isFavorite,
  onToggleFavorite,
}) {
  let badgeText = '';
  if (!product.isAvailable) badgeText = 'Нет в наличии';
  else if (product.isNew) badgeText = 'Новинка';
  else if (product.oldPrice) badgeText = 'Скидка';
  else if (product.isHit) badgeText = 'Хит';

  return (
    <article className={`product-card ${!product.isAvailable ? 'product-card--unavailable' : ''}`}>
      <div className="product-card__media">
        <img
          src={assetUrl(product.image)}
          srcSet={product.imageSrcSet || undefined}
          sizes={product.imageSizes || undefined}
          alt={product.title}
          loading="lazy"
          className="product-card__img"
        />

        <button
          type="button"
          className={`product-card__fav ${isFavorite ? 'is-active' : ''}`}
          onClick={() => onToggleFavorite(product.id)}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
        >
          {isFavorite ? '♥' : '♡'}
        </button>

        {badgeText && (
          <span className={`product-card__badge ${!product.isAvailable ? 'product-card__badge--muted' : ''}`}>
            {badgeText}
          </span>
        )}
      </div>

      <div className="product-card__body">
        <h2 className="product-card__title">
          <Link to={`/catalog/${product.id}`}>{product.title}</Link>
        </h2>

        <p className="product-card__description">{product.description}</p>

        <div className="product-card__meta">
          <span>{getCategoryLabel(product.category)}</span>
          <span>★ {product.rating}</span>
        </div>

        <p className="product-card__price">
          {formatPrice(product.price)}
          {product.oldPrice && (
            <span className="product-card__old-price">{formatPrice(product.oldPrice)}</span>
          )}
        </p>

        <p className={`product-card__stock ${product.isAvailable ? 'in' : 'out'}`}>
          {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
        </p>

        <div className="product-card__actions">
          <button
            type="button"
            className="button button--primary"
            onClick={() => onAddToCart(product.id)}
            disabled={!product.isAvailable}
          >
            В корзину
          </button>

          <Link to={`/catalog/${product.id}`} className="button button--secondary">
            Подробнее
          </Link>
        </div>
      </div>
    </article>
  );
}