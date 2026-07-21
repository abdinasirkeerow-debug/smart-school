import React, { useState, useRef, useEffect } from 'react';
import { ScreenType } from '../types';

interface ResetPasswordPageProps {
  onNavigate: (screen: ScreenType) => void;
}

export default function ResetPasswordPage({ onNavigate }: ResetPasswordPageProps) {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState<string[]>(new Array(6).fill(''));
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Auto focus first OTP field on entering step 2
  useEffect(() => {
    if (currentStep === 2) {
      setTimeout(() => {
        otpRefs.current[0]?.focus();
      }, 100);
    }
  }, [currentStep]);

  const handleOtpChange = (value: string, index: number) => {
    const updatedOtp = [...otp];
    // Take only the last character if pasted
    updatedOtp[index] = value.slice(-1);
    setOtp(updatedOtp);

    // Auto-focus next input on entry
    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const goToNextStep = () => {
    setErrorMsg('');
    if (currentStep === 1) {
      if (!email) {
        setErrorMsg('Please enter your email address.');
        return;
      }
      setCurrentStep(2);
    } else if (currentStep === 2) {
      if (otp.some(digit => !digit)) {
        setErrorMsg('Please enter the full 6-digit verification code.');
        return;
      }
      setCurrentStep(3);
    } else if (currentStep === 3) {
      if (newPassword.length < 10) {
        setErrorMsg('Password must be at least 10 characters long.');
        return;
      }
      if (newPassword !== confirmPassword) {
        setErrorMsg('Passwords do not match.');
        return;
      }
      setCurrentStep(4);
    }
  };

  const getProgressWidth = () => {
    if (currentStep === 1) return '0%';
    if (currentStep === 2) return '50%';
    return '100%';
  };

  return (
    <main className="font-ibm-sans min-h-screen flex flex-col justify-between bg-surface-container-low pt-24 pb-8 px-6">
      {/* Main Container Area */}
      <div className="flex-grow flex items-center justify-center">
        <div className="w-full max-w-md bg-white border border-outline-variant/30 p-8 md:p-10 shadow-2xl rounded-2xl animate-fade-in">
          
          {/* Top Branding Anchor */}
          <div className="mb-8 text-center">
            <h1 
              onClick={() => onNavigate('landing')}
              className="font-serif text-2xl font-bold text-primary mb-1 cursor-pointer hover:opacity-80"
            >
              Smart School
            </h1>
            <p className="text-xs text-on-surface-variant font-medium uppercase tracking-widest">
              Secure Authentication Portal
            </p>
          </div>

          {/* Stepper Progress Bar */}
          <div className="flex items-center justify-between mb-8 px-4">
            <div className={`w-3.5 h-3.5 rounded-full transition-all duration-300 flex items-center justify-center text-[10px] font-bold ${currentStep >= 1 ? 'bg-primary text-white' : 'bg-slate-200 text-slate-500'}`}>
              {currentStep > 1 ? '✓' : '1'}
            </div>
            
            <div className="flex-grow h-0.5 bg-slate-100 mx-2 relative overflow-hidden">
              <div 
                className="h-full bg-primary transition-all duration-500" 
                style={{ width: getProgressWidth() }}
              />
            </div>
            
            <div className={`w-3.5 h-3.5 rounded-full transition-all duration-300 flex items-center justify-center text-[10px] font-bold ${currentStep >= 2 ? 'bg-primary text-white' : 'bg-slate-200 text-slate-500'}`}>
              {currentStep > 2 ? '✓' : '2'}
            </div>
            
            <div className="flex-grow h-0.5 bg-slate-100 mx-2 relative overflow-hidden">
              <div 
                className="h-full bg-primary transition-all duration-500" 
                style={{ width: currentStep >= 3 ? '100%' : '0%' }}
              />
            </div>
            
            <div className={`w-3.5 h-3.5 rounded-full transition-all duration-300 flex items-center justify-center text-[10px] font-bold ${currentStep >= 3 ? 'bg-primary text-white' : 'bg-slate-200 text-slate-500'}`}>
              {currentStep > 3 ? '✓' : '3'}
            </div>
          </div>

          {errorMsg && (
            <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700 animate-fade-in font-medium">
              ⚠️ {errorMsg}
            </div>
          )}

          {/* STEP 1: EMAIL ENTRY */}
          {currentStep === 1 && (
            <div className="animate-fade-in">
              <div className="mb-6">
                <h2 className="font-serif text-2xl text-primary font-bold mb-2">Reset Password</h2>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Enter your school-registered email to receive a secure recovery code.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-on-surface uppercase tracking-wider" htmlFor="recovery-email">
                    Email Address
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">
                      mail
                    </span>
                    <input 
                      type="email" 
                      id="recovery-email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@school.edu"
                      required
                      className="w-full pl-10 pr-4 py-3 bg-[#faf8ff] border border-outline-variant rounded-lg text-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-ibm-sans"
                    />
                  </div>
                </div>

                <button 
                  onClick={goToNextStep}
                  className="w-full bg-primary text-white py-3.5 rounded-xl font-bold text-sm hover:opacity-95 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  Send Code
                  <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </button>

                <button 
                  onClick={() => onNavigate('login')}
                  className="w-full text-center text-xs text-primary font-bold hover:underline"
                >
                  Back to Login
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: VERIFY CODE */}
          {currentStep === 2 && (
            <div className="animate-fade-in">
              <div className="mb-6">
                <h2 className="font-serif text-2xl text-primary font-bold mb-2">Verify Identity</h2>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  We've sent a 6-digit recovery code to <span className="font-bold text-on-surface">{email || 'your email'}</span>.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-on-surface text-center uppercase tracking-wider mb-2">
                    Verification Code
                  </label>
                  <div className="flex justify-between gap-2" id="otp-container">
                    {otp.map((digit, idx) => (
                      <input 
                        key={idx}
                        ref={(el) => { otpRefs.current[idx] = el; }}
                        type="text"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(e.target.value, idx)}
                        onKeyDown={(e) => handleOtpKeyDown(e, idx)}
                        className="w-12 h-14 text-center text-xl font-bold border border-outline-variant rounded-lg bg-[#faf8ff] text-primary focus:border-primary outline-none focus:ring-2 focus:ring-primary/10 transition-all"
                      />
                    ))}
                  </div>
                </div>

                <button 
                  onClick={goToNextStep}
                  className="w-full bg-primary text-white py-3.5 rounded-xl font-bold text-sm hover:opacity-95 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  Verify & Continue
                </button>

                <div className="text-center space-y-1">
                  <p className="text-[11px] text-on-surface-variant">Didn't receive the code?</p>
                  <button 
                    onClick={() => {
                      alert(`Resending code to ${email || 'your email'}...`);
                      setOtp(new Array(6).fill(''));
                    }}
                    className="text-primary text-xs font-bold hover:underline cursor-pointer"
                  >
                    Resend Email
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: CREATE NEW PASSWORD */}
          {currentStep === 3 && (
            <div className="animate-fade-in">
              <div className="mb-6">
                <h2 className="font-serif text-2xl text-primary font-bold mb-2">Create Password</h2>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Choose a secure new password for your institutional account.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-on-surface uppercase tracking-wider" htmlFor="new-pwd">
                    New Password
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">
                      lock
                    </span>
                    <input 
                      type="password" 
                      id="new-pwd"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full pl-10 pr-4 py-2.5 bg-[#faf8ff] border border-outline-variant rounded-lg text-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-ibm-sans"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-on-surface uppercase tracking-wider" htmlFor="confirm-pwd">
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">
                      lock_reset
                    </span>
                    <input 
                      type="password" 
                      id="confirm-pwd"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full pl-10 pr-4 py-2.5 bg-[#faf8ff] border border-outline-variant rounded-lg text-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all font-ibm-sans"
                    />
                  </div>
                </div>

                {/* Password Criteria Information Box */}
                <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/30 text-xs">
                  <p className="font-bold text-on-surface mb-2">Password Requirements:</p>
                  <ul className="space-y-1.5 text-on-surface-variant font-medium">
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                      At least 10 characters long
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                      One uppercase letter & one symbol
                    </li>
                  </ul>
                </div>

                <button 
                  onClick={goToNextStep}
                  className="w-full bg-primary text-white py-3.5 rounded-xl font-bold text-sm hover:opacity-95 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  Update Password
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: SUCCESS MESSAGING */}
          {currentStep === 4 && (
            <div className="text-center py-4 space-y-6 animate-fade-in">
              <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-sm border-2 border-green-200">
                <span className="material-symbols-outlined text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  check_circle
                </span>
              </div>
              
              <div>
                <h2 className="font-serif text-2xl text-primary font-bold mb-2">Password Reset!</h2>
                <p className="text-xs text-on-surface-variant leading-relaxed max-w-xs mx-auto">
                  Your password has been successfully updated. You can now log in to your Smart School administrative cockpit.
                </p>
              </div>

              <button 
                onClick={() => onNavigate('login')}
                className="w-full bg-primary text-white py-3.5 rounded-xl font-bold text-sm hover:opacity-95 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                Proceed to Login
              </button>
            </div>
          )}

        </div>
      </div>

      {/* Footer Info bar */}
      <footer className="py-6 border-t border-outline-variant/15 text-center">
        <p className="text-xs text-on-surface-variant">
          © 2026 Smart School Management Systems. All rights reserved.
        </p>
        <div className="mt-2 flex justify-center gap-6 text-[11px] font-semibold">
          <a href="#" className="text-outline hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="text-outline hover:text-primary transition-colors">Security Standards</a>
          <a href="#" className="text-outline hover:text-primary transition-colors">Support</a>
        </div>
      </footer>
    </main>
  );
}
