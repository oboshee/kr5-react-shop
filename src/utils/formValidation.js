const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s\-()]{10,18}$/;
const NAME_RE = /^[A-Za-zА-Яа-яЁё\s'-]+$/;

export function validateField(name, value) {
  const text = typeof value === 'string' ? value.trim() : value;

  switch (name) {
    case 'name':
      if (!text) return 'Укажите имя';
      if (String(text).length < 2) return 'Имя должно содержать минимум 2 символа';
      if (!NAME_RE.test(String(text))) return 'Имя может содержать только буквы, пробел и дефис';
      return '';

    case 'email':
      if (!text) return 'Укажите e-mail';
      if (!EMAIL_RE.test(String(text))) return 'Введите корректный e-mail, например name@example.com';
      return '';

    case 'phone':
      if (!text) return 'Укажите телефон';
      if (!PHONE_RE.test(String(text)) || String(text).replace(/\D/g, '').length < 10) {
        return 'Введите корректный телефон, минимум 10 цифр';
      }
      return '';

    case 'productId':
      if (!text) return 'Выберите товар';
      return '';

    case 'agree':
      if (!value) return 'Необходимо согласие на обработку данных';
      return '';

    default:
      return '';
  }
}

export function validateOrderForm(values) {
  const fields = ['name', 'email', 'phone', 'productId', 'agree'];
  const errors = {};

  fields.forEach((field) => {
    const error = validateField(field, values[field]);
    if (error) errors[field] = error;
  });

  return errors;
}