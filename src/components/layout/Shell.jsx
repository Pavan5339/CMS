import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopBar from './TopBar';

const Shell = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <div className="app-shell flex">
      <Sidebar isCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar} />
      
      <div className="main-content-wrapper flex-col" style={{ 
        flex: 1, 
        height: '100vh', 
        overflow: 'hidden',
        marginLeft: isSidebarCollapsed ? 'var(--sidebar-width-collapsed)' : 'var(--sidebar-width)',
        transition: 'margin-left var(--transition-fast)'
      }}>
        <TopBar />
        
        <main className="main-content" style={{
          flex: 1,
          overflowY: 'auto',
          padding: '40px',
          maxWidth: '1280px',
          margin: '0 auto',
          width: '100%'
        }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Shell;
