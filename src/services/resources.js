import api from './api';

const resource = name => ({
  list: () => api.get(`/${name}`).then(({ data }) => data),
  get: id => api.get(`/${name}/${id}`).then(({ data }) => data),
  create: payload => api.post(`/${name}`, payload).then(({ data }) => data),
  update: (id, payload) => api.put(`/${name}/${id}`, payload).then(({ data }) => data),
  remove: id => api.delete(`/${name}/${id}`),
});

export const authApi = {
  login: credentials => api.post('/auth/login', credentials).then(({ data }) => data),
  me: () => api.get('/auth/me').then(({ data }) => data.user),
};
export const dashboardApi = () => api.get('/dashboard').then(({ data }) => data);
export const categoriesApi = resource('categories');
export const colorsApi = resource('colors');
export const productsApi = resource('products');
export const customersApi = resource('customers');
export const invoicesApi = resource('invoices');
export const paymentsApi = resource('payments');
