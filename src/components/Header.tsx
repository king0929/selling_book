import React from 'react';
import { BookOpen, LogOut, Menu, ArrowLeft, History } from 'lucide-react';

interface HeaderProps {
  onBack?: () => void;
  showBackButton?: boolean;
  title?: string;
  onNavigateHistory?: () => void;
}

export default function Header({ onBack, showBackButton = false, title = '选书演示', onNavigateHistory }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-[0_1px_2px_rgba(0,0,0,0.01)] backdrop-blur-md bg-white/95">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {showBackButton && onBack ? (
            <button
              onClick={onBack}
              className="p-1.5 hover:bg-gray-50 rounded-full transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500/10 text-gray-700"
              aria-label="返回"
            >
              <ArrowLeft className="w-5 h-5 text-blue-600" />
            </button>
          ) : (
            <div className="p-1.5 focus:outline-none text-gray-700 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-blue-600" />
            </div>
          )}
          <h1 className="font-sans text-lg font-bold text-gray-900 tracking-tight">
            {title}
          </h1>
        </div>
        
        <div className="flex items-center gap-1">
          {onNavigateHistory && (
            <button
              onClick={onNavigateHistory}
              className="p-2 text-gray-500 hover:bg-gray-50 rounded-full hover:text-blue-600 transition-all duration-150 flex items-center gap-1 text-sm font-medium"
              title="浏览选择记录"
            >
              <History className="w-5 h-5" />
              <span className="hidden sm:inline">选择记录</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
