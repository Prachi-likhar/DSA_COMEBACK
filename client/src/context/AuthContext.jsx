import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { apiRequest, getStoredToken, setStoredToken } from '../api/client.js';

const AuthContext = createContext();
const USER_CACHE_KEY = 'dsa_quest_user_cache';
const STREAK_CACHE_KEY = 'dsa_quest_streak_cache';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const cached = localStorage.getItem(USER_CACHE_KEY);
      return cached ? JSON.parse(cached) : null;
    } catch {
      return null;
    }
  });
  const [streak, setStreak] = useState(() => {
    try {
      const cached = localStorage.getItem(STREAK_CACHE_KEY);
      return cached ? JSON.parse(cached) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const persist = (u, s) => {
    if (u) {
      setUser(u);
      localStorage.setItem(USER_CACHE_KEY, JSON.stringify(u));
    }
    if (s) {
      setStreak(s);
      localStorage.setItem(STREAK_CACHE_KEY, JSON.stringify(s));
    }
  };

  const refreshAccount = useCallback(async () => {
    const token = getStoredToken();
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const data = await apiRequest('/account/me');
      persist(data.user, data.streak);
    } catch (err) {
      // If offline, keep cached account so revision cards still work seamlessly
      if (!navigator.onLine || err.message?.includes('fetch')) {
        console.warn('Offline: using cached profile');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshAccount();
  }, [refreshAccount]);

  const startAccount = async ({ name, email }) => {
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata';
    const data = await apiRequest('/account/start', {
      method: 'POST',
      body: JSON.stringify({ name, email, timezone }),
    });
    setStoredToken(data.token);
    persist(data.user, data.streak);
    return data.user;
  };

  const updateProfile = async (updates) => {
    const data = await apiRequest('/account/profile', {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
    persist(data.user, data.streak);
    return data.user;
  };

  const submitPlacement = async (answers) => {
    const data = await apiRequest('/account/placement', {
      method: 'POST',
      body: JSON.stringify({ answers }),
    });
    persist(data.user, streak);
    return data;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        streak,
        setStreak: (s) => persist(null, s),
        loading,
        isOffline,
        startAccount,
        updateProfile,
        submitPlacement,
        refreshAccount,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
