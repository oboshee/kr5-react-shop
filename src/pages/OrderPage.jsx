import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { formatPrice } from '../productUtils';
import { validateField, validateOrderForm } from '../utils/formValidation';
import FormField from '../components/FormField';

const DRAFT_KEY = 'kr5_order_draft';

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  productId: '',
  comment: '',
  agree: false,
};

const FIELD_IDS = {
  name: 'order-name',
  email: 'order-email',
  phone: 'order-phone',
  productId: 'order-product',
  agree: 'order-agree',
};

function readDraft(queryProductId) {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return {
          ...EMPTY_FORM,
          ...parsed,
          productId: parsed.productId || queryProductId || '',
          agree: Boolean(parsed.agree),
        };
      }
    }
  } catch {
    /* ignore */
  }
  return { ...EMPTY_FORM, productId: queryProductId || '' };
}

export default function OrderPage() {
  const { products, loading, error, reloadProducts, showToast } = useShop();
  const [searchParams] = useSearchParams();
  const queryProductId = searchParams.get('productId') || '';

  const [values, setValues] = useState(() => readDraft(queryProductId));
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const submitTimerRef = useRef(null);

  useEffect(() => {
    return () => window.clearTimeout(submitTimerRef.current);
  }, []);

  useEffect(() => {
    if (submitting) return;
    const hasContent =
      values.name || values.email || values.phone || values.comment || values.productId || values.agree;

    try {
      if (hasContent) {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(values));
      } else {
        localStorage.removeItem(DRAFT_KEY);
      }
    } catch {
      /* ignore */
    }
  }, [values, submitting]);

  const productOptions = useMemo(() => {
    return [
      { value: '', label: 'Выберите товар', disabled: true },
      ...products.map((product) => ({
        value: String(product.id),
        label: `${product.title} — ${formatPrice(product.price)}${
          !product.isAvailable ? ' (нет в наличии)' : ''
        }`,
        disabled: !product.isAvailable,
      })),
    ];
  }, [products]);

  const setField = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (status?.type === 'error') setStatus(null);

    if (touched[name]) {
      const fieldError = validateField(name, value);
      setErrors((prev) => ({
        ...prev,
        [name]: fieldError || undefined,
      }));
    }
  };

  const handleBlur = (name) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateField(name, values[name]);
    setErrors((prev) => ({ ...prev, [name]: fieldError || undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = validateOrderForm(values);
    setErrors(nextErrors);

    const allTouched = {
      name: true,
      email: true,
      phone: true,
      productId: true,
      agree: true,
    };
    setTouched(allTouched);

    if (Object.keys(nextErrors).length > 0) {
      setStatus({
        type: 'error',
        message: 'Пожалуйста, исправьте ошибки в форме.',
      });

      const firstInvalidField = Object.keys(FIELD_IDS).find((key) => nextErrors[key]);
      const element = firstInvalidField ? document.getElementById(FIELD_IDS[firstInvalidField]) : null;
      if (element) element.focus();
      return;
    }

    setSubmitting(true);
    setStatus(null);

    submitTimerRef.current = window.setTimeout(() => {
      setSubmitting(false);
      setStatus({
        type: 'success',
        message:
          'Заявка успешно подготовлена! Мы свяжемся с вами для подтверждения заказа.',
      });
      setValues({ ...EMPTY_FORM, productId: queryProductId });
      setErrors({});
      setTouched({});
      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch {
        /* ignore */
      }
      showToast('Заявка успешно отправлена');
    }, 600);
  };

  return (
    <>
      <h1 className="page-title">Оформление заявки</h1>
      <p className="page-lead">
        Заполните форму — мы свяжемся с вами для подтверждения заказа. Черновик формы
        сохраняется в браузере.
      </p>

      <form className="order-form" onSubmit={handleSubmit} noValidate>
        {loading && <p className="state-box">Загрузка списка товаров...</p>}

        {error && !loading && (
          <div className="state-box state-box--error">
            <p>{error}</p>
            <button type="button" className="button button--primary" onClick={reloadProducts}>
              Повторить загрузку
            </button>
          </div>
        )}

        <FormField
          label="Имя"
          id="order-name"
          name="name"
          value={values.name}
          onChange={(e) => setField('name', e.target.value)}
          onBlur={() => handleBlur('name')}
          error={errors.name}
          placeholder="Вячеслав"
          autoComplete="name"
          required
        />

        <FormField
          label="E-mail"
          id="order-email"
          name="email"
          type="email"
          value={values.email}
          onChange={(e) => setField('email', e.target.value)}
          onBlur={() => handleBlur('email')}
          error={errors.email}
          placeholder="name@example.com"
          autoComplete="email"
          required
        />

        <FormField
          label="Телефон"
          id="order-phone"
          name="phone"
          type="tel"
          value={values.phone}
          onChange={(e) => setField('phone', e.target.value)}
          onBlur={() => handleBlur('phone')}
          error={errors.phone}
          placeholder="+7 999 123-45-67"
          autoComplete="tel"
          required
        />

        <FormField
          label="Товар"
          id="order-product"
          name="productId"
          as="select"
          value={values.productId}
          onChange={(e) => setField('productId', e.target.value)}
          onBlur={() => handleBlur('productId')}
          error={errors.productId}
          options={productOptions}
          required
        />

        <FormField
          label="Комментарий"
          id="order-comment"
          name="comment"
          as="textarea"
          value={values.comment}
          onChange={(e) => setField('comment', e.target.value)}
          placeholder="Необязательно"
          rows={4}
        />

        <FormField
          label="Согласен на обработку персональных данных"
          id="order-agree"
          name="agree"
          type="checkbox"
          value={values.agree}
          onChange={(e) => setField('agree', e.target.checked)}
          onBlur={() => handleBlur('agree')}
          error={errors.agree}
          required
        />

        {status && (
          <p
            className={`form-status form-status--${status.type}`}
            role={status.type === 'error' ? 'alert' : 'status'}
          >
            {status.message}
          </p>
        )}

        <div className="order-form__actions">
          <button
            type="submit"
            className="button button--primary"
            disabled={submitting || loading}
          >
            {submitting ? 'Отправка...' : 'Отправить заявку'}
          </button>

          <button
            type="button"
            className="button button--secondary"
            disabled={submitting}
            onClick={() => {
              setValues({ ...EMPTY_FORM, productId: queryProductId });
              setErrors({});
              setTouched({});
              setStatus(null);
              try {
                localStorage.removeItem(DRAFT_KEY);
              } catch {
                /* ignore */
              }
            }}
          >
            Очистить
          </button>
        </div>

        <p className="page-hint">
          Нужно изменить состав заказа? Перейдите в <Link to="/cart">корзину</Link>.
        </p>
      </form>
    </>
  );
}