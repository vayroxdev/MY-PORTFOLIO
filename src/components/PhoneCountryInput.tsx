import React, { useState, useRef, useEffect } from 'react';
import { Country, COUNTRIES, DEFAULT_COUNTRY } from '../data/countries';
import { ChevronDown, Search, Check, Phone } from 'lucide-react';

interface PhoneCountryInputProps {
  value: string;
  onChange: (fullPhoneNumber: string) => void;
  isDark: boolean;
  placeholder?: string;
  disabled?: boolean;
  id?: string;
}

export const PhoneCountryInput: React.FC<PhoneCountryInputProps> = ({
  value,
  onChange,
  isDark,
  placeholder,
  disabled = false,
  id = 'phone-country-input'
}) => {
  // Parse initial country or default to Pakistan (+92)
  const [selectedCountry, setSelectedCountry] = useState<Country>(() => {
    if (value) {
      const match = COUNTRIES.find((c) => value.startsWith(c.dialCode));
      if (match) return match;
    }
    return DEFAULT_COUNTRY;
  });

  // Extract raw number without dial code if already formatted
  const [rawNumber, setRawNumber] = useState<string>(() => {
    if (value && value.startsWith(selectedCountry.dialCode)) {
      return value.slice(selectedCountry.dialCode.length).trim();
    }
    return value;
  });

  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const filteredCountries = COUNTRIES.filter((c) => {
    const q = searchQuery.toLowerCase().trim();
    return (
      c.name.toLowerCase().includes(q) ||
      c.dialCode.includes(q) ||
      c.code.toLowerCase().includes(q)
    );
  });

  const handleSelectCountry = (country: Country) => {
    setSelectedCountry(country);
    setIsOpen(false);
    setSearchQuery('');
    const full = rawNumber.trim() ? `${country.dialCode} ${rawNumber.trim()}` : '';
    onChange(full);
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newRaw = e.target.value;
    setRawNumber(newRaw);
    const full = newRaw.trim() ? `${selectedCountry.dialCode} ${newRaw.trim()}` : '';
    onChange(full);
  };

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <div
        className={`flex items-center rounded-xl border transition-all ${
          isDark
            ? 'bg-slate-800/80 border-slate-700 text-white focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20'
            : 'bg-slate-50 border-slate-300 text-slate-900 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20'
        } ${disabled ? 'opacity-60 cursor-not-allowed' : ''}`}
      >
        {/* Country Selector Button */}
        <button
          id={`${id}-trigger`}
          type="button"
          disabled={disabled}
          onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center gap-1.5 px-3 py-3 rounded-l-xl text-sm font-medium border-r transition-colors shrink-0 cursor-pointer ${
            isDark
              ? 'border-slate-700 hover:bg-slate-700/50 text-slate-200'
              : 'border-slate-200 hover:bg-slate-100 text-slate-800'
          }`}
          title={`Selected: ${selectedCountry.name} (${selectedCountry.dialCode})`}
        >
          <span className="text-lg leading-none" role="img" aria-label={selectedCountry.name}>
            {selectedCountry.flag}
          </span>
          <span className="font-mono text-xs font-bold text-cyan-500 dark:text-cyan-400">
            {selectedCountry.dialCode}
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
              isOpen ? 'rotate-180 text-blue-500' : ''
            }`}
          />
        </button>

        {/* Number Input Field */}
        <div className="relative flex-1 flex items-center">
          <input
            id={id}
            type="tel"
            disabled={disabled}
            placeholder={placeholder || `e.g. ${selectedCountry.placeholder}`}
            value={rawNumber}
            onChange={handleNumberChange}
            className={`w-full py-3 pl-3 pr-3 text-sm bg-transparent outline-none transition-colors font-medium ${
              isDark ? 'text-white placeholder-slate-500' : 'text-slate-900 placeholder-slate-400'
            }`}
          />
        </div>
      </div>

      {/* Country Dropdown Menu */}
      {isOpen && (
        <div
          id={`${id}-dropdown`}
          className={`absolute left-0 top-full mt-2 w-72 sm:w-80 max-h-72 rounded-2xl border shadow-2xl z-50 overflow-hidden flex flex-col backdrop-blur-md transition-all animate-in fade-in zoom-in-95 duration-150 ${
            isDark
              ? 'bg-[#090F1F]/95 border-slate-700/80 text-white shadow-black/80'
              : 'bg-white/95 border-slate-200 text-slate-900 shadow-slate-300'
          }`}
        >
          {/* Search Header */}
          <div className="p-2.5 border-b border-slate-700/40 shrink-0">
            <div
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border ${
                isDark
                  ? 'bg-slate-900/90 border-slate-700 text-white'
                  : 'bg-slate-100 border-slate-200 text-slate-900'
              }`}
            >
              <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search country or code..."
                className="w-full text-xs bg-transparent outline-none font-medium placeholder-slate-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-[10px] text-slate-400 hover:text-white px-1"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Country List */}
          <div className="overflow-y-auto flex-1 p-1.5 space-y-0.5 custom-scrollbar">
            {filteredCountries.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-400">
                No matching country found
              </div>
            ) : (
              filteredCountries.map((country) => {
                const isSelected = selectedCountry.code === country.code;
                return (
                  <button
                    key={`${country.code}-${country.dialCode}`}
                    type="button"
                    onClick={() => handleSelectCountry(country)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors text-left cursor-pointer ${
                      isSelected
                        ? 'bg-blue-600/20 text-blue-400 font-bold border border-blue-500/30'
                        : isDark
                        ? 'hover:bg-slate-800 text-slate-200'
                        : 'hover:bg-slate-100 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-base leading-none shrink-0" role="img" aria-label={country.name}>
                        {country.flag}
                      </span>
                      <span className="truncate font-medium">{country.name}</span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 ml-2">
                      <span className="font-mono text-[11px] font-bold text-slate-400">
                        {country.dialCode}
                      </span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-blue-400" />}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
