// LuxeWear Admin — Backend bilan ishlash uchun barcha so'rovlar.
// Hammasi bitta umumiy axios instance'dan foydalanadi (src/services/api.js),
// shu bois token, 401-redirect va boshqa interceptorlar mijoz tomoni bilan bir xil.
import API from '../../services/api';

export const dashboardAPI = {
  getStats: () => API.get('/dashboard/stats'),
  getSalesChart: (period = 'daily') => API.get('/dashboard/sales-chart', { params: { period } }),
  getTopProducts: () => API.get('/dashboard/top-products'),
  getCategorySales: () => API.get('/dashboard/category-sales'),
  getRecentSales: () => API.get('/dashboard/recent-sales'),
  getLowStock: () => API.get('/dashboard/low-stock'),
};

function toFormData(obj) {
  const form = new FormData();
  Object.entries(obj).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') return;
    form.append(key, Array.isArray(value) ? JSON.stringify(value) : value);
  });
  return form;
}

export const productsAdminAPI = {
  getAll: (params) => API.get('/products/admin/all', { params }),
  get: (id) => API.get(`/products/${id}`),
  // Backend /products POST/PUT — multipart/form-data kutadi; colors/sizes
  // JSON-string sifatida yuboriladi (backend shunday parse qiladi).
  create: (data) => API.post('/products', toFormData(data), { headers: { 'Content-Type': 'multipart/form-data' } }),
  update: (id, data) => API.put(`/products/${id}`, toFormData(data), { headers: { 'Content-Type': 'multipart/form-data' } }),
  remove: (id) => API.delete(`/products/${id}`),
  uploadImage: (id, index, file) => {
    const form = new FormData();
    form.append('file', file);
    return API.post(`/products/${id}/images/${index}`, form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  addVariant: (id, data) => API.post(`/products/${id}/variants`, data),
};

export const categoriesAdminAPI = {
  getAll: () => API.get('/categories'),
  get: (id) => API.get(`/categories/${id}`),
  // Backend /categories POST va PUT — multipart/form-data (Form() maydonlari
  // + ixtiyoriy rasm fayli) kutadi, JSON emas.
  create: (data) => API.post('/categories', toFormData(data), { headers: { 'Content-Type': 'multipart/form-data' } }),
  update: (id, data) => API.put(`/categories/${id}`, toFormData(data), { headers: { 'Content-Type': 'multipart/form-data' } }),
  remove: (id) => API.delete(`/categories/${id}`),
};

export const ordersAdminAPI = {
  getAll: () => API.get('/orders/admin/all'),
  get: (id) => API.get(`/orders/${id}`),
  updateStatus: (id, status) => API.put(`/orders/${id}/status`, { status }),
};

export const salesAPI = {
  getAll: (params) => API.get('/sales', { params }),
  get: (id) => API.get(`/sales/${id}`),
  create: (data) => API.post('/sales', data),
  getReceiptUrl: (id) => `${API.defaults.baseURL}/sales/${id}/receipt`,
};

export const financeAPI = {
  getAll: (params) => API.get('/finance', { params }),
  create: (data) => API.post('/finance', data),
  remove: (id) => API.delete(`/finance/${id}`),
  getSummary: () => API.get('/finance/summary'),
};

export const inventoryAPI = {
  getAll: () => API.get('/inventory'),
  create: (data) => API.post('/inventory', data),
  getLowStock: () => API.get('/inventory/low-stock'),
};

export const purchasesAPI = {
  getAll: () => API.get('/purchases'),
  get: (id) => API.get(`/purchases/${id}`),
  create: (data) => API.post('/purchases', data),
};

export const suppliersAPI = {
  getAll: () => API.get('/suppliers'),
  create: (data) => API.post('/suppliers', data),
  update: (id, data) => API.put(`/suppliers/${id}`, data),
  remove: (id) => API.delete(`/suppliers/${id}`),
};

export const discountsAPI = {
  getAll: () => API.get('/discounts'),
  create: (data) => API.post('/discounts', data),
  update: (id, data) => API.put(`/discounts/${id}`, data),
  remove: (id) => API.delete(`/discounts/${id}`),
};

export const returnsAPI = {
  getAll: () => API.get('/returns'),
  get: (id) => API.get(`/returns/${id}`),
  create: (data) => API.post('/returns', data),
  updateStatus: (id, status) => API.put(`/returns/${id}/status`, { status }),
};

export const debtorsAPI = {
  getAll: () => API.get('/debtors'),
  get: (id) => API.get(`/debtors/${id}`),
  create: (data) => API.post('/debtors', data),
  getOverdue: () => API.get('/debtors/overdue'),
  addPayment: (id, data) => API.post(`/debtors/${id}/payments`, data),
};

export const usersAdminAPI = {
  getAll: () => API.get('/users'),
  create: (data) => API.post('/users', data),
  update: (id, data) => API.put(`/users/${id}`, data),
  activate: (id) => API.put(`/users/${id}/activate`),
  setPassword: (id, data) => API.put(`/users/${id}/password`, data),
  remove: (id) => API.delete(`/users/${id}`),
};

export const auditLogsAPI = {
  getAll: () => API.get('/audit-logs'),
};

export const notificationsAdminAPI = {
  getAll: () => API.get('/notifications'),
  getUnreadCount: () => API.get('/notifications/unread-count'),
  markRead: (id) => API.put(`/notifications/${id}/read`),
  markAllRead: () => API.put('/notifications/read-all'),
  remove: (id) => API.delete(`/notifications/${id}`),
  check: () => API.post('/notifications/check'),
};

export const barcodesAPI = {
  get: (productId) => API.get(`/barcodes/${productId}`),
  generate: (productId) => API.post('/barcodes/generate', { product_id: productId }),
  printUrl: (productId) => `${API.defaults.baseURL}/barcodes/print/${productId}`,
};
