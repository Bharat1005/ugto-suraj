import React from 'react';
import { X, Check } from 'lucide-react';
import { countries } from '../../data/navigationData';

export default function CountrySelectorModal({ isOpen, onClose, selectedCountry, onSelectCountry }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fadeIn">
      <div className="w-full max-w-sm bg-white rounded-sm shadow-2xl p-6 relative">
        <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-900">
              Select Region & Currency
            </h3>
            <p className="text-[11px] text-neutral-500 mt-0.5">
              Prices and shipping options will update
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-neutral-500 hover:text-black hover:bg-neutral-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 space-y-2 max-h-72 overflow-y-auto pr-1">
          {countries.map((c) => {
            const isSelected = selectedCountry.code === c.code;
            return (
              <button
                key={c.code}
                onClick={() => {
                  onSelectCountry(c);
                  onClose();
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-sm border text-xs transition-all ${
                  isSelected
                    ? 'border-[#BF3B2C] bg-[#BF3B2C]/5 font-semibold text-neutral-900'
                    : 'border-neutral-200 hover:border-neutral-300 text-neutral-700'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-lg">{c.flag}</span>
                  <span className="font-medium">{c.name}</span>
                  <span className="text-[10px] text-neutral-400 font-mono">({c.currency} {c.symbol})</span>
                </div>
                {isSelected && <Check className="w-4 h-4 text-[#BF3B2C]" />}
              </button>
            );
          })}
        </div>

        <div className="mt-5 pt-3 border-t border-neutral-100 text-center">
          <p className="text-[10px] text-neutral-400">
            Duties and taxes are calculated at checkout based on destination.
          </p>
        </div>
      </div>
    </div>
  );
}
