import React from 'react';
import { Search, Bell, Plus, User } from 'lucide-react';

const TopBar = () => {
  return (
    <header style={{
      height: 'var(--topbar-height)',
      backgroundColor: 'var(--white)',
      borderBottom: '1px solid var(--neutral-200)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      position: 'sticky',
      top: 0,
      zIndex: 5
    }}>
      <div className="search-container" style={{ position: 'relative', width: '320px' }}>
        <Search size={18} style={{ 
          position: 'absolute', 
          left: '12px', 
          top: '50%', 
          transform: 'translateY(-50%)',
          color: 'var(--neutral-500)'
        }} />
        <input 
          type="text" 
          placeholder="Search leads, deals, emails... (Cmd+K)" 
          style={{
            width: '100%',
            padding: '8px 12px 8px 36px',
            border: '1px solid var(--neutral-200)',
            borderRadius: '6px',
            backgroundColor: 'var(--neutral-50)',
            outline: 'none',
            fontSize: '14px'
          }}
        />
      </div>

      <div className="topbar-actions flex items-center gap-2">
        <button style={{ 
          position: 'relative', 
          padding: '8px', 
          color: 'var(--neutral-700)',
          borderRadius: '50%'
        }} className="hover-bg-soft animated-btn">
          <Bell size={20} />
          <span style={{
            position: 'absolute',
            top: '8px',
            right: '8px',
            width: '8px',
            height: '8px',
            backgroundColor: 'var(--danger-red)',
            borderRadius: '50%',
            border: '2px solid var(--white)'
          }} />
        </button>

        <button style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          backgroundColor: 'var(--blue-soft)',
          color: 'var(--primary-blue)',
          padding: '6px 16px',
          borderRadius: '20px',
          fontWeight: 500,
          fontSize: '14px'
        }} className="animated-btn">
          <Plus size={16} />
          <span>Add</span>
        </button>

        <button style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '32px',
          height: '32px',
          backgroundColor: 'var(--neutral-200)',
          borderRadius: '50%',
          marginLeft: '8px'
        }} className="animated-btn">
          <User size={18} color="var(--neutral-700)" />
        </button>
      </div>
    </header>
  );
};

export default TopBar;
