// Header.js — Consumer component (Level 2)
// Demonstrates context consumption 2 levels deep — no prop drilling needed
import React from 'react';
import { useUser } from './UserContext';
import UserMenu from './UserMenu';

export default function Header() {
  const { user, theme, toggleDarkMode } = useUser();

  return (
    <header style={{ borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
      <span>Role: <strong>{user.role}</strong></span>
      <button onClick={toggleDarkMode} style={{ marginLeft: '20px' }}>
        Switch to {theme.darkMode ? 'Light' : 'Dark'} Mode
      </button>
      <UserMenu />
    </header>
  );
}
