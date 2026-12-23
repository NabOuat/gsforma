import api from '../api';

const seanceService = {
  async getAll({ page = 0, size = 10, sortBy = 'id', sortDir = 'desc', search = '' } = {}) {
    const params = { page, size, sortBy, sortDir };
    if (search) params.search = search;
    const { data } = await api.get('/seances', { params });
    return data;
  },

  async getById(id) {
    const { data } = await api.get(`/seances/${id}`);
    return data;
  },

  async getByProjet(projetId) {
    const { data } = await api.get(`/seances/by-projet/${projetId}`);
    return data;
  },

  async getByPrestataire(prestataireId) {
    const { data } = await api.get(`/seances/by-prestataire/${prestataireId}`);
    return data;
  },

  async getByPeriode(debut, fin) {
    const { data } = await api.get('/seances/by-periode', { params: { debut, fin } });
    return data;
  },

  async create(payload) {
    const { data } = await api.post('/seances', payload);
    return data;
  },

  async update(id, payload) {
    const { data } = await api.put(`/seances/${id}`, payload);
    return data;
  },

  async remove(id) {
    await api.delete(`/seances/${id}`);
    return { success: true };
  },
};

export default seanceService;
