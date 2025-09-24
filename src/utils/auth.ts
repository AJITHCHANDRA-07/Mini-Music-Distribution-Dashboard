// Authentication utility functions

export interface User {
  id: number;
  username: string;
  email: string;
  role: string;
}

export interface SessionData {
  user: User;
  token: string;
  expiresAt: string;
}

// Get current session from localStorage
export const getSession = (): SessionData | null => {
  if (typeof window === 'undefined') return null;
  
  try {
    const sessionStr = localStorage.getItem('musicDashboardSession');
    if (!sessionStr) return null;
    
    const session: SessionData = JSON.parse(sessionStr);
    
    // Check if session is expired
    if (new Date(session.expiresAt) <= new Date()) {
      localStorage.removeItem('musicDashboardSession');
      return null;
    }
    
    return session;
  } catch (error) {
    localStorage.removeItem('musicDashboardSession');
    return null;
  }
};

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
  return getSession() !== null;
};

// Get current user
export const getCurrentUser = (): User | null => {
  const session = getSession();
  return session ? session.user : null;
};

// Logout user
export const logout = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('musicDashboardSession');
  }
};

// Set session data
export const setSession = (sessionData: SessionData): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('musicDashboardSession', JSON.stringify(sessionData));
  }
};
