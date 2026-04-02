import React, { useState } from 'react';
import { Search, Filter, Upload, Plus, List, Grid, MoreHorizontal, Mail, Phone, Edit, Trash } from 'lucide-react';

const mockLeads = [
  { id: 1, name: 'Alice Smith', company: 'TechCorp', status: 'New', source: 'Website', rep: 'Raju', lastActivity: '2h ago', value: '$12,000' },
  { id: 2, name: 'Bob Jones', company: 'Acme Ltd', status: 'Contacted', source: 'Referral', rep: 'Sarah', lastActivity: '1d ago', value: '$45,000' },
  { id: 3, name: 'Charlie Green', company: 'Global Inc', status: 'Qualified', source: 'Cold Call', rep: 'Raju', lastActivity: '3d ago', value: '$8,500' },
  { id: 4, name: 'Diana Prince', company: 'Themyscira', status: 'Proposal', source: 'Event', rep: 'Bruce', lastActivity: '1w ago', value: '$120,000' },
  { id: 5, name: 'Evan Wright', company: 'Wright Co', status: 'Won', source: 'Website', rep: 'Sarah', lastActivity: '1m ago', value: '$5,000' },
];

const getStatusColor = (status) => {
  switch(status) {
    case 'New': return { bg: 'var(--neutral-200)', color: 'var(--neutral-700)' };
    case 'Contacted': return { bg: 'var(--blue-soft)', color: 'var(--primary-blue)' };
    case 'Qualified': return { bg: '#fef3c7', color: '#d97706' };
    case 'Proposal': return { bg: '#f3e8ff', color: '#9333ea' };
    case 'Won': return { bg: '#d1fae5', color: 'var(--success-green)' };
    case 'Lost': return { bg: '#fee2e2', color: 'var(--danger-red)' };
    default: return { bg: 'var(--neutral-200)', color: 'var(--neutral-700)' };
  }
};

