import api from './api';

const MOCK_DOCS = [
  { id:1, titre:'Rapport Annuel 2025',              type:'Rapport',      date:'15 Jan 2026', taille:'2.4 Mo', statut:'Publié',    pages:48 },
  { id:2, titre:'Bilan Q1 2026',                    type:'Bilan',        date:'01 Avr 2026', taille:'1.1 Mo', statut:'Brouillon', pages:22 },
  { id:3, titre:'Attestation Formation Sécurité',   type:'Attestation',  date:'27 Mar 2026', taille:'0.3 Mo', statut:'Publié',    pages:1  },
  { id:4, titre:'Procès-Verbal Sensibilisation',    type:'PV',           date:'20 Mar 2026', taille:'0.5 Mo', statut:'Publié',    pages:4  },
  { id:5, titre:'Programme Formation Q2 2026',      type:'Programme',    date:'25 Mar 2026', taille:'0.8 Mo', statut:'Brouillon', pages:12 },
  { id:6, titre:'Fiche de Présence — Mars 2026',    type:'Fiche',        date:'27 Mar 2026', taille:'0.2 Mo', statut:'Publié',    pages:2  },
  { id:7, titre:'Rapport Sensibilisation Foncière', type:'Rapport',      date:'10 Mar 2026', taille:'1.8 Mo', statut:'Publié',    pages:35 },
  { id:8, titre:'Bilan Formation Terrain 2025',     type:'Bilan',        date:'05 Jan 2026', taille:'0.9 Mo', statut:'Publié',    pages:18 },
];

const editionService = {
  async getAll(params = {}) {
    // TODO: const { data } = await api.get('/documents', { params });
    return MOCK_DOCS;
  },

  async getById(id) {
    // TODO: const { data } = await api.get(`/documents/${id}`);
    return MOCK_DOCS.find((d) => d.id === id) || null;
  },

  async create(documentData) {
    // TODO: const { data } = await api.post('/documents', documentData);
    await new Promise((r) => setTimeout(r, 2000));
    return { id: Date.now(), ...documentData, createdAt: new Date().toISOString() };
  },

  async update(id, documentData) {
    // TODO: const { data } = await api.put(`/documents/${id}`, documentData);
    await new Promise((r) => setTimeout(r, 800));
    return { id, ...documentData, updatedAt: new Date().toISOString() };
  },

  async remove(id) {
    // TODO: await api.delete(`/documents/${id}`);
    await new Promise((r) => setTimeout(r, 500));
    return { success: true };
  },

  async download(id) {
    // TODO: const { data } = await api.get(`/documents/${id}/download`, { responseType: 'blob' });
    await new Promise((r) => setTimeout(r, 2000));
    return null;
  },

  async upload(file, metadata) {
    // TODO: multipart/form-data
    await new Promise((r) => setTimeout(r, 2000));
    return { id: Date.now(), ...metadata };
  },
};

export default editionService;
