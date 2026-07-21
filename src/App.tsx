/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ScreenType } from './types';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import ResetPasswordPage from './components/ResetPasswordPage';
import DashboardPage from './components/DashboardPage';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('landing');
  const [userEmail, setUserEmail] = useState('admin@smartschool.edu');
  const [showHud, setShowHud] = useState(true);

  const handleNavigate = (screen: ScreenType) => {
    setCurrentScreen(screen);
  };

  const handleLoginSuccess = (email: string) => {
    setUserEmail(email);
    setCurrentScreen('dashboard');
  };

  const handleRegisterSuccess = (schoolName: string) => {
    console.log(`Registered new school: ${schoolName}`);
    // Successful registration stays on success screen, then clicks login
  };

  return (
    <div className="relative min-h-screen">
      {/* 🛠️ PROTOTYPE HUD CONTROLLER (Collapsible tool for fast reviewing) */}
      <div className="fixed bottom-4 left-4 z-50 font-sans text-xs">
        {showHud ? (
          <div className="bg-[#101c2e] text-slate-300 border border-[#1e2e46] p-4 rounded-xl shadow-2xl space-y-3 max-w-[280px]">
            <div className="flex items-center justify-between border-b border-[#1e2e46] pb-2">
              <span className="font-bold text-[10px] tracking-wider uppercase text-slate-400 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                Prototype Switcher
              </span>
              <button 
                onClick={() => setShowHud(false)}
                className="text-slate-500 hover:text-white p-0.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            </div>
            <p className="text-[10px] text-slate-400 leading-relaxed">
              Quickly test different screens in the review preview:
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              <button 
                onClick={() => handleNavigate('landing')}
                className={`py-1.5 px-2 rounded-lg text-left truncate font-semibold cursor-pointer ${currentScreen === 'landing' ? 'bg-primary text-white font-bold' : 'bg-white/5 hover:bg-white/10'}`}
              >
                1. Landing Page
              </button>
              <button 
                onClick={() => handleNavigate('login')}
                className={`py-1.5 px-2 rounded-lg text-left truncate font-semibold cursor-pointer ${currentScreen === 'login' ? 'bg-primary text-white font-bold' : 'bg-white/5 hover:bg-white/10'}`}
              >
                2. Login Page
              </button>
              <button 
                onClick={() => handleNavigate('register')}
                className={`py-1.5 px-2 rounded-lg text-left truncate font-semibold cursor-pointer ${currentScreen === 'register' ? 'bg-primary text-white font-bold' : 'bg-white/5 hover:bg-white/10'}`}
              >
                3. Register Page
              </button>
              <button 
                onClick={() => handleNavigate('reset_password')}
                className={`py-1.5 px-2 rounded-lg text-left truncate font-semibold cursor-pointer ${currentScreen === 'reset_password' ? 'bg-primary text-white font-bold' : 'bg-white/5 hover:bg-white/10'}`}
              >
                4. Password OTP
              </button>
            </div>
            <button 
              onClick={() => handleNavigate('dashboard')}
              className={`w-full py-2 rounded-lg font-bold uppercase tracking-wider text-[10px] text-center cursor-pointer ${currentScreen === 'dashboard' ? 'bg-green-600 text-white' : 'bg-primary hover:bg-primary-container text-white'}`}
            >
              5. Admin Cockpit Dashboard
            </button>
          </div>
        ) : (
          <button 
            onClick={() => setShowHud(true)}
            className="bg-[#101c2e] hover:bg-primary text-white p-3 rounded-full shadow-xl flex items-center justify-center border border-[#1e2e46] cursor-pointer"
            title="Open Screen Switcher HUD"
          >
            <span className="material-symbols-outlined text-lg">tune</span>
          </button>
        )}
      </div>

      {/* --- RENDER CORRESPONDING SCREEN WITH MOUNT ANIMATIONS --- */}
      {currentScreen === 'landing' && (
        <LandingPage onNavigate={handleNavigate} />
      )}

      {currentScreen === 'login' && (
        <LoginPage 
          onNavigate={handleNavigate} 
          onLoginSuccess={handleLoginSuccess} 
        />
      )}

      {currentScreen === 'register' && (
        <RegisterPage 
          onNavigate={handleNavigate} 
          onRegisterSuccess={handleRegisterSuccess} 
        />
      )}

      {currentScreen === 'reset_password' && (
        <ResetPasswordPage onNavigate={handleNavigate} />
      )}

      {currentScreen === 'dashboard' && (
        <DashboardPage 
          onNavigate={handleNavigate} 
          userEmail={userEmail} 
        />
      )}
    </div>
  );
}
