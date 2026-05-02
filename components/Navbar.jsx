'use client';

import { useContext } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut, Bell, Search } from 'lucide-react';
import { AuthContext } from '@/context/AuthContext';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <header className="navbar premium-glass" style={{ borderRadius: '0', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', background: 'rgba(9, 9, 11, 0.4)' }}>
      <div className="search-bar" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
        <Search size={18} className="text-muted" />
        <input
          type="text"
          placeholder="Search tasks, projects..."
          className="search-input"
        />
      </div>

      <div className="nav-actions">
        <button className="icon-btn">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="user-profile">
          <div className="user-info">
            <p className="user-name">{user?.name}</p>
            <p className="user-role">{user?.role}</p>
          </div>
          <div className="avatar">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <button onClick={handleLogout} className="icon-btn" title="Logout" style={{ marginLeft: '8px' }}>
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
