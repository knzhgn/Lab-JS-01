// UserProvider.js
// Provider Pattern — manages and distributes shared user state to the component tree
// Ch. 1, "An Everyday Use Case for Design Patterns"

import React, { useState } from 'react';
import UserContext from './UserContext';

/**
 * UserProvider component
 * Wraps children with UserContext.Provider, making user data
 * accessible to any nested component without prop drilling
 */
export function UserProvider({ children }) {
  // Mock user data — in a real app this would come from an API/auth service
  const [user, setUser] = useState({
    name: 'Aisha Bekova',
    email: 'aisha.bekova@example.com',
    role: 'Admin',
  });

  const [permissions] = useState({
    canEdit: true,
    canDelete: true,
    canView: true,
  });

  const [theme, setTheme] = useState({
    darkMode: false,
    fontSize: 'medium',
  });

  // Toggle dark mode — demonstrates state update propagation through context
  const toggleDarkMode = () => {
    setTheme(prev => ({ ...prev, darkMode: !prev.darkMode }));
  };

  // The full context value passed to all consumers
  const contextValue = {
    user,
    permissions,
    theme,
    toggleDarkMode,
  };

  return (
    <UserContext.Provider value={contextValue}>
      {children}
    </UserContext.Provider>
  );
}
