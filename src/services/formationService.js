import api from './api';

const formationService = {
  async getAll(params = {}) {
    // TODO: const { data } = await api.get('/formations', { params });
    return [];
  },

  async getById(id) {
    // TODO: const { data } = await api.get(`/formations/${id}`);
    return null;
  },

  async create(formationData) {
    // TODO: const { data } = await api.post('/formations', formationData);
    await new Promise((r) => setTimeout(r, 800));
    return { id: Date.now(), ...formationData, createdAt: new Date().toISOString() };
  },

  async update(id, formationData) {
    // TODO: const { data } = await api.put(`/formations/${id}`, formationData);
    await new Promise((r) => setTimeout(r, 800));
    return { id, ...formationData, updatedAt: new Date().toISOString() };
  },

  async remove(id) {
    // TODO: await api.delete(`/formations/${id}`);
    await new Promise((r) => setTimeout(r, 500));
    return { success: true };
  },

  async addAnimateur(formationId, animateurData) {
    // TODO: const { data } = await api.post(`/formations/${formationId}/animateurs`, animateurData);
    await new Promise((r) => setTimeout(r, 500));
    return { id: Date.now(), ...animateurData };
  },

  async removeAnimateur(formationId, animateurId) {
    // TODO: await api.delete(`/formations/${formationId}/animateurs/${animateurId}`);
    await new Promise((r) => setTimeout(r, 500));
    return { success: true };
  },

  async importExcel(file) {
    // TODO: const formData = new FormData(); formData.append('file', file);
    // TODO: const { data } = await api.post('/formations/import', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    await new Promise((r) => setTimeout(r, 2000));
    return { imported: 0 };
  },

  async exportExcel(params = {}) {
    // TODO: const { data } = await api.get('/formations/export', { params, responseType: 'blob' });
    await new Promise((r) => setTimeout(r, 1000));
    return null;
  },
};

export default formationService;
