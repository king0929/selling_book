import React, { useState } from 'react';
import { CreditCard, User, Phone, School, MapPin, FileEdit, Truck, Loader2, ArrowLeft } from 'lucide-react';
import { CartItem } from '../types';
import { motion } from 'motion/react';

interface InfoEntryProps {
  cart: CartItem[];
  onSubmit: (info: { name: string; phone: string; school: string; location: string; remarks: string }) => void | Promise<void>;
  onBack: () => void;
}

export default function InfoEntry({ cart, onSubmit, onBack }: InfoEntryProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [school, setSchool] = useState('');
  const [location, setLocation] = useState('校门口');
  const [remarks, setRemarks] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Totals calculations for the summary row
  const packageItems = cart.filter((item) => item.type === 'package');
  const bookItems = cart.filter((item) => item.type === 'book');
  const packagesSum = packageItems.reduce((acc, curr) => acc + curr.quantity, 0);
  const booksSum = bookItems.reduce((acc, curr) => acc + curr.quantity, 0);

  const getSubBooksCount = (item: CartItem) => {
    if (item.type === 'book') return 1;
    if (item.id === 'pkg-leadership') return 5;
    if (item.id === 'pkg-history') return 5;
    if (item.id === 'pkg-literature') return 4;
    if (item.id === 'pkg-business') return 6;
    if (item.id === 'pkg-psychology') return 5;
    return 5;
  };

  const totalPhysicalBooks = cart.reduce((acc, curr) => {
    return acc + curr.quantity * getSubBooksCount(curr);
  }, 0);

  const totalPrice = cart.reduce((acc, curr) => {
    return acc + curr.quantity * curr.price;
  }, 0);

  // Basic Form Validation
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) {
      newErrors.name = '请输入您的全名。';
    }
    if (!phone.trim()) {
      newErrors.phone = '请输入手机号码。';
    } else if (!/^1[3-9]\d{9}$/.test(phone)) {
      newErrors.phone = '请输入有效的 11 位手机号码。';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await onSubmit({ name, phone, school, location, remarks });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 animate-fade-in pb-28">
      {/* Header Back Button */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={onBack}
          className="p-1.5 hover:bg-gray-100 rounded-full text-gray-500 hover:text-gray-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="font-sans text-xl font-bold text-gray-900">填写信息</h2>
          <p className="font-sans text-xs text-gray-400">请补充配送地点与联系人信息</p>
        </div>
      </div>

      {/* 1. Order Summary Bento Row */}
      <section className="bg-white border border-gray-100 rounded-2xl p-5 flex flex-col gap-4 shadow-[0_2px_8px_rgba(0,0,0,0.01)] mb-6 text-left">
        <div className="flex items-center gap-2 border-b border-gray-50 pb-3">
          <CreditCard className="w-4 h-4 text-blue-600" />
          <h3 className="font-sans text-xs font-bold text-gray-900 uppercase tracking-wide">
            订单摘要
          </h3>
        </div>
        <div className="grid grid-cols-2 xs:grid-cols-4 gap-3.5">
          <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100 hover:border-gray-200 transition-colors">
            <div className="text-[10px] text-gray-400 font-sans uppercase">总套数</div>
            <div className="text-md font-bold text-gray-800 mt-1">{packagesSum} 套</div>
          </div>
          <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100 hover:border-gray-200 transition-colors">
            <div className="text-[10px] text-gray-400 font-sans uppercase">单本数量</div>
            <div className="text-md font-bold text-gray-800 mt-1">{booksSum} 本</div>
          </div>
          <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100 hover:border-gray-200 transition-colors">
            <div className="text-[10px] text-gray-400 font-sans uppercase">实际册数</div>
            <div className="text-md font-bold text-gray-800 mt-1">{totalPhysicalBooks} 本</div>
          </div>
          <div className="bg-blue-50/50 p-3.5 rounded-xl border border-blue-50/80">
            <div className="text-[10px] text-blue-600 font-sans uppercase font-semibold">估算总价</div>
            <div className="text-md font-black text-blue-600 mt-1">¥ {totalPrice.toFixed(2)}</div>
          </div>
        </div>
      </section>

      {/* 2. Information Entry Form */}
      <section className="bg-white border border-gray-100 rounded-2xl p-6 shadow-[0_2px_8px_rgba(0,0,0,0.01)] text-left">
        <div className="flex items-center gap-2 mb-6 border-b border-gray-50 pb-3">
          <FileEdit className="w-4.5 h-4.5 text-blue-600" />
          <h3 className="font-sans text-sm font-bold text-gray-900">请填写联系与配送信息</h3>
        </div>

        <form onSubmit={handleFormSubmit} className="flex flex-col gap-5">
          {/* Field: Name */}
          <div className="flex flex-col gap-1.5">
            <label className="font-sans text-xs font-semibold text-gray-700 flex items-center gap-1" htmlFor="clientName">
              姓名 <span aria-hidden="true" className="text-red-500 font-black">*</span>
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                id="clientName"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="请输入您的全名"
                className={`w-full pl-10 pr-4 py-3 bg-gray-50/50 border ${
                  errors.name ? 'border-red-500 focus:ring-red-500/10' : 'border-gray-200 focus:border-blue-500 focus:ring-blue-500/10'
                } rounded-xl focus:outline-none focus:ring-1 font-sans text-sm text-gray-900 placeholder:text-gray-400 transition-all`}
                required
              />
            </div>
            {errors.name && (
              <p className="font-sans text-[11px] text-red-500 mt-0.5 font-medium">{errors.name}</p>
            )}
          </div>

          {/* Field: Phone */}
          <div className="flex flex-col gap-1.5">
            <label className="font-sans text-xs font-semibold text-gray-700 flex items-center gap-1" htmlFor="clientPhone">
              手机号 <span aria-hidden="true" className="text-red-500 font-black">*</span>
            </label>
            <div className="relative">
              <Phone className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                id="clientPhone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="请输入您的11位手机号码"
                className={`w-full pl-10 pr-4 py-3 bg-gray-50/50 border ${
                  errors.phone ? 'border-red-500 focus:ring-red-500/10' : 'border-gray-200 focus:border-blue-500 focus:ring-blue-500/10'
                } rounded-xl focus:outline-none focus:ring-1 font-sans text-sm text-gray-900 placeholder:text-gray-400 transition-all`}
                required
              />
            </div>
            {errors.phone && (
              <p className="font-sans text-[11px] text-red-500 mt-0.5 font-medium">{errors.phone}</p>
            )}
          </div>

          {/* Field: School / Class / Major */}
          <div className="flex flex-col gap-1.5">
            <label className="font-sans text-xs font-semibold text-gray-700" htmlFor="clientSchool">
              学校 / 班级 / 专业
            </label>
            <div className="relative">
              <School className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                id="clientSchool"
                type="text"
                value={school}
                onChange={(e) => setSchool(e.target.value)}
                placeholder="例如：清华大学 / 计科21班"
                className="w-full pl-10 pr-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/10 font-sans text-sm text-gray-900 placeholder:text-gray-400 transition-all"
              />
            </div>
          </div>

          {/* Field: Delivery Location */}
          <div className="flex flex-col gap-1.5">
            <label className="font-sans text-xs font-semibold text-gray-700 flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-blue-600" />
              配送地点
            </label>
            <div className="flex flex-col sm:flex-row gap-3 mt-1.5 w-full">
              <button
                type="button"
                onClick={() => setLocation('校门口')}
                className={`flex-1 py-3 px-4 rounded-xl border-2 transition-all text-xs font-bold font-sans cursor-pointer flex items-center justify-center gap-2 ${
                  location === '校门口'
                    ? 'border-blue-600 bg-blue-50/60 text-blue-600'
                    : 'border-gray-200 hover:bg-gray-50 text-gray-600'
                }`}
              >
                <MapPin className="w-4 h-4" />
                校门口
              </button>
              <button
                type="button"
                onClick={() => setLocation('电话指定配送地点')}
                className={`flex-1 py-3 px-4 rounded-xl border-2 transition-all text-xs font-bold font-sans cursor-pointer flex items-center justify-center gap-2 ${
                  location === '电话指定配送地点'
                    ? 'border-blue-600 bg-blue-50/60 text-blue-600'
                    : 'border-gray-200 hover:bg-gray-50 text-gray-600'
                }`}
              >
                <Phone className="w-4 h-4" />
                电话指定配送地点
              </button>
            </div>
          </div>

          {/* Field: Remarks */}
          <div className="flex flex-col gap-1.5">
            <label className="font-sans text-xs font-semibold text-gray-700" htmlFor="clientRemarks">
              备注
            </label>
            <textarea
              id="clientRemarks"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="关于特殊配送需求，时间要求或书本精美纸箱包装的任何说明..."
              rows={3}
              className="w-full px-3.5 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/10 font-sans text-sm text-gray-900 placeholder:text-gray-400 transition-all resize-none"
            />
          </div>

          {/* Confirm submit button */}
          <div className="mt-4 pt-4 border-t border-gray-50">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full h-12 bg-blue-600 text-white rounded-xl text-xs font-bold transition-all shadow-[0_4px_16px_rgba(29,78,216,0.15)] flex justify-center items-center gap-2 ${
                isSubmitting ? 'bg-blue-500/80 cursor-wait opacity-90' : 'hover:bg-blue-700 active:scale-99 cursor-pointer'
              }`}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  正在校对订单信息，请稍候...
                </>
              ) : (
                '确认提交'
              )}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
