'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const initialAdmin = {
  id: 'usr_admin',
  name: 'Super Admin',
  email: 'admin@rosca.com',
  role: 'ADMIN',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
  phone: '+92 300 1234567'
};

const initialUser = {
  id: 'usr_member1',
  name: 'Tariq Hussain',
  email: 'tariq@gmail.com',
  role: 'USER',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
  phone: '+92 321 9876543'
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(initialAdmin);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('app_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        setUser(initialAdmin);
      }
    }
  }, []);

  const login = (email, password, role = 'USER') => {
    setLoading(true);
    let loggedUser = {
      id: `usr_${Date.now()}`,
      name: email.split('@')[0],
      email,
      role: role,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
      phone: '+92 300 0000000'
    };

    if (email === 'admin@rosca.com') {
      loggedUser = initialAdmin;
    } else if (email === 'user@rosca.com' || email === 'tariq@gmail.com') {
      loggedUser = initialUser;
    }

    setUser(loggedUser);
    localStorage.setItem('app_user', JSON.stringify(loggedUser));
    setLoading(false);
    return loggedUser;
  };

  const signup = (name, email, password, phone, role = 'USER') => {
    setLoading(true);
    const newUser = {
      id: `usr_${Date.now()}`,
      name,
      email,
      phone,
      role,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'
    };
    setUser(newUser);
    localStorage.setItem('app_user', JSON.stringify(newUser));
    setLoading(false);
    return newUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('app_user');
  };

  const switchRole = (newRole) => {
    const updated = {
      ...user,
      role: newRole,
      name: newRole === 'ADMIN' ? 'Super Admin' : 'Tariq Hussain',
      email: newRole === 'ADMIN' ? 'admin@rosca.com' : 'tariq@gmail.com'
    };
    setUser(updated);
    localStorage.setItem('app_user', JSON.stringify(updated));
  };

  const isAdmin = user?.role === 'ADMIN';

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, switchRole, isAdmin, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
