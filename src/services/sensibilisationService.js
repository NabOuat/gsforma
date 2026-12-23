import api from './api';

const sensibilisationService = {
  async getAll(params = {}) {
    // TODO: const { data } = await api.get('/sensibilisations', { params });
    return [];
  },

  async getById(id) {
    // TODO: const { data } = await api.get(`/sensibilisations/${id}`);
    return null;
  },

  async create(data) {
    // TODO: const { data: result } = await api.post('/sensibilisations', data);
    await new Promise((r) => setTimeout(r, 800));
    return { id: Date.now(), ...data, createdAt: new Date().toISOString() };
  },

  async update(id, data) {
    // TODO: const { data: result } = await api.put(`/sensibilisations/${id}`, data);
    await new Promise((r) => setTimeout(r, 800));
    return { id, ...data, updatedAt: new Date().toISOString() };
  },

  async remove(id) {
    // TODO: await api.delete(`/sensibilisations/${id}`);
    await new Promise((r) => setTimeout(r, 500));
    return { success: true };
  },

  async importExcel(file) {
    // TODO: multipart/form-data upload
    await new Promise((r) => setTimeout(r, 2000));
    return { imported: 0 };
  },

  async exportExcel(params = {}) {
    // TODO: blob download
    await new Promise((r) => setTimeout(r, 1000));
    return null;
  },
};

export default sensibilisationService;
