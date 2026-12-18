const DATA_URL = `${import.meta.env.BASE_URL}products.json`;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getProducts() {
  await delay(250);
  const response = await fetch(DATA_URL);

  if (!response.ok) {
    throw new Error(`Не удалось загрузить товары (код ${response.status})`);
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error('Некорректный формат данных: ожидался массив товаров');
  }

  return data;
}

export async function getProductById(productId) {
  await delay(150);
  const products = await getProducts();
  const numericId = Number(productId);
  return products.find((item) => item.id === numericId) || null;
}