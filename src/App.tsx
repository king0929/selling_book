import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import OptionSelection from './components/OptionSelection';
import PackageList from './components/PackageList';
import SingleBookList from './components/SingleBookList';
import BookCart from './components/BookCart';
import InfoEntry from './components/InfoEntry';
import SuccessView from './components/SuccessView';
import OrderHistory from './components/OrderHistory';
import DetailView from './components/DetailView';
import { Book, BookPackage, CartItem, OrderRecord } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Info, Bell, Trash } from 'lucide-react';

const LOCAL_STORAGE_CART_KEY = '选书演示_cart_cache';
const LOCAL_STORAGE_HISTORY_KEY = '选书演示_history_cache';

type CatalogResponse = {
  packages: BookPackage[];
  books: Book[];
};

// Pre-populated records from design sheets to provide contextual feedback
const DEFAULT_HISTORY: OrderRecord[] = [
  {
    id: 'ORD-2023-1102',
    date: '2023年11月15日',
    time: '16:45',
    packagesCount: 2,
    booksCount: 1,
    actualCount: 28,
    totalPrice: 3100.0,
    status: '待确认',
    customerInfo: {
      name: '张三',
      phone: '13800138000',
      school: '清华大学',
      location: '电话指定配送地点',
      remarks: '麻烦请在傍晚五点半以后配送，多谢！'
    },
    items: [
      { type: 'package', id: 'pkg-leadership', quantity: 2, price: 149.00, title: '高管领导力必读', subtitle: '内含 5 本书' },
      { type: 'package', id: 'pkg-history', quantity: 2, price: 89.00, title: '历史人文入门书册', subtitle: '内含 5 本书' },
      { type: 'book', id: 'book-principles', quantity: 1, price: 98.0, title: '《原则》', subtitle: '瑞·达利欧' }
    ]
  },
  {
    id: 'ORD-2023-1089',
    date: '2023年11月02日',
    time: '09:15',
    packagesCount: 1,
    booksCount: 0,
    actualCount: 5,
    totalPrice: 420.5,
    status: '已提交',
    customerInfo: {
      name: '李四',
      phone: '13911112222',
      school: '北京大学',
      location: '校门口',
      remarks: '请精简纸盒包装，无需塑料膜。'
    },
    items: [
      { type: 'package', id: 'pkg-business', quantity: 1, price: 128.00, title: '商业认知升级包', subtitle: '内含 6 本书' }
    ]
  },
  {
    id: 'ORD-2023-1042',
    date: '2023年10月24日',
    time: '14:30',
    packagesCount: 2,
    booksCount: 2,
    actualCount: 12,
    totalPrice: 1250.0,
    status: '已完成',
    customerInfo: {
      name: '王五',
      phone: '15044445555',
      school: '复旦大学',
      location: '校门口',
      remarks: '送货前请先电话联络，多谢。'
    },
    items: [
      { type: 'package', id: 'pkg-literature', quantity: 1, price: 68.00, title: '现代文学精选辑', subtitle: '内含 4 本书' },
      { type: 'book', id: 'book-habits', quantity: 1, price: 49.0, title: '《高效能人士的七个习惯》', subtitle: '史蒂芬·柯维' }
    ]
  }
];

