import React, { useState, useEffect } from 'react';
import { Lock, KeyRound, ArrowRight, Eye, EyeOff, AlertCircle, Sparkles, Clock, Flame } from 'lucide-react';
import RotatingBrandLogo from './RotatingBrandLogo';

export default function PasswordGate({ children }) {
  // Storefront password for VIP / Admin early access requested by user
  const STORE_PASSWORD = "123456";

  // Target Launch Time: TODAY MORNING at 10:10 AM IST (Nov 29, 2026, 10:10:00 AM IST)
  // Uses exact Indian Standard Time (+05:30) offset
  const launchTime = new Date('2026-11-29T10:10:00+05:30').getTime();

  const [isUnlocked, setIsUnlocked] = useState(() => {
    try {
      // 1. If current time is past 10:10 AM IST today, automatically unlock for everyone!
      if (Date.now() >= launchTime) return true;

      // 2. Check if user/admin already unlocked via password in this browser
      const stored = localStorage.getItem('ugtosuraj_unlocked');
      if (stored === 'true') return true;
    } catch (e) {
      console.warn('Storage error:', e);
    }
    return false;
  });

  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0, isLive: false });

  // Live Real-Time Countdown to Today 10:10 AM IST
  useEffect(() => {
    const updateCountdown = () => {
      const now = Date.now();
      const diff = launchTime - now;

      // When the clock reaches 10:10 AM IST, automatically remove password gate!
      if (diff <= 0) {
        setIsUnlocked(true);
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0, isLive: true });
        try {
          localStorage.setItem('ugtosuraj_unlocked', 'true');
        } catch (e) {}
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ hours, minutes, seconds, isLive: false });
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
      setErrorMessage("ખોટો પાસવર્ડ છે. સાચો પાસવર્ડ (123456) દાખલ કરો.");
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 600);
    }
  };

  // When 10:10 AM arrives or user entered password, render the full website directly!
  if (isUnlocked) {
    return (
      <>
        {children}
        {/* Admin relock tool if testing before 10:10 AM */}
        {Date.now() < launchTime && (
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
              <span>Relock Gate</span>
            </button>
          </div>
        )}
      </>
    );
  }

  // Pre-launch Password Gate Screen with Live Remaining Hours/Minutes Countdown
  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 sm:p-6 overflow-hidden bg-[#FAF4EB]">
      {/* Background with warm heritage art texture */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center filter brightness-[0.92] contrast-[1.05]"
        style={{ backgroundImage: "url('/ancient-art-bg.jpg')" }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#FAF4EB]/85 via-[#FAF4EB]/80 to-[#FAF4EB]/90 backdrop-blur-xs" />

      {/* Center Luxury Card */}
      <div className="relative z-10 w-full max-w-lg bg-white/95 backdrop-blur-md rounded-2xl p-7 sm:p-9 shadow-2xl border border-[#DEAF5D]/50 text-center animate-fadeIn">
        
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
          className="text-2xl sm:text-3xl font-bold tracking-[0.16em] uppercase text-[#BF3B2C] block"
        >
          UGTO SURAJ
        </span>
        <span className="text-[11px] sm:text-xs tracking-[0.24em] text-neutral-600 uppercase font-sans block mt-0.5">
          Old art, new morning. (જૂની કળા, નવી સવાર)
        </span>

        {/* PROMINENT LIVE LAUNCH COUNTDOWN */}
        <div className="my-6 p-4 sm:p-5 bg-gradient-to-br from-[#FAF4EB] via-[#FAF4EB] to-[#F5EAD6] border border-[#DEAF5D]/60 rounded-xl shadow-xs">
          
          <div className="flex items-center justify-center gap-1.5 text-xs uppercase font-bold tracking-[0.18em] text-[#BF3B2C] mb-1">
            <Flame className="w-4 h-4 fill-[#BF3B2C]" />
            <span>Grand Opening Today at 10:10 AM IST</span>
          </div>

          <p className="text-xs text-neutral-700 font-medium mb-4">
            આજે સવારે ૧૦:૧૦ વાગ્યે સાઇટ આપમેળે બધા માટે લાઈવ થઈ જશે
          </p>

          {/* 3 Large Countdown Clock Cards */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 max-w-xs mx-auto">
            {/* Hours */}
            <div className="bg-white border-2 border-[#BF3B2C]/20 rounded-lg p-2.5 shadow-sm text-center">
              <span className="font-mono text-2xl sm:text-3xl font-bold text-neutral-900 block leading-tight">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="text-[10px] uppercase font-bold text-[#BF3B2C] tracking-wider block mt-0.5">
                Hours (કલાક)
              </span>
            </div>

            {/* Minutes */}
            <div className="bg-white border-2 border-[#BF3B2C]/20 rounded-lg p-2.5 shadow-sm text-center">
              <span className="font-mono text-2xl sm:text-3xl font-bold text-neutral-900 block leading-tight">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="text-[10px] uppercase font-bold text-[#BF3B2C] tracking-wider block mt-0.5">
                Mins (મિનિટ)
              </span>
            </div>

            {/* Seconds */}
            <div className="bg-white border-2 border-[#BF3B2C]/20 rounded-lg p-2.5 shadow-sm text-center">
              <span className="font-mono text-2xl sm:text-3xl font-bold text-neutral-900 block leading-tight">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
              <span className="text-[10px] uppercase font-bold text-[#BF3B2C] tracking-wider block mt-0.5">
                Secs (સેકન્ડ)
              </span>
            </div>
          </div>

          {/* Auto Unlock Guarantee */}
          <div className="mt-3.5 pt-2.5 border-t border-[#DEAF5D]/30 flex items-center justify-center gap-1.5 text-[11px] text-emerald-800 font-medium">
            <Clock className="w-3.5 h-3.5 text-emerald-600" />
            <span>કાઉન્ટડાઉન પૂરું થતાં પાસવર્ડ આપોઆપ નીકળી જશે</span>
          </div>
        </div>

        {/* EARLY ACCESS PASSWORD ENTRY (123456) */}
        <form onSubmit={handleUnlock} className="space-y-3.5 text-left pt-1">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="gatePassword" className="font-semibold text-neutral-800 flex items-center gap-1">
                <KeyRound className="w-3.5 h-3.5 text-[#BF3B2C]" />
                <span>Early Access Password</span>
              </label>
              <span className="text-[11px] font-mono text-neutral-500">
                Code: <strong>123456</strong>
              </span>
            </div>
            
            <div className={`relative ${isShaking ? 'animate-shake' : ''}`}>
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
                <Lock className="w-4 h-4 text-neutral-400" />
              </div>

              <input
                id="gatePassword"
                type={showPassword ? "text" : "password"}
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                placeholder="Enter password to preview site..."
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
            <span>Enter Site Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Footer Support Notice */}
        <div className="mt-5 pt-3.5 border-t border-neutral-200/80 text-[11px] text-neutral-500 font-light">
          <span>Inquiries & Access: </span>
          <a href="mailto:ugtosuraj@gmail.com" className="font-semibold text-neutral-800 hover:underline">
            ugtosuraj@gmail.com
          </a>
        </div>

      </div>
    </div>
  );
}
