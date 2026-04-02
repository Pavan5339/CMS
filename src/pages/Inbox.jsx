import React, { useState } from 'react';
import { Inbox as InboxIcon, Send, Zap, Archive, AlertOctagon, Mail, Clock, Eye, Edit3, Search, Maximize2, MoreVertical, Sparkles } from 'lucide-react';

const mockEmails = [
  { id: 1, sender: 'Alice Smith', email: 'alice@techcorp.com', subject: 'Re: Enterprise License Discussion', preview: 'Thanks for the proposal. We are reviewing it internally...', time: '10:42 AM', unread: true, opened: true },
  { id: 2, sender: 'Bruce Wayne', email: 'bruce@wayne.ent', subject: 'Integration Question', preview: 'Does the API support bulk export functionality with...', time: 'Yesterday', unread: false, opened: true },
  { id: 3, sender: 'Clark Kent', email: 'clark@dailyplanet.com', subject: 'Following up on our call', preview: 'It was great speaking with you. Let me know when...', time: 'Oct 12', unread: true, opened: false },
  { id: 4, sender: 'Diana Prince', email: 'diana@themyscira.gov', subject: 'Contract Approved', preview: 'Please find the signed contract attached...', time: 'Oct 10', unread: false, opened: true },
  { id: 5, sender: 'Barry Allen', email: 'barry@starlabs.com', subject: 'Performance Issue reported', preview: 'We noticed a slight latency on the dashboard...', time: 'Oct 09', unread: false, opened: true },
  { id: 6, sender: 'Arthur Curry', email: 'arthur@atlantis.gov', subject: 'New Feature Request', preview: 'Would it be possible to add a custom webhook...', time: 'Oct 08', unread: false, opened: false },
];

