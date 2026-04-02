import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Check } from 'lucide-react';

const passwordStrength = (pw) => {
  if (!pw) return { label: '', width: '0%', color: 'transparent' };
  if (pw.length < 6) return { label: 'Weak', width: '25%', color: 'var(--danger-red)' };
  if (pw.length < 9) return { label: 'Fair', width: '50%', color: '#f59e0b' };
  if (pw.length < 12) return { label: 'Good', width: '75%', color: 'var(--primary-blue)' };
  return { label: 'Strong', width: '100%', color: 'var(--success-green)' };
};

export default function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const strength = passwordStrength(password);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', backgroundColor: 'var(--neutral-50)' }}>
      {/* Left Form */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px' }}>
        <div style={{ width: '100%', maxWidth: '440px' }}>
          <div className="flex items-center gap-2 mb-8">
            <div style={{ width: '32px', height: '32px', backgroundColor: 'var(--primary-blue)', borderRadius: '8px' }}></div>
            <span style={{ fontWeight: 700, fontSize: '18px' }}>CRM System</span>
          </div>

          <h1 style={{ marginBottom: '8px', fontSize: '28px' }}>Create your account</h1>
          <p style={{ color: 'var(--neutral-500)', marginBottom: '32px' }}>Start closing more deals in minutes. Free forever, no credit card needed.</p>

          <div className="flex-col gap-4">
            <div>
              <label className="label" style={{ display: 'block', marginBottom: '6px' }}>Full Name</label>
              <input type="text" placeholder="Raju Sharma" style={{ width: '100%', padding: '10px 14px', border: '1px solid var(--neutral-200)', borderRadius: '8px', fontSize: '14px', outline: 'none' }}
                onFocus={e => e.target.style.borderColor = 'var(--primary-blue)'}
                onBlur={e => e.target.style.borderColor = 'var(--neutral-200)'}
              />
            </div>

            <div>
              <label className="label" style={{ display: 'block', marginBottom: '6px' }}>Work Email</label>
              <input type="email" placeholder="you@company.com" style={{ width: '100%', padding: '10px 14px', border: '1px solid var(--neutral-200)', borderRadius: '8px', fontSize: '14px', outline: 'none' }}
                onFocus={e => e.target.style.borderColor = 'var(--primary-blue)'}
                onBlur={e => e.target.style.borderColor = 'var(--neutral-200)'}
              />
            </div>

            <div>
              <label className="label" style={{ display: 'block', marginBottom: '6px' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <input type={showPassword ? 'text' : 'password'} placeholder="Create a strong password" value={password} onChange={e => setPassword(e.target.value)} style={{ width: '100%', padding: '10px 40px 10px 14px', border: '1px solid var(--neutral-200)', borderRadius: '8px', fontSize: '14px', outline: 'none' }}
                  onFocus={e => e.target.style.borderColor = 'var(--primary-blue)'}
                  onBlur={e => e.target.style.borderColor = 'var(--neutral-200)'}
                />
                <button onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--neutral-500)' }}>
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {password && (
                <div style={{ marginTop: '8px' }}>
                  <div style={{ height: '4px', backgroundColor: 'var(--neutral-200)', borderRadius: '2px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: strength.width, backgroundColor: strength.color, transition: 'all 0.3s ease', borderRadius: '2px' }}></div>
                  </div>
                  <div style={{ fontSize: '12px', color: strength.color, marginTop: '4px', fontWeight: 500 }}>Password strength: {strength.label}</div>
                </div>
              )}
            </div>

            <div>
              <label className="label" style={{ display: 'block', marginBottom: '6px' }}>Confirm Password</label>
              <input type="password" placeholder="Repeat password" style={{ width: '100%', padding: '10px 14px', border: '1px solid var(--neutral-200)', borderRadius: '8px', fontSize: '14px', outline: 'none' }}
                onFocus={e => e.target.style.borderColor = 'var(--primary-blue)'}
                onBlur={e => e.target.style.borderColor = 'var(--neutral-200)'}
              />
            </div>

            <button onClick={() => navigate('/dashboard')} className="animated-btn" style={{ width: '100%', padding: '12px', backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '8px', fontWeight: 600, fontSize: '15px', marginTop: '4px' }}>
              Create Account
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--neutral-200)' }}></div>
              <span style={{ fontSize: '12px', color: 'var(--neutral-500)' }}>OR</span>
              <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--neutral-200)' }}></div>
            </div>

            <button className="animated-btn" style={{ width: '100%', padding: '12px', border: '1px solid var(--neutral-200)', borderRadius: '8px', fontWeight: 500, fontSize: '14px', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <span style={{ fontWeight: 700, fontSize: '16px', color: '#4285F4' }}>G</span> Continue with Google
            </button>
          </div>

          <p style={{ textAlign: 'center', fontSize: '12px', color: 'var(--neutral-500)', marginTop: '16px' }}>
            By signing up you agree to our <a href="#" style={{ color: 'var(--primary-blue)' }}>Terms</a> and <a href="#" style={{ color: 'var(--primary-blue)' }}>Privacy Policy</a>.
          </p>

          <p style={{ textAlign: 'center', fontSize: '14px', color: 'var(--neutral-500)', marginTop: '16px' }}>
            Already have an account? <Link to="/signin" style={{ color: 'var(--primary-blue)', fontWeight: 600 }}>Sign in</Link>
          </p>
        </div>
      </div>

      {/* Right Panel */}
      <div style={{ flex: 1, backgroundColor: 'var(--neutral-900)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', flexDirection: 'column' }}>
        <div style={{ maxWidth: '380px', color: 'white' }}>
          <h2 style={{ fontSize: '28px', fontWeight: 700, color: 'white', marginBottom: '32px', lineHeight: 1.3 }}>
            Everything you need to close more deals.
          </h2>
          <div className="flex-col gap-4">
            {[
              'Import 500 leads in 30 seconds',
              'Know the moment they read your email',
              'Let AI write the first email for you',
              'Track every deal from first touch to close',
            ].map(item => (
              <div key={item} className="flex items-center gap-3">
                <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--primary-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Check size={14} color="white" />
                </div>
                <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.85)', lineHeight: 1.4 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
