import React, { useState } from 'react';
import { ChevronDown, Plus, List, Grid, MoreHorizontal, Mail, Eye, Edit } from 'lucide-react';

const mockDeals = [
  { id: 1, name: 'Enterprise License', company: 'Global Inc', value: '$45,000', closeDate: 'Oct 15', probability: '80%', rep: 'RJ', stage: 'Qualified' },
  { id: 2, name: 'Team Upgrade', company: 'TechCorp', value: '$12,000', closeDate: 'Oct 20', probability: '50%', rep: 'SR', stage: 'Proposal' },
  { id: 3, name: 'Custom Integration', company: 'Acme Ltd', value: '$8,500', closeDate: 'Nov 01', probability: '20%', rep: 'RJ', stage: 'Contacted' },
  { id: 4, name: 'Annual Plan 50 seats', company: 'Themyscira', value: '$120,000', closeDate: 'Dec 15', probability: '90%', rep: 'BC', stage: 'Proposal' },
  { id: 5, name: 'Pilot Project', company: 'Wayne Ent', value: '$5,000', closeDate: 'Oct 10', probability: '100%', rep: 'SR', stage: 'Won' },
  { id: 6, name: 'Starter Kit', company: 'Stark Ind', value: '$2,500', closeDate: 'Sep 30', probability: '0%', rep: 'RJ', stage: 'Lost' },
];

const stages = [
  { name: 'Contacted', color: 'var(--neutral-50)' },
  { name: 'Qualified', color: '#fef3c7' },
  { name: 'Proposal', color: '#f3e8ff' },
  { name: 'Won', color: '#d1fae5' },
  { name: 'Lost', color: '#fee2e2' },
];

const Deals = () => {
  const [view, setView] = useState('kanban');

  const getStageStats = (stageName) => {
    const deals = mockDeals.filter(d => d.stage === stageName);
    const value = deals.reduce((acc, deal) => acc + parseInt(deal.value.replace(/[^0-9]/g, '')), 0);
    return { count: deals.length, totalValue: value };
  };

  return (
    <div className="flex-col gap-4" style={{ height: '100%' }}>
      {/* Header */}
      <div className="flex justify-between items-center flex-wrap gap-4 mb-2">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 card cursor-pointer" style={{ padding: '8px 16px', borderRadius: '8px' }}>
            <h1 style={{ fontSize: '20px' }}>SMB Pipeline</h1>
            <ChevronDown size={20} color="var(--neutral-500)" />
          </div>
          
          <div style={{ backgroundColor: 'var(--blue-soft)', color: 'var(--primary-blue)', padding: '6px 12px', borderRadius: '16px', fontWeight: 600, fontSize: '14px' }}>
            Total Pipeline: $284,000
          </div>
        </div>
        
        <div className="flex gap-4 items-center">
          <div className="flex" style={{ border: '1px solid var(--neutral-200)', borderRadius: '6px', overflow: 'hidden' }}>
            <button 
              onClick={() => setView('kanban')}
              style={{ padding: '6px 12px', backgroundColor: view === 'kanban' ? 'var(--neutral-100)' : 'white' }}
            >
              <Grid size={18} color={view === 'kanban' ? 'var(--primary-blue)' : 'var(--neutral-500)'} />
            </button>
            <button 
              onClick={() => setView('list')}
              style={{ padding: '6px 12px', backgroundColor: view === 'list' ? 'var(--neutral-100)' : 'white', borderLeft: '1px solid var(--neutral-200)' }}
            >
              <List size={18} color={view === 'list' ? 'var(--primary-blue)' : 'var(--neutral-500)'} />
            </button>
          </div>

          <button className="animated-btn flex gap-1 items-center" style={{
            padding: '8px 16px', backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '8px', fontWeight: 500
          }}>
            <Plus size={16} /> New Deal
          </button>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex gap-4" style={{ height: '100%', overflowX: 'auto', paddingBottom: '16px' }}>
        {stages.map((stage) => {
          const stats = getStageStats(stage.name);
          const stageDeals = mockDeals.filter(d => d.stage === stage.name);
          
          return (
            <div key={stage.name} style={{ flex: '0 0 300px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              
              {/* Column Header */}
              <div className="card" style={{ padding: '12px', borderTop: `4px solid ${stage.color === 'var(--neutral-50)' ? 'var(--primary-blue)' : stage.color}`, display: 'flex', flexDirection: 'column' }}>
                <div className="flex justify-between items-center mb-1">
                  <h3 style={{ fontSize: '14px', fontWeight: 600 }}>{stage.name}</h3>
                  <span style={{ fontSize: '12px', color: 'var(--neutral-500)', fontWeight: 500 }}>{stats.count} Deals</span>
                </div>
                <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--neutral-900)' }}>
                  ${stats.totalValue.toLocaleString()}
                </div>
              </div>

              {/* Deal Cards */}
              <div style={{ flex: 1, backgroundColor: 'var(--neutral-50)', borderRadius: '8px', padding: '8px', display: 'flex', flexDirection: 'column', gap: '8px', overflowY: 'auto', border: stage.name === 'Won' ? '1px solid #d1fae5' : stage.name === 'Lost' ? '1px solid #fee2e2' : 'none' }}>
                {stageDeals.map(deal => (
                  <div key={deal.id} className="card relative" style={{ padding: '16px', cursor: 'pointer', transition: 'all var(--transition-fast)' }}
                    onMouseEnter={e => e.currentTarget.querySelector('.quick-actions').style.opacity = 1}
                    onMouseLeave={e => e.currentTarget.querySelector('.quick-actions').style.opacity = 0}
                  >
                    <div className="flex justify-between mb-2">
                      <strong style={{ fontSize: '14px', lineHeight: 1.2 }}>{deal.name}</strong>
                      <div className="quick-actions flex gap-1" style={{ opacity: 0, transition: 'opacity var(--transition-fast)' }}>
                        <button style={{ padding: '4px', backgroundColor: 'var(--neutral-50)', borderRadius: '4px' }}><Edit size={14} color="var(--neutral-500)"/></button>
                        <button style={{ padding: '4px', backgroundColor: 'var(--neutral-50)', borderRadius: '4px' }}><Mail size={14} color="var(--neutral-500)"/></button>
                      </div>
                    </div>
                    
                    <div style={{ fontSize: '12px', color: 'var(--neutral-500)', marginBottom: '12px' }}>{deal.company}</div>
                    
                    <div className="flex justify-between items-end">
                      <div className="flex-col gap-1">
                        <span style={{ fontSize: '16px', fontWeight: 700 }}>{deal.value}</span>
                        <span style={{ fontSize: '12px', color: 'var(--neutral-500)' }}>Closes: {deal.closeDate}</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <span style={{ fontSize: '12px', fontWeight: 500, backgroundColor: 'var(--neutral-100)', padding: '2px 6px', borderRadius: '4px' }}>
                          {deal.probability}
                        </span>
                        <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--blue-soft)', color: 'var(--primary-blue)', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>
                          {deal.rep}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};

export default Deals;
