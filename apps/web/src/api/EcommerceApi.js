import { getProducts as getProductData } from '@/utils/productData.js';

const defaultCurrencyInfo = { code: 'USD', symbol: '$', template: '$1' };

export const formatCurrency = (amount, currencyInfo = defaultCurrencyInfo) => {
  const currency = currencyInfo?.code ?? defaultCurrencyInfo.code;
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount / 100);

  return formatted;
};

export const getProducts = async () => {
  const products = getProductData();
  return { products };
};

export const getProductQuantities = async ({ product_ids = [] } = {}) => {
  const products = getProductData();

  const variants = products
    .filter(product => product_ids.length === 0 || product_ids.includes(product.id))
    .flatMap(product => product.variants.map(variant => ({
      ...variant,
      product_id: product.id,
    })));

  return { variants };
};

export const initializeCheckout = async ({ successUrl = '/' } = {}) => {
  return { url: successUrl };
};
