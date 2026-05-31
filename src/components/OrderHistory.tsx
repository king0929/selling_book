import React, { useState } from 'react';
import { Filter, Calendar, BookOpen, Clock, Activity, FileSpreadsheet, X } from 'lucide-react';
import { OrderRecord } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface OrderHistoryProps {
  history: OrderRecord[];
  onNavigateHome: () => void;
}

export default function OrderHistory({ history, onNavigateHome }: OrderHistoryProps) {
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord | null>(null);

  // Status Badge styling helper
  const getStatusBadgeClass = (status: OrderRecord['status']) => {
    switch (status) {
      case '已完成':
        return 'bg-gray-100 text-gray-600 border border-gray-200/50';
      case '已提交':
        return 'bg-blue-50 text-blue-600 border border-blue-100';
      case '待确认':
        default:
        return 'bg-amber-50 text-amber-700 border border-amber-100';
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in pb-28">
      {/* 1. Header block */}
      <div className="mb-8 flex items-center justify-between text-left">
        <div>
          <h2 className="font-sans text-xl font-bold text-gray-900 tracking-tight">选择记录</h2>
          <p className="font-sans text-xs text-gray-400 mt-1">查看与回溯您过去选定的个性化图书方案</p>
        </div>
        <div className="p-2 text-gray-400 hover:text-gray-800 rounded-full hover:bg-gray-50 flex items-center justify-center cursor-pointer">
          <Filter className="w-5 h-5 text-gray-500" />
        </div>
      </div>

      {/* 2. Historic List Items */}
      {history.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {history.map((record) => (
            <article
              key={record.id}
              onClick={() => setSelectedOrder(record)}
              className="bg-white/80 backdrop-blur-md rounded-2xl p-5 border border-gray-100 cursor-pointer hover:bg-white hover:shadow-[0_6px_24px_rgba(0,0,0,0.02)] transition-all duration-200 group flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <span className="font-sans text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                      {record.id}
                    </span>
                    <h3 className="font-sans text-sm font-bold text-gray-800 mt-0.5">
                      {record.date} · {record.time}
                    </h3>
                  </div>
                  <span className={`font-sans text-[10px] font-bold px-2 py-0.5 rounded-full ${getStatusBadgeClass(record.status)}`}>
                    {record.status}
                  </span>
                </div>

                <div className="flex gap-4 items-center bg-gray-50/50 rounded-xl p-3 border border-gray-100/50">
                  <div className="flex-1 text-left">
                    <p className="font-sans text-[10px] font-bold text-gray-400 uppercase">摘要</p>
                    <p className="font-sans text-sm font-bold text-gray-800 mt-0.5">
                      {record.packagesCount + record.booksCount} 项 (共 {record.actualCount} 本)
                    </p>
                  </div>
                  <div className="w-px h-6 bg-gray-200" />
                  <div className="flex-1 text-left">
                    <p className="font-sans text-[10px] font-bold text-gray-400 uppercase">总计估算</p>
                    <p className="font-sans text-sm font-black text-blue-600 mt-0.5">
                      ¥{record.totalPrice.toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex justify-end items-center text-blue-600 font-sans text-xs font-bold group-hover:translate-x-1.5 transition-transform duration-200">
                <span>查看包含书籍</span>
                <span className="ml-1 text-md">→</span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        /* Empty historic collections fallback */
        <div className="flex flex-col items-center justify-center py-20 px-4 bg-white border border-gray-100 rounded-2xl">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-5 text-gray-400">
            <Clock className="w-9 h-9" />
          </div>
          <h3 className="font-sans text-md font-bold text-gray-900 mb-1.5">未找到任何选择历史记录</h3>
          <p className="font-sans text-xs text-gray-400 max-w-xs leading-relaxed mb-6">
            您在本机设备中尚未提交过任何图书选择单。快回首页制定一套完美书单吧！
          </p>
          <button
            onClick={onNavigateHome}
            className="py-2.5 px-6 rounded-xl bg-blue-600 text-white font-sans text-xs font-bold hover:bg-blue-700 transition-colors shadow-sm cursor-pointer"
          >
            去定制书单
          </button>
        </div>
      )}

      {/* 3. Detail modal Overlay of the selected history record */}
      <AnimatePresence>
        {selectedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrder(null)}
              className="absolute inset-0 bg-gray-900/40 backdrop-blur-xs"
            />

            {/* Modal Dialog container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative bg-white rounded-2xl w-full max-w-xl max-h-[85vh] overflow-y-auto shadow-2xl border border-gray-100 flex flex-col p-6 z-10"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-gray-50 pb-4 mb-4 text-left">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-sans text-xs font-bold text-gray-400 tracking-widest">
                      {selectedOrder.id}
                    </span>
                    <span className={`font-sans text-[10px] font-semibold px-2 py-0.5 rounded-full ${getStatusBadgeClass(selectedOrder.status)}`}>
                      {selectedOrder.status}
                    </span>
                  </div>
                  <h3 className="font-sans text-md font-extrabold text-gray-900 mt-0.5">
                    提交时间：{selectedOrder.date} {selectedOrder.time}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="p-1.5 hover:bg-gray-50 text-gray-400 hover:text-gray-800 rounded-full transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Book selections list in the order detail */}
              <div className="text-left flex-1 min-h-[140px] mb-5 overflow-y-auto pr-1">
                <span className="font-sans text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2.5">
                  已选项目
                </span>
                <div className="flex flex-col gap-3">
                  {selectedOrder.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100"
                    >
                      <div className="flex items-center gap-3">
                        <div className="bg-white px-2 py-1 border border-gray-100 text-[10px] font-bold text-blue-600 rounded">
                          {item.type === 'package' ? '组合' : '单本'}
                        </div>
                        <div>
                          <p className="font-sans text-sm font-bold text-gray-900 leading-snug">
                            {item.title}
                          </p>
                          <p className="font-sans text-xs text-gray-400 mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-sans text-sm font-bold text-gray-800">
                          ¥{item.price.toFixed(2)}
                        </p>
                        <p className="font-sans text-[11px] text-gray-400 mt-0.5">
                          数量：{item.quantity} 件
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Shipping target block */}
                <div className="mt-5 border-t border-gray-100 pt-4 flex flex-col gap-2.5 font-sans text-xs text-gray-600">
                  <span className="font-sans text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1">
                    联系与配送信箱
                  </span>
                  <div className="grid grid-cols-2 gap-3 bg-blue-50/20 p-4 border border-blue-50/50 rounded-xl">
                    <div>
                      <p className="text-gray-400">姓名 ：</p>
                      <p className="font-bold text-gray-800 mt-0.5">
                        {selectedOrder.customerInfo?.name}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-400">电话 ：</p>
                      <p className="font-bold text-gray-800 mt-0.5">
                        {selectedOrder.customerInfo?.phone}
                      </p>
                    </div>
                    <div className="col-span-2 pt-2.5 border-t border-gray-100/50">
                      <p className="text-gray-400">学校及提书地点 ：</p>
                      <p className="font-bold text-gray-800 mt-0.5">
                        {selectedOrder.customerInfo?.school} / {selectedOrder.customerInfo?.location}
                      </p>
                    </div>
                    {selectedOrder.customerInfo?.remarks && (
                      <div className="col-span-2 pt-2.5 border-t border-gray-100/50">
                        <p className="text-gray-400">备注说明 ：</p>
                        <p className="italic text-gray-500 mt-0.5">
                          {selectedOrder.customerInfo.remarks}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Total Summary Footer */}
              <div className="border-t border-gray-50 pt-4 flex items-center justify-between text-left">
                <div>
                  <span className="font-sans text-xs text-gray-400">共 {selectedOrder.actualCount} 本图书</span>
                  <p className="font-sans text-[10px] text-gray-400">（含套包解压拆分）</p>
                </div>
                <div>
                  <span className="text-xs text-gray-400 mr-2 uppercase">总估算金额 :</span>
                  <span className="font-sans text-lg font-black text-blue-600">
                    ¥{selectedOrder.totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
