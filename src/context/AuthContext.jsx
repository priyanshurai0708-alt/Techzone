import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for existing session
    const storedUser = localStorage.getItem('techzone_user');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Simulate login - in a real app, this would be an API call
    // For this demo, we'll check if any user exists in "database" (localStorage)
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('techzone_users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
          // Don't store password in session
          const { password, ...userWithoutPassword } = user;
          setCurrentUser(userWithoutPassword);
          localStorage.setItem('techzone_user', JSON.stringify(userWithoutPassword));
          resolve(userWithoutPassword);
        } else {
          // Special case for demo purposes if no users exist yet or strictly for testing
          if (email === 'demo@techzone.com' && password === 'password') {
             const demoUser = { name: 'Demo User', email: 'demo@techzone.com', id: 'demo123' };
             setCurrentUser(demoUser);
             localStorage.setItem('techzone_user', JSON.stringify(demoUser));
             resolve(demoUser);
          } else {
            reject(new Error('Invalid email or password'));
          }
        }
      }, 800);
    });
  };

  const signup = (name, email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('techzone_users') || '[]');
        
        if (users.find(u => u.email === email)) {
          reject(new Error('Email already in use'));
          return;
        }
        
        const newUser = { id: Date.now().toString(), name, email, password };
        users.push(newUser);
        localStorage.setItem('techzone_users', JSON.stringify(users));
        
        // Auto login after signup
        const { password: _, ...userWithoutPassword } = newUser;
        setCurrentUser(userWithoutPassword);
        localStorage.setItem('techzone_user', JSON.stringify(userWithoutPassword));
        
        resolve(userWithoutPassword);
      }, 800);
    });
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('techzone_user');
  };

  const value = {
    currentUser,
    login,
    signup,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
