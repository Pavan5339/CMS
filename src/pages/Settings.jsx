import React, { useState } from 'react';
import { User, Users, Mail, Bell, CreditCard, Shield, Link, Upload, Trash2, Plus, Check } from 'lucide-react';

const settingsSections = [
  { label: 'Profile', icon: User },
  { label: 'Team', icon: Users },
  { label: 'Email Accounts', icon: Mail },
  { label: 'Integrations', icon: Link },
  { label: 'Notifications', icon: Bell },
  { label: 'Billing', icon: CreditCard },
  { label: 'Security', icon: Shield },
];

const mockTeamMembers = [
  { name: 'Raju Sharma', email: 'raju@company.com', role: 'Admin', status: 'Active' },
  { name: 'Sarah Parker', email: 'sarah@company.com', role: 'Manager', status: 'Active' },
  { name: 'Bruce Collins', email: 'bruce@company.com', role: 'Rep', status: 'Active' },
  { name: 'Diana Lee', email: 'diana@company.com', role: 'Rep', status: 'Invited' },
];

const mockConnectedAccounts = [
  { name: 'me@company.com', provider: 'Gmail', connected: 'Jan 12, 2025', limit: 200 },
  { name: 'sales@company.com', provider: 'Outlook', connected: 'Mar 05, 2025', limit: 150 },
];

