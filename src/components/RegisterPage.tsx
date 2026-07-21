import React, { useState } from 'react';
import { ScreenType } from '../types';

interface RegisterPageProps {
  onNavigate: (screen: ScreenType) => void;
  onRegisterSuccess: (schoolName: string) => void;
}

export default function RegisterPage({ onNavigate, onRegisterSuccess }: RegisterPageProps) {
  const [fullName, setFullName] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Validation flags
  const [emailError, setEmailError] = useState(false);
  const [passwordMatchError, setPasswordMatchError] = useState(false);

  // Password strength meter calculation
  const getPasswordStrength = () => {
    if (!password) return { score: 0, label: 'Password strength', color: 'text-outline', barColor: 'bg-surface-container' };
    let score = 0;
    if (password.length > 6) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    const labels = ['Weak', 'Fair', 'Good', 'Strong'];
    const textColors = ['text-red-500', 'text-orange-500', 'text-amber-500', 'text-green-600'];
    const barColors = ['bg-red-500', 'bg-orange-500', 'bg-amber-500', 'bg-green-500'];

    return {
      score,
      label: labels[score - 1] || 'Weak',
      color: textColors[score - 1] || 'text-red-500',
      barColor: barColors[score - 1] || 'bg-red-500'
    };
  };

  const handleEmailChange = (val: string) => {
    setEmail(val);
    if (val.length > 0 && !val.toLowerCase().endsWith('@gmail.com')) {
      setEmailError(true);
    } else {
      setEmailError(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordMatchError(false);

    if (!email.toLowerCase().endsWith('@gmail.com')) {
      setEmailError(true);
      return;
    }

    if (password !== confirmPassword) {
      setPasswordMatchError(true);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      onRegisterSuccess(schoolName || 'Grand Academy');
    }, 1500);
  };

  const strength = getPasswordStrength();

  return (
    <main className="font-ibm-sans min-h-screen pt-20 flex items-center justify-center bg-surface-container-low">
      <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row shadow-2xl rounded-2xl overflow-hidden bg-white my-10 border border-outline-variant/30">
        
        {/* Left Side: Scholarly Library Backdrop Visual Anchor */}
        <div className="hidden md:block md:w-1/2 relative min-h-[600px] bg-primary">
          <div className="absolute inset-0 z-0 overflow-hidden">
            <div 
              className="w-full h-full bg-cover bg-center opacity-40" 
              referrerPolicy="no-referrer"
              style={{ 
                backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAhMktILSKdVZZ6Y4KSa8pZiKhighajeM6p8lCeC_4Pp_j3ptJ4mfLZI_JWuozGUNQkYBoldgl7kdFH7IW9Q1Z0MOdzBr5GiKEJ0gBeBXIolZlz5hmMFVncRGMknlyvzpEg6HJWiBstfzluJYQPyc9-Zp4gVwe029BkrDwxiZBDZdvtCTXce-mk1V_KeP8SIbQ1EWKLFWhE5LWhjVQCPGW-kqogs1g0W93WRvYhtqMgNiiWgyGmgkoHjmHcVp3zEQ8VqElB1ZSyx74U')" 
              }}
            ></div>
          </div>
          <div className="relative z-10 p-12 h-full flex flex-col justify-between text-white">
            <div>
              <div className="flex items-center gap-2 mb-8 cursor-pointer" onClick={() => onNavigate('landing')}>
                <span className="material-symbols-outlined text-4xl">verified_user</span>
                <h2 className="font-serif text-2xl font-bold">Secure Institution Portal</h2>
              </div>
              <h1 className="font-serif text-4xl lg:text-5xl mb-6 leading-tight">Empowering Education with Precision.</h1>
              <p className="text-base text-primary-fixed opacity-90 max-w-md">
                Join over 1,500 prestigious institutions worldwide managing their scholarly resources with Smart School Management Systems.
              </p>
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-secondary-container">check_circle</span>
                <p className="text-sm font-medium">Automated Attendance & Grading Metrics</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-secondary-container">check_circle</span>
                <p className="text-sm font-medium">Advanced Faculty & Finance Analytics</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-secondary-container">check_circle</span>
                <p className="text-sm font-medium">Enterprise-grade Cloud Database Security</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Registration Form / Success States */}
        <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 overflow-y-auto max-h-[850px] flex flex-col justify-center bg-white">
          {!showSuccess ? (
            <div className="animate-fade-in">
              <div className="mb-8 text-center md:text-left">
                <h2 className="font-serif text-3xl text-primary font-bold mb-2">Create Account</h2>
                <p className="text-sm text-on-surface-variant">Enter your educational institution details to begin.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-on-surface uppercase tracking-wider" htmlFor="fullname">
                      Full Name
                    </label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-lg">
                        person
                      </span>
                      <input 
                        type="text" 
                        id="fullname"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full pl-10 pr-4 py-2.5 bg-white border border-outline-variant rounded-lg text-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-ibm-sans"
                      />
                    </div>
                  </div>

                  {/* School Name */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-on-surface uppercase tracking-wider" htmlFor="school">
                      School Name
                    </label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-lg">
                        account_balance
                      </span>
                      <input 
                        type="text" 
                        id="school"
                        required
                        value={schoolName}
                        onChange={(e) => setSchoolName(e.target.value)}
                        placeholder="Academy of Science"
                        className="w-full pl-10 pr-4 py-2.5 bg-white border border-outline-variant rounded-lg text-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-ibm-sans"
                      />
                    </div>
                  </div>
                </div>

                {/* Gmail Address */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-on-surface uppercase tracking-wider" htmlFor="email">
                    Gmail Address
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-lg">
                      mail
                    </span>
                    <input 
                      type="email" 
                      id="email"
                      required
                      value={email}
                      onChange={(e) => handleEmailChange(e.target.value)}
                      placeholder="example@gmail.com"
                      className={`w-full pl-10 pr-4 py-2.5 bg-white border ${emailError ? 'border-red-500 focus:ring-red-100' : 'border-outline-variant'} rounded-lg text-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-ibm-sans`}
                    />
                  </div>
                  {emailError && (
                    <p className="text-red-500 text-xs font-medium">Please provide a valid @gmail.com address.</p>
                  )}
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-on-surface uppercase tracking-wider" htmlFor="phone">
                    Phone Number
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-lg">
                      call
                    </span>
                    <input 
                      type="tel" 
                      id="phone"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="w-full pl-10 pr-4 py-2.5 bg-white border border-outline-variant rounded-lg text-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-ibm-sans"
                    />
                  </div>
                </div>

                {/* Password Strength Meter */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-on-surface uppercase tracking-wider" htmlFor="password">
                    Password
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-lg">
                      lock
                    </span>
                    <input 
                      type={showPassword ? "text" : "password"} 
                      id="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-12 py-2.5 bg-white border border-outline-variant rounded-lg text-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-ibm-sans"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors"
                    >
                      <span className="material-symbols-outlined text-lg">
                        {showPassword ? "visibility_off" : "visibility"}
                      </span>
                    </button>
                  </div>
                  {/* Strength Bar */}
                  <div className="flex gap-1 mt-2">
                    {[1, 2, 3, 4].map((index) => (
                      <div 
                        key={index} 
                        className={`strength-meter-segment flex-1 ${index <= strength.score ? strength.barColor : 'bg-slate-100'}`}
                      />
                    ))}
                  </div>
                  <p className={`text-[11px] font-bold ${strength.color}`}>
                    Password strength: {strength.label}
                  </p>
                </div>

                {/* Confirm Password */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-on-surface uppercase tracking-wider" htmlFor="confirm-password">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-lg">
                      lock_reset
                    </span>
                    <input 
                      type={showConfirmPassword ? "text" : "password"} 
                      id="confirm-password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className={`w-full pl-10 pr-12 py-2.5 bg-white border ${passwordMatchError ? 'border-red-500 focus:ring-red-100' : 'border-outline-variant'} rounded-lg text-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-ibm-sans`}
                    />
                    <button 
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors"
                    >
                      <span className="material-symbols-outlined text-lg">
                        {showConfirmPassword ? "visibility_off" : "visibility"}
                      </span>
                    </button>
                  </div>
                  {passwordMatchError && (
                    <p className="text-red-500 text-xs font-medium">Passwords do not match.</p>
                  )}
                </div>

                {/* Terms of Service */}
                <div className="flex items-center gap-3 py-1">
                  <input 
                    type="checkbox" 
                    id="terms" 
                    required
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary accent-primary" 
                  />
                  <label htmlFor="terms" className="text-xs text-on-surface-variant select-none">
                    I accept the <a href="#" className="text-primary font-bold hover:underline">Terms of Service</a> and <a href="#" className="text-primary font-bold hover:underline">Privacy Policy</a>
                  </label>
                </div>

                {/* Register Action Button */}
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-white py-3.5 rounded-xl font-bold text-sm shadow-md hover:bg-primary-container active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <span className="material-symbols-outlined animate-spin text-lg">sync</span>
                      Registering...
                    </>
                  ) : (
                    <>
                      Register Account
                      <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-on-surface-variant mt-4">
                  Already have an account?{' '}
                  <button 
                    type="button"
                    onClick={() => onNavigate('login')}
                    className="text-primary font-bold hover:underline cursor-pointer"
                  >
                    Log In
                  </button>
                </p>
              </form>
            </div>
          ) : (
            /* Successful Registration Screen */
            <div className="text-center py-10 space-y-8 animate-fade-in">
              <div className="relative mx-auto w-20 h-20">
                <div className="absolute inset-0 bg-secondary-container/20 rounded-full animate-ping"></div>
                <div className="relative bg-white border-4 border-green-500 text-green-600 w-full h-full rounded-full flex items-center justify-center shadow-xl">
                  <span className="material-symbols-outlined text-4xl font-bold">check</span>
                </div>
              </div>

              <div>
                <h2 className="font-serif text-3xl text-primary font-bold mb-4">Registration Successful!</h2>
                <p className="text-on-surface-variant text-sm max-w-sm mx-auto leading-relaxed">
                  We've sent a verification link to your <span className="font-bold text-primary">{email}</span> address. 
                  Please verify your Gmail account to complete your setup.
                </p>
              </div>

              <div className="pt-4 flex flex-col gap-3 max-w-xs mx-auto">
                <button 
                  onClick={() => onNavigate('login')}
                  className="bg-primary text-white font-bold text-xs px-8 py-3 rounded-xl hover:bg-primary-container transition-colors cursor-pointer"
                >
                  Proceed to Login
                </button>
                <button 
                  onClick={() => onNavigate('landing')}
                  className="bg-slate-100 text-slate-700 font-semibold text-xs px-8 py-3 rounded-xl hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  Return to Homepage
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </main>
  );
}
