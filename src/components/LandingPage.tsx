import { motion } from 'motion/react';
import { ScreenType } from '../types';

interface LandingPageProps {
  onNavigate: (screen: ScreenType) => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="font-ibm-sans bg-surface text-on-surface min-h-screen">
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 w-full z-50 glass-nav border-b border-outline-variant transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between h-20">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('landing')}>
            <div className="bg-primary p-2 rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-white text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>school</span>
            </div>
            <span className="font-serif text-2xl font-bold text-primary">Smart School</span>
          </div>

          {/* Nav Links (smooth scroll fallback) */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-sm font-semibold text-primary border-b-2 border-primary pb-1">Home</a>
            <a href="#features" className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors">How It Works</a>
            <a href="#benefits" className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors">Why Us</a>
          </div>

          <div className="flex items-center gap-4">
            <button 
              id="landing-login-btn"
              onClick={() => onNavigate('login')}
              className="font-semibold text-sm text-primary px-4 py-2 hover:bg-surface-container rounded-xl transition-all cursor-pointer"
            >
              Login
            </button>
            <button 
              id="landing-get-started-btn"
              onClick={() => onNavigate('register')}
              className="bg-primary text-white font-semibold text-sm px-6 py-2.5 rounded-full hover:bg-primary-container active:scale-95 transition-all shadow-sm cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Main Page Area */}
      <main className="pt-20">
        {/* Hero Section */}
        <section id="home" className="relative overflow-hidden bg-surface py-20 md:py-32">
          <div className="max-w-4xl mx-auto px-6 md:px-8 text-center flex flex-col items-center">
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="z-10 flex flex-col items-center"
            >
              <div className="inline-block px-4 py-1.5 bg-surface-container rounded-full mb-6 border border-outline-variant">
                <span className="text-primary font-semibold text-xs tracking-wide">Next-Gen Education Platform</span>
              </div>
              <h1 className="font-serif text-4xl md:text-6xl text-on-surface mb-6 leading-tight max-w-2xl">
                Manage Your School <span className="text-primary">Smarter</span>
              </h1>
              <p className="font-ibm-sans text-lg text-on-surface-variant mb-10 max-w-2xl leading-relaxed">
                An all-in-one school management system for managing students, teachers, attendance, fees, examinations, communication, and real-time operations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => onNavigate('register')}
                  className="bg-primary text-white font-semibold text-sm px-8 py-4 rounded-full hover:bg-primary-container transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  Get Started Now <span className="material-symbols-outlined">arrow_forward</span>
                </button>
                <a 
                  href="#features"
                  className="border-2 border-primary text-primary font-semibold text-sm px-8 py-4 rounded-full hover:bg-surface-container transition-all flex items-center justify-center text-center"
                >
                  View Features
                </a>
              </div>
              <div className="mt-12 flex flex-col sm:flex-row items-center gap-4 justify-center">
                <div className="flex -space-x-3">
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-blue-100 flex items-center justify-center font-bold text-xs text-primary">AJ</div>
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-purple-100 flex items-center justify-center font-bold text-xs text-secondary">SD</div>
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-green-100 flex items-center justify-center font-bold text-xs text-green-700">MT</div>
                </div>
                <div className="text-on-surface-variant text-xs font-medium">
                  <span className="font-bold text-on-surface">1,500+</span> Educational Institutions Trust Us
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 bg-surface-container-lowest">
          <div className="max-w-7xl mx-auto px-6 md:px-8 text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-on-surface mb-4">Powerful Features for Every Stakeholder</h2>
            <p className="font-ibm-sans text-base md:text-lg text-on-surface-variant max-w-2xl mx-auto">
              Built with precision to handle the most demanding administrative tasks while maintaining an intuitive, lightning-fast user experience.
            </p>
          </div>
          
          <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <div className="p-8 bg-white rounded-2xl border border-outline-variant/30 hover-lift flex flex-col items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary-container/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>groups</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-on-surface">Student Management</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">Centralized database for student profiles, attendance histories, and academic growth tracking.</p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 bg-white rounded-2xl border border-outline-variant/30 hover-lift flex flex-col items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-secondary-container/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>person_book</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-on-surface">Teacher Records</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">Manage faculty profiles, subjects, attendance, and administrative assignments effortlessly.</p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 bg-white rounded-2xl border border-outline-variant/30 hover-lift flex flex-col items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-tertiary-container/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-[#4a5568]" style={{ fontVariationSettings: "'FILL' 1" }}>fact_check</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-on-surface">Attendance Tracking</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">Real-time attendance monitoring with automatic alert notifications to parents and staff.</p>
            </div>

            {/* Feature 4 */}
            <div className="p-8 bg-white rounded-2xl border border-outline-variant/30 hover-lift flex flex-col items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                <span className="material-symbols-outlined text-green-700" style={{ fontVariationSettings: "'FILL' 1" }}>payments</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-on-surface">Fee Management</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">Automated school invoicing, online payments, ledgers, and comprehensive financial reporting.</p>
            </div>

