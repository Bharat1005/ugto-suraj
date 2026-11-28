import React, { useState, useEffect } from 'react';
import { Lock, KeyRound, ArrowRight, Eye, EyeOff, AlertCircle, Sparkles, Clock } from 'lucide-react';
import RotatingBrandLogo from './RotatingBrandLogo';

export default function PasswordGate({ children }) {
  // Correct storefront password requested by user
  const STORE_PASSWORD = "123456";

  // Target Launch Time: Tomorrow Morning at 10:10 AM IST (Nov 30, 2026, 10:10:00 AM)
  const launchTime = new Date(2026, 10, 30, 10, 10, 0).getTime();

  const [isUnlocked, setIsUnlocked] = useState(() => {
    try {
      // Check if already unlocked in browser
      const stored = localStorage.getItem('ugtosuraj_unlocked');
      if (stored === 'true') return true;

      // Auto-unlock if past launch time
      if (Date.now() >= launchTime) return true;
    } catch (e) {
      console.warn('Storage error:', e);
    }
    return false;
  });

  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  // Countdown timer to tomorrow 10:10 AM
  useEffect(() => {
    const updateCountdown = () => {
      const now = Date.now();
      const diff = launchTime - now;

      if (diff <= 0) {
        setIsUnlocked(true);
        localStorage.setItem('ugtosuraj_unlocked', 'true');
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [launchTime]);

  const handleUnlock = (e) => {
    e.preventDefault();
    if (passwordInput.trim() === STORE_PASSWORD) {
      setIsUnlocked(true);
      try {
        localStorage.setItem('ugtosuraj_unlocked', 'true');
      } catch (err) {
        console.warn('Could not save unlock state:', err);
      }
    } else {
      setErrorMessage("Incorrect password. Please enter the valid atelier code.");
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 600);
    }
  };

  // If already unlocked, render the website directly
  if (isUnlocked) {
    return (
      <>
        {children}
        {/* Subtle admin lock button at very bottom right corner to relock if needed */}
        <div className="fixed bottom-3 right-3 z-50 opacity-20 hover:opacity-100 transition-opacity">
          <button
            onClick={() => {
              localStorage.removeItem('ugtosuraj_unlocked');
              setIsUnlocked(false);
            }}
            title="Relock Storefront with Password (123456)"
            className="p-1.5 bg-black text-white text-[10px] font-mono rounded shadow cursor-pointer flex items-center gap-1"
          >
            <Lock className="w-3 h-3" />
            <span>Relock</span>
          </button>
        </div>
      </>
    );
  }

  // Pre-launch Password Gate Screen
  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 sm:p-6 overflow-hidden bg-[#FAF4EB]">
      {/* Background with warm parchment texture */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center filter brightness-[0.92] contrast-[1.05]"
        style={{ backgroundImage: "url('/ancient-art-bg.jpg')" }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#FAF4EB]/85 via-[#FAF4EB]/80 to-[#FAF4EB]/90 backdrop-blur-xs" />

      {/* Center Luxury Card */}
      <div className="relative z-10 w-full max-w-md bg-white/95 backdrop-blur-md rounded-2xl p-7 sm:p-9 shadow-2xl border border-[#DEAF5D]/50 text-center animate-fadeIn">
        
        {/* Rotating Solar Logo Emblem */}
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 rounded-full bg-[#BF3B2C] p-2 flex items-center justify-center border-2 border-[#DEAF5D] shadow-lg">
            <RotatingBrandLogo
              className="w-16 h-16"
              speed="20s"
              rayColor="#F5EAD6"
              centerDiscColor="#BF3B2C"
              uColor="#FFFFFF"
            />
          </div>
        </div>

        {/* Brand Lockup */}
        <span 
          style={{ fontFamily: "'Google Sans', 'Baloo Bhai 2', sans-serif" }}
          className="text-2xl font-bold tracking-[0.16em] uppercase text-[#BF3B2C] block"
        >
          UGTO SURAJ
        </span>
        <span className="text-[11px] tracking-[0.24em] text-neutral-600 uppercase font-sans block mt-0.5">
          Old art, new morning. (જૂની કળા, નવી સવાર)
        </span>

        {/* Pre-launch Status Banner */}
        <div className="my-5 py-2 px-3 bg-[#FAF4EB] border border-[#DEAF5D]/40 rounded-lg">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#BF3B2C] block">
            Pre-Launch Atelier Preview
          </span>
          <p className="text-xs text-neutral-800 font-medium mt-1">
            Official Storefront Goes Live Tomorrow at <span className="font-bold text-[#BF3B2C]">10:10 AM</span>
          </p>

          {/* Countdown Clock */}
          <div className="flex items-center justify-center gap-2 mt-2 pt-2 border-t border-[#DEAF5D]/30 text-neutral-800 font-mono text-xs">
            <Clock className="w-3.5 h-3.5 text-[#BF3B2C]" />
            <span>
              <strong>{String(timeLeft.hours).padStart(2, '0')}h</strong> : {' '}
              <strong>{String(timeLeft.minutes).padStart(2, '0')}m</strong> : {' '}
              <strong>{String(timeLeft.seconds).padStart(2, '0')}s</strong>
            </span>
          </div>
        </div>

        {/* Password Form */}
        <form onSubmit={handleUnlock} className="space-y-4 text-left">
          <div className="space-y-1.5">
            <label htmlFor="gatePassword" className="block text-xs font-semibold text-neutral-800 text-center">
              Enter Password to Enter Site
            </label>
            
            <div className={`relative ${isShaking ? 'animate-shake' : ''}`}>
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
                <KeyRound className="w-4 h-4 text-[#BF3B2C]" />
              </div>

              <input
                id="gatePassword"
                type={showPassword ? "text" : "password"}
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                placeholder="Enter password..."
                autoFocus
                autoComplete="current-password"
                className="w-full pl-10 pr-11 py-3 text-sm bg-[#FAF4EB]/40 border border-neutral-300 rounded-lg outline-none focus:border-[#BF3B2C] focus:bg-white focus:ring-2 focus:ring-[#BF3B2C]/10 transition-all font-mono"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-neutral-400 hover:text-neutral-700 cursor-pointer"
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {errorMessage && (
              <div className="flex items-center gap-1.5 text-xs text-red-600 pt-1 justify-center animate-fadeIn">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-[#BF3B2C] hover:bg-[#992E22] text-white text-xs font-bold uppercase tracking-[0.16em] py-3.5 px-6 rounded-lg transition-all shadow-md hover:shadow-lg cursor-pointer flex items-center justify-center gap-2 transform active:scale-98"
          >
            <span>Enter Site</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Footer Support Notice */}
        <div className="mt-6 pt-4 border-t border-neutral-200/80 text-[11px] text-neutral-500 font-light">
          <span>Need private access? Email: </span>
          <a href="mailto:ugtosuraj@gmail.com" className="font-semibold text-neutral-800 hover:underline">
            ugtosuraj@gmail.com
          </a>
        </div>

      </div>
    </div>
  );
}
