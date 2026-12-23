import api from './api';

const maintenanceService = {
  async getSystemStatus() {
    // TODO: const { data } = await api.get('/maintenance/status');
    return [
      { label: 'Base de données', value: 92, color: '#4CAF50', status: 'Optimal' },
      { label: 'Stockage', value: 67, color: '#FF9800', status: 'Normal' },
      { label: 'Mémoire (RAM)', value: 45, color: '#4CAF50', status: 'Optimal' },
      { label: 'CPU', value: 28, color: '#4CAF50', status: 'Optimal' },
    ];
  },

  async getTasks() {
    // TODO: const { data } = await api.get('/maintenance/tasks');
    return [
      { id: 1, label: 'Nettoyage des fichiers temporaires', desc: 'Supprime les fichiers cache et temporaires', lastRun: 'Il y a 3 jours', type: 'clean' },
      { id: 2, label: 'Sauvegarde de la base de données', desc: 'Sauvegarde complète vers le cloud', lastRun: 'Hier à 03h00', type: 'backup' },
      { id: 3, label: 'Optimisation des tables', desc: 'Optimise les tables de la base de données', lastRun: 'Il y a 7 jours', type: 'optimize' },
      { id: 4, label: 'Test de performance', desc: 'Analyse les performances du système', lastRun: 'Il y a 2 jours', type: 'perf' },
    ];
  },

  async getLogs() {
    // TODO: const { data } = await api.get('/maintenance/logs');
    return [
      { msg: 'Sauvegarde automatique effectuée avec succès', time: '03:00', level: 'success' },
      { msg: 'Nettoyage cache : 124 Mo libérés', time: '02:30', level: 'info' },
      { msg: 'Connexion base de données : 1500ms (élevé)', time: '01:15', level: 'warning' },
      { msg: 'Optimisation tables terminée', time: '00:45', level: 'success' },
    ];
  },

  async runTask(taskId) {
    // TODO: const { data } = await api.post(`/maintenance/tasks/${taskId}/run`);
    await new Promise((r) => setTimeout(r, 2500));
    return { success: true };
  },
};

export default maintenanceService;
