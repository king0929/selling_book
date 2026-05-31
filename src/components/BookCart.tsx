import React from 'react';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, Library, BookOpen } from 'lucide-react';
import { CartItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface BookCartProps {
  cart: CartItem[];
  onUpdateQuantity: (type: 'package' | 'book', id: string, amount: number) => void;
  onRemoveItem: (type: 'package' | 'book', id: string) => void;
  onNavigate: (view: 'entrance' | 'packages' | 'single_books' | 'info_entry') => void;
}

export default function BookCart({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onNavigate,
}: BookCartProps) {
  const packageItems = cart.filter((item) => item.type === 'package');
  const bookItems = cart.filter((item) => item.type === 'book');

  // Algebra Calculations
  const packagesSum = packageItems.reduce((acc, curr) => acc + curr.quantity, 0);
  const booksSum = bookItems.reduce((acc, curr) => acc + curr.quantity, 0);

  // Helper mapping package ID to its actual internal books count for deep statistics
  const getSubBooksCount = (item: CartItem) => {
    if (item.type === 'book') return 1;
    // Map package types
    if (item.id === 'pkg-leadership') return 5;
    if (item.id === 'pkg-history') return 5;
    if (item.id === 'pkg-literature') return 4;
    if (item.id === 'pkg-business') return 6;
    if (item.id === 'pkg-psychology') return 5;
    return 5; // default fallback
  };

  const totalPhysicalBooks = cart.reduce((acc, curr) => {
    return acc + curr.quantity * getSubBooksCount(curr);
  }, 0);

  const totalPrice = cart.reduce((acc, curr) => {
    return acc + curr.quantity * curr.price;
  }, 0);

  const hasItems = cart.length > 0;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in pb-28">
      {/* Title block */}
      <section className="flex flex-col gap-1.5 text-left mb-8">
        <h2 className="font-sans text-2xl font-black text-gray-900 tracking-tight">已选清单</h2>
        <p className="font-sans text-xs md:text-sm text-gray-500">
          在继续填写配送信息之前，请查阅并确认您所挑选的书册组合包和单本书籍。
        </p>
      </section>

      {hasItems ? (
        <div className="flex flex-col gap-6">
          <AnimatePresence mode="popLayout">
            {/* 1. Curated Packages Section */}
            {packageItems.length > 0 && (
              <motion.section
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-gray-100 rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.01)] overflow-hidden flex flex-col"
              >
                <div className="px-5 py-3.5 bg-gray-50/50 border-b border-gray-100 flex justify-between items-center">
                  <div className="flex items-center gap-2 text-gray-800">
                    <Library className="w-4 h-4 text-blue-600" />
                    <h3 className="font-sans text-sm font-bold">已选书册组合包</h3>
                  </div>
                  <span className="bg-blue-50 text-blue-600 font-sans text-[10px] font-bold px-2 py-0.5 rounded">
                    组合包
                  </span>
                </div>

                <div className="flex flex-col p-4 gap-4 divide-y divide-gray-50">
                  {packageItems.map((item) => (
                    <motion.div
                      layout
                      key={item.id}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex flex-row gap-4 pt-4 first:pt-0"
                    >
                      <div className="w-16 h-22 bg-gray-50 rounded-lg flex-shrink-0 flex items-center justify-center overflow-hidden border border-gray-100">
                        {item.coverImage ? (
                          <img
                            src={item.coverImage}
                            alt={item.title}
                            className="w-full h-full object-cover select-none"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <Library className="w-6 h-6 text-gray-400" />
                        )}
                      </div>
                      <div className="flex flex-col flex-grow justify-between text-left">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-sans text-sm font-bold text-gray-900 leading-tight">
                              {item.title}
                            </h4>
                            <p className="font-sans text-xs text-gray-400 mt-1">
                              {item.subtitle}
                            </p>
                          </div>
                          <button
                            onClick={() => onRemoveItem('package', item.id)}
                            className="text-gray-400 hover:text-red-500 rounded-full p-1.5 hover:bg-red-50 transition-colors cursor-pointer"
                            aria-label="删除"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex justify-between items-end mt-2">
                          <span className="font-sans text-md font-black text-blue-600">
                            ¥{item.price.toFixed(2)}
                          </span>

                          {/* Pill Quantity control */}
                          <div className="flex items-center border border-gray-100 rounded-full overflow-hidden bg-white shadow-sm h-8">
                            <button
                              onClick={() => onUpdateQuantity('package', item.id, -1)}
                              className="px-2.5 hover:bg-gray-50 text-gray-500 hover:text-gray-800 transition-colors h-full cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3.5 font-sans text-xs font-bold min-w-[32px] text-center text-gray-800 select-none">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity('package', item.id, 1)}
                              className="px-2.5 hover:bg-gray-50 text-gray-500 hover:text-gray-800 transition-colors h-full cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            )}

            {/* 2. Individual Books Section */}
            {bookItems.length > 0 && (
              <motion.section
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-gray-100 rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.01)] overflow-hidden flex flex-col"
              >
                <div className="px-5 py-3.5 bg-gray-50/50 border-b border-gray-100 flex justify-between items-center">
                  <div className="flex items-center gap-2 text-gray-800">
                    <BookOpen className="w-4 h-4 text-blue-600" />
                    <h3 className="font-sans text-sm font-bold">已选单本书</h3>
                  </div>
                  <span className="bg-blue-50 text-blue-600 font-sans text-[10px] font-bold px-2 py-0.5 rounded">
                    单本书
                  </span>
                </div>

                <div className="flex flex-col p-4 gap-4 divide-y divide-gray-50">
                  {bookItems.map((item) => (
                    <motion.div
                      layout
                      key={item.id}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex flex-row gap-4 pt-4 first:pt-0"
                    >
                      <div className="w-16 h-22 bg-gray-50 rounded-lg flex-shrink-0 flex items-center justify-center overflow-hidden border border-gray-100">
                        {item.coverImage ? (
                          <img
                            src={item.coverImage}
                            alt={item.title}
                            className="w-full h-full object-cover select-none"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <BookOpen className="w-6 h-6 text-gray-400" />
                        )}
                      </div>
                      <div className="flex flex-col flex-grow justify-between text-left">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-sans text-sm font-bold text-gray-900 leading-tight">
                              {item.title}
                            </h4>
                            <p className="font-sans text-xs text-gray-400 mt-1">
                              {item.subtitle}
                            </p>
                          </div>
                          <button
                            onClick={() => onRemoveItem('book', item.id)}
                            className="text-gray-400 hover:text-red-500 rounded-full p-1.5 hover:bg-red-50 transition-colors cursor-pointer"
                            aria-label="删除"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex justify-between items-end mt-2">
                          <span className="font-sans text-md font-black text-blue-600">
                            ¥{item.price.toFixed(2)}
                          </span>

                          {/* Pill Quantity control */}
                          <div className="flex items-center border border-gray-100 rounded-full overflow-hidden bg-white shadow-sm h-8">
                            <button
                              onClick={() => onUpdateQuantity('book', item.id, -1)}
                              className="px-2.5 hover:bg-gray-50 text-gray-500 hover:text-gray-800 transition-colors h-full cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3.5 font-sans text-xs font-bold min-w-[32px] text-center text-gray-800 select-none">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity('book', item.id, 1)}
                              className="px-2.5 hover:bg-gray-50 text-gray-500 hover:text-gray-800 transition-colors h-full cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            )}
          </AnimatePresence>

          {/* 3. Statistics summary */}
          <section className="bg-blue-50/40 border border-blue-50 rounded-2xl p-5 flex flex-col gap-3 text-left">
            <h3 className="font-sans text-sm font-bold text-gray-900 border-b border-gray-100 pb-2.5">
              合计摘要
            </h3>
            <div className="flex justify-between items-center text-xs text-gray-500">
              <span>合计书册组合包：</span>
              <span className="font-bold text-gray-800">{packagesSum} 套</span>
            </div>
            <div className="flex justify-between items-center text-xs text-gray-500">
              <span>合计单本书籍：</span>
              <span className="font-bold text-gray-800">{booksSum} 本</span>
            </div>
            <div className="flex justify-between items-center text-xs text-gray-500 border-b border-gray-100 pb-2">
              <span>合计实际书本总量：</span>
              <span className="font-bold text-gray-800">{totalPhysicalBooks} 本</span>
            </div>
            <div className="pt-2 mt-1 flex justify-between items-center">
              <span className="font-sans text-sm font-bold text-gray-800">估价总计:</span>
              <span className="font-sans text-xl font-black text-blue-600">
                ¥{totalPrice.toFixed(2)}
              </span>
            </div>
          </section>

          {/* Action buttons row */}
          <div className="flex flex-col md:flex-row gap-3.5 mt-2">
            <div className="flex flex-col sm:flex-row gap-3.5 flex-grow">
              <button
                onClick={() => onNavigate('packages')}
                className="flex-1 py-3 px-4 rounded-xl border border-gray-200 bg-white text-blue-600 text-xs font-bold hover:bg-gray-50 transition-colors cursor-pointer"
              >
                继续选择套书包
              </button>
              <button
                onClick={() => onNavigate('single_books')}
                className="flex-1 py-3 px-4 rounded-xl border border-gray-200 bg-white text-blue-600 text-xs font-bold hover:bg-gray-50 transition-colors cursor-pointer"
              >
                继续自由选书
              </button>
            </div>
            <button
              onClick={() => onNavigate('info_entry')}
              className="py-3 px-8 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors shadow-sm cursor-pointer flex justify-center items-center gap-1.5"
            >
              填写配送信息
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Empty shopping cart layout */
        <div className="flex flex-col items-center justify-center py-16 px-4 bg-white border border-gray-100 rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.01)]">
          <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-5 text-blue-600 shadow-sm animate-bounce">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <h3 className="font-sans text-md font-bold text-gray-900 mb-1.5">
            你还没有选择任何书册或单本书
          </h3>
          <p className="font-sans text-xs text-gray-400 max-w-xs leading-relaxed mb-6">
            快去挑选精选的书籍套包或探索前沿经典著作吧，所有宝贝都将在此集结。
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => onNavigate('packages')}
              className="py-2.5 px-6 rounded-xl border border-gray-200 text-blue-600 font-sans text-xs font-bold hover:bg-gray-50 transition-colors cursor-pointer"
            >
              去选择套书包
            </button>
            <button
              onClick={() => onNavigate('single_books')}
              className="py-2.5 px-6 rounded-xl bg-blue-600 text-white font-sans text-xs font-bold hover:bg-blue-700 transition-colors shadow-sm cursor-pointer"
            >
              去自由选书
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
