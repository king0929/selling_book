import React from 'react';
import { BookOpen, BookMarked, ArrowRight, ShoppingCart, Library } from 'lucide-react';
import { motion } from 'motion/react';

interface OptionSelectionProps {
  onSelectPackages: () => void;
  onSelectSingleBooks: () => void;
  onViewCart: () => void;
  cartCount: number;
}

export default function OptionSelection({
  onSelectPackages,
  onSelectSingleBooks,
  onViewCart,
  cartCount,
}: OptionSelectionProps) {
  return (
    <div className="max-w-3xl mx-auto py-10 px-4 md:py-14 animate-fade-in">
      <div className="text-center mb-10 md:mb-14">
        <h2 className="font-sans text-2xl md:text-3.5xl font-black text-gray-900 tracking-tight leading-snug">
          选择你想要的方案
        </h2>
        <p className="font-sans text-sm md:text-base text-gray-500 mt-2.5 max-w-md mx-auto">
          选择专业搭配的精选套组，或者自由探索单件原书、搭建属于您独一无二的成长书库。
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
        {/* Card Option 1: Booklet Catalog */}
        <motion.button
          onClick={onSelectPackages}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 text-left transition-all duration-200 outline-none hover:shadow-[0_4px_20px_rgba(0,0,0,0.03)] cursor-pointer group flex flex-col justify-between min-h-[220px]"
        >
          <div>
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200">
              <Library className="w-6 h-6" />
            </div>
            <h3 className="font-sans text-lg font-bold text-gray-900 mt-5 mb-2 group-hover:text-blue-600 transition-colors">
              书册组合包
            </h3>
            <p className="font-sans text-sm text-gray-500 leading-relaxed">
              按行业、心理、哲学等主题精心搭配好的书籍组合，适合快速成套选择。
            </p>
          </div>
          <div className="flex items-center text-blue-600 font-sans text-sm font-semibold mt-6 group-hover:translate-x-1.5 transition-transform duration-200">
            查看书册组合 <ArrowRight className="w-4 h-4 ml-1.5" />
          </div>
        </motion.button>

        {/* Card Option 2: Individual Selection */}
        <motion.button
          onClick={onSelectSingleBooks}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 text-left transition-all duration-200 outline-none hover:shadow-[0_4px_20px_rgba(0,0,0,0.03)] cursor-pointer group flex flex-col justify-between min-h-[220px]"
        >
          <div>
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-200">
              <BookMarked className="w-6 h-6" />
            </div>
            <h3 className="font-sans text-lg font-bold text-gray-900 mt-5 mb-2 group-hover:text-blue-600 transition-colors">
              自由选书
            </h3>
            <p className="font-sans text-sm text-gray-500 leading-relaxed">
              自由拆单浏览。从海量名著单本中按需挑选，自由设计您专属的高保真定制清单。
            </p>
          </div>
          <div className="flex items-center text-blue-600 font-sans text-sm font-semibold mt-6 group-hover:translate-x-1.5 transition-transform duration-200">
            开始自由选书 <ArrowRight className="w-4 h-4 ml-1.5" />
          </div>
        </motion.button>
      </div>

      {/* Selected Items Counter Bottom Action */}
      <div className="mt-12 md:mt-16 bg-blue-50/50 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 border border-blue-50">
        <div className="flex items-center gap-3 text-left">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-[0_2px_8px_rgba(33,81,218,0.04)]">
            <ShoppingCart className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-sans text-sm font-bold text-gray-900">
              我的已选清单
            </h4>
            <p className="font-sans text-xs text-gray-500 mt-0.5">
              {cartCount > 0
                ? `您目前已加入 ${cartCount} 个项目到临时选定清单中。`
                : '系统当前未添加任何内容。快去上方加入喜欢的必读书册吧！'}
            </p>
          </div>
        </div>
        <motion.button
          onClick={onViewCart}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full sm:w-auto px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold shadow-[0_4px_12px_rgba(29,78,216,0.15)] hover:bg-blue-700 transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer"
        >
          <ShoppingCart className="w-4 h-4" />
          查看已选清单
          {cartCount > 0 && (
            <span className="bg-white/20 px-1.5 py-0.5 rounded text-xs font-bold leading-none min-w-[20px] text-center">
              {cartCount}
            </span>
          )}
        </motion.button>
      </div>
    </div>
  );
}
