import React from 'react';
import { CheckCircle2, Home, Landmark, BookCopy, Calendar, UserCheck, ChevronRight } from 'lucide-react';
import { OrderRecord } from '../types';
import { motion } from 'motion/react';

interface SuccessViewProps {
  order: OrderRecord;
  onNavigateHome: () => void;
  onNavigateHistory: () => void;
}

export default function SuccessView({ order, onNavigateHome, onNavigateHistory }: SuccessViewProps) {
  // Safe extraction fallbacks
  const { name, phone, school, location } = order.customerInfo || {
    name: '未知用户',
    phone: '无',
    school: '未提供',
    location: '无',
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 md:py-14 animate-fade-in success-bg-pattern pb-28">
      {/* 1. Success Hero Section */}
      <div className="flex flex-col items-center justify-center text-center mb-10 mt-4 md:mt-8">
        <div className="w-20 h-20 bg-blue-50/80 text-blue-600 rounded-full flex items-center justify-center mb-5 relative">
          <CheckCircle2 className="w-12 h-12 text-blue-600 stroke-[2.2]" />
          <div className="absolute inset-x-0 inset-y-0 border-4 border-blue-600 rounded-full animate-ping opacity-15"></div>
        </div>
        <h2 className="font-sans text-2xl font-black text-gray-900 tracking-tight">提交成功</h2>
        <p className="font-sans text-xs md:text-sm text-gray-500 mt-2 max-w-sm leading-relaxed">
          谢谢！您的图书选择方案信息已成功上传，我们将尽快核实并指派专门客服与您联系确认。
        </p>
      </div>

      {/* 2. Bento Grid Details Container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full mb-8">
        {/* Selection Summary Column */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6 flex flex-col text-left">
          <div className="flex items-center gap-2 text-blue-600 mb-4 border-b border-gray-50 pb-2.5">
            <BookCopy className="w-4 h-4" />
            <h3 className="font-sans text-xs font-bold uppercase tracking-wide">
              选择摘要
            </h3>
          </div>
          <ul className="flex flex-col gap-3 font-sans text-xs text-gray-600">
            <li className="flex justify-between items-center py-1 border-b border-gray-50">
              <span className="text-gray-400">已选书册组合包</span>
              <span className="font-bold text-gray-800">{order.packagesCount} 套</span>
            </li>
            <li className="flex justify-between items-center py-1 border-b border-gray-50">
              <span className="text-gray-400">已选单本书籍</span>
              <span className="font-bold text-gray-800">{order.booksCount} 本</span>
            </li>
            <li className="flex justify-between items-center py-1 border-b border-gray-50">
              <span className="text-gray-400">合计实际本数</span>
              <span className="font-bold text-blue-600">{order.actualCount} 本</span>
            </li>
            <li className="flex justify-between items-center py-1.5 pt-3 mt-1 font-sans text-sm font-bold text-gray-800">
              <span>估计总价值</span>
              <span className="text-blue-600 font-extrabold text-md">¥{order.totalPrice.toFixed(2)}</span>
            </li>
          </ul>
        </div>

        {/* Submitted Info Column */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6 flex flex-col text-left">
          <div className="flex items-center gap-2 text-blue-600 mb-4 border-b border-gray-50 pb-2.5">
            <UserCheck className="w-4 h-4" />
            <h3 className="font-sans text-xs font-bold uppercase tracking-wide">
              填写信息
            </h3>
          </div>
          <ul className="flex flex-col gap-3 font-sans text-xs text-gray-600 leading-relaxed">
            <li className="flex flex-col pb-1 border-b border-gray-50">
              <span className="text-gray-400 text-[10px] uppercase">联系人姓名</span>
              <span className="font-bold text-gray-800 mt-0.5">{name}</span>
            </li>
            <li className="flex flex-col pb-1 border-b border-gray-50">
              <span className="text-gray-400 text-[10px] uppercase">联系人手机号</span>
              <span className="font-bold text-gray-800 mt-0.5">{phone}</span>
            </li>
            <li className="flex flex-col">
              <span className="text-gray-400 text-[10px] uppercase">学校/配送位置</span>
              <span className="font-bold text-gray-800 mt-0.5 max-w-[200px] truncate" title={`${school} / ${location}`}>
                {school || '未填写'} / {location}
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* 3. Action Buttons Row */}
      <div className="flex flex-col sm:flex-row gap-3.5 w-full">
        <button
          onClick={onNavigateHome}
          className="flex-1 h-12 bg-blue-50/60 hover:bg-blue-100/60 text-blue-600 font-sans text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Home className="w-4 h-4" />
          返回首页
        </button>
        <button
          onClick={onNavigateHistory}
          className="flex-1 h-12 bg-blue-600 hover:bg-blue-700 text-white font-sans text-xs font-bold rounded-xl transition-all shadow-[0_4px_16px_rgba(29,78,216,0.15)] flex items-center justify-center gap-1.5 cursor-pointer"
        >
          查看记录
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
