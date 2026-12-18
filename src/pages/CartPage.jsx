import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { assetUrl, formatPrice } from '../productUtils';

export default function CartPage() {
  const {
    cartItems,
    cartTotals,
    updateCartQty,
    removeFromCart,
    clearCart,
    promoCode,
    applyPromo,
    removePromo,
    loading,
  } = useShop();

  const [promoInput, setPromoInput] = useState('');

  const handlePromoSubmit = (event) => {
    event.preventDefault();
    const ok = applyPromo(promoInput);
    if (ok) setPromoInput('');
  };

  if (loading && cartItems.length === 0) {
    return <p className="state-box">Загрузка корзины...</p>;
  }

  if (!cartItems.length) {
    return (
      <div className="empty-state">
        <div className="empty-state__icon" aria-hidden="true">
          🛒
        </div>
        <h1>Корзина пока пуста</h1>
        <p>
          Добавьте понравившиеся товары из каталога — они сохранятся в браузере
          даже после перезагрузки страницы.
        </p>
        <div className="empty-state__actions">
          <Link to="/catalog" className="button button--primary">
            Перейти в каталог
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <h1 className="page-title">Корзина</h1>

      <div className="cart-layout">
        <div className="cart-items">
          {cartItems.map(({ product, qty, lineTotal }) => (
            <article key={product.id} className="cart-item">
              <img
                src={assetUrl(product.image)}
                alt={product.title}
                className="cart-item__img"
                loading="lazy"
              />

              <div className="cart-item__info">
                <h2 className="cart-item__title">
                  <Link to={`/catalog/${product.id}`}>{product.title}</Link>
                </h2>
                <p className="cart-item__meta">
                  Цена за шт.: {formatPrice(product.price)}
                </p>

                <div className="cart-item__controls">
                  <button
                    type="button"
                    className="qty-button"
                    onClick={() => updateCartQty(product.id, qty - 1)}
                    aria-label={`Уменьшить количество: ${product.title}`}
                  >
                    −
                  </button>
                  <span className="qty-value">{qty}</span>
                  <button
                    type="button"
                    className="qty-button"
                    onClick={() => updateCartQty(product.id, qty + 1)}
                    aria-label={`Увеличить количество: ${product.title}`}
                  >
                    +
                  </button>
                  <button
                    type="button"
                    className="link-button link-button--danger"
                    onClick={() => removeFromCart(product.id)}
                  >
                    Удалить
                  </button>
                </div>
              </div>

              <div className="cart-item__total">{formatPrice(lineTotal)}</div>
            </article>
          ))}
        </div>

        <aside className="cart-summary" aria-label="Итоги корзины">
          <h2>Итого</h2>

          <div className="summary-row">
            <span>Товаров</span>
            <span>{cartTotals.count}</span>
          </div>

          <div className="summary-row">
            <span>Сумма</span>
            <span>{formatPrice(cartTotals.subtotal)}</span>
          </div>

          <form className="promo-form" onSubmit={handlePromoSubmit}>
            <label htmlFor="promo-input" className="visually-hidden">
              Промокод
            </label>
            <input
              id="promo-input"
              type="text"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              placeholder="Промокод"
              maxLength={20}
            />
            <button type="submit" className="button button--secondary">
              Применить
            </button>
          </form>

          <p className="promo-hint">
            {promoCode
              ? `Применён промокод ${promoCode} (−${Math.round(cartTotals.discountRate * 100)}%).`
              : 'Попробуйте промокод LARP10 или HOODIE15.'}
          </p>

          {promoCode && (
            <>
              <div className="summary-row">
                <span>Скидка ({promoCode})</span>
                <span>−{formatPrice(cartTotals.discount)}</span>
              </div>
              <button type="button" className="link-button" onClick={removePromo}>
                Убрать промокод
              </button>
            </>
          )}

          <div className="summary-row">
            <span>Доставка</span>
            <span>
              {cartTotals.delivery === 0 ? 'Бесплатно' : formatPrice(cartTotals.delivery)}
            </span>
          </div>

          <div className="summary-row summary-row--total">
            <span>К оплате</span>
            <span>{formatPrice(cartTotals.total)}</span>
          </div>

          <div className="cart-summary__actions">
            <Link to="/order" className="button button--primary">
              Оформить заказ
            </Link>
            <button type="button" className="link-button" onClick={clearCart}>
              Очистить корзину
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}