const Inbox = () => {
  const [selectedFolder, setSelectedFolder] = useState('Inbox');
  const [selectedEmail, setSelectedEmail] = useState(mockEmails[0]);

  return (
    <div className="flex" style={{ height: 'calc(100vh - 80px)', backgroundColor: 'var(--white)', margin: '-20px -40px 0 -40px', borderTop: '1px solid var(--neutral-200)' }}>
      {/* Left Column (Folders) */}
      <div className="flex-col" style={{ width: '240px', borderRight: '1px solid var(--neutral-200)', flexShrink: 0 }}>
        {/* Account Switcher */}
        <div style={{ padding: '16px', borderBottom: '1px solid var(--neutral-200)' }}>
          <select style={{ width: '100%', padding: '8px', border: '1px solid var(--neutral-200)', borderRadius: '6px', backgroundColor: 'var(--neutral-50)' }}>
            <option>All Inboxes</option>
            <option>me@company.com (Gmail)</option>
            <option>sales@company.com (Outlook)</option>
          </select>
        </div>
        
        {/* Folders */}
        <div style={{ padding: '16px 8px', flex: 1, overflowY: 'auto' }}>
          {[
            { name: 'Inbox', icon: InboxIcon, count: 2 },
            { name: 'Sent', icon: Send },
            { name: 'Sequences', icon: Zap },
            { name: 'Archived', icon: Archive },
            { name: 'Spam', icon: AlertOctagon },
          ].map(folder => (
            <button 
              key={folder.name}
              onClick={() => setSelectedFolder(folder.name)}
              className="flex items-center justify-between"
              style={{
                width: '100%', padding: '8px 12px', borderRadius: '6px',
                backgroundColor: selectedFolder === folder.name ? 'var(--blue-soft)' : 'transparent',
                color: selectedFolder === folder.name ? 'var(--primary-blue)' : 'var(--neutral-700)',
                fontWeight: selectedFolder === folder.name ? 500 : 400,
                textAlign: 'left'
              }}
            >
              <div className="flex gap-2 items-center">
                <folder.icon size={18} />
                <span>{folder.name}</span>
              </div>
              {folder.count && (
                <span style={{ backgroundColor: selectedFolder === folder.name ? 'var(--primary-blue)' : 'var(--neutral-200)', color: selectedFolder === folder.name ? 'white' : 'var(--neutral-700)', padding: '2px 8px', borderRadius: '12px', fontSize: '12px', fontWeight: 600 }}>
                  {folder.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Middle Column (Email List) */}
      <div className="flex-col" style={{ width: '360px', borderRight: '1px solid var(--neutral-200)', flexShrink: 0, backgroundColor: 'var(--neutral-50)' }}>
        <div className="flex items-center justify-between" style={{ padding: '16px', borderBottom: '1px solid var(--neutral-200)', backgroundColor: 'var(--white)' }}>
          <h2 style={{ fontSize: '16px' }}>{selectedFolder}</h2>
          <button className="animated-btn hover-bg-soft" style={{ padding: '4px', borderRadius: '4px' }}><Search size={16} color="var(--neutral-500)"/></button>
        </div>
        
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {mockEmails.map((email) => (
            <div 
              key={email.id} 
              onClick={() => setSelectedEmail(email)}
              style={{ 
                padding: '16px', 
                borderBottom: '1px solid var(--neutral-200)',
                backgroundColor: selectedEmail?.id === email.id ? 'var(--blue-soft)' : email.unread ? 'var(--white)' : 'var(--neutral-50)',
                cursor: 'pointer',
                transition: 'background-color var(--transition-fast)'
              }}
            >
              <div className="flex justify-between items-start mb-1">
                <div className="flex items-center gap-2">
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--primary-blue)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 600, flexShrink: 0 }}>
                    {email.sender[0]}
                  </div>
                  <span style={{ fontWeight: email.unread ? 600 : 500, fontSize: '14px', color: email.unread ? 'var(--neutral-900)' : 'var(--neutral-700)'}}>{email.sender}</span>
                </div>
                <span style={{ fontSize: '12px', color: email.unread ? 'var(--primary-blue)' : 'var(--neutral-500)', fontWeight: email.unread ? 600 : 400 }}>{email.time}</span>
              </div>
              <div style={{ fontWeight: email.unread ? 600 : 500, fontSize: '14px', color: 'var(--neutral-900)', marginLeft: '36px', marginBottom: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {email.subject}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--neutral-500)', marginLeft: '36px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {email.preview}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column (Thread View) */}
      <div className="flex-col" style={{ flex: 1, height: '100%', position: 'relative' }}>
        {selectedEmail ? (
          <>
            {/* Thread Header */}
            <div style={{ padding: '24px 32px', borderBottom: '1px solid var(--neutral-200)' }}>
              <div className="flex justify-between items-start mb-4">
                <h1 style={{ fontSize: '20px', lineHeight: 1.3 }}>{selectedEmail.subject}</h1>
                <div className="flex gap-2">
                  <button className="animated-btn hover-bg-soft" style={{ padding: '8px', border: '1px solid var(--neutral-200)', borderRadius: '6px' }}><Archive size={16} /></button>
                  <button className="animated-btn hover-bg-soft" style={{ padding: '8px', border: '1px solid var(--neutral-200)', borderRadius: '6px' }}><Maximize2 size={16} /></button>
                  <button className="animated-btn hover-bg-soft" style={{ padding: '8px', border: '1px solid var(--neutral-200)', borderRadius: '6px' }}><MoreVertical size={16} /></button>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="flex gap-2 items-center">
                   <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--primary-blue)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', fontWeight: 600 }}>
                    {selectedEmail.sender[0]}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600 }}>{selectedEmail.sender}</div>
                    <div style={{ fontSize: '12px', color: 'var(--neutral-500)' }}>{selectedEmail.email}</div>
                  </div>
                </div>
                
                <button className="animated-btn flex items-center gap-2" style={{ backgroundColor: '#f3e8ff', color: '#9333ea', padding: '6px 12px', borderRadius: '16px', fontSize: '12px', fontWeight: 600 }}>
                  <Sparkles size={14} /> Summarise this thread
                </button>
              </div>
            </div>

            {/* Email Thread Body */}
            <div style={{ flex: 1, padding: '32px', overflowY: 'auto', backgroundColor: 'var(--neutral-50)' }}>
              
              {/* Sent message example */}
              <div className="flex justify-end mb-6">
                <div style={{ maxWidth: '80%' }}>
                  <div style={{ backgroundColor: 'var(--blue-soft)', padding: '16px 24px', borderRadius: '16px 16px 0 16px', color: 'var(--neutral-900)', border: '1px solid var(--blue-dark)' }}>
                    <p style={{ marginBottom: '12px' }}>Hi Alice,</p>
                    <p style={{ marginBottom: '12px' }}>I'm reaching out to finalize the enterprise license agreement we discussed last week. Are there any remaining questions blocking your approval?</p>
                    <p>Best,<br/>Raju</p>
                  </div>
                  <div className="flex items-center justify-end gap-1 mt-2" style={{ fontSize: '11px', color: 'var(--success-green)' }}>
                    <Eye size={12} /> Opened 3 times — last seen 2 hours ago
                  </div>
                </div>
              </div>

              {/* Received message example */}
              <div className="flex justify-start mb-6">
                <div className="card" style={{ maxWidth: '80%', padding: '16px 24px', borderRadius: '16px 16px 16px 0', border: '1px solid var(--neutral-200)' }}>
                  <p style={{ marginBottom: '12px' }}>Hey Raju,</p>
                  <p>Thanks for the proposal. We are reviewing it internally right now. My manager had one question about the SLA guarantees on the priority tier.</p>
                  <p style={{ marginBottom: '12px' }}>Can you confirm the response SLA timeframe?</p>
                  <p>Thanks,<br/>Alice Smith<br/>TechCorp</p>
                </div>
              </div>

              {/* Spacer so scroll clears sticky reply box */}
              <div style={{ height: '180px' }}></div>
            </div>

            {/* Sticky Reply Box */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px', backgroundColor: 'white', borderTop: '1px solid var(--neutral-200)', boxShadow: '0 -4px 12px rgba(0,0,0,0.05)' }}>
               <div style={{ border: '1px solid var(--neutral-200)', borderRadius: '8px', overflow: 'hidden' }}>
                 <div style={{ padding: '8px 12px', borderBottom: '1px solid var(--neutral-200)', backgroundColor: 'var(--neutral-50)', display: 'flex', gap: '12px' }}>
                    <button style={{ padding: '4px 12px', fontSize: '12px', fontWeight: 600, color: 'var(--primary-blue)', backgroundColor: 'white', borderRadius: '4px', border: '1px solid var(--neutral-200)' }} className="flex items-center gap-1"><Sparkles size={12}/> AI Draft Reply</button>
                 </div>
                 <textarea 
                  placeholder="Draft your reply here..." 
                  style={{ width: '100%', height: '80px', padding: '12px', border: 'none', resize: 'none', outline: 'none' }}
                 ></textarea>
                 <div style={{ padding: '8px 12px', backgroundColor: 'var(--white)', borderTop: '1px solid var(--neutral-200)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="flex gap-2">
                       <button className="animated-btn hover-bg-soft" style={{ padding: '6px', color: 'var(--neutral-500)', borderRadius: '4px' }}><Edit3 size={16} /></button>
                       <button className="animated-btn hover-bg-soft" style={{ padding: '6px', color: 'var(--neutral-500)', borderRadius: '4px' }}><Clock size={16} /></button>
                    </div>
                    <button className="animated-btn" style={{ padding: '8px 24px', backgroundColor: 'var(--primary-blue)', color: 'white', fontWeight: 600, borderRadius: '6px' }}>Send</button>
                 </div>
               </div>
            </div>

          </>
        ) : (
          <div className="flex items-center justify-center flex-col" style={{ height: '100%', color: 'var(--neutral-500)' }}>
             <Mail size={48} style={{ color: 'var(--neutral-200)', marginBottom: '16px' }} />
             <p>Select an email to read</p>
          </div>
        )}
      </div>

    </div>
  );
};

export default Inbox;
