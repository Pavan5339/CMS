import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Mail, TrendingUp, Star, Check, ChevronRight } from 'lucide-react';

const features = [
  { icon: Users, title: 'Lead Management', desc: 'Import, track and organise every contact in seconds.' },
  { icon: Mail, title: 'Email Automation', desc: 'Sequences, templates, open tracking and AI-written drafts.' },
  { icon: TrendingUp, title: 'Sales Pipeline', desc: 'Drag-and-drop deals with forecasting and conversion analytics.' },
];

const testimonials = [
  { name: 'Priya Mehta', role: 'Sales Director', company: 'TechFlow', quote: 'We closed 38% more deals in our first quarter using this CRM. The email automation alone saved our team 10 hours a week.' },
  { name: 'James Carter', role: 'Founder', company: 'GrowthLab', quote: 'Finally a CRM that doesn\'t feel like a spreadsheet. The pipeline view is beautiful and our team actually uses it.' },
  { name: 'Sofia Reyes', role: 'Head of Sales', company: 'Nova Agency', quote: 'The AI draft feature is a game-changer. My reps send better emails faster than ever before.' },
];

const pricingPlans = [
  { name: 'Starter', price: '$29', period: '/mo', features: ['5 Users', '2,500 Leads', 'Basic Sequences', 'Email Tracking', 'Standard Support'] },
  { name: 'Growth', price: '$79', period: '/mo', highlighted: true, badge: 'Most Popular', features: ['15 Users', 'Unlimited Leads', 'Advanced Sequences', 'AI Drafts', 'Analytics', 'Priority Support'] },
  { name: 'Enterprise', price: 'Custom', features: ['Unlimited Users', 'Unlimited Everything', 'Custom Integrations', 'Dedicated CSM', 'SLA Guarantee'] },
];

