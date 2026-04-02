import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Download, Calendar } from 'lucide-react';

const overviewData = [
  { month: 'Jul', leads: 90, revenue: 32000 },
  { month: 'Aug', leads: 120, revenue: 41000 },
  { month: 'Sep', leads: 108, revenue: 38000 },
  { month: 'Oct', leads: 145, revenue: 52000 },
  { month: 'Nov', leads: 132, revenue: 47000 },
  { month: 'Dec', leads: 160, revenue: 61000 },
];

const sourceData = [
  { name: 'Website', value: 38 },
  { name: 'Referral', value: 24 },
  { name: 'Cold Call', value: 18 },
  { name: 'Events', value: 12 },
  { name: 'Other', value: 8 },
];

const COLORS = ['#2563EB', '#8B5CF6', '#059669', '#F59E0B', '#9CA3AF'];

const emailEngagementData = [
  { seq: 'Cold Outreach', sent: 500, opened: 210, clicked: 90, replied: 62 },
  { seq: 'Webinar Follow-up', sent: 320, opened: 180, clicked: 72, replied: 77 },
  { seq: 'Inbound Demo', sent: 150, opened: 100, clicked: 64, replied: 68 },
  { seq: 'Q4 Reactivation', sent: 410, opened: 143, clicked: 55, replied: 35 },
];

const heatmapHours = ['6am', '9am', '12pm', '3pm', '6pm', '9pm'];
const heatmapDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const heatmapValues = heatmapDays.map(() => heatmapHours.map(() => Math.floor(Math.random() * 100)));

const KPITile = ({ label, value, color }) => (
  <div className="card flex-col" style={{ minWidth: '120px', flex: 1 }}>
    <div className="label">{label}</div>
    <div style={{ fontSize: '22px', fontWeight: 700, marginTop: '6px', color: color || 'var(--neutral-900)' }}>{value}</div>
  </div>
);

