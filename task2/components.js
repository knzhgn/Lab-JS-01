// components.js
// Consumer components demonstrating Provider Pattern (Ch. 1)
// Each component uses useUser() to access shared state without prop drilling.

import React from 'react';
import { useUser } from './UserContext';

// ─────────────────────────────────────────────
// UserMenu — Level 3 (deepest consumer)
// Displays permissions and user email
// ─────────────────────────────────────────────
export function UserMenu() {
  // No props needed — data comes directly from context
  const { user, permissions } = useUser();

  return (
    <div style={{ padding: '8px', border: '1px solid #ccc', marginTop: '8px' }}>
      <h4>User Menu (Level 3)</h4>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Can Edit:</strong> {permissions.canEdit ? '✅ Yes' : '❌ No'}</p>
      <p><strong>Can Delete:</strong> {permissions.canDelete ? '✅ Yes' : '❌ No'}</p>
      <p><strong>Can View:</strong> {permissions.canView ? '✅ Yes' : '❌ No'}</p>
    </div>
  );
}

// ─────────────────────────────────────────────
// Header — Level 2
// Shows user role and theme toggle button
// ─────────────────────────────────────────────
export function Header() {
  const { user, theme, toggleDarkMode } = useUser();

  const headerStyle = {
    background: theme.darkMode ? '#333' : '#f0f0f0',
    color: theme.darkMode ? '#fff' : '#000',
    padding: '12px',
    borderRadius: '4px',
  };

  return (
    <div style={headerStyle}>
      <h3>Header (Level 2)</h3>
      <p><strong>Role:</strong> {user.role}</p>
      <p><strong>Theme:</strong> {theme.darkMode ? '🌙 Dark Mode' : '☀️ Light Mode'}</p>
      <button onClick={toggleDarkMode}>
        Toggle Dark Mode
      </button>
      {/* UserMenu is nested inside Header — 3 levels deep from App */}
      <UserMenu />
    </div>
  );
}

// ─────────────────────────────────────────────
// Dashboard — Level 1
// Displays user name, wraps Header
// ─────────────────────────────────────────────
export function Dashboard() {
  const { user } = useUser();

  return (
    <div style={{ padding: '16px', border: '2px solid blue', borderRadius: '4px' }}>
      <h2>Dashboard (Level 1)</h2>
      <p>Welcome, <strong>{user.name}</strong>!</p>
      {/* Header is nested inside Dashboard */}
      <Header />
    </div>
  );
}
