import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="empty-state">
      <div className="empty-state__icon" aria-hidden="true">
        🧭
      </div>
      <h1>404 — Страница не найдена</h1>
      <p>
        Такого раздела нет или адрес введён с ошибкой. Вернитесь на главную или
        откройте каталог товаров.
      </p>
      <div className="empty-state__actions">
        <Link to="/" className="button button--primary">
          На главную
        </Link>
        <Link to="/catalog" className="button button--secondary">
          В каталог
        </Link>
      </div>
    </div>
  );
}