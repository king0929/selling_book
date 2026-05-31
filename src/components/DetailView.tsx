import React from 'react';
import { ArrowLeft, BookOpen, Check, Plus, ShoppingBag, FolderHeart, Info, HelpCircle } from 'lucide-react';
import { BookPackage, Book } from '../types';
import { motion } from 'motion/react';

interface DetailViewProps {
  type: 'package' | 'book';
  id: string;
  packages: BookPackage[];
  books: Book[];
  onBack: () => void;
  onSelectPackage: (pkg: BookPackage) => void;
  onSelectBook: (book: Book) => void;
  addedIds: Record<string, number>;
}

export default function DetailView({
  type,
  id,
  packages,
  books,
  onBack,
  onSelectPackage,
  onSelectBook,
  addedIds,
}: DetailViewProps) {
  const isPkg = type === 'package';
  const pkgData = isPkg ? packages.find((p) => p.id === id) : null;
  const bookData = !isPkg ? books.find((b) => b.id === id) : null;

  const count = id ? addedIds[id] || 0 : 0;

  if (isPkg && !pkgData) {
    return <div className="text-center py-20 text-gray-400">未找到相关套书组合数据。</div>;
  }
  if (!isPkg && !bookData) {
    return <div className="text-center py-20 text-gray-400">未找到相关书籍数据。</div>;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 animate-fade-in pb-32">
      {/* 1. Top bar look */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={onBack}
          className="p-1.5 hover:bg-gray-100 rounded-full text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5 animate-pulse" />
        </button>
        <span className="font-sans text-xs text-gray-400 font-bold uppercase tracking-wider">
          {isPkg ? '精选组合包详情' : '独立散本详情'}
        </span>
      </div>

      {isPkg && pkgData ? (
        /* ==================== SCREEN A: BOOKLET PACKAGE DETAIL ==================== */
        <div>
          {/* Main Hero Card Block */}
          <div className="flex flex-col md:flex-row gap-6 bg-white border border-gray-100 rounded-2xl p-5 md:p-6 mb-8 shadow-xs">
            <div className="w-full md:w-1/3 flex-shrink-0">
              <div className="aspect-[3/4] rounded-xl overflow-hidden border border-gray-100 relative shadow-sm">
                <img
                  src={pkgData.coverImage}
                  alt={pkgData.title}
                  className="w-full h-full object-cover select-none"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 left-3 bg-blue-600/90 text-white text-[9px] font-black tracking-widest uppercase px-2 py-0.5 rounded-full shadow-sm">
                  精选套组
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between w-full text-left">
              <div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-600 font-sans text-xs font-bold mb-3">
                  {pkgData.category}
                </span>
                <h2 className="font-sans text-xl md:text-2xl font-black text-gray-900 leading-tight mb-2.5">
                  {pkgData.title}
                </h2>
                <p className="font-sans text-lg font-black text-blue-600 mb-4">
                  ¥{pkgData.price.toFixed(2)}
                </p>

                <div className="flex items-center gap-1.5 mb-5 text-gray-500 font-sans text-xs font-medium">
                  <BookOpen className="w-4 h-4 text-blue-500" />
                  <span>内含 {pkgData.booksCount} 本独立名著</span>
                </div>

                <div className="mb-5">
                  <h3 className="font-sans text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                    <Info className="w-3.5 h-3.5 text-blue-500" />
                    套册介绍
                  </h3>
                  <p className="font-sans text-xs text-gray-600 leading-relaxed">
                    {pkgData.longDescription || pkgData.description}
                  </p>
                </div>

                {pkgData.targetAudience && (
                  <div>
                    <h3 className="font-sans text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                      <HelpCircle className="w-3.5 h-3.5 text-blue-550" />
                      适合人群
                    </h3>
                    <p className="font-sans text-xs text-gray-600 leading-relaxed font-medium">
                      {pkgData.targetAudience}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Section: Complete Book List breakdown */}
          <section className="text-left mt-8">
            <h3 className="font-sans text-md font-bold text-gray-900 mb-5 flex items-center gap-2">
              <FolderHeart className="w-5 h-5 text-blue-600" />
              完整方案书单
            </h3>
            <div className="flex flex-col gap-3.5">
              {pkgData.detailedBooks ? (
                pkgData.detailedBooks.map((sub, idx) => (
                  <div
                    key={idx}
                    className="flex gap-4 p-4.5 bg-white border border-gray-100 rounded-xl hover:shadow-[0_2px_8px_rgba(0,0,0,0.01)] transition-all duration-200"
                  >
                    <div className="flex-shrink-0 w-7 h-7 bg-blue-50 text-blue-600 font-sans text-xs font-black rounded-full flex items-center justify-center">
                      {idx + 1}
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-sans text-sm font-bold text-gray-900 leading-tight">
                          {sub.title}
                        </h4>
                        <span className="px-2 py-0.5 border border-gray-100 rounded bg-gray-50 text-gray-400 font-sans text-[10px] font-bold">
                          {sub.category}
                        </span>
                      </div>
                      <p className="font-sans text-xs text-gray-500 font-medium mb-1.5">
                        {sub.author}
                      </p>
                      <p className="font-sans text-xs text-gray-400 leading-relaxed">
                        {sub.description}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                pkgData.booksList.map((bookName, idx) => (
                  <div key={idx} className="p-3.5 bg-gray-50 border border-gray-100 rounded-xl text-left font-sans text-xs font-bold text-gray-800">
                    <span className="text-blue-600 mr-2">{idx + 1}.</span> {bookName}
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Fixed bottom action overlay */}
          <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-100 py-3.5 px-4 shadow-[0_-4px_16px_rgba(0,0,0,0.02)]">
            <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
              <button
                onClick={onBack}
                className="h-11 px-4 border border-gray-200 hover:border-gray-300 rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center text-gray-700 cursor-pointer"
                title="返回"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex gap-3 flex-grow justify-end">
                <button
                  onClick={() => onSelectPackage(pkgData)}
                  className={`h-11 px-6 rounded-xl border border-blue-100 text-xs font-bold font-sans flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    count > 0 ? 'bg-blue-50 text-blue-600 hover:bg-blue-100' : 'bg-transparent text-blue-600 hover:bg-blue-50/50'
                  }`}
                >
                  {count > 0 ? (
                    <>
                      <Check className="w-4 h-4" /> 追加选择 (已选 {count})
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" /> 加入推荐选择
                    </>
                  )}
                </button>
                <button
                  onClick={() => {
                    if (count === 0) onSelectPackage(pkgData);
                    onBack();
                  }}
                  className="h-11 px-8 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold font-sans shadow-md hover:shadow-lg transition-all flex items-center justify-center cursor-pointer flex-grow md:flex-grow-0"
                >
                  确认返回
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ==================== SCREEN B: SINGLE BOOK DETAIL ==================== */
        bookData && (
          <div>
            <div className="flex flex-col md:flex-row gap-6 mt-4">
              <div className="w-full md:w-1/3 flex-shrink-0">
                <div className="aspect-[3/4] rounded-xl overflow-hidden border border-gray-100 shadow-sm bg-white relative">
                  <img
                    src={bookData.coverImage}
                    alt={bookData.title}
                    className="w-full h-full object-cover select-none"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="flex-1 flex flex-col justify-start text-left">
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="inline-flex items-center px-2.5 py-0.5 bg-blue-50 text-blue-600 rounded-full font-sans text-xs font-bold">
                    {bookData.category}
                  </span>
                  {bookData.tags?.slice(0, 2).map((tg, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center px-2.5 py-0.5 bg-blue-50/30 text-gray-500 rounded-full font-sans text-xs font-bold"
                    >
                      {tg}
                    </span>
                  ))}
                </div>
                <h1 className="font-sans text-xl md:text-2.5xl font-black text-gray-900 leading-tight mb-2">
                  {bookData.title}
                </h1>
                <p className="font-sans text-xs font-semibold text-gray-400 mb-6">
                  作者：{bookData.author}
                </p>

                <div className="flex items-baseline gap-2 pt-4 mt-auto border-t border-gray-150">
                  <span className="font-sans text-lg font-black text-blue-600">
                    ¥{bookData.price.toFixed(2)}
                  </span>
                  {bookData.originalPrice && (
                    <span className="font-sans text-xs text-gray-400 line-through">
                      ¥{bookData.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Synopsis block */}
            <section className="text-left mt-8">
              <h2 className="font-sans text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">
                内容简介
              </h2>
              <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.01)] text-xs text-gray-600 leading-relaxed font-sans whitespace-pre-line">
                {bookData.detail || bookData.description}
              </div>
            </section>

            {/* Spec sheets */}
            <section className="text-left mt-8">
              <h2 className="font-sans text-sm font-bold text-gray-900 mb-3 uppercase tracking-wider">
                书籍规格与受众
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.01)]">
                  <h3 className="font-sans text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5">
                    目标读者
                  </h3>
                  <p className="font-sans text-xs text-gray-600 leading-relaxed font-semibold">
                    {bookData.id === 'book-habits' && '寻求自控增产、个人效能跃迁的广大求知青年与高压职场精英人员。'}
                    {bookData.id === 'book-practice' && '希望系统打通技能瓶颈、实现从新手到大师颠覆蜕变的求学者。'}
                    {bookData.id === 'book-principles' && '渴望构建客观自洽的决策工具箱、并极度透明打造高效团队的管理层。'}
                    {bookData.id === 'book-thinking' && '需要规避非理性谬误直觉偏见、重组大脑科学商业认知的投资者群体。'}
                    {bookData.id === 'book-strategy' && '寻求结构框架的C级高管、中大型组织战略规划师、和管理咨询顾问。'}
                  </p>
                </div>
                <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.01)]">
                  <h3 className="font-sans text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5">
                    格式与规格
                  </h3>
                  <p className="font-sans text-xs text-gray-500 leading-relaxed font-semibold">
                    {bookData.specs}
                  </p>
                </div>
              </div>
            </section>

            {/* Tags blocks */}
            {bookData.tags && (
              <section className="text-left mt-8 mb-4">
                <h2 className="font-sans text-sm font-bold text-gray-900 mb-3">
                  相关标签
                </h2>
                <div className="flex flex-wrap gap-2">
                  {bookData.tags.map((tg, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-1.5 border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-colors font-sans text-xs font-bold text-gray-600 rounded-full cursor-pointer"
                    >
                      {tg}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Bottom bar overlay */}
            <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-100 py-3.5 px-4 shadow-[0_-4px_16px_rgba(0,0,0,0.02)]">
              <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
                <button
                  onClick={onBack}
                  className="h-11 px-4 border border-gray-200 hover:border-gray-300 rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center text-gray-700 cursor-pointer"
                  title="返回"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div className="flex gap-3 flex-grow justify-end">
                  <button
                    onClick={() => onSelectBook(bookData)}
                    className={`h-11 px-6 rounded-xl border border-blue-100 text-xs font-bold font-sans flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      count > 0 ? 'bg-blue-50 text-blue-600 hover:bg-blue-100' : 'bg-transparent text-blue-600 hover:bg-blue-50/50'
                    }`}
                  >
                    {count > 0 ? (
                      <>
                        <Check className="w-4 h-4" /> 追加选择 (已选 {count})
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" /> 加入自选计划
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => {
                      if (count === 0) onSelectBook(bookData);
                      onBack();
                    }}
                    className="h-11 px-8 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold font-sans shadow-md hover:shadow-lg transition-all flex items-center justify-center cursor-pointer flex-grow md:flex-grow-0"
                  >
                    确认返回
                  </button>
                </div>
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
}
