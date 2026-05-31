import React, { useState, useMemo } from 'react';
import { Search, Info, ShoppingCart, Plus, Check, ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Book } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface SingleBookListProps {
  books: Book[];
  onBack: () => void;
  onSelectBook: (book: Book) => void;
  onViewDetail: (bookId: string) => void;
  addedIds: Record<string, number>;
}

export default function SingleBookList({
  books,
  onBack,
  onSelectBook,
  onViewDetail,
  addedIds,
}: SingleBookListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('全部推荐');

  const categories = useMemo(() => {
    const list = new Set<string>();
    books.forEach((b) => {
      if (b.category) list.add(b.category);
    });
    return ['全部推荐', ...Array.from(list)];
  }, [books]);

  const filteredBooks = useMemo(() => {
    return books.filter((b) => {
      const matchSearch =
        b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchCategory =
        activeCategory === '全部推荐' || b.category === activeCategory;
      return matchSearch && matchCategory;
    });
  }, [books, searchQuery, activeCategory]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-fade-in pb-28">
      {/* Header back row */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={onBack}
          className="p-1.5 hover:bg-gray-100 rounded-full text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="font-sans text-xl font-bold text-gray-900">自由选书</h2>
          <p className="font-sans text-xs text-gray-400">零存整取，挑选每册独立的先锋经典散本</p>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative mb-6">
        <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400 w-4.5 h-4.5" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="搜索书名、作者或分类..."
          className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/10 font-sans text-sm text-gray-900 placeholder:text-gray-400 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.01)]"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600 font-sans"
          >
            清除
          </button>
        )}
      </div>

      {/* Categories Horizontal */}
      <div className="flex overflow-x-auto hide-scrollbar gap-2 mb-8 pb-1 scroll-smooth">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all duration-150 ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-blue-50/50 hover:bg-blue-100/50 text-gray-600'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Books Bento Grid */}
      {filteredBooks.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredBooks.map((b) => {
              const count = addedIds[b.id] || 0;
              return (
                <motion.article
                  layout
                  key={b.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white border border-gray-100 rounded-2xl overflow-hidden flex flex-col hover:shadow-[0_8px_24px_rgba(0,0,0,0.03)] transition-all duration-300"
                >
                  {/* Card Banner Image Cover */}
                  <div className="relative h-44 bg-gray-50 overflow-hidden border-b border-gray-50 group">
                    <img
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 select-none"
                      src={b.coverImage}
                      alt={b.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-gray-600 px-2 py-0.5 rounded text-[10px] font-bold border border-gray-200/50 shadow-sm">
                      单本书
                    </span>
                    {count > 0 && (
                      <span className="absolute top-3 right-3 bg-blue-600 text-white px-2 py-0.5 rounded text-[10px] font-black shadow-sm flex items-center gap-1">
                        <Check className="w-3 h-3" /> 已选 {count} 本
                      </span>
                    )}
                  </div>

                  {/* Body Info block */}
                  <div className="p-4 flex flex-col flex-grow text-left justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2 mb-1.5">
                        <h3 className="font-sans text-sm font-bold text-gray-900 leading-snug line-clamp-1 group-hover:text-blue-600 transition-colors">
                          {b.title}
                        </h3>
                        <span className="font-sans text-sm font-black text-blue-600">
                          ¥{b.price.toFixed(2)}
                        </span>
                      </div>
                      <p className="font-sans text-xs text-gray-500 font-medium mb-2.5">
                        {b.author} · {b.category}
                      </p>
                      <p className="font-sans text-[11px] text-gray-400 line-clamp-2 leading-relaxed min-h-[32px]">
                        {b.description}
                      </p>
                    </div>

                    {/* Actions block footer */}
                    <div className="flex gap-2.5 mt-4 pt-3 border-t border-gray-50">
                      <button
                        onClick={() => onViewDetail(b.id)}
                        className="flex-1 py-1.5 border border-gray-200 hover:border-gray-300 hover:bg-gray-100/30 text-gray-600 font-sans text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1"
                      >
                        <Info className="w-3 h-3" />
                        详情
                      </button>
                      <button
                        onClick={() => onSelectBook(b)}
                        className={`flex-1 py-1.5 rounded-lg font-sans text-xs font-bold transition-all cursor-pointer flex justify-center items-center gap-1 ${
                          count > 0
                            ? 'bg-blue-50 hover:bg-blue-100 text-blue-600'
                            : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
                        }`}
                      >
                        {count > 0 ? (
                          <>
                            <Check className="w-3 h-3" /> 追加
                          </>
                        ) : (
                          <>
                            <Plus className="w-3 h-3" /> 加入
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      ) : (
        <div className="py-16 text-center border border-dashed border-gray-100 bg-white rounded-2xl">
          <p className="text-sm text-gray-400 font-sans">没有找到符合条件的书籍。</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('全部推荐');
            }}
            className="text-xs text-blue-600 hover:underline font-bold mt-2 font-sans"
          >
            重置筛选
          </button>
        </div>
      )}
    </div>
  );
}
