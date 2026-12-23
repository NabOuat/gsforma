import api from './api';

// TODO: Remplacer les mocks par de vrais appels API quand le backend sera prêt

const authService = {
  async login(email, password) {
    // Mock — remplacer par : const { data } = await api.post('/auth/login', { email, password });
    await new Promise((r) => setTimeout(r, 1400));
    const mockUser = {
      id: 1,
      nom: 'AFOR Admin',
      email,
      role: 'Administrateur',
      avatar: 'A',
    };
    const mockToken = 'mock-jwt-token-' + Date.now();
    return { user: mockUser, token: mockToken };
  },

  async logout() {
    // Mock — remplacer par : await api.post('/auth/logout');
    localStorage.removeItem('gsforma-token');
    localStorage.removeItem('gsforma-user');
  },

  async getProfile() {
    // Mock — remplacer par : const { data } = await api.get('/auth/profile');
    const savedUser = localStorage.getItem('gsforma-user');
    return savedUser ? JSON.parse(savedUser) : null;
  },

  async updateProfile(profileData) {
    // Mock — remplacer par : const { data } = await api.put('/auth/profile', profileData);
    await new Promise((r) => setTimeout(r, 800));
    return { ...profileData, updatedAt: new Date().toISOString() };
  },

  async changePassword(currentPassword, newPassword) {
    // Mock — remplacer par : await api.put('/auth/change-password', { currentPassword, newPassword });
    await new Promise((r) => setTimeout(r, 1000));
    return { success: true };
  },

  saveSession(user, token) {
    localStorage.setItem('gsforma-token', token);
    localStorage.setItem('gsforma-user', JSON.stringify(user));
  },

  getStoredSession() {
    const token = localStorage.getItem('gsforma-token');
    const user = localStorage.getItem('gsforma-user');
    if (token && user) {
      return { token, user: JSON.parse(user) };
    }
    return null;
  },

  clearSession() {
    localStorage.removeItem('gsforma-token');
    localStorage.removeItem('gsforma-user');
  },
};

export default authService;
