import React, { useState } from 'react';
import { Plus, Mail, Clock, CheckCircle2, Play, Pause, MoreVertical, Copy, Archive, Trash, Settings } from 'lucide-react';

const mockSequences = [
  { id: 1, name: 'Cold Outreach - Tier 1', status: 'Active', enrolled: 142, replyRate: '12.4%', completionRate: '45%' },
  { id: 2, name: 'Webinar Follow-up', status: 'Paused', enrolled: 85, replyRate: '24.1%', completionRate: '100%' },
  { id: 3, name: 'Inbound Demo Request', status: 'Active', enrolled: 12, replyRate: '45.0%', completionRate: '80%' },
  { id: 4, name: 'Q4 Reactivation', status: 'Draft', enrolled: 0, replyRate: '-', completionRate: '-' },
];

const mockSteps = [
  { id: 1, type: 'Email', index: 1, label: 'Initial Outreach', preview: 'Hi {{name}}, noticed your team is growing...' },
  { id: 2, type: 'Wait', index: 2, value: '3 days' },
  { id: 3, type: 'Email', index: 3, label: 'Follow up value add', preview: 'I wanted to share this case study with you...' },
  { id: 4, type: 'Wait', index: 4, value: '4 days' },
  { id: 5, type: 'Task', index: 5, label: 'Connect on LinkedIn', preview: 'Send a connection request to the prospect' }
];

