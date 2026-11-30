import './loadEnv';

export const baseUrl = process.env.BASE_URL || 'https://rahulshettyacademy.com';
export const ecommerceUser = {
  username: process.env.ECOMMERCE_USERNAME || '',
  password: process.env.ECOMMERCE_PASSWORD || '',
};
export const practiceUser = {
  username: process.env.PRACTICE_USERNAME || '',
  password: process.env.PRACTICE_PASSWORD || '',
};
export const registrationUser = {
  firstName: process.env.TEST_FIRST_NAME || '',
  lastName: process.env.TEST_LAST_NAME || '',
  email: process.env.ECOMMERCE_USERNAME || '',
  mobile: process.env.TEST_PHONE || '',
  password: process.env.ECOMMERCE_PASSWORD || '',
};
export const productName = process.env.ECOMMERCE_PRODUCT_NAME || '';
export const country = process.env.ECOMMERCE_COUNTRY || '';
export const eventHubBaseUrl = process.env.EVENTHUB_BASE_URL || '';
