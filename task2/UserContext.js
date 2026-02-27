// UserContext.js
// Provider Pattern implementation — Ch. 1, "An Everyday Use Case for Design Patterns"
// Solves prop drilling by providing shared state through React Context

import React, { createContext, useContext, useState } from 'react';

// Create the context object — this is the "Provider" in the Provider Pattern
const UserContext = createContext(null);

/**
 * Custom hook: useUser()
 * Wraps useContext(UserContext) and throws a meaningful error
 * if used outside of UserProvider — prevents silent failures
 */
export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider. Wrap your component tree with <UserProvider>.');
  }
  return context;
}

export default UserContext;
