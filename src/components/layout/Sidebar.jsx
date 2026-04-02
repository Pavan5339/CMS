import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  Mail, 
  Zap, 
  FileText, 
  BarChart2, 
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const Sidebar = ({ isCollapsed, toggleSidebar }) => {
  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Leads', path: '/leads', icon: Users },
    { label: 'Deals', path: '/deals', icon: Briefcase },
    { label: 'Inbox', path: '/inbox', icon: Mail },
    { label: 'Sequences', path: '/sequences', icon: Zap },
    { label: 'Templates', path: '/templates', icon: FileText },
    { label: 'Analytics', path: '/analytics', icon: BarChart2 },
  ];

  return (
    <aside style={{
      width: isCollapsed ? 'var(--sidebar-width-collapsed)' : 'var(--sidebar-width)',
      height: '100vh',
      backgroundColor: 'var(--white)',
      borderRight: '1px solid var(--neutral-200)',
      position: 'fixed',
      left: 0,
      top: 0,
      display: 'flex',
      flexDirection: 'column',
      transition: 'width var(--transition-fast)',
      zIndex: 10
    }}>
      <div className="sidebar-header" style={{
        height: 'var(--topbar-height)',
        display: 'flex',
        alignItems: 'center',
        padding: isCollapsed ? '0 16px' : '0 24px',
        borderBottom: '1px solid var(--neutral-200)',
        overflow: 'hidden'
      }}>
        <div style={{
          width: '32px',
          height: '32px',
          backgroundColor: 'var(--primary-blue)',
          borderRadius: '8px',
          flexShrink: 0
        }} />
        {!isCollapsed && <h2 style={{ marginLeft: '12px', fontSize: '18px', whiteSpace: 'nowrap' }}>CRM System</h2>}
      </div>

      <nav className="sidebar-nav" style={{ flex: 1, padding: '16px 8px', overflowY: 'auto' }}>
        <ul style={{ listStyle: 'none' }}>
          {navItems.map((item) => (
            <li key={item.path} style={{ marginBottom: '4px' }}>
              <NavLink 
                to={item.path}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  color: isActive ? 'var(--primary-blue)' : 'var(--neutral-700)',
                  backgroundColor: isActive ? 'var(--blue-soft)' : 'transparent',
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden'
                })}
              >
                <item.icon size={20} style={{ flexShrink: 0 }} />
                {!isCollapsed && <span style={{ marginLeft: '12px', fontWeight: 500 }}>{item.label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer" style={{ padding: '16px 8px', borderTop: '1px solid var(--neutral-200)' }}>
        <NavLink 
          to="/settings"
          style={({ isActive }) => ({
            display: 'flex',
            alignItems: 'center',
            padding: '8px 12px',
            borderRadius: '6px',
            color: isActive ? 'var(--primary-blue)' : 'var(--neutral-700)',
            backgroundColor: isActive ? 'var(--blue-soft)' : 'transparent',
            textDecoration: 'none',
            whiteSpace: 'nowrap',
            overflow: 'hidden'
          })}
        >
          <Settings size={20} style={{ flexShrink: 0 }} />
          {!isCollapsed && <span style={{ marginLeft: '12px', fontWeight: 500 }}>Settings</span>}
        </NavLink>

        <button 
          onClick={toggleSidebar}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: isCollapsed ? 'center' : 'flex-start',
            width: '100%',
            padding: '8px 12px',
            marginTop: '8px',
            borderRadius: '6px',
            color: 'var(--neutral-500)',
            backgroundColor: 'transparent'
          }}
          className="hover-bg-soft"
        >
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          {!isCollapsed && <span style={{ marginLeft: '12px', fontWeight: 500 }}>Collapse</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