            {/* Feature 5 */}
            <div className="p-8 bg-white rounded-2xl border border-outline-variant/30 hover-lift flex flex-col items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">
                <span className="material-symbols-outlined text-orange-700" style={{ fontVariationSettings: "'FILL' 1" }}>article</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-on-surface">Exam Management</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">Streamlined schedule coordination, grading systems, and final result publications.</p>
            </div>

            {/* Feature 6 */}
            <div className="p-8 bg-white rounded-2xl border border-outline-variant/30 hover-lift flex flex-col items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                <span className="material-symbols-outlined text-purple-700" style={{ fontVariationSettings: "'FILL' 1" }}>chat</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-on-surface">Communication Hub</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">Direct messaging, mass announcements, calendar schedules, and emergency alert broadcasts.</p>
            </div>

            {/* Feature 7 */}
            <div className="p-8 bg-white rounded-2xl border border-outline-variant/30 hover-lift flex flex-col items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                <span className="material-symbols-outlined text-blue-700" style={{ fontVariationSettings: "'FILL' 1" }}>analytics</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-on-surface">Advanced Reports</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">Data-driven performance charts, statistics summary, and customizable export options.</p>
            </div>

            {/* Feature 8 */}
            <div className="p-8 bg-white rounded-2xl border border-outline-variant/30 hover-lift flex flex-col items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center">
                <span className="material-symbols-outlined text-red-700" style={{ fontVariationSettings: "'FILL' 1" }}>library_books</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-on-surface">Library Portal</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">Integrated inventory management, digital book catalogs, and automatic due date alerts.</p>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="text-center mb-16">
              <h2 className="font-serif text-3xl md:text-4xl text-on-surface mb-4">Simple Setup. High Impact.</h2>
              <p className="font-ibm-sans text-base md:text-lg text-on-surface-variant max-w-2xl mx-auto">
                Getting started with Smart School takes just a few steps to modernize your entire campus operations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              <div className="hidden md:block absolute top-1/4 left-[15%] right-[15%] h-0.5 border-t-2 border-dashed border-outline-variant"></div>
              
              <div className="relative text-center group">
                <div className="w-16 h-16 bg-white border-2 border-primary rounded-full flex items-center justify-center mx-auto mb-6 relative z-10 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <span className="font-serif text-lg font-bold text-primary group-hover:text-white">01</span>
                </div>
                <h4 className="font-serif text-xl font-bold text-on-surface mb-3">Create Account</h4>
                <p className="text-on-surface-variant text-sm px-4">Register your educational institution and set up initial admin details.</p>
              </div>

              <div className="relative text-center group">
                <div className="w-16 h-16 bg-white border-2 border-primary rounded-full flex items-center justify-center mx-auto mb-6 relative z-10 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <span className="font-serif text-lg font-bold text-primary group-hover:text-white">02</span>
                </div>
                <h4 className="font-serif text-xl font-bold text-on-surface mb-3">System Setup</h4>
                <p className="text-on-surface-variant text-sm px-4">Configure classes, teachers, academic calendar, and import student lists.</p>
              </div>