const Analytics = () => {
  const [tab, setTab] = useState('Overview');
  const [dateRange, setDateRange] = useState('30d');

  const tabs = ['Overview', 'Lead Reports', 'Email Reports', 'Sales Reports', 'Rep Performance'];

  return (
    <div className="flex-col gap-6">
      {/* Header */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <h1>Analytics & Reports</h1>
        <div className="flex gap-2 items-center">
          <div className="flex" style={{ border: '1px solid var(--neutral-200)', borderRadius: '6px', overflow: 'hidden' }}>
            {['7d', '30d', '90d', 'Custom'].map(r => (
              <button key={r} onClick={() => setDateRange(r)} style={{
                padding: '6px 12px',
                fontSize: '13px',
                fontWeight: 500,
                backgroundColor: dateRange === r ? 'var(--primary-blue)' : 'white',
                color: dateRange === r ? 'white' : 'var(--neutral-700)',
                borderRight: r !== 'Custom' ? '1px solid var(--neutral-200)' : 'none',
              }}>{r}</button>
            ))}
          </div>
          <button className="card animated-btn flex items-center gap-2" style={{ padding: '8px 12px' }}>
            <Download size={16} /> Export
          </button>
        </div>
      </div>

      {/* Mini Nav Tabs */}
      <div className="flex" style={{ borderBottom: '1px solid var(--neutral-200)', gap: '4px' }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: '10px 16px',
            fontWeight: tab === t ? 600 : 400,
            color: tab === t ? 'var(--primary-blue)' : 'var(--neutral-500)',
            borderBottom: tab === t ? '2px solid var(--primary-blue)' : '2px solid transparent',
            fontSize: '14px',
            whiteSpace: 'nowrap',
            transition: 'all var(--transition-fast)'
          }}>
            {t}
          </button>
        ))}
      </div>

      {tab === 'Overview' && (
        <>
          {/* Summary KPIs */}
          <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
            <KPITile label="New Leads" value="487" />
            <KPITile label="Emails Sent" value="12,340" />
            <KPITile label="Open Rate" value="42%" color="var(--primary-blue)" />
            <KPITile label="Deals Closed" value="24" color="var(--success-green)" />
            <KPITile label="Revenue" value="$61,200" color="var(--success-green)" />
            <KPITile label="Avg Deal Size" value="$2,550" />
          </div>

          {/* Trend Chart */}
          <div className="card">
            <h2 style={{ marginBottom: '24px' }}>Lead Volume & Revenue Trend</h2>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={overviewData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--neutral-200)" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--neutral-500)' }} />
                <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--neutral-500)' }} />
                <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--neutral-500)' }} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
                <Tooltip />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="leads" stroke="var(--primary-blue)" strokeWidth={2} dot={{ r: 4, fill: 'var(--primary-blue)' }} name="Leads" />
                <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="var(--success-green)" strokeWidth={2} dot={{ r: 4, fill: 'var(--success-green)' }} name="Revenue ($)" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="flex gap-4" style={{ flexWrap: 'wrap' }}>
            {/* Source Pie Chart */}
            <div className="card" style={{ flex: 1, minWidth: '300px' }}>
              <h2 style={{ marginBottom: '24px' }}>Lead Sources</h2>
              <div className="flex items-center gap-4">
                <ResponsiveContainer width={180} height={180}>
                  <PieChart>
                    <Pie data={sourceData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={4}>
                      {sourceData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex-col gap-2">
                  {sourceData.map((s, i) => (
                    <div key={s.name} className="flex items-center gap-2">
                      <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: COLORS[i], flexShrink: 0 }}></div>
                      <span style={{ fontSize: '13px' }}>{s.name}</span>
                      <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--neutral-900)' }}>{s.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Funnel Conversion */}
            <div className="card" style={{ flex: 1, minWidth: '300px' }}>
              <h2 style={{ marginBottom: '24px' }}>Funnel Conversion</h2>
              <div className="flex-col gap-3">
                {[
                  { label: 'New', count: 487, pct: 100, color: '#eff6ff' },
                  { label: 'Contacted', count: 312, pct: 64, color: '#bfdbfe' },
                  { label: 'Qualified', count: 180, pct: 37, color: '#93c5fd' },
                  { label: 'Proposal', count: 84, pct: 17, color: '#60a5fa' },
                  { label: 'Won', count: 24, pct: 5, color: '#3b82f6' },
                ].map((stage, i, arr) => (
                  <div key={stage.label}>
                    <div className="flex justify-between mb-1">
                      <span style={{ fontSize: '13px', fontWeight: 500 }}>{stage.label}</span>
                      <span style={{ fontSize: '13px', color: 'var(--neutral-500)' }}>
                        {stage.count} {i > 0 ? `(${Math.round(stage.count/arr[i-1].count*100)}% from prev)` : ''}
                      </span>
                    </div>
                    <div style={{ height: '28px', backgroundColor: 'var(--neutral-100)', borderRadius: '4px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${stage.pct}%`, backgroundColor: stage.color, borderRadius: '4px', display: 'flex', alignItems: 'center', paddingLeft: '8px', transition: 'width 0.5s ease' }}>
                        <span style={{ fontSize: '12px', fontWeight: 600, color: i > 2 ? 'white' : 'var(--blue-dark)' }}>{stage.pct}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {tab === 'Email Reports' && (
        <>
          {/* Engagement Table */}
          <div className="card" style={{ padding: 0 }}>
            <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--neutral-200)' }}>
              <h2>Sequence Engagement</h2>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--neutral-200)', backgroundColor: 'var(--neutral-50)', fontSize: '12px', textTransform: 'uppercase', color: 'var(--neutral-500)' }}>
                    {['Sequence', 'Sent', 'Opened', 'Clicked', 'Replied', 'Unsubscribed'].map(h => (
                      <th key={h} style={{ padding: '12px 24px', textAlign: 'left', fontWeight: 600 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {emailEngagementData.map(row => (
                    <tr key={row.seq} style={{ borderBottom: '1px solid var(--neutral-100)' }} className="hover-bg-soft">
                      <td style={{ padding: '14px 24px', fontWeight: 500 }}>{row.seq}</td>
                      <td style={{ padding: '14px 24px' }}>{row.sent}</td>
                      <td style={{ padding: '14px 24px' }}>
                        <div className="flex items-center gap-2">
                          <span style={{ fontWeight: 600 }}>{row.opened}</span>
                          <span style={{ fontSize: '11px', color: 'var(--primary-blue)', fontWeight: 500 }}>({Math.round(row.opened/row.sent*100)}%)</span>
                        </div>
                      </td>
                      <td style={{ padding: '14px 24px' }}>
                        <div className="flex items-center gap-2">
                          <span style={{ fontWeight: 600 }}>{row.clicked}</span>
                          <span style={{ fontSize: '11px', color: 'var(--neutral-500)' }}>({Math.round(row.clicked/row.sent*100)}%)</span>
                        </div>
                      </td>
                      <td style={{ padding: '14px 24px' }}>
                        <div className="flex items-center gap-2">
                          <span style={{ fontWeight: 600 }}>{row.replied}</span>
                          <span style={{ fontSize: '11px', color: 'var(--success-green)', fontWeight: 500 }}>({Math.round(row.replied/row.sent*100)}%)</span>
                        </div>
                      </td>
                      <td style={{ padding: '14px 24px', color: 'var(--neutral-500)' }}>2</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Heatmap */}
          <div className="card">
            <h2 style={{ marginBottom: '20px' }}>Open Rate Heatmap (Day × Time)</h2>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ borderCollapse: 'separate', borderSpacing: '4px' }}>
                <thead>
                  <tr>
                    <th style={{ fontSize: '11px', color: 'var(--neutral-500)', padding: '0 8px', width: '40px' }}></th>
                    {heatmapHours.map(h => (
                      <th key={h} style={{ fontSize: '11px', color: 'var(--neutral-500)', fontWeight: 600, padding: '0 4px', textAlign: 'center', width: '60px' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {heatmapDays.map((day, di) => (
                    <tr key={day}>
                      <td style={{ fontSize: '12px', fontWeight: 600, color: 'var(--neutral-500)', paddingRight: '8px' }}>{day}</td>
                      {heatmapHours.map((_, hi) => {
                        const val = heatmapValues[di][hi];
                        const intensity = val / 100;
                        return (
                          <td key={hi} title={`${val}%`} style={{
                            width: '52px', height: '32px', borderRadius: '4px',
                            backgroundColor: `rgba(37, 99, 235, ${0.1 + intensity * 0.8})`,
                            textAlign: 'center', fontSize: '11px',
                            color: intensity > 0.5 ? 'white' : 'var(--primary-blue)',
                            fontWeight: 600, cursor: 'default'
                          }}>
                            {val}%
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {(tab === 'Lead Reports' || tab === 'Sales Reports' || tab === 'Rep Performance') && (
        <div className="card flex items-center justify-center flex-col" style={{ height: '300px', color: 'var(--neutral-500)' }}>
          <div style={{ fontSize: '40px', marginBottom: '16px' }}>📊</div>
          <h2 style={{ color: 'var(--neutral-500)', marginBottom: '8px' }}>{tab}</h2>
          <p>This tab is ready to be populated with the relevant charts.</p>
        </div>
      )}
    </div>
  );
};

export default Analytics;
