import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';

export default function SignIn() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', backgroundColor: 'var(--neutral-50)' }}>
      {/* Left Form Panel */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px' }}>
        <div style={{ width: '100%', maxWidth: '420px' }}>
          <div className="flex items-center gap-2 mb-8">
            <div style={{ width: '32px', height: '32px', backgroundColor: 'var(--primary-blue)', borderRadius: '8px' }}></div>
            <span style={{ fontWeight: 700, fontSize: '18px' }}>CRM System</span>
          </div>

          <h1 style={{ marginBottom: '8px', fontSize: '28px' }}>Welcome back</h1>
          <p style={{ color: 'var(--neutral-500)', marginBottom: '32px' }}>Sign in to your account to continue</p>

          <div className="flex-col gap-4">
            <div>
              <label className="label" style={{ display: 'block', marginBottom: '6px' }}>Work Email</label>
              <input type="email" placeholder="you@company.com" style={{ width: '100%', padding: '10px 14px', border: '1px solid var(--neutral-200)', borderRadius: '8px', fontSize: '14px', outline: 'none', transition: 'border-color var(--transition-fast)' }}
                onFocus={e => e.target.style.borderColor = 'var(--primary-blue)'}
                onBlur={e => e.target.style.borderColor = 'var(--neutral-200)'}
              />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="label">Password</label>
                <Link to="/forgot-password" style={{ fontSize: '12px', color: 'var(--primary-blue)' }}>Forgot password?</Link>
              </div>
              <div style={{ position: 'relative' }}>
                <input type={showPassword ? 'text' : 'password'} placeholder="••••••••" style={{ width: '100%', padding: '10px 40px 10px 14px', border: '1px solid var(--neutral-200)', borderRadius: '8px', fontSize: '14px', outline: 'none', transition: 'border-color var(--transition-fast)' }}
                  onFocus={e => e.target.style.borderColor = 'var(--primary-blue)'}
                  onBlur={e => e.target.style.borderColor = 'var(--neutral-200)'}
                />
                <button onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--neutral-500)', padding: '2px' }}>
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button onClick={() => navigate('/dashboard')} className="animated-btn" style={{ width: '100%', padding: '12px', backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '8px', fontWeight: 600, fontSize: '15px', marginTop: '8px' }}>
              Sign In
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '4px 0' }}>
              <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--neutral-200)' }}></div>
              <span style={{ fontSize: '12px', color: 'var(--neutral-500)' }}>OR</span>
              <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--neutral-200)' }}></div>
            </div>

            <button className="animated-btn" style={{ width: '100%', padding: '12px', border: '1px solid var(--neutral-200)', borderRadius: '8px', fontWeight: 500, fontSize: '14px', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <span style={{ fontWeight: 700, fontSize: '16px', color: '#4285F4' }}>G</span> Sign in with Google
            </button>
          </div>

          <p style={{ textAlign: 'center', fontSize: '14px', color: 'var(--neutral-500)', marginTop: '28px' }}>
            Don't have an account? <Link to="/signup" style={{ color: 'var(--primary-blue)', fontWeight: 600 }}>Sign up</Link>
          </p>
        </div>
      </div>

      {/* Right Blue Panel */}
      <div style={{ flex: 1, backgroundColor: 'var(--primary-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', flexDirection: 'column' }}>
        <div style={{ maxWidth: '400px', color: 'white' }}>
          <h2 style={{ fontSize: '32px', fontWeight: 700, color: 'white', lineHeight: 1.3, marginBottom: '24px' }}>
            "We closed $1.2M in pipeline in our first month."
          </h2>
          <div className="flex items-center gap-3">
            <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '18px', color: 'white' }}>P</div>
            <div>
              <div style={{ fontWeight: 600, color: 'white' }}>Priya Mehta</div>
              <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)' }}>Sales Director, TechFlow</div>
            </div>
          </div>
          <div style={{ marginTop: '48px', display: 'flex', gap: '24px' }}>
            {[['2,400+','Teams'], ['$1B+','Pipeline tracking'], ['42%','Avg open rate']].map(([val, lbl]) => (
              <div key={lbl}>
                <div style={{ fontSize: '24px', fontWeight: 700, color: 'white' }}>{val}</div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)' }}>{lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
