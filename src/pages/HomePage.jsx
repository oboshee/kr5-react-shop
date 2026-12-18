import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import ProductList from '../components/ProductList';

export default function HomePage() {
  const {
    products,
    loading,
    error,
    reloadProducts,
    addToCart,
    favorites,
    toggleFavorite,
  } = useShop();

  const popularProducts = useMemo(() => {
    return [...products]
      .filter((product) => product.isAvailable)
      .sort((a, b) => {
        if (b.rating !== a.rating) return b.rating - a.rating;
        return Number(b.isHit) - Number(a.isHit);
      })
      .slice(0, 4);
  }, [products]);

  return (
    <>
      <section className="hero">
        <div className="hero__content">
          <span className="hero__eyebrow">Новая коллекция</span>
          <h1 className="hero__title">Популярная уличная одежда</h1>
          <p className="hero__text">
            Эксклюзивные вещи, японский стритвир и гранж. Выражай себя через одежду
            с LarpClothes.
          </p>
          <div className="hero__actions">
            <Link to="/catalog" className="button button--primary">
              Перейти в каталог
            </Link>
            <Link to="/order" className="button button--secondary button--on-dark">
              Оставить заявку
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section__title">Почему выбирают нас</h2>
        <div className="benefits">
          <article className="benefit">
            <div className="benefit__icon" aria-hidden="true">
              🧵
            </div>
            <h3>Оригинальный стритвир</h3>
            <p>Редкие модели и винтажные вещи от культовых брендов.</p>
          </article>

          <article className="benefit">
            <div className="benefit__icon" aria-hidden="true">
              🛡️
            </div>
            <h3>Качественные материалы</h3>
            <p>Плотный хлопок, состаренный деним и премиальная кожа.</p>
          </article>

          <article className="benefit">
            <div className="benefit__icon" aria-hidden="true">
              🚚
            </div>
            <h3>Быстрая доставка</h3>
            <p>Отправляем заказы по всей России в течение 24 часов.</p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2 className="section__title">Популярные товары</h2>
          <Link to="/catalog" className="text-link">
            Весь каталог →
          </Link>
        </div>

        {loading && <p className="state-box">Загрузка популярных товаров...</p>}

        {error && !loading && (
          <div className="state-box state-box--error">
            <p>{error}</p>
            <button type="button" className="button button--primary" onClick={reloadProducts}>
              Повторить загрузку
            </button>
          </div>
        )}

        {!loading && !error && (
          <ProductList
            products={popularProducts}
            onAddToCart={addToCart}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        )}
      </section>
    </>
  );
}