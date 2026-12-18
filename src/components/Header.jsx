import { Link, NavLink } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export default function Header() {
  const { cartCount, favorites, theme, toggleTheme } = useShop();

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="logo">
          LarpClothes
        </Link>

        <nav className="site-nav" aria-label="Основная навигация">
          <ul className="site-nav__list">
            <li>
              <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                Главная
              </NavLink>
            </li>
            <li>
              <NavLink to="/catalog" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                Каталог
              </NavLink>
            </li>
            <li>
              <NavLink to="/cart" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                Корзина
              </NavLink>
            </li>
            <li>
              <NavLink to="/order" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                Заявка
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="header-actions">
          <Link
            to="/catalog?favorites=1"
            className="icon-button"
            aria-label={`Избранное: ${favorites.length}`}
            title="Избранное"
          >
            ♥
            {favorites.length > 0 && <span className="icon-badge">{favorites.length}</span>}
          </Link>

          <button
            type="button"
            className="icon-button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
            aria-pressed={theme === 'dark'}
            title="Сменить тему"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

          <Link to="/cart" className="icon-button" aria-label={`Корзина: ${cartCount}`}>
            🛒
            {cartCount > 0 && <span className="icon-badge">{cartCount}</span>}
          </Link>
        </div>
      </div>
    </header>
  );
}