export default function App() {
  const [activeView, setActiveView] = useState<'entrance' | 'packages' | 'single_books' | 'cart' | 'info_entry' | 'success' | 'history' | 'detail'>('entrance');
  const [packages, setPackages] = useState<BookPackage[]>([]);
  const [books, setBooks] = useState<Book[]>([]);
  const [isBootstrapping, setIsBootstrapping] = useState(true);
  
  // Selection Cache state
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // History cache list
  const [orderHistory, setOrderHistory] = useState<OrderRecord[]>([]);

  // Detail panel triggers
  const [detailType, setDetailType] = useState<'package' | 'book'>('package');
  const [detailId, setDetailId] = useState<string>('');
  
  // Previous view cache (for back-navigation from detail views)
  const [prevView, setPrevView] = useState<'entrance' | 'packages' | 'single_books' | 'cart'>('entrance');

  // Completed order summary reference
  const [lastCompletedOrder, setLastCompletedOrder] = useState<OrderRecord | null>(null);

  // Floating notifications feedback state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync cache triggers
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    let isMounted = true;

    const loadInitialData = async () => {
      try {
        const [catalogResponse, ordersResponse] = await Promise.all([
          fetch('/api/catalog'),
          fetch('/api/orders'),
        ]);

        if (!catalogResponse.ok) throw new Error('商品数据加载失败');
        if (!ordersResponse.ok) throw new Error('订单历史加载失败');

        const catalog = (await catalogResponse.json()) as CatalogResponse;
        const orders = (await ordersResponse.json()) as OrderRecord[];

        if (isMounted) {
          setPackages(catalog.packages);
          setBooks(catalog.books);
          setOrderHistory(orders);
        }
      } catch (error) {
        if (isMounted) {
          console.error(error);
          triggerToast('后端或 Supabase 暂时不可用，请检查环境变量与服务状态。');
        }
      } finally {
        if (isMounted) {
          setIsBootstrapping(false);
        }
      }
    };

    loadInitialData();

    return () => {
      isMounted = false;
    };
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    const audioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (audioContext) {
      try {
        const ctx = new audioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(660, ctx.currentTime);
        gain.gain.setValueAtTime(0.01, ctx.currentTime);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);
      } catch {}
    }
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  // Helper counting currently items counts mapping ID
  const cartIdsMapped = React.useMemo(() => {
    const obj: Record<string, number> = {};
    cart.forEach(item => {
      obj[item.id] = item.quantity;
    });
    return obj;
  }, [cart]);

  const totalCartUnits = cart.reduce((acc, curr) => acc + curr.quantity, 0);

  // 1. SELECT PACKAGE HANDLER
  const handleSelectPackage = (pkg: BookPackage) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === pkg.id && item.type === 'package');
      if (exists) {
        return prev.map(item => 
          item.id === pkg.id && item.type === 'package'
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, {
        type: 'package',
        id: pkg.id,
        quantity: 1,
        price: pkg.price,
        title: pkg.title,
        subtitle: `${pkg.category} · ${pkg.booksCount}本书`,
        coverImage: pkg.coverImage
      }];
    });
    triggerToast(`已将套组『${pkg.title}』成功加入已选清单`);
  };

  // 2. SELECT BOOK HANDLER
  const handleSelectBook = (book: Book) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === book.id && item.type === 'book');
      if (exists) {
        return prev.map(item => 
          item.id === book.id && item.type === 'book'
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, {
        type: 'book',
        id: book.id,
        quantity: 1,
        price: book.price,
        title: book.title,
        subtitle: `${book.author} · ${book.category}`,
        coverImage: book.coverImage
      }];
    });
    triggerToast(`已将《${book.title.replace(/[《》]/g, '')}》加入已选清单`);
  };

  // 3. UPDATE QUANTITY
  const handleUpdateQuantity = (type: 'package' | 'book', id: string, amount: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === id && item.type === type) {
          const nextQty = item.quantity + amount;
          return { ...item, quantity: Math.max(1, nextQty) };
        }
        return item;
      });
    });
  };

  // 4. REMOVE ITEM
  const handleRemoveItem = (type: 'package' | 'book', id: string) => {
    const item = cart.find(i => i.id === id && i.type === type);
    setCart(prev => prev.filter(i => !(i.id === id && i.type === type)));
    if (item) {
      triggerToast(`已从已选清单中移除『${item.title}』`);
    }
  };

  // 5. DIRECT SUBMIT ROUTE FROM FORM
  const handleFormOrderSubmit = async (info: { name: string; phone: string; school: string; location: string; remarks: string }) => {
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        customerInfo: info,
        items: cart.map(({ type, id, quantity }) => ({ type, id, quantity })),
      }),
    });

    if (!response.ok) {
      const payload = await response.json().catch(() => ({}));
      triggerToast(payload.error || '订单提交失败，请稍后重试。');
      throw new Error(payload.error || 'Order submission failed.');
    }

    const newRecord = (await response.json()) as OrderRecord;
    setOrderHistory(prev => [newRecord, ...prev]);
    setLastCompletedOrder(newRecord);
    setCart([]);
    setActiveView('success');
    triggerToast('订单已提交成功，历史记录已同步。');
  };

  // Helper navigating to Detail lookup pages
  const handleViewDetails = (type: 'package' | 'book', itemId: string) => {
    setPrevView(activeView as any);
    setDetailType(type);
    setDetailId(itemId);
    setActiveView('detail');
  };

  const getHeaderTitle = () => {
    switch (activeView) {
      case 'packages':
        return '书册组合选择';
      case 'single_books':
        return '自主浏览选书';
      case 'cart':
        return '我的已选清单';
      case 'info_entry':
        return '完善配送信息';
      case 'success':
        return '方案提交成功';
      case 'history':
        return '书单选定记录';
      case 'detail':
        return detailType === 'package' ? '精选套书详情' : '独立书籍详情';
      case 'entrance':
      default:
        return '选书演示';
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F9FF] text-gray-800 flex flex-col font-sans relative selection:bg-blue-100 selection:text-blue-900 leading-normal">
      {/* 1. Shared Navigation Header top */}
      <Header
        title={getHeaderTitle()}
        showBackButton={activeView !== 'entrance' && activeView !== 'success'}
        onBack={() => {
          if (activeView === 'detail') {
            setActiveView(prevView);
          } else if (activeView === 'info_entry') {
            setActiveView('cart');
          } else {
            setActiveView('entrance');
          }
        }}
        onNavigateHistory={() => setActiveView('history')}
      />

      {/* 2. Instant Toast Feedbacks Overlay */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-18 inset-x-4 z-50 max-w-md mx-auto pointer-events-none"
          >
            <div className="bg-gray-900 border border-gray-800 text-white px-4 py-3 rounded-xl flex items-center gap-2.5 shadow-xl font-sans text-xs">
              <Bell className="w-4.5 h-4.5 text-blue-400 shrink-0" />
              <span className="font-semibold text-left flex-1">{toastMessage}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Main Dynamic views content container */}
      <main className="flex-grow pt-14 pb-24 md:pb-8">
        <AnimatePresence mode="wait">
          {activeView === 'entrance' && (
            <motion.div
              key="entrance"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <OptionSelection
                onSelectPackages={() => setActiveView('packages')}
                onSelectSingleBooks={() => setActiveView('single_books')}
                onViewCart={() => setActiveView('cart')}
                cartCount={totalCartUnits}
              />
            </motion.div>
          )}

          {activeView === 'packages' && (
            <motion.div
              key="packages"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <PackageList
                packages={packages}
                onBack={() => setActiveView('entrance')}
                onSelectPackage={handleSelectPackage}
                onViewDetail={(pid) => handleViewDetails('package', pid)}
                addedIds={cartIdsMapped}
              />
            </motion.div>
          )}

          {activeView === 'single_books' && (
            <motion.div
              key="single_books"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <SingleBookList
                books={books}
                onBack={() => setActiveView('entrance')}
                onSelectBook={handleSelectBook}
                onViewDetail={(bid) => handleViewDetails('book', bid)}
                addedIds={cartIdsMapped}
              />
            </motion.div>
          )}

          {activeView === 'cart' && (
            <motion.div
              key="cart"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <BookCart
                cart={cart}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onNavigate={(view) => setActiveView(view)}
              />
            </motion.div>
          )}

          {activeView === 'info_entry' && (
            <motion.div
              key="info_entry"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <InfoEntry
                cart={cart}
                onBack={() => setActiveView('cart')}
                onSubmit={handleFormOrderSubmit}
              />
            </motion.div>
          )}

          {activeView === 'success' && lastCompletedOrder && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <SuccessView
                order={lastCompletedOrder}
                onNavigateHome={() => {
                  setLastCompletedOrder(null);
                  setActiveView('entrance');
                }}
                onNavigateHistory={() => {
                  setLastCompletedOrder(null);
                  setActiveView('history');
                }}
              />
            </motion.div>
          )}

          {activeView === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              <OrderHistory
                history={orderHistory}
                onNavigateHome={() => setActiveView('entrance')}
              />
            </motion.div>
          )}

          {activeView === 'detail' && (
            <motion.div
              key="detail"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <DetailView
                type={detailType}
                id={detailId}
                packages={packages}
                books={books}
                onBack={() => setActiveView(prevView)}
                onSelectPackage={handleSelectPackage}
                onSelectBook={handleSelectBook}
                addedIds={cartIdsMapped}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* 4. Shared mobile Bottom Navigation Bar */}
      <BottomNav
        activeView={activeView}
        cartCount={totalCartUnits}
        onChangeView={(view) => setActiveView(view)}
      />
    </div>
  );
}
