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
    <nav aria-label="Breadcrumb" className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-2">
      <ol className="flex items-center gap-1.5 text-xs font-mono flex-wrap">
        <li>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-1 text-[#6E6861] dark:text-[#9E978E] hover:text-[#B96545] transition-colors cursor-pointer"
          >
            <Home className="w-3 h-3" />
            <span>Studio</span>
          </button>
        </li>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.page}-${index}`} className="flex items-center gap-1.5">
              <ChevronRight className="w-3 h-3 text-[#827C74]" />
              {isLast ? (
                <span
                  aria-current="page"
                  className="font-semibold text-[#191919] dark:text-[#FAF9F6]"
                >
                  {item.name}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate(item.page)}
                  className="text-[#6E6861] dark:text-[#9E978E] hover:text-[#B96545] transition-colors cursor-pointer"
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
