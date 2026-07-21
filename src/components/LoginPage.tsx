import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ScreenType } from '../types';

interface LoginPageProps {
  onNavigate: (screen: ScreenType) => void;
  onLoginSuccess: (userEmail: string) => void;
}

export default function LoginPage({ onNavigate, onLoginSuccess }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Interactive alert flags
  const [errorAlert, setErrorAlert] = useState(false);
  const [unverifiedAlert, setUnverifiedAlert] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorAlert(false);
    setUnverifiedAlert(false);

    if (email.toLowerCase().includes('error')) {
      setErrorAlert(true);
      return;
    }
    
    if (email.toLowerCase().includes('verify')) {
      setUnverifiedAlert(true);
      return;
    }

    // Simulate authenticating loading spinner
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onLoginSuccess(email || 'admin@smartschool.edu');
    }, 1200);
  };

  return (
    <main className="font-ibm-sans min-h-screen flex flex-col md:flex-row bg-[#faf8ff]">
      {/* Left Section: Branding & Neoclassical Digital Globe Illustration */}
      <section className="hidden md:flex md:w-1/2 lg:w-3/5 bg-primary relative overflow-hidden items-center justify-center p-12">
        {/* Background Decorative Grid Accent */}
        <div className="absolute inset-0 opacity-10">
          <div 
            className="absolute top-0 left-0 w-full h-full" 
            style={{ 
              backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', 
              backgroundSize: '40px 40px' 
            }}
          ></div>
        </div>

        <div className="relative z-10 max-w-lg text-white">
          {/* Brand Anchor */}
          <div 
            className="flex items-center gap-3 mb-12 cursor-pointer" 
            onClick={() => onNavigate('landing')}
          >
            <span className="material-symbols-outlined text-4xl text-secondary-container">school</span>
            <span className="font-serif text-3xl font-bold text-white">Smart School</span>
          </div>

          <h1 className="font-serif text-4xl lg:text-5xl mb-6 leading-tight">
            Welcome to Smarter School Management
          </h1>
          <p className="text-base text-primary-fixed opacity-90 mb-12 leading-relaxed">
            Empowering prestigious institutions with high-precision digital tools. Streamline administration, enhance research collaboration, and drive academic excellence with our modern SaaS platform.
          </p>

          {/* Graphic Illustration Card */}
          <div className="rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-primary-container/40 backdrop-blur-sm p-4">
            <div className="aspect-video w-full rounded-lg bg-surface-container-low overflow-hidden relative">
              <img 
                className="w-full h-full object-cover" 
                referrerPolicy="no-referrer"
                alt="Digital Education Illustration" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWaBTzXsmBikGTMBnoWuzX6R4FXdyLQKfFbu4_J_rz_YgPJxX-XffZvE32mixax9iOf5c2jYGs6t7dBV-CRxYEFozPE9WhLXSEoPV-UJGOpU3Wbtkm9PVmEZ46zRR1MWnn2LvZB7aBJySzjxF3zvf_q11mttN1SaE14jYtZSLsEIafewaglPpJpaE27rY0qeAMfjC7LCQVgpaaB0PCtGu1Wme26hY6WGraH3cjr0ZdUMbMz5O40kWPYBTrJeJ3_CPcDIzpcIy0X7J2" 
              />
            </div>
          </div>
        </div>

        {/* Bottom Accent */}
        <div className="absolute bottom-12 left-12 flex items-center gap-4 text-xs text-primary-fixed/60 font-semibold uppercase tracking-wide">
          <span>Refining Academic Standards Since 2024</span>
          <span className="w-1.5 h-1.5 bg-primary-fixed/40 rounded-full"></span>
          <span>ISO 27001 Certified</span>
        </div>
      </section>

      {/* Right Section: Login Form */}
      <section className="flex-1 flex flex-col justify-center items-center bg-white p-8 md:p-16 relative">
        {/* Mobile Brand Logo (Visible only on mobile) */}
        <div 
          className="md:hidden flex items-center gap-2 mb-12 cursor-pointer" 
          onClick={() => onNavigate('landing')}
        >
          <span className="material-symbols-outlined text-3xl text-primary">school</span>
          <span className="font-serif text-2xl font-bold text-primary">Smart School</span>
        </div>

        <div className="w-full max-w-[420px]">
          <div className="mb-8">
            <h2 className="font-serif text-3xl text-on-surface mb-2 font-bold">Welcome Back</h2>
            <p className="text-sm text-on-surface-variant">Please enter your institutional credentials to access your dashboard.</p>
          </div>

          {/* Interactive hints block */}
          <div className="bg-surface-container-low border border-outline-variant/30 rounded-xl p-3 mb-6 text-xs text-on-surface-variant leading-relaxed">
            <p className="font-bold text-primary mb-1">💡 Interactive Prototype Hints:</p>
            <ul className="list-disc pl-4 space-y-0.5">
              <li>Type <code className="bg-white px-1 font-semibold text-red-600">error@gmail.com</code> to simulate wrong credentials.</li>
              <li>Type <code className="bg-white px-1 font-semibold text-amber-600">verify@gmail.com</code> to simulate email verification alert.</li>
              <li>Or enter any standard email to log in successfully.</li>
            </ul>
          </div>

          {/* Error Message */}
          {errorAlert && (
            <div className="mb-6 p-4 bg-red-50 text-red-800 rounded-lg flex items-start gap-3 border border-red-200 animate-fade-in">
              <span className="material-symbols-outlined text-red-600">error</span>
              <div>
                <p className="font-semibold text-sm">Invalid credentials</p>
                <p className="text-xs opacity-90 mt-0.5">The email or password you entered is incorrect. Please check spelling or contact your admin.</p>
              </div>
            </div>
          )}

          {/* Unverified Alert */}
          {unverifiedAlert && (
            <div className="mb-6 p-4 bg-amber-50 text-amber-800 rounded-lg flex items-start gap-3 border border-amber-200 animate-fade-in">
              <span className="material-symbols-outlined text-amber-600">info</span>
              <div>
                <p className="font-semibold text-sm">Account unverified</p>
                <p className="text-xs opacity-90 mt-0.5">Please check your email inbox to verify your address before accessing your student portal.</p>
              </div>
            </div>
          )}

          <form onSubmit={handleFormSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2" htmlFor="email">
                Gmail Address
              </label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">
                  mail
                </span>
                <input 
                  type="email" 
                  id="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@university.edu"
                  className="w-full pl-11 pr-4 py-3 bg-white border border-outline-variant rounded-xl text-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all placeholder:text-outline/50"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant" htmlFor="password">
                  Password
                </label>
                <button 
                  type="button"
                  onClick={() => onNavigate('reset_password')}
                  className="text-primary text-xs font-bold hover:underline transition-all cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">
                  lock
                </span>
                <input 
                  type={showPassword ? "text" : "password"} 
                  id="password"
                  name="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-12 py-3 bg-white border border-outline-variant rounded-xl text-sm text-on-surface outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all placeholder:text-outline/50"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface-variant transition-colors p-1"
                >
                  <span className="material-symbols-outlined text-xl">
                    {showPassword ? "visibility_off" : "visibility"}
                  </span>
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2.5">
              <input 
                type="checkbox" 
                id="remember" 
                className="w-4 h-4 text-primary border-outline-variant rounded focus:ring-primary accent-primary" 
              />
              <label htmlFor="remember" className="text-xs text-on-surface-variant cursor-pointer select-none">
                Remember this device for 30 days
              </label>
            </div>

            {/* Submit Button */}
            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary hover:bg-primary-container text-white py-4 rounded-xl font-bold text-sm transition-all active:scale-[0.98] shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <span className="material-symbols-outlined animate-spin">sync</span>
                  Authenticating...
                </>
              ) : (
                <>
                  Login
                  <span className="material-symbols-outlined text-xl">login</span>
                </>
              )}
            </button>
          </form>

          {/* Footer Navigation link */}
          <div className="mt-8 text-center">
            <p className="text-xs text-on-surface-variant">
              New to Smart School? 
              <button 
                onClick={() => onNavigate('register')}
                className="text-primary font-bold hover:underline ml-1 cursor-pointer"
              >
                Register for an account
              </button>
            </p>
          </div>

          {/* Legal / Assistance Credits */}
          <div className="mt-12 pt-8 border-t border-outline-variant/30 flex flex-col gap-4 text-center text-[11px] text-outline">
            <div className="flex justify-center gap-6">
              <a href="#" className="hover:text-on-surface transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-on-surface transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-on-surface transition-colors">Help Center</a>
            </div>
            <p>© 2026 Smart School Management Systems. All rights reserved.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
