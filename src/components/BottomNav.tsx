import React from 'react';
import { BookMarked, ShoppingCart, User, Activity } from 'lucide-react';

interface BottomNavProps {
  activeView: 'entrance' | 'packages' | 'single_books' | 'cart' | 'info_entry' | 'success' | 'history' | 'detail';
  cartCount: number;
  onChangeView: (view: 'entrance' | 'packages' | 'single_books' | 'cart' | 'history') => void;
}

export default function BottomNav({ activeView, cartCount, onChangeView }: BottomNavProps) {
  const isLibraryActive = activeView === 'entrance' || activeView === 'packages' || activeView === 'single_books' || activeView === 'detail';
  const isCartActive = activeView === 'cart' || activeView === 'info_entry' || activeView === 'success';
  const isHistoryActive = activeView === 'history';

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-100 flex justify-around items-center px-4 pb-6 pt-2 select-none md:hidden shadow-[0_-2px_10px_rgba(0,0,0,0.02)]">
      <button
        onClick={() => onChangeView('entrance')}
        className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-150 active:scale-95 ${
          isLibraryActive
            ? 'bg-blue-50/80 text-blue-600 font-semibold'
            : 'text-gray-500 hover:text-gray-900'
        }`}
      >
        <BookMarked className="w-5 h-5 mb-0.5" />
        <span className="text-[11px] leading-3 mt-0.5 font-sans">书库</span>
      </button>

      <button
        onClick={() => onChangeView('cart')}
        className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl relative transition-all duration-150 active:scale-95 ${
          isCartActive
            ? 'bg-blue-50/80 text-blue-600 font-semibold'
            : 'text-gray-500 hover:text-gray-900'
        }`}
      >
        <div className="relative">
          <ShoppingCart className="w-5 h-5 mb-0.5" />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] w-4.5 h-4.5 flex items-center justify-center rounded-full font-sans font-bold border-2 border-white animate-pulse">
              {cartCount}
            </span>
          )}
        </div>
        <span className="text-[11px] leading-3 mt-0.5 font-sans">已选</span>
      </button>

      <button
        onClick={() => onChangeView('history')}
        className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-150 active:scale-95 ${
          isHistoryActive
            ? 'bg-blue-50/80 text-blue-600 font-semibold'
            : 'text-gray-500 hover:text-gray-900'
        }`}
      >
        <User className="w-5 h-5 mb-0.5" />
        <span className="text-[11px] leading-3 mt-0.5 font-sans">我的</span>
      </button>
    </nav>
  );
}
