// App.js — Root component
// Wraps the tree with UserProvider — this is where the Provider Pattern is applied
import React from 'react';
import { UserProvider } from './UserProvider';
import Dashboard from './Dashboard';

export default function App() {
  return (
    // UserProvider makes context available to Dashboard → Header → UserMenu
    // without passing any props down the chain
    <UserProvider>
      <Dashboard />
    </UserProvider>
  );
}