              <div className="relative text-center group">
                <div className="w-16 h-16 bg-white border-2 border-primary rounded-full flex items-center justify-center mx-auto mb-6 relative z-10 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <span className="font-serif text-lg font-bold text-primary group-hover:text-white">03</span>
                </div>
                <h4 className="font-serif text-xl font-bold text-on-surface mb-3">Start Managing</h4>
                <p className="text-on-surface-variant text-sm px-4">Go live and begin managing school admissions, calendars, and fees.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section id="benefits" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1">
              <h2 className="font-serif text-3xl md:text-4xl text-on-surface mb-8">Why Schools Prefer Our System</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="mt-1 bg-green-100 p-1 rounded-full flex items-center justify-center">
                    <span className="material-symbols-outlined text-green-600 text-sm">check</span>
                  </div>
                  <div>
                    <h5 className="text-base font-bold text-on-surface">Saves Administrative Time</h5>
                    <p className="text-on-surface-variant text-sm mt-1">Automate tedious daily operations, class scheduling, and fee collections so you can focus on excellence.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-1 bg-green-100 p-1 rounded-full flex items-center justify-center">
                    <span className="material-symbols-outlined text-green-600 text-sm">check</span>
                  </div>
                  <div>
                    <h5 className="text-base font-bold text-on-surface">Reduces Paperwork</h5>
                    <p className="text-on-surface-variant text-sm mt-1">Go paperless. Access digital transcripts, grades, class schedules, and billing registers instantaneously from any device.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-1 bg-green-100 p-1 rounded-full flex items-center justify-center">
                    <span className="material-symbols-outlined text-green-600 text-sm">check</span>
                  </div>
                  <div>
                    <h5 className="text-base font-bold text-on-surface">Enhances Accuracy</h5>
                    <p className="text-on-surface-variant text-sm mt-1">Eliminate mistakes in class schedules, exam grading calculation, and financial accounting reports.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-1 bg-green-100 p-1 rounded-full flex items-center justify-center">
                    <span className="material-symbols-outlined text-green-600 text-sm">check</span>
                  </div>
                  <div>
                    <h5 className="text-base font-bold text-on-surface">Active Parent Communication</h5>
                    <p className="text-on-surface-variant text-sm mt-1">Keep parents in the loop. Share grade books, attendance notifications, events calendar, and invoices automatically.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="h-48 bg-surface-container rounded-2xl flex flex-col items-center justify-center p-6 text-center shadow-sm border border-outline-variant/20">
                  <p className="text-4xl font-bold text-primary">85%</p>
                  <p className="text-xs text-on-surface-variant mt-2 font-medium">Admin Productivity Lift</p>
                </div>
                <div className="h-64 bg-primary text-white rounded-2xl p-8 flex flex-col justify-end shadow-md">
                  <span className="material-symbols-outlined text-4xl mb-4">hub</span>
                  <p className="font-serif text-xl font-semibold">Cloud Based Security</p>
                  <p className="text-xs opacity-85 mt-2">End-to-end data encryption with cloud backups.</p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="h-64 bg-secondary text-white rounded-2xl p-8 flex flex-col justify-start shadow-md">
                  <p className="font-serif text-xl font-semibold">Mobile Access Anywhere</p>
                  <p className="text-xs opacity-85 mt-2">Responsive browser optimization for tablets, mobile screens, and laptops.</p>
                  <span className="material-symbols-outlined text-4xl mt-auto">devices</span>
                </div>
                <div className="h-48 bg-surface-container-high rounded-2xl flex flex-col items-center justify-center p-6 text-center shadow-sm border border-outline-variant/20">
                  <p className="text-4xl font-bold text-on-surface">1.2M+</p>
                  <p className="text-xs text-on-surface-variant mt-2 font-medium">Active Connected Students</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Banner Section */}
        <section className="py-20 bg-primary text-white text-center relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
            <h2 className="font-serif text-3xl md:text-5xl mb-6 font-bold leading-tight">Ready to Transform Your School?</h2>
            <p className="text-base md:text-lg text-primary-fixed opacity-90 max-w-2xl mx-auto mb-10">
              Join hundreds of school principals, administrators, and coordinators optimizing their daily educational workflow with Smart School.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                id="landing-trial-btn"
                onClick={() => onNavigate('register')}
                className="bg-white text-primary font-bold text-sm px-10 py-4 rounded-full hover:bg-surface-bright transition-all shadow-xl cursor-pointer"
              >
                Start Your Free Trial
              </button>
              <button 
                id="landing-demo-btn"
                onClick={() => onNavigate('login')}
                className="border-2 border-white/30 text-white font-semibold text-sm px-10 py-4 rounded-full hover:bg-white/10 transition-all cursor-pointer"
              >
                Schedule a Demo
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Section */}
      <footer className="bg-on-surface text-surface-bright py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-primary-container p-1 rounded-lg">
                <span className="material-symbols-outlined text-white text-xl">school</span>
              </div>
              <span className="font-serif text-xl font-bold text-white">Smart School</span>
            </div>
            <p className="text-xs opacity-75 leading-relaxed">
              Leading the revolution in educational administration with high-precision digital tools and modern design.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-all">
                <span className="material-symbols-outlined text-sm">public</span>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-all">
                <span className="material-symbols-outlined text-sm">alternate_email</span>
              </a>
            </div>
          </div>

          <div>
            <h6 className="font-bold text-xs uppercase tracking-wider mb-6 text-white/90">Product</h6>
            <ul className="space-y-3 text-xs opacity-75">
              <li><a href="#features" className="hover:text-white transition-all">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-all">How It Works</a></li>
              <li><a href="#" className="hover:text-white transition-all">Resources</a></li>
            </ul>
          </div>

          <div>
            <h6 className="font-bold text-xs uppercase tracking-wider mb-6 text-white/90">Company</h6>
            <ul className="space-y-3 text-xs opacity-75">
              <li><a href="#" className="hover:text-white transition-all">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-all">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-all">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h6 className="font-bold text-xs uppercase tracking-wider mb-6 text-white/90">Newsletter</h6>
            <p className="text-xs opacity-75 mb-4">Get the latest school administration resources delivered monthly.</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white/5 border border-white/10 text-xs rounded-lg px-4 py-2 w-full text-white outline-none focus:ring-1 focus:ring-primary"
              />
              <button type="submit" className="bg-primary p-2 rounded-lg hover:bg-primary-container transition-all flex items-center justify-center">
                <span className="material-symbols-outlined text-white">send</span>
              </button>
            </form>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-8 mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs opacity-60">
          <p>© 2026 Smart School Management Systems. All rights reserved.</p>
          <div className="flex gap-6">
            <span>Version 2.4.0</span>
            <span className="flex items-center gap-1.5">
              System: <span className="text-green-400 font-bold">Online</span>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