const Sequences = () => {
  const [view, setView] = useState('list'); // 'list' | 'builder'
  const [activeSequence, setActiveSequence] = useState(null);

  const openBuilder = (seq = null) => {
    setActiveSequence(seq || { name: 'New Sequence', status: 'Draft' });
    setView('builder');
  };

  if (view === 'builder') {
    return (
      <div className="flex" style={{ height: 'calc(100vh - 80px)', backgroundColor: 'var(--neutral-50)', margin: '-20px -40px 0 -40px', borderTop: '1px solid var(--neutral-200)' }}>
        {/* Canvas Area */}
        <div className="flex-col" style={{ flex: 1, position: 'relative', overflowY: 'auto' }}>
          
          <div style={{ padding: '24px 40px', borderBottom: '1px solid var(--neutral-200)', backgroundColor: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 10 }}>
            <div>
              <button 
                onClick={() => setView('list')} 
                style={{ color: 'var(--neutral-500)', fontSize: '14px', marginBottom: '4px' }}
                className="hover-bg-soft"
              >
                &larr; Back to Sequences
              </button>
              <h1 style={{ fontSize: '20px' }}>{activeSequence.name}</h1>
            </div>
            <div className="flex gap-2">
              <button className="animated-btn" style={{ padding: '8px 16px', backgroundColor: 'white', border: '1px solid var(--neutral-200)', borderRadius: '6px', fontWeight: 500 }}>
                Save Draft
              </button>
              <button className="animated-btn flex items-center gap-2" style={{ padding: '8px 16px', backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '6px', fontWeight: 500 }}>
                <Plus size={16} /> Enrol Leads
              </button>
            </div>
          </div>

          <div style={{ padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {mockSteps.map((step, index) => (
              <React.Fragment key={step.id}>
                {/* Visual Connector Line above step */}
                {index > 0 && (
                  <div style={{ height: '40px', width: '2px', borderLeft: '2px dashed var(--neutral-200)', margin: '4px 0' }}></div>
                )}
                
                {/* Step Card */}
                <div className="card" style={{ width: '480px', display: 'flex', border: '1px solid var(--neutral-200)', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
                  <div className="flex items-center justify-center" style={{ width: '48px', backgroundColor: 'var(--neutral-50)', borderRight: '1px solid var(--neutral-200)', borderTopLeftRadius: '8px', borderBottomLeftRadius: '8px' }}>
                    {step.type === 'Email' ? <Mail size={20} color="var(--primary-blue)" /> : 
                     step.type === 'Wait' ? <Clock size={20} color="var(--neutral-500)" /> : 
                     <CheckCircle2 size={20} color="var(--success-green)" />}
                  </div>
                  <div style={{ padding: '16px', flex: 1 }}>
                    <div className="flex justify-between items-start mb-2">
                      <div style={{ fontWeight: 600, fontSize: '14px', color: 'var(--neutral-900)' }}>
                        Step {step.index}: {step.type === 'Email' || step.type === 'Task' ? step.label : `Wait ${step.value}`}
                      </div>
                      <div className="flex gap-2 text-neutral-400">
                        <Edit size={14} style={{ cursor: 'pointer', color: 'var(--neutral-500)' }} />
                        <Trash size={14} style={{ cursor: 'pointer', color: 'var(--neutral-500)' }} />
                      </div>
                    </div>
                    {(step.type === 'Email' || step.type === 'Task') && (
                      <div style={{ fontSize: '12px', color: 'var(--neutral-500)', backgroundColor: 'var(--neutral-50)', padding: '8px', borderRadius: '4px' }}>
                        {step.preview}
                      </div>
                    )}
                  </div>
                </div>

                {/* Add block button underneath */}
                <div style={{ height: '24px', width: '2px', borderLeft: '2px dashed var(--neutral-200)', margin: '4px 0', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <div style={{ position: 'absolute', backgroundColor: 'white', border: '1px solid var(--neutral-200)', borderRadius: '50%', color: 'var(--neutral-500)', cursor: 'pointer', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }} className="hover-bg-soft">
                      <Plus size={14} />
                    </div>
                </div>
              </React.Fragment>
            ))}
          </div>

        </div>

        {/* Right Settings Panel */}
        <div style={{ width: '320px', backgroundColor: 'white', borderLeft: '1px solid var(--neutral-200)', padding: '24px', flexShrink: 0 }}>
          <div className="flex items-center gap-2 mb-6 text-neutral-900 font-semibold" style={{ fontSize: '16px' }}>
            <Settings size={18} /> Sequence Settings
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label className="label" style={{ display: 'block', marginBottom: '8px' }}>Sequence Name</label>
              <input type="text" defaultValue={activeSequence.name} style={{ width: '100%', padding: '8px 12px', border: '1px solid var(--neutral-200)', borderRadius: '6px' }} />
            </div>

            <div>
              <label className="label" style={{ display: 'block', marginBottom: '8px' }}>Stop Conditions</label>
              <div className="flex-col gap-2">
                <label className="flex items-center gap-2 text-sm" style={{ fontSize: '14px' }}>
                  <input type="checkbox" defaultChecked /> Stop on reply
                </label>
                <label className="flex items-center gap-2 text-sm" style={{ fontSize: '14px' }}>
                  <input type="checkbox" defaultChecked /> Stop on meeting booked
                </label>
                <label className="flex items-center gap-2 text-sm" style={{ fontSize: '14px' }}>
                  <input type="checkbox" /> Stop on link click
                </label>
              </div>
            </div>

            <div>
               <label className="label" style={{ display: 'block', marginBottom: '8px' }}>Sending Schedule</label>
               <select style={{ width: '100%', padding: '8px 12px', border: '1px solid var(--neutral-200)', borderRadius: '6px' }}>
                 <option>Business Hours Only (M-F, 9-5)</option>
                 <option>Anytime</option>
                 <option>Custom Schedule</option>
               </select>
            </div>

            <div>
              <label className="label" style={{ display: 'block', marginBottom: '8px' }}>Daily Send Limit</label>
              <input type="number" defaultValue={50} style={{ width: '100%', padding: '8px 12px', border: '1px solid var(--neutral-200)', borderRadius: '6px' }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-col gap-6" style={{ height: '100%' }}>
      <div className="flex justify-between items-center">
        <div>
          <h1>Sequences</h1>
          <div style={{ color: 'var(--neutral-500)', fontSize: '14px', marginTop: '4px' }}>Automate multi-step email and task outreach.</div>
        </div>
        <button onClick={() => openBuilder()} className="animated-btn flex gap-1 items-center" style={{
          padding: '8px 16px', backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '8px', fontWeight: 500
        }}>
          <Plus size={16} /> New Sequence
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
        {mockSequences.map(seq => (
          <div key={seq.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '4px' }}>{seq.name}</h3>
                <div className="flex items-center gap-2">
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: seq.status === 'Active' ? 'var(--success-green)' : seq.status === 'Paused' ? '#f59e0b' : 'var(--neutral-400)' }}></div>
                  <span style={{ fontSize: '12px', color: 'var(--neutral-500)', fontWeight: 500 }}>{seq.status}</span>
                </div>
              </div>
              <button style={{ color: 'var(--neutral-500)' }} className="hover-bg-soft" style={{ padding: '4px', borderRadius: '4px' }}>
                <MoreVertical size={18} />
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', padding: '16px 0', borderTop: '1px solid var(--neutral-100)', borderBottom: '1px solid var(--neutral-100)', marginBottom: '16px' }}>
              <div>
                <div className="label">Enrolled</div>
                <div style={{ fontSize: '18px', fontWeight: 600, marginTop: '4px' }}>{seq.enrolled}</div>
              </div>
              <div>
                 <div className="label">Reply Rate</div>
                 <div style={{ fontSize: '18px', fontWeight: 600, marginTop: '4px', color: 'var(--primary-blue)' }}>{seq.replyRate}</div>
              </div>
            </div>

            <div className="flex gap-2 mt-auto">
               <button onClick={() => openBuilder(seq)} className="animated-btn" style={{ flex: 1, padding: '8px', border: '1px solid var(--neutral-200)', borderRadius: '6px', fontWeight: 500, fontSize: '14px', backgroundColor: 'white' }}>
                 Edit
               </button>
               {seq.status === 'Active' ? (
                 <button className="animated-btn flex items-center justify-center gap-1" style={{ flex: 1, padding: '8px', border: '1px solid var(--neutral-200)', borderRadius: '6px', fontWeight: 500, fontSize: '14px', backgroundColor: 'var(--neutral-50)', color: 'var(--neutral-700)' }}>
                   <Pause size={14} /> Pause
                 </button>
               ) : (
                 <button className="animated-btn flex items-center justify-center gap-1" style={{ flex: 1, padding: '8px', border: '1px solid var(--success-green)', borderRadius: '6px', fontWeight: 500, fontSize: '14px', backgroundColor: '#d1fae5', color: 'var(--success-green)' }}>
                   <Play size={14} /> Activate
                 </button>
               )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sequences;
