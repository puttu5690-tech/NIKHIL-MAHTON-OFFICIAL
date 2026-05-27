/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Lock,
  Eye,
  EyeOff,
  User,
  Shield,
  Activity,
  LogIn,
  Check,
  Contact,
  Activity as HeartRate,
  AlertCircle
} from 'lucide-react';
import { UserRole } from '../types';

interface LoginScreenProps {
  key?: React.Key;
  onLoginSuccess: (user: { name: string; role: UserRole; staffId: string }) => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [role, setRole] = useState<UserRole | ''>('');
  const [identity, setIdentity] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  
  // Interaction and loading states
  const [isVerifying, setIsVerifying] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!role) {
      setError('Please choose your administrative role.');
      return;
    }
    setError('');
    setIsVerifying(true);

    // Simulate clinical authorization delay
    setTimeout(() => {
      setIsVerifying(false);
      setIsAuthenticated(true);

      // Authenticate and redirect
      setTimeout(() => {
        // Derive name from Email/Identity or default to Smith
        let name = 'Dr. Smith';
        if (identity.toLowerCase().includes('kapoor')) {
          name = 'Dr. Kapoor';
        } else if (identity.toLowerCase().includes('jenkins')) {
          name = 'Dr. Jenkins';
        } else if (identity) {
          const part = identity.split('@')[0];
          name = part.at(0)?.toUpperCase() + part.slice(1);
          // replace dot with space
          name = name.replace('.', ' ');
        }
        
        onLoginSuccess({
          name: name.includes('Dr.') ? name : `${role === 'doctor' ? 'Dr. ' : ''}${name}`,
          role: role as UserRole,
          staffId: role === 'doctor' ? '90210' : '88201',
        });
      }, 800);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-brand-surface text-brand-on-surface flex items-center justify-center p-4 md:p-8">
      <motion.main
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-[1100px] flex flex-col md:flex-row bg-brand-surface-lowest rounded-2xl shadow-xl overflow-hidden min-h-[620px] border border-brand-outline-variant/30"
      >
        {/* Left Section: Branding & Visuals (Desktop Only) */}
        <section className="hidden md:flex flex-1 relative bg-brand-primary items-center justify-center p-12 overflow-hidden">
          <div className="absolute inset-0 opacity-15 pointer-events-none">
            <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white blur-3xl"></div>
            <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-brand-primary-container blur-3xl"></div>
          </div>
          
          <div className="relative z-10 text-center max-w-sm flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="w-full"
            >
              <img
                alt="Hospital Branding"
                referrerPolicy="no-referrer"
                className="w-full h-60 object-cover rounded-xl mb-6 shadow-lg border border-white/10"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCZ449Zkv1-4nFezJW-PpQyYShsJKf-idXUULy7i5XfYFvq0xeEcc826V0jpPjr0aI6St7GVF0lTGxkpEqqR8SmXQGOv6wjGjQGOA17qOpYliRP2gcjuovtL2EWwMLDwXa6FTLa8pWoDtIIc5SuCk2t79JMubbOxf07IjAa4n6y1ZEk5Z2QrW8jHWulbh76sqfNU0a0xKk_7KBPUsNamy-f-IdTGxH_Pt7cZaeS3665shhSE8dzg-k7yqzExOiN9i2sKqROn2ZksB6"
              />
            </motion.div>

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-2 mb-2"
            >
              <HeartRate className="text-white w-8 h-8 md:w-9 md:h-9" />
              <h1 className="text-white text-3xl font-bold tracking-tight">SHREE NARAYAN MEDICAL INSTITUTE AND HOSPITAL</h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-brand-primary-light text-sm leading-relaxed mb-8"
            >
              Advancing healthcare administration with secure, intelligent, and clinical-grade management solutions.
            </motion.p>

            {/* Credential highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex justify-center gap-6 w-full"
            >
              <div className="flex flex-col items-center flex-1">
                <Shield className="text-white w-8 h-8 mb-1.5" />
                <span className="text-xs font-semibold text-brand-primary-light">HIPAA Compliant</span>
              </div>
              <div className="h-10 w-px bg-white/20 self-center"></div>
              <div className="flex flex-col items-center flex-1">
                <Activity className="text-white w-8 h-8 mb-1.5" />
                <span className="text-xs font-semibold text-brand-primary-light">Real-time Sync</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Right Section: Login Form */}
        <section className="flex-1 flex flex-col justify-center p-8 md:p-14 bg-brand-surface-lowest">
          <div className="max-w-md w-full mx-auto">
            
            {/* Branding for Mobile */}
            <div className="md:hidden flex items-center gap-2.5 mb-8">
              <span className="p-2 bg-brand-primary-container/10 rounded-lg text-brand-primary">
                <HeartRate className="text-brand-primary w-7 h-7" />
              </span>
              <span className="text-2xl font-bold text-brand-primary">SHREE NARAYAN MEDICAL INSTITUTE</span>
            </div>

            <div className="mb-8">
              <h2 className="text-brand-on-surface text-2xl font-bold mb-1.5">Welcome Back SNMIH</h2>
              <p className="text-brand-on-surface-variant text-sm text-balance">
                Please login with your role and clinician credentials.
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              {/* Role Selection */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-brand-on-surface-variant block" htmlFor="role">
                  Select Role
                </label>
                <div className="relative group">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-on-surface-variant group-focus-within:text-brand-primary transition-colors">
                    <Contact className="w-5 h-5" />
                  </span>
                  
                  <select
                    id="role"
                    name="role"
                    required
                    value={role}
                    onChange={(e) => setRole(e.target.value as UserRole)}
                    className="w-full pl-11 pr-10 py-3 bg-brand-surface border border-brand-outline-variant rounded-lg focus:border-brand-primary focus:ring-1 focus:ring-brand-primary text-sm font-medium appearance-none outline-none transition-all cursor-pointer"
                  >
                    <option value="" disabled>Choose your role...</option>
                    <option value="admin">Admin</option>
                    <option value="doctor">Doctor</option>
                    <option value="receptionist">Receptionist</option>
                    <option value="lab">Lab Technician</option>
                    <option value="ot">OT Staff</option>
                    <option value="mrd">MRD Staff</option>
                    <option value="accountant">Accountant</option>
                  </select>
                  
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-brand-on-surface-variant">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </div>
              </div>

              {/* Email/Username */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-brand-on-surface-variant block" htmlFor="identity">
                  UsersID
                </label>
                <div className="relative group">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-on-surface-variant group-focus-within:text-brand-primary transition-colors">
                    <User className="w-5 h-5" />
                  </span>
                  <input
                    id="identity"
                    name="identity"
                    type="text"
                    required
                    placeholder={
                      role === 'doctor'
                        ? 'doctor.smith@hospital.com'
                        : 'staff.id@hospital.com'
                    }
                    value={identity}
                    onChange={(e) => setIdentity(e.target.value)}
                    className="w-full pl-11 pr-10 py-3 bg-brand-surface border border-brand-outline-variant rounded-lg focus:border-brand-primary focus:ring-1 focus:ring-brand-primary text-sm outline-none transition-all"
                  />
                  {identity.length > 5 && (
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-green-600 transition-opacity">
                      <Check className="w-5 h-5" />
                    </span>
                  )}
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-brand-on-surface-variant block" htmlFor="password">
                  Password
                </label>
                <div className="relative group">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-on-surface-variant group-focus-within:text-brand-primary transition-colors">
                    <Lock className="w-5 h-5" />
                  </span>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-11 pr-12 py-3 bg-brand-surface border border-brand-outline-variant rounded-lg focus:border-brand-primary focus:ring-1 focus:ring-brand-primary text-sm outline-none transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-on-surface-variant hover:text-brand-primary transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Error display */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex items-center gap-2 text-brand-error bg-brand-error-container/20 p-2.5 rounded-lg text-xs"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Actions */}
              <div className="flex items-center justify-between pb-1">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-brand-outline text-brand-primary focus:ring-brand-primary"
                  />
                  <span className="text-xs text-brand-on-surface-variant group-hover:text-brand-on-surface select-none transition-colors">
                    Remember Me
                  </span>
                </label>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setError('Password retrieval instructions have been sent to system admin.');
                  }}
                  className="text-xs font-bold text-brand-primary hover:underline transition-all"
                >
                  Forgot Password?
                </a>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isVerifying || isAuthenticated}
                className={`w-full py-3.5 rounded-lg font-semibold text-xs text-white shadow-md flex items-center justify-center gap-2 transition-all duration-250 cursor-pointer active:scale-[0.98] ${
                  isAuthenticated
                    ? 'bg-green-600 hover:bg-green-700'
                    : 'bg-brand-primary hover:bg-brand-primary-container'
                }`}
              >
                {isVerifying ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    <span>Verifying Credentials...</span>
                  </>
                ) : isAuthenticated ? (
                  <>
                    <Check className="w-5 h-5 text-white" />
                    <span>Authenticated Successfully</span>
                  </>
                ) : (
                  <>
                    <span>Login Securely</span>
                    <LogIn className="w-4.5 h-4.5" />
                  </>
                )}
              </button>
            </form>

            {/* Footer Support */}
            <div className="mt-12 pt-6 border-t border-brand-outline-variant/50 text-center">
              <p className="text-xs text-brand-on-surface-variant">
                Need help?{' '}
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    alert('Clinician Help Desk: support@hospitlink.com (Ext: 4432)');
                  }}
                  className="text-brand-primary font-bold hover:underline"
                >
                  Contact IT Support
                </a>
              </p>
            </div>
          </div>
        </section>
      </motion.main>
    </div>
  );
}
