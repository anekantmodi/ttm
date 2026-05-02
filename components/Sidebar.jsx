'use client';

import { useContext } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FolderKanban, CheckSquare, Settings } from 'lucide-react';
import { AuthContext } from '@/context/AuthContext';

const navItems = [
  { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
  { name: 'Projects', path: '/projects', icon: <FolderKanban size={20} /> },
  { name: 'Tasks', path: '/tasks', icon: <CheckSquare size={20} /> },
];

export default function Sidebar() {
  const { user } = useContext(AuthContext);
  const pathname = usePathname();

  return (
    <div className="sidebar premium-glass" style={{ borderRight: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '0' }}>
      <div className="sidebar-header">
        <div className="logo-icon" style={{ background: 'linear-gradient(135deg, #e4e4e7, #71717a)', boxShadow: '0 4px 12px rgba(0,0,0,0.5)' }}>TM</div>
        <h1 className="logo-text" style={{ letterSpacing: '-0.02em' }}>TaskMaster</h1>
      </div>

      <nav className="nav-links">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.path}
            className={`nav-link ${pathname === item.path ? 'active' : ''}`}
            style={pathname === item.path ? { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' } : {}}
          >
            {item.icon}
            {item.name}
          </Link>
        ))}
      </nav>

      <div style={{ padding: '16px', borderTop: '1px solid var(--border-color)' }}>
        <div className="nav-link" style={{ cursor: 'pointer' }}>
          <Settings size={20} />
          Settings
        </div>
      </div>
    </div>
  );
}
