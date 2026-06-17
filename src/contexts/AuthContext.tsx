import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { db, initDatabase, type User } from '../services/database';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; message: string }>;
  updateProfile: (updates: Partial<User>) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);
const AUTH_KEY = 'inkwell_current_user';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    initDatabase();
    const stored = localStorage.getItem(AUTH_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as User;
        const existing = db.getUserById(parsed.id);
        if (existing) {
          setUser(existing);
        } else {
          localStorage.removeItem(AUTH_KEY);
        }
      } catch {
        localStorage.removeItem(AUTH_KEY);
      }
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    await new Promise((r) => setTimeout(r, 500));
    const found = db.getUserByEmail(email);
    if (!found) return { success: false, message: 'No account found with this email.' };
    if (found.password !== password) return { success: false, message: 'Incorrect password.' };
    setUser(found);
    localStorage.setItem(AUTH_KEY, JSON.stringify(found));
    return { success: true, message: 'Welcome back!' };
  }, []);

  const register = useCallback(async (name: string, email: string, password: string) => {
    await new Promise((r) => setTimeout(r, 500));
    const existing = db.getUserByEmail(email);
    if (existing) return { success: false, message: 'An account with this email already exists.' };
    const newUser: User = {
      id: 'user-' + Date.now(),
      name,
      email,
      password,
      role: 'user',
      avatar: '',
      bio: '',
      createdAt: new Date().toISOString(),
    };
    const users = db.getUsers();
    users.push(newUser);
    db.saveUsers(users);
    setUser(newUser);
    localStorage.setItem(AUTH_KEY, JSON.stringify(newUser));
    return { success: true, message: 'Account created! Welcome to Inkwell.' };
  }, []);

  const updateProfile = useCallback((updates: Partial<User>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates };
      const users = db.getUsers();
      const idx = users.findIndex((u) => u.id === prev.id);
      if (idx >= 0) {
        users[idx] = updated;
        db.saveUsers(users);
      }
      localStorage.setItem(AUTH_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(AUTH_KEY);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isAdmin: user?.role === 'admin', login, register, updateProfile, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
