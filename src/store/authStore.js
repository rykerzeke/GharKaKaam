import { create } from 'zustand';

// Mock user data for demo — in production this would come from an API
const MOCK_USERS = {
  minister: { id: '1', name: 'Hon. Rajesh Kumar', email: 'minister@gov.in', role: 'minister', avatar: null },
  ps: { id: '2', name: 'Arvind Mehra', email: 'ps@gov.in', role: 'ps', designation: 'Private Secretary', avatar: null },
  staff: { id: '3', name: 'Priya Sharma', email: 'priya.sharma@gov.in', role: 'staff', avatar: null },
  citizen: { id: '4', name: 'Amit Patel', email: 'amit.patel@email.com', role: 'citizen', avatar: null },
};

const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,

  login: (role) => {
    set({ isLoading: true });
    // Simulate API delay
    setTimeout(() => {
      const user = MOCK_USERS[role] || MOCK_USERS.citizen;
      localStorage.setItem('ghar-user', JSON.stringify(user));
      set({ user, isAuthenticated: true, isLoading: false });
    }, 800);
  },

  logout: () => {
    localStorage.removeItem('ghar-user');
    set({ user: null, isAuthenticated: false });
  },

  restoreSession: () => {
    const stored = localStorage.getItem('ghar-user');
    if (stored) {
      try {
        const user = JSON.parse(stored);
        set({ user, isAuthenticated: true });
      } catch {
        localStorage.removeItem('ghar-user');
      }
    }
  },
}));

export default useAuthStore;
