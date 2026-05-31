import React, { useState, useMemo } from 'react';
import { Search, Info, Plus, Check, Undo2, ArrowLeft } from 'lucide-react';
import { BookPackage } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface PackageListProps {
  packages: BookPackage[];
  onBack: () => void;
  onSelectPackage: (pkg: BookPackage) => void;
  onViewDetail: (pkgId: string) => void;
  addedIds: Record<string, number>;
}

export default function PackageList({
  packages,
  onBack,
  onSelectPackage,
  onViewDetail,
  addedIds,
}: PackageListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('全部');

  const categories = useMemo(() => {
    const list = new Set<string>();
    packages.forEach((p) => {
      if (p.category) list.add(p.category);
    });
    return ['全部', ...Array.from(list)];
  }, [packages]);

  const filteredPackages = useMemo(() => {
    return packages.filter((p) => {
      const matchSearch =
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.booksList.some((book) => book.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchCategory = activeCategory === '全部' || p.category === activeCategory;
      return matchSearch && matchCategory;
    });
  }, [packages, searchQuery, activeCategory]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in pb-28">
      {/* Header back row */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={onBack}
          className="p-1.5 hover:bg-gray-100 rounded-full text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="font-sans text-xl font-bold text-gray-900">组合书册</h2>
          <p className="font-sans text-xs text-gray-400">已选主题搭配好的书籍包，助力快速选择</p>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative mb-6">
        <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400 w-4.5 h-4.5" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="搜索书册名称、包含的书名或分类"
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

      {/* Categorized filters */}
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

      {/* Grid List */}
      {filteredPackages.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredPackages.map((pkg) => {
              const count = addedIds[pkg.id] || 0;
              return (
                <motion.div
                  layout
                  key={pkg.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="bg-white rounded-2xl border border-gray-100 overflow-hidden flex flex-col hover:shadow-[0_8px_24px_rgba(0,0,0,0.03)] transition-all duration-200"
                >
                  <div className="flex p-5 gap-4 flex-1">
                    {/* Cover image on left side aligned with details */}
                    <div className="w-24 h-32 flex-shrink-0 rounded-lg overflow-hidden bg-gray-50 border border-gray-100 relative group/cover">
                      <img
                        className="w-full h-full object-cover select-none"
                        src={pkg.coverImage}
                        alt={pkg.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                      {count > 0 && (
                        <div className="absolute inset-0 bg-blue-600/10 backdrop-blur-[1px] flex items-center justify-center">
                          <span className="bg-blue-600 text-white text-[10px] px-2 py-0.5 rounded-full font-bold shadow-sm">
                            已选 {count} 件
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Book description metadata on right */}
                    <div className="flex flex-col flex-1 text-left justify-between">
                      <div>
                        <div className="flex justify-between items-start gap-2 mb-1.5">
                          <h3 className="font-sans text-sm md:text-md font-bold text-gray-900 leading-tight line-clamp-1">
                            {pkg.title}
                          </h3>
                          <span className="inline-block flex-shrink-0 px-2 py-0.5 bg-blue-50 text-blue-600 font-sans text-[10px] font-bold rounded">
                            {pkg.category}
                          </span>
                        </div>
                        <p className="font-sans text-xs text-gray-500 font-medium mb-1">
                          {pkg.description}
                        </p>
                        <p className="font-sans text-[11px] text-gray-400 line-clamp-2 leading-relaxed">
                          包含：{pkg.booksList.map((b) => `《${b}》`).join(', ')}
                        </p>
                      </div>

                      <div className="mt-2.5 flex items-baseline justify-between pt-2 border-t border-gray-50">
                        <span className="font-sans text-sm font-black text-blue-600">
                          ¥{pkg.price.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="border-t border-gray-100 px-5 py-3 flex gap-3 bg-gray-50/50">
                    <button
                      onClick={() => onViewDetail(pkg.id)}
                      className="flex-1 py-2 px-4 border border-gray-200 hover:border-gray-300 hover:bg-gray-100/30 text-gray-600 font-sans text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Info className="w-3.5 h-3.5" />
                      查看详情
                    </button>
                    <button
                      onClick={() => onSelectPackage(pkg)}
                      className={`flex-1 py-2 px-4 rounded-xl font-sans text-xs font-bold transition-all cursor-pointer flex justify-center items-center gap-1.5 ${
                        count > 0
                          ? 'bg-blue-50 hover:bg-blue-100 text-blue-600'
                          : 'bg-blue-600 hover:bg-blue-700 text-white shadow-[0_2px_8px_rgba(29,78,216,0.1)]'
                      }`}
                    >
                      {count > 0 ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          追加选择
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          加入选择
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      ) : (
        <div className="py-16 text-center border border-dashed border-gray-100 bg-white rounded-2xl">
          <p className="text-sm text-gray-400 font-sans">没有找到符合条件的组合包。</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('全部');
            }}
            className="text-xs text-blue-600 hover:underline font-bold mt-2 font-sans"
          >
            重置筛选条件
          </button>
        </div>
      )}
    </div>
  );
}