const Leads = () => {
  const [view, setView] = useState('list');
  const [selectedLead, setSelectedLead] = useState(null);

  const StatusBadge = ({ status }) => {
    const { bg, color } = getStatusColor(status);
    return (
      <span style={{
        backgroundColor: bg,
        color: color,
        padding: '4px 8px',
        borderRadius: '12px',
        fontSize: '12px',
        fontWeight: 500
      }}>
        {status}
      </span>
    );
  };

  return (
    <div className="flex-col gap-4" style={{ position: 'relative', height: '100%' }}>
      {/* Header */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h1>Leads</h1>
          <div style={{ color: 'var(--neutral-500)', fontSize: '14px', marginTop: '4px' }}>1,248 total leads</div>
        </div>
        
        <div className="flex gap-2 items-center flex-wrap">
          <div style={{ position: 'relative', width: '280px' }}>
            <Search size={16} color="var(--neutral-500)" style={{ position: 'absolute', left: '12px', top: '10px' }} />
            <input type="text" placeholder="Search by name, company, email..." style={{
              width: '100%', padding: '8px 12px 8px 36px', borderRadius: '6px', border: '1px solid var(--neutral-200)'
            }} />
          </div>
          
          <button className="card animated-btn flex gap-1 items-center" style={{ padding: '8px 12px' }}>
            <Filter size={16} /> Filter
          </button>
          
          <button className="card animated-btn flex gap-1 items-center" style={{ padding: '8px 12px' }}>
            <Upload size={16} /> Import
          </button>
          
          <button className="animated-btn flex gap-1 items-center" style={{
            padding: '8px 16px', backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '8px', fontWeight: 500
          }}>
            <Plus size={16} /> Add Lead
          </button>
          
          <div className="flex" style={{ border: '1px solid var(--neutral-200)', borderRadius: '6px', overflow: 'hidden' }}>
            <button 
              onClick={() => setView('list')}
              style={{ padding: '6px 12px', backgroundColor: view === 'list' ? 'var(--neutral-100)' : 'white' }}
            >
              <List size={18} color={view === 'list' ? 'var(--primary-blue)' : 'var(--neutral-500)'} />
            </button>
            <button 
              onClick={() => setView('grid')}
              style={{ padding: '6px 12px', backgroundColor: view === 'grid' ? 'var(--neutral-100)' : 'white', borderLeft: '1px solid var(--neutral-200)' }}
            >
              <Grid size={18} color={view === 'grid' ? 'var(--primary-blue)' : 'var(--neutral-500)'} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="card" style={{ flex: 1, padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {view === 'list' ? (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--neutral-200)', backgroundColor: 'var(--neutral-50)', color: 'var(--neutral-500)', fontSize: '12px', textTransform: 'uppercase' }}>
                  <th style={{ padding: '12px 16px', width: '40px' }}><input type="checkbox" /></th>
                  <th style={{ padding: '12px 16px' }}>Name</th>
                  <th style={{ padding: '12px 16px' }}>Company</th>
                  <th style={{ padding: '12px 16px' }}>Status</th>
                  <th style={{ padding: '12px 16px' }}>Source</th>
                  <th style={{ padding: '12px 16px' }}>Rep</th>
                  <th style={{ padding: '12px 16px' }}>Last Activity</th>
                  <th style={{ padding: '12px 16px' }}>Deal Value</th>
                  <th style={{ padding: '12px 16px', width: '50px' }}></th>
                </tr>
              </thead>
              <tbody>
                {mockLeads.map((lead) => (
                  <tr 
                    key={lead.id} 
                    className="hover-bg-soft"
                    style={{ borderBottom: '1px solid var(--neutral-100)', cursor: 'pointer', transition: 'background-color var(--transition-fast)' }}
                    onClick={() => setSelectedLead(lead)}
                  >
                    <td style={{ padding: '12px 16px' }} onClick={e => e.stopPropagation()}><input type="checkbox" /></td>
                    <td style={{ padding: '12px 16px', fontWeight: 500, color: 'var(--primary-blue)' }}>{lead.name}</td>
                    <td style={{ padding: '12px 16px' }}>{lead.company}</td>
                    <td style={{ padding: '12px 16px' }}><StatusBadge status={lead.status} /></td>
                    <td style={{ padding: '12px 16px', fontSize: '14px' }}>{lead.source}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <div className="flex gap-2 items-center">
                        <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--neutral-200)', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          {lead.rep[0]}
                        </div>
                        <span style={{ fontSize: '14px' }}>{lead.rep}</span>
                      </div>
                    </td>
                    <td style={{ padding: '12px 16px', fontSize: '14px', color: 'var(--neutral-500)' }}>{lead.lastActivity}</td>
                    <td style={{ padding: '12px 16px', fontWeight: 500 }}>{lead.value}</td>
                    <td style={{ padding: '12px 16px', color: 'var(--neutral-500)' }} onClick={e => e.stopPropagation()}>
                      <button className="animated-btn hover-bg-soft" style={{ padding: '4px', borderRadius: '4px' }}>
                        <MoreHorizontal size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ padding: '24px', display: 'flex', gap: '16px', overflowX: 'auto', height: '100%', minHeight: '500px' }}>
            {['New', 'Contacted', 'Qualified', 'Proposal', 'Won'].map((stage) => {
              const stageLeads = mockLeads.filter(l => l.status === stage);
              return (
                <div key={stage} style={{ flex: '0 0 280px', backgroundColor: 'var(--neutral-50)', borderRadius: '8px', padding: '12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div className="flex justify-between items-center mb-2">
                    <h3 style={{ fontSize: '14px', fontWeight: 600 }}>{stage} <span style={{ color: 'var(--neutral-500)', fontWeight: 400 }}>({stageLeads.length})</span></h3>
                    <button>
                      <Plus size={16} color="var(--neutral-500)" />
                    </button>
                  </div>
                  
                  {stageLeads.map(lead => (
                    <div key={lead.id} className="card" style={{ padding: '12px', cursor: 'pointer' }} onClick={() => setSelectedLead(lead)}>
                      <div className="flex justify-between items-start mb-2">
                        <strong style={{ fontSize: '14px' }}>{lead.name}</strong>
                        <StatusBadge status={lead.status} />
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--neutral-500)', marginBottom: '8px' }}>{lead.company}</div>
                      <div className="flex justify-between items-center" style={{ borderTop: '1px solid var(--neutral-100)', paddingTop: '8px', marginTop: '8px' }}>
                        <div style={{ fontSize: '14px', fontWeight: 600 }}>{lead.value}</div>
                        <div style={{ fontSize: '12px', color: 'var(--neutral-500)' }}>{lead.lastActivity}</div>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Lead Detail Drawer */}
      {selectedLead && (
        <div style={{
          position: 'fixed',
          top: 0, right: 0, bottom: 0, left: 0,
          backgroundColor: 'rgba(0,0,0,0.3)',
          zIndex: 50,
          display: 'flex',
          justifyContent: 'flex-end',
          animation: 'fadeIn var(--transition-fast)'
        }} onClick={() => setSelectedLead(null)}>
          <div 
            style={{
              width: '480px',
              backgroundColor: 'white',
              height: '100%',
              boxShadow: 'var(--shadow-drawer)',
              display: 'flex',
              flexDirection: 'column',
              animation: 'slideInRight var(--transition-normal)'
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ padding: '24px', borderBottom: '1px solid var(--neutral-200)' }}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--primary-blue)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: 600 }}>
                    {selectedLead.name[0]}
                  </div>
                  <div>
                    <h2 style={{ fontSize: '20px' }}>{selectedLead.name}</h2>
                    <div style={{ color: 'var(--neutral-500)', fontSize: '14px' }}>{selectedLead.company}</div>
                  </div>
                </div>
                <StatusBadge status={selectedLead.status} />
              </div>
              
              <div className="flex gap-2">
                <button className="card animated-btn flex gap-2 items-center flex-1 justify-center" style={{ padding: '8px' }}><Mail size={16}/> Email</button>
                <button className="card animated-btn flex gap-2 items-center flex-1 justify-center" style={{ padding: '8px' }}><Phone size={16}/> Call</button>
                <button className="card animated-btn flex gap-2 items-center flex-1 justify-center" style={{ padding: '8px' }}><Edit size={16}/> Edit</button>
              </div>
            </div>
            
            <div className="flex" style={{ borderBottom: '1px solid var(--neutral-200)', padding: '0 24px' }}>
              {['Overview', 'Activity', 'Emails', 'Deals', 'Notes'].map((tab, i) => (
                <div key={tab} style={{
                  padding: '16px 0',
                  marginRight: '24px',
                  borderBottom: i === 0 ? '2px solid var(--primary-blue)' : '2px solid transparent',
                  color: i === 0 ? 'var(--primary-blue)' : 'var(--neutral-500)',
                  fontWeight: i === 0 ? 600 : 400,
                  cursor: 'pointer'
                }}>
                  {tab}
                </div>
              ))}
            </div>
            
            <div style={{ padding: '24px', flex: 1, overflowY: 'auto' }}>
              <h3 style={{ fontSize: '14px', marginBottom: '16px', color: 'var(--neutral-500)', textTransform: 'uppercase' }}>Contact Information</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <div className="label">Email</div>
                  <div style={{ marginTop: '4px' }}>{selectedLead.name.split(' ')[0].toLowerCase()}@example.com</div>
                </div>
                <div>
                  <div className="label">Phone</div>
                  <div style={{ marginTop: '4px' }}>+1 (555) 000-0000</div>
                </div>
                <div>
                  <div className="label">Source</div>
                  <div style={{ marginTop: '4px' }}>{selectedLead.source}</div>
                </div>
                <div>
                  <div className="label">Assigned Rep</div>
                  <div style={{ marginTop: '4px' }}>{selectedLead.rep}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Leads;