const Settings = () => {
  const [activeSection, setActiveSection] = useState('Profile');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex gap-8" style={{ minHeight: 'calc(100vh - 120px)' }}>
      {/* Left Navigation */}
      <div style={{ width: '200px', flexShrink: 0 }}>
        <h1 style={{ fontSize: '20px', marginBottom: '24px' }}>Settings</h1>
        <nav className="flex-col" style={{ gap: '2px', display: 'flex' }}>
          {settingsSections.map(section => (
            <button
              key={section.label}
              onClick={() => setActiveSection(section.label)}
              style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                padding: '8px 12px', borderRadius: '6px', textAlign: 'left', width: '100%',
                backgroundColor: activeSection === section.label ? 'var(--blue-soft)' : 'transparent',
                color: activeSection === section.label ? 'var(--primary-blue)' : 'var(--neutral-700)',
                fontWeight: activeSection === section.label ? 600 : 400,
                fontSize: '14px', transition: 'all var(--transition-fast)'
              }}
              className={activeSection === section.label ? '' : 'hover-bg-soft'}
            >
              <section.icon size={18} />
              {section.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Content Area */}
      <div style={{ flex: 1, maxWidth: '680px' }}>

        {activeSection === 'Profile' && (
          <div className="flex-col gap-6">
            <h2>Profile</h2>

            {/* Avatar Upload */}
            <div className="card flex items-center gap-6">
              <div style={{ width: '72px', height: '72px', borderRadius: '50%', backgroundColor: 'var(--primary-blue)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', fontWeight: 700, flexShrink: 0 }}>
                R
              </div>
              <div>
                <div style={{ fontWeight: 600, marginBottom: '4px' }}>Profile Photo</div>
                <div style={{ fontSize: '13px', color: 'var(--neutral-500)', marginBottom: '12px' }}>JPG, GIF or PNG. 1MB max.</div>
                <div className="flex gap-2">
                  <button className="animated-btn flex items-center gap-2" style={{ padding: '6px 12px', border: '1px solid var(--neutral-200)', borderRadius: '6px', fontSize: '13px', fontWeight: 500 }}>
                    <Upload size={14} /> Upload Photo
                  </button>
                  <button className="animated-btn" style={{ padding: '6px 12px', border: '1px solid var(--danger-red)', borderRadius: '6px', fontSize: '13px', color: 'var(--danger-red)' }}>
                    Remove
                  </button>
                </div>
              </div>
            </div>

            {/* Form Fields */}
            <div className="card flex-col gap-4">
              <h3 style={{ fontSize: '16px', marginBottom: '4px' }}>Personal Information</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                {[
                  { label: 'Full Name', placeholder: 'Raju Sharma', type: 'text' },
                  { label: 'Job Title', placeholder: 'Sales Manager', type: 'text' },
                  { label: 'Work Email', placeholder: 'raju@company.com', type: 'email' },
                  { label: 'Phone', placeholder: '+1 (555) 000-0000', type: 'tel' },
                  { label: 'Timezone', type: 'select', options: ['IST (UTC+5:30)', 'EST (UTC-5)', 'PST (UTC-8)'] },
                  { label: 'Language', type: 'select', options: ['English', 'Hindi', 'Spanish'] },
                ].map(field => (
                  <div key={field.label}>
                    <label className="label" style={{ display: 'block', marginBottom: '6px' }}>{field.label}</label>
                    {field.type === 'select' ? (
                      <select style={{ width: '100%', padding: '8px 12px', border: '1px solid var(--neutral-200)', borderRadius: '6px', backgroundColor: 'var(--white)' }}>
                        {field.options.map(o => <option key={o}>{o}</option>)}
                      </select>
                    ) : (
                      <input type={field.type} placeholder={field.placeholder} style={{ width: '100%', padding: '8px 12px', border: '1px solid var(--neutral-200)', borderRadius: '6px', outline: 'none' }} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Change Password */}
            <div className="card flex-col gap-4">
              <h3 style={{ fontSize: '16px', marginBottom: '4px' }}>Change Password</h3>
              {['Current Password', 'New Password', 'Confirm New Password'].map(label => (
                <div key={label}>
                  <label className="label" style={{ display: 'block', marginBottom: '6px' }}>{label}</label>
                  <input type="password" placeholder="••••••••" style={{ width: '100%', padding: '8px 12px', border: '1px solid var(--neutral-200)', borderRadius: '6px', outline: 'none' }} />
                </div>
              ))}
              <div style={{ height: '4px', backgroundColor: 'var(--neutral-200)', borderRadius: '2px', marginTop: '4px' }}>
                <div style={{ width: '60%', height: '100%', backgroundColor: '#f59e0b', borderRadius: '2px' }}></div>
              </div>
              <div style={{ fontSize: '12px', color: '#f59e0b' }}>Password strength: Medium</div>
            </div>

            <button onClick={handleSave} className="animated-btn flex items-center justify-center gap-2" style={{
              alignSelf: 'flex-start', padding: '10px 24px', backgroundColor: saved ? 'var(--success-green)' : 'var(--primary-blue)', color: 'white', borderRadius: '8px', fontWeight: 600, transition: 'background-color 0.3s'
            }}>
              {saved ? <><Check size={16} /> Saved!</> : 'Save Changes'}
            </button>
          </div>
        )}

        {activeSection === 'Team' && (
          <div className="flex-col gap-6">
            <div className="flex justify-between items-center">
              <h2>Team Members</h2>
              <button className="animated-btn flex items-center gap-2" style={{ padding: '8px 16px', backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '8px', fontWeight: 500 }}>
                <Plus size={16} /> Invite Member
              </button>
            </div>

            <div className="card" style={{ padding: 0 }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--neutral-200)', backgroundColor: 'var(--neutral-50)', fontSize: '12px', textTransform: 'uppercase', color: 'var(--neutral-500)' }}>
                    <th style={{ padding: '12px 20px', textAlign: 'left' }}>Name</th>
                    <th style={{ padding: '12px 20px', textAlign: 'left' }}>Role</th>
                    <th style={{ padding: '12px 20px', textAlign: 'left' }}>Status</th>
                    <th style={{ padding: '12px 20px' }}></th>
                  </tr>
                </thead>
                <tbody>
                  {mockTeamMembers.map(member => (
                    <tr key={member.email} style={{ borderBottom: '1px solid var(--neutral-100)' }} className="hover-bg-soft">
                      <td style={{ padding: '14px 20px' }}>
                        <div className="flex items-center gap-3">
                          <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--primary-blue)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 600 }}>
                            {member.name[0]}
                          </div>
                          <div>
                            <div style={{ fontWeight: 500, fontSize: '14px' }}>{member.name}</div>
                            <div style={{ fontSize: '12px', color: 'var(--neutral-500)' }}>{member.email}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '14px 20px' }}>
                        <select style={{ padding: '4px 8px', border: '1px solid var(--neutral-200)', borderRadius: '4px', fontSize: '13px' }} defaultValue={member.role}>
                          <option>Admin</option>
                          <option>Manager</option>
                          <option>Rep</option>
                        </select>
                      </td>
                      <td style={{ padding: '14px 20px' }}>
                        <span style={{ backgroundColor: member.status === 'Active' ? '#d1fae5' : '#fef3c7', color: member.status === 'Active' ? 'var(--success-green)' : '#d97706', padding: '3px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: 600 }}>
                          {member.status}
                        </span>
                      </td>
                      <td style={{ padding: '14px 20px', textAlign: 'right' }}>
                        <button className="animated-btn hover-bg-soft" style={{ padding: '4px 8px', color: 'var(--danger-red)', borderRadius: '4px', fontSize: '13px' }}>
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeSection === 'Email Accounts' && (
          <div className="flex-col gap-6">
            <div className="flex justify-between items-center">
              <h2>Email Accounts</h2>
              <div className="flex gap-2">
                <button className="animated-btn flex items-center gap-2 card" style={{ padding: '8px 16px' }}>
                  <Mail size={16} color="var(--danger-red)" /> Connect Gmail
                </button>
                <button className="animated-btn flex items-center gap-2 card" style={{ padding: '8px 16px' }}>
                  <Mail size={16} color="var(--primary-blue)" /> Connect Outlook
                </button>
              </div>
            </div>

            <div className="flex-col gap-4">
              {mockConnectedAccounts.map(acc => (
                <div key={acc.name} className="card flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: acc.provider === 'Gmail' ? '#fee2e2' : '#dbeafe', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Mail size={20} color={acc.provider === 'Gmail' ? 'var(--danger-red)' : 'var(--primary-blue)'} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 600 }}>{acc.name}</div>
                      <div style={{ fontSize: '12px', color: 'var(--neutral-500)' }}>{acc.provider} · Connected {acc.connected}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div>
                      <div className="label">Daily Limit</div>
                      <input type="number" defaultValue={acc.limit} style={{ width: '80px', padding: '4px 8px', border: '1px solid var(--neutral-200)', borderRadius: '4px', marginTop: '4px', textAlign: 'center' }} />
                    </div>
                    <button style={{ padding: '6px 12px', border: '1px solid var(--danger-red)', borderRadius: '6px', color: 'var(--danger-red)', fontSize: '13px', fontWeight: 500 }} className="animated-btn">
                      Disconnect
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {!['Profile', 'Team', 'Email Accounts'].includes(activeSection) && (
          <div className="card flex items-center justify-center flex-col" style={{ height: '300px', color: 'var(--neutral-500)' }}>
            <div style={{ fontSize: '40px', marginBottom: '16px' }}>⚙️</div>
            <h2 style={{ color: 'var(--neutral-500)', marginBottom: '8px' }}>{activeSection}</h2>
            <p>This section will be implemented based on your configuration needs.</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default Settings;
