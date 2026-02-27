// Dashboard.js — Consumer component (Level 1)
// Uses useUser() hook to access context — no props needed from parent
import React from 'react';
import { useUser } from './UserContext';
import Header from './Header';

export default function Dashboard() {
  // Accessing shared state directly via context — eliminates prop drilling
  const { user, theme } = useUser();

  return (
    <div style={{ background: theme.darkMode ? '#1e1e1e' : '#f5f5f5', padding: '20px' }}>
      <h1 style={{ color: theme.darkMode ? '#fff' : '#333' }}>
        Welcome, {user.name}
      </h1>
      <Header />
    </div>
  );
}
