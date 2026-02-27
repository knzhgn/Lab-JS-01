// UserMenu.js — Consumer component (Level 3)
// Deepest nesting — still accesses context with zero prop drilling
import React from 'react';
import { useUser } from './UserContext';

export default function UserMenu() {
  const { user, permissions } = useUser();

  return (
    <div style={{ marginTop: '10px', padding: '10px', border: '1px solid #ddd' }}>
      <p>Email: {user.email}</p>
      <ul>
        {permissions.canView && <li>Can View</li>}
        {permissions.canEdit && <li>Can Edit</li>}
        {permissions.canDelete && <li>Can Delete</li>}
      </ul>
    </div>
  );
}
