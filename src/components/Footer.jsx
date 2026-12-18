import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div>
          <p className="site-footer__brand">LarpClothes</p>
          <p>Учебный интернет-магазин уличной одежды.</p>
        </div>

        <nav className="site-footer__nav" aria-label="Навигация в подвале">
          <Link to="/">Главная</Link>
          <Link to="/catalog">Каталог</Link>
          <Link to="/cart">Корзина</Link>
          <Link to="/order">Заявка</Link>
        </nav>

        <p className="site-footer__copyright">
          © 2026 LarpClothes. Все права защищены.
        </p>
      </div>
    </footer>
  );
}