export default function LandingPage() {
  const [billing, setBilling] = useState('monthly');

  return (
    <div style={{ backgroundColor: 'var(--white)', minHeight: '100vh', fontFamily: 'var(--font-inter)' }}>

      {/* Nav */}
      <nav style={{ borderBottom: '1px solid var(--neutral-200)', padding: '0 40px', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, backgroundColor: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(8px)', zIndex: 100 }}>
        <div className="flex items-center gap-2">
          <div style={{ width: '32px', height: '32px', backgroundColor: 'var(--primary-blue)', borderRadius: '8px' }}></div>
          <span style={{ fontWeight: 700, fontSize: '18px' }}>CRM System</span>
        </div>
        <div className="flex gap-4 items-center">
          <a href="#features" style={{ fontSize: '14px', color: 'var(--neutral-700)', textDecoration: 'none' }}>Features</a>
          <a href="#pricing" style={{ fontSize: '14px', color: 'var(--neutral-700)', textDecoration: 'none' }}>Pricing</a>
          <Link to="/signin" style={{ fontSize: '14px', color: 'var(--neutral-700)', textDecoration: 'none' }}>Sign In</Link>
          <Link to="/signup" style={{ padding: '8px 20px', backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '8px', fontSize: '14px', fontWeight: 600, textDecoration: 'none', display: 'inline-block', transition: 'background-color var(--transition-fast)' }}>
            Start for Free
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ padding: '80px 40px', maxWidth: '1280px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '64px' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'inline-block', backgroundColor: 'var(--blue-soft)', color: 'var(--primary-blue)', padding: '4px 12px', borderRadius: '16px', fontSize: '13px', fontWeight: 600, marginBottom: '24px' }}>
            AI-Powered CRM
          </div>
          <h1 style={{ fontSize: '52px', fontWeight: 700, lineHeight: 1.15, color: 'var(--neutral-900)', marginBottom: '20px', maxWidth: '560px' }}>
            Close more deals.<br />Spend less time on email.
          </h1>
          <p style={{ fontSize: '16px', color: 'var(--neutral-500)', maxWidth: '480px', lineHeight: 1.6, marginBottom: '32px' }}>
            Manage leads, automate outreach, and track every deal — all in one place.
          </p>
          <div className="flex gap-3 items-center" style={{ marginBottom: '32px' }}>
            <Link to="/signup" style={{ padding: '14px 28px', backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '10px', fontWeight: 600, fontSize: '15px', textDecoration: 'none', display: 'inline-block', transition: 'background-color var(--transition-fast)' }}>
              Start for Free
            </Link>
            <Link to="/dashboard" style={{ padding: '14px 28px', border: '1px solid var(--neutral-200)', color: 'var(--neutral-700)', borderRadius: '10px', fontWeight: 600, fontSize: '15px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              See a Demo <ChevronRight size={16} />
            </Link>
          </div>
          {/* Social proof */}
          <div className="flex items-center gap-3">
            <div className="flex">
              {[1,2,3,4,5].map(i => (
                <div key={i} style={{ width: '32px', height: '32px', borderRadius: '50%', border: '2px solid white', marginLeft: i > 1 ? '-10px' : 0, backgroundColor: ['#2563EB','#8B5CF6','#059669','#F59E0B','#EC4899'][i-1], display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '11px', fontWeight: 600 }}>
                  {['RJ','SP','BC','DL','AM'][i-1]}
                </div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="#F59E0B" color="#F59E0B" />)}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--neutral-500)' }}>2,400+ sales teams trust us</div>
            </div>
          </div>
        </div>

        {/* Hero Visual — Dashboard Preview */}
        <div style={{ flex: 1, maxWidth: '560px' }}>
          <div style={{
            backgroundColor: 'var(--neutral-50)',
            border: '1px solid var(--neutral-200)',
            borderRadius: '16px',
            padding: '20px',
            boxShadow: '0 20px 60px rgba(37,99,235,0.12)',
            transform: 'perspective(1000px) rotateY(-5deg) rotateX(2deg)',
            transition: 'transform var(--transition-normal)'
          }}>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              {[0,1,2,3].map(i => (
                <div key={i} style={{ flex: 1, backgroundColor: 'white', borderRadius: '8px', padding: '12px', borderLeft: `4px solid ${['#2563EB','#8B5CF6','#059669','#F59E0B'][i]}` }}>
                  <div style={{ fontSize: '10px', color: 'var(--neutral-500)', marginBottom: '4px' }}>{['Total Leads','Open Deals','Emails Sent','Revenue'][i]}</div>
                  <div style={{ fontSize: '18px', fontWeight: 700 }}>{['1,248','$284K','482','$42.5K'][i]}</div>
                </div>
              ))}
            </div>
            <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '12px', height: '120px', display: 'flex', alignItems: 'flex-end', gap: '6px' }}>
              {[60,80,45,90,70,100,85].map((h, i) => (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '3px', alignItems: 'center' }}>
                  <div style={{ width: '100%', height: `${h * 0.9}px`, backgroundColor: `rgba(37,99,235,${0.3 + h/200})`, borderRadius: '3px 3px 0 0' }}></div>
                  <div style={{ fontSize: '9px', color: 'var(--neutral-500)' }}>{['M','T','W','T','F','S','S'][i]}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Strip */}
      <section id="features" style={{ backgroundColor: 'var(--neutral-50)', padding: '80px 40px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontSize: '34px', fontWeight: 700, color: 'var(--neutral-900)', marginBottom: '12px' }}>Everything your sales team needs</h2>
            <p style={{ color: 'var(--neutral-500)', maxWidth: '480px', margin: '0 auto' }}>Purpose-built for modern sales teams who move fast and close faster.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {features.map(f => (
              <div key={f.title} className="card" style={{ padding: '28px' }}>
                <div style={{ width: '48px', height: '48px', backgroundColor: 'var(--blue-soft)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                  <f.icon size={24} color="var(--primary-blue)" />
                </div>
                <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>{f.title}</h3>
                <p style={{ color: 'var(--neutral-500)' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '80px 40px', maxWidth: '1280px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '34px', fontWeight: 700, textAlign: 'center', marginBottom: '48px' }}>Loved by sales teams</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          {testimonials.map(t => (
            <div key={t.name} className="card" style={{ padding: '28px' }}>
              <div className="flex items-center gap-1 mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="#F59E0B" color="#F59E0B" />)}
              </div>
              <p style={{ color: 'var(--neutral-700)', lineHeight: 1.7, marginBottom: '20px', fontStyle: 'italic' }}>"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--primary-blue)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>
                  {t.name[0]}
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>{t.name}</div>
                  <div style={{ fontSize: '12px', color: 'var(--neutral-500)' }}>{t.role} · {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" style={{ backgroundColor: 'var(--neutral-50)', padding: '80px 40px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '34px', fontWeight: 700, textAlign: 'center', marginBottom: '16px' }}>Simple, transparent pricing</h2>
          <div className="flex justify-center items-center gap-3 mb-12">
            {['monthly', 'annual'].map(b => (
              <button key={b} onClick={() => setBilling(b)} style={{ padding: '6px 16px', borderRadius: '20px', fontSize: '14px', fontWeight: 500, backgroundColor: billing === b ? 'var(--primary-blue)' : 'white', color: billing === b ? 'white' : 'var(--neutral-700)', border: '1px solid var(--neutral-200)', transition: 'all var(--transition-fast)' }}>
                {b === 'monthly' ? 'Monthly' : 'Annual · Save 20%'}
              </button>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px', maxWidth: '900px', margin: '0 auto' }}>
            {pricingPlans.map(plan => (
              <div key={plan.name} className="card" style={{ padding: '32px', position: 'relative', border: plan.highlighted ? '2px solid var(--primary-blue)' : '1px solid var(--neutral-200)', transform: plan.highlighted ? 'scale(1.03)' : 'scale(1)', transition: 'transform var(--transition-fast)' }}>
                {plan.badge && (
                  <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', backgroundColor: 'var(--primary-blue)', color: 'white', padding: '3px 16px', borderRadius: '12px', fontSize: '12px', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    {plan.badge}
                  </div>
                )}
                <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>{plan.name}</h3>
                <div style={{ marginBottom: '24px' }}>
                  <span style={{ fontSize: '40px', fontWeight: 700, color: plan.highlighted ? 'var(--primary-blue)' : 'var(--neutral-900)' }}>{plan.price}</span>
                  {plan.period && <span style={{ color: 'var(--neutral-500)', fontSize: '14px' }}>{plan.period}</span>}
                </div>
                <div className="flex-col gap-3 mb-8">
                  {plan.features.map(f => (
                    <div key={f} className="flex items-center gap-2">
                      <Check size={16} color="var(--success-green)" />
                      <span style={{ fontSize: '14px' }}>{f}</span>
                    </div>
                  ))}
                </div>
                <Link to="/signup" style={{ display: 'block', textAlign: 'center', padding: '12px', borderRadius: '8px', fontWeight: 600, fontSize: '14px', backgroundColor: plan.highlighted ? 'var(--primary-blue)' : 'white', color: plan.highlighted ? 'white' : 'var(--primary-blue)', border: `1px solid ${plan.highlighted ? 'var(--primary-blue)' : 'var(--neutral-200)'}`, textDecoration: 'none', transition: 'all var(--transition-fast)' }}>
                  {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: 'var(--neutral-900)', color: 'var(--neutral-200)', padding: '48px 40px 24px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '32px', marginBottom: '40px' }}>
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div style={{ width: '28px', height: '28px', backgroundColor: 'var(--primary-blue)', borderRadius: '6px' }}></div>
                <span style={{ fontWeight: 700, color: 'white' }}>CRM System</span>
              </div>
              <p style={{ fontSize: '13px', color: 'var(--neutral-500)', lineHeight: 1.6 }}>Built for modern sales teams who want to move fast and sell more.</p>
            </div>
            {[
              { title: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Roadmap'] },
              { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press'] },
              { title: 'Resources', links: ['Docs', 'API', 'Community', 'Support'] },
            ].map(col => (
              <div key={col.title}>
                <h4 style={{ fontWeight: 600, color: 'white', marginBottom: '16px', fontSize: '14px' }}>{col.title}</h4>
                <div className="flex-col gap-2">
                  {col.links.map(l => <a key={l} href="#" style={{ fontSize: '13px', color: 'var(--neutral-500)', textDecoration: 'none' }}>{l}</a>)}
                </div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', fontSize: '13px', color: 'var(--neutral-500)' }}>
            <span>© 2025 CRM System. All rights reserved.</span>
            <div className="flex gap-4">
              <a href="#" style={{ color: 'var(--neutral-500)', textDecoration: 'none' }}>Privacy Policy</a>
              <a href="#" style={{ color: 'var(--neutral-500)', textDecoration: 'none' }}>Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
