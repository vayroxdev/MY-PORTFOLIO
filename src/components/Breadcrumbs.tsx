import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { NavPage } from '../types';

interface BreadcrumbItem {
  name: string;
  page: NavPage;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  onNavigate: (page: NavPage) => void;
  isDark: boolean;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, onNavigate, isDark }) => {
  return (
    <nav aria-label="Breadcrumb" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
      <ol className="flex items-center gap-1.5 text-xs flex-wrap">
        <li>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`flex items-center gap-1 transition-colors cursor-pointer ${
              isDark ? 'text-slate-400 hover:text-cyan-400' : 'text-slate-500 hover:text-blue-600'
            }`}
          >
            <Home className="w-3 h-3" />
            <span>Home</span>
          </button>
        </li>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.page} className="flex items-center gap-1.5">
              <ChevronRight className="w-3 h-3 text-slate-500" />
              {isLast ? (
                <span
                  aria-current="page"
                  className={`font-semibold ${
                    isDark ? 'text-slate-200' : 'text-slate-900'
                  }`}
                >
                  {item.name}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate(item.page)}
                  className={`transition-colors cursor-pointer ${
                    isDark ? 'text-slate-400 hover:text-cyan-400' : 'text-slate-500 hover:text-blue-600'
                  }`}
                >
                  {item.name}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
