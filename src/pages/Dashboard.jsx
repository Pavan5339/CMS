import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Mail, Briefcase, Plus, Send, PlayCircle, BarChart2 } from 'lucide-react';

const funnelData = [
  { name: 'New', value: 120 },
  { name: 'Contacted', value: 84 },
  { name: 'Qualified', value: 51 },
  { name: 'Proposal', value: 29 },
  { name: 'Won', value: 14 },
];

const emailData = [
  { day: 'Mon', sent: 120, opened: 80 },
  { day: 'Tue', sent: 132, opened: 90 },
  { day: 'Wed', sent: 101, opened: 70 },
  { day: 'Thu', sent: 142, opened: 110 },
  { day: 'Fri', sent: 90, opened: 60 },
  { day: 'Sat', sent: 30, opened: 20 },
  { day: 'Sun', sent: 20, opened: 10 },
];

const KPICard = ({ title, value, subtitle, accentColor }) => (
  <div className="card" style={{ 
    flex: 1, 
    borderLeft: `4px solid ${accentColor}`,
    minWidth: '200px'
  }}>
    <div className="label">{title}</div>
    <div style={{ fontSize: '24px', fontWeight: '700', marginTop: '8px' }}>{value}</div>
    <div style={{ fontSize: '12px', color: 'var(--neutral-500)', marginTop: '4px' }}>
      {subtitle}
    </div>
  </div>
);

const Dashboard = () => {
  return (
    <div className="dashboard-container flex-col gap-4">
      <div className="flex justify-between items-center">
        <h1>Dashboard</h1>
        <div style={{ color: 'var(--neutral-500)', fontSize: '14px' }}>Updated just now</div>
      </div>

      {/* KPI Cards */}
      <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
        <KPICard title="Total Leads" value="1,248" subtitle="+12 this week" accentColor="var(--primary-blue)" />
        <KPICard title="Open Deals" value="$284,000" subtitle="Across 24 deals" accentColor="#8B5CF6" />
        <KPICard title="Emails Sent Today" value="482" subtitle="Open rate 42%" accentColor="var(--success-green)" />
        <KPICard title="Revenue Closed" value="$42,500" subtitle="vs last month ▲ 18%" accentColor="#F59E0B" />
      </div>

      {/* Funnel Chart Area */}
      <div className="card">
        <h2 style={{ marginBottom: '16px' }}>Pipeline Health</h2>
        <div className="funnel-container flex" style={{ height: '80px', borderRadius: '8px', overflow: 'hidden' }}>
          {funnelData.map((stage, i) => {
            const colors = ['#eff6ff', '#bfdbfe', '#93c5fd', '#60a5fa', '#3b82f6'];
            return (
              <div key={stage.name} style={{
                flex: stage.value,
                backgroundColor: colors[i],
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                borderRight: i < funnelData.length - 1 ? '2px solid white' : 'none',
                color: i > 2 ? 'white' : 'var(--blue-dark)',
                fontSize: '12px',
                fontWeight: 600
              }}>
                <div>{stage.name}</div>
                <div style={{ fontSize: '14px' }}>{stage.value}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="flex gap-4" style={{ flexWrap: 'wrap' }}>
        
        {/* Activity Feed */}
        <div className="card flex-col" style={{ flex: 1, minWidth: '300px', height: '400px' }}>
          <h2 style={{ marginBottom: '16px' }}>Recent Activity</h2>
          <div style={{ flex: 1, overflowY: 'auto', paddingRight: '8px' }} className="flex-col gap-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-start gap-2 pb-2" style={{ borderBottom: '1px solid var(--neutral-100)' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--neutral-100)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Mail size={16} color="var(--neutral-500)" />
                </div>
                <div>
                  <div style={{ fontSize: '14px' }}><strong>Raju</strong> sent an email to TechCorp</div>
                  <div style={{ fontSize: '12px', color: 'var(--neutral-500)' }}>2 hours ago</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Email Engagement */}
        <div className="card flex-col" style={{ flex: 1, minWidth: '300px', height: '400px' }}>
          <h2 style={{ marginBottom: '16px' }}>Email Engagement</h2>
          <div style={{ flex: 1, minHeight: 0 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={emailData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary-blue)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--primary-blue)" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorOpened" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--success-green)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--success-green)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--neutral-200)" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--neutral-500)' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--neutral-500)' }} />
                <Tooltip />
                <Area type="monotone" dataKey="sent" stroke="var(--primary-blue)" fillOpacity={1} fill="url(#colorSent)" />
                <Area type="monotone" dataKey="opened" stroke="var(--success-green)" fillOpacity={1} fill="url(#colorOpened)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-between mt-4">
            <div className="label">Avg Open Rate <br/><strong style={{ color: 'var(--neutral-900)'}}>42%</strong></div>
            <div className="label">Avg Reply Rate <br/><strong style={{ color: 'var(--neutral-900)'}}>12%</strong></div>
            <div className="label">Unsubscribes <br/><strong style={{ color: 'var(--neutral-900)'}}>0.1%</strong></div>
          </div>
        </div>

      </div>

      {/* Quick Actions */}
      <h2 style={{ marginTop: '8px' }}>Quick Actions</h2>
      <div className="flex gap-2" style={{ overflowX: 'auto', paddingBottom: '8px' }}>
        {[
          { label: 'Add New Lead', icon: Plus },
          { label: 'Compose Email', icon: Send },
          { label: 'Create Sequence', icon: PlayCircle },
          { label: 'View Reports', icon: BarChart2 }
        ].map((action) => (
          <button key={action.label} className="card animated-btn flex items-center justify-between" style={{ minWidth: '220px', padding: '12px 16px' }}>
            <div className="flex items-center gap-2">
              <action.icon size={18} color="var(--primary-blue)" />
              <span style={{ fontWeight: 500 }}>{action.label}</span>
            </div>
            <div style={{ color: 'var(--neutral-200)' }}>&rarr;</div>
          </button>
        ))}
      </div>

    </div>
  );
};

export default Dashboard;
