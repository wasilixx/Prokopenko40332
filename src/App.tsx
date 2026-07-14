/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Anchor, 
  Compass, 
  Ship, 
  Trash2, 
  Edit3, 
  Plus, 
  Search, 
  ShoppingBag, 
  User as UserIcon, 
  LogOut, 
  Eye, 
  Upload, 
  X, 
  SlidersHorizontal,
  FileText,
  AlertCircle,
  HelpCircle,
  Shield,
  Truck,
  CheckCircle2,
  Award,
  ChevronLeft,
  ChevronRight,
  Phone,
  MapPin,
  Settings,
  Flame,
  Wrench,
  Grid
} from 'lucide-react';
import { Category, Product, User, CartItem } from './types';
import { getCategories, getProducts, apiService } from './db';

export default function App() {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<'home' | 'catalog' | 'configurator' | 'admin'>('home');

  // DB States
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  
  // Category Filter
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Pagination State for Catalog
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 3;

  // Search Filter
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Cart State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutPhone, setCheckoutPhone] = useState('+375 ');
  const [checkoutAddress, setCheckoutAddress] = useState('');
  const [checkoutName, setCheckoutName] = useState('');
  const [isOrderCompleted, setIsOrderCompleted] = useState(false);
  
  // Active Auth States ( Vasiliy / Василий as Admin )
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    return {
      email: 'vasily@aquamarin.by',
      name: 'Василий',
      avatar: null,
      role: 'admin'
    };
  });

  // Modal States
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  
  // Selected Objects
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Forms States
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerName, setRegisterName] = useState('');
  const [registerAvatar, setRegisterAvatar] = useState<string | null>(null);
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerIsAdmin, setRegisterIsAdmin] = useState(false);

  // Boat Configurator Sandbox State (Replacing Lab 6 simulation with a production feature)
  const [configBaseBoat, setConfigBaseBoat] = useState<number>(1); // ID of default product
  const [configFloor, setConfigFloor] = useState<'slate' | 'aluminum' | 'airdeck'>('slate');
  const [configOars, setConfigOars] = useState<'standard' | 'reinforced'>('standard');
  const [configSafetyKit, setConfigOarsSafetyKit] = useState(true);
  const [configEnginePower, setConfigEnginePower] = useState<number>(0); // Added engine selection
  const [isConfigSubmitted, setIsConfigSubmitted] = useState(false);

  // Yacht Management State (Forms)
  const [prodName, setProdName] = useState('');
  const [prodDescription, setProdDescription] = useState('');
  const [prodPrice, setProdPrice] = useState(0);
  const [prodCategoryId, setProdCategoryId] = useState(1);
  const [prodPower, setProdPower] = useState(0);
  const [prodLength, setProdLength] = useState(0);
  const [prodImage, setProdImage] = useState('');

  // UI Notifications
  const [notification, setNotification] = useState<{message: string, type: 'success' | 'error' | 'info'} | null>(null);

  // User Dropdown open state
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  // Load Initial Data
  useEffect(() => {
    setCategories(getCategories());
    setProducts(getProducts());
  }, []);

  // Utility to show alert notifications
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  // Sync products when changes happen
  const refreshProductsList = () => {
    const updated = getProducts();
    setProducts(updated);
  };

  // --- AUTHENTICATION ACTIONS ---
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      showToast('Пожалуйста, заполните все поля', 'error');
      return;
    }

    if (loginEmail === 'vasily@aquamarin.by' && loginPassword === '123456') {
      setCurrentUser({
        email: 'vasily@aquamarin.by',
        name: 'Василий',
        avatar: null,
        role: 'admin'
      });
      showToast('Василий, добро пожаловать в панель управления салоном!', 'success');
      setIsLoginModalOpen(false);
      setLoginEmail('');
      setLoginPassword('');
    } else {
      // Regular client
      setCurrentUser({
        email: loginEmail,
        name: loginEmail.split('@')[0],
        avatar: registerAvatar || null,
        role: loginEmail.toLowerCase().includes('admin') ? 'admin' : 'user'
      });
      showToast('Вы успешно авторизовались!', 'success');
      setIsLoginModalOpen(false);
      setLoginEmail('');
      setLoginPassword('');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!registerEmail || !registerName || !registerPassword) {
      showToast('Пожалуйста, заполните все обязательные поля', 'error');
      return;
    }

    const newUser: User = {
      email: registerEmail,
      name: registerName,
      avatar: registerAvatar,
      role: registerIsAdmin ? 'admin' : 'user'
    };

    setCurrentUser(newUser);
    showToast(`Личный кабинет для ${registerName} успешно создан!`, 'success');
    setIsRegisterModalOpen(false);
    
    // Clear registration state
    setRegisterEmail('');
    setRegisterName('');
    setRegisterPassword('');
    setRegisterAvatar(null);
    setRegisterIsAdmin(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCart([]);
    setIsUserDropdownOpen(false);
    showToast('Вы вышли из учетной записи', 'info');
  };

  // File to Base64 encoder for avatar and boat photos
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'avatar' | 'boat') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (target === 'avatar') {
          setRegisterAvatar(reader.result as string);
          showToast('Аватар успешно загружен!', 'success');
        } else {
          setProdImage(reader.result as string);
          showToast('Изображение лодки успешно подготовлено!', 'success');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // --- CRUD OPERATIONS ---
  const openCreateModal = () => {
    setEditingProduct(null);
    setProdName('');
    setProdDescription('');
    setProdPrice(850);
    setProdCategoryId(1);
    setProdPower(0);
    setProdLength(2.8);
    setProdImage('https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&auto=format&fit=crop&q=80');
    setIsProductModalOpen(true);
  };

  const openEditModal = (p: Product) => {
    setEditingProduct(p);
    setProdName(p.name);
    setProdDescription(p.description);
    setProdPrice(p.price);
    setProdCategoryId(p.categoryId);
    setProdPower(p.power);
    setProdLength(p.length);
    setProdImage(p.image);
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName || !prodDescription || prodPrice <= 0) {
      showToast('Заполните все обязательные поля корректно', 'error');
      return;
    }

    const payload = {
      name: prodName,
      description: prodDescription,
      price: Number(prodPrice),
      categoryId: Number(prodCategoryId),
      power: Number(prodPower),
      length: Number(prodLength),
      image: prodImage || 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&auto=format&fit=crop&q=80'
    };

    try {
      await apiService.saveProduct(payload, editingProduct?.id);
      refreshProductsList();
      setIsProductModalOpen(false);
      showToast(
        editingProduct ? 'Карточка лодки успешно обновлена!' : 'Новая надувная лодка добавлена в каталог!',
        'success'
      );
    } catch (err) {
      showToast('Ошибка при сохранении данных', 'error');
    }
  };

  const handleDeleteProduct = async (id: number) => {
    if (window.confirm('Вы действительно хотите удалить эту лодку из каталога?')) {
      try {
        await apiService.deleteProduct(id);
        refreshProductsList();
        showToast('Товар удален из каталога салона', 'success');
      } catch (err) {
        showToast('Ошибка при удалении лодки', 'error');
      }
    }
  };

  // --- CATALOG ACTIONS ---
  const handleAddToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`Лодка "${product.name}" добавлена в корзину!`, 'success');
  };

  const totalCartPrice = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // --- FILTERS & PAGINATION FOR CATALOG ---
  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'all' || p.categoryId === Number(selectedCategory);
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery]);

  // --- CONFIGURATOR PRICING CALCULATION ---
  const selectedBaseBoat = products.find(p => p.id === configBaseBoat) || products[0];
  const calculateConfiguredPrice = () => {
    if (!selectedBaseBoat) return 0;
    let basePrice = selectedBaseBoat.price;
    
    // Add floor upgrade price
    if (configFloor === 'aluminum') basePrice += 180;
    if (configFloor === 'airdeck') basePrice += 240;

    // Add oar upgrade
    if (configOars === 'reinforced') basePrice += 55;

    // Add safety kit
    if (configSafetyKit) basePrice += 95;

    // Add outboard motor selection
    if (configEnginePower === 5) basePrice += 1450;
    if (configEnginePower === 9) basePrice += 2380;
    if (configEnginePower === 15) basePrice += 3600;

    return basePrice;
  };

  const handleApplyConfigToCart = () => {
    if (!selectedBaseBoat) return;
    const configName = `${selectedBaseBoat.name} [Индивидуальная сборка]`;
    const configDesc = `Комплектация: Пол - ${
      configFloor === 'slate' ? 'слань-книжка' : configFloor === 'aluminum' ? 'алюминиевый пайол' : 'надувной AirDeck'
    }, Весла - ${configOars === 'standard' ? 'стандарт' : 'усиленные'}, Спасательный жилет и жилет безопасности - ${
      configSafetyKit ? 'Да' : 'Нет'
    }, Подвесной мотор - ${configEnginePower === 0 ? 'Без мотора' : configEnginePower + ' л.с.'}`;
    
    const configuredProduct: Product = {
      id: 1000 + Math.floor(Math.random() * 9000),
      name: configName,
      description: configDesc,
      price: calculateConfiguredPrice(),
      image: selectedBaseBoat.image,
      categoryId: selectedBaseBoat.categoryId,
      power: selectedBaseBoat.power + configEnginePower,
      length: selectedBaseBoat.length
    };

    setCart(prev => [...prev, { product: configuredProduct, quantity: 1 }]);
    showToast('Индивидуальная комплектация успешно добавлена в корзину!', 'success');
  };

  // --- CHECKOUT SUBMISSION ---
  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutPhone || checkoutPhone.trim().length < 9) {
      showToast('Пожалуйста, введите корректный номер телефона', 'error');
      return;
    }
    if (!checkoutAddress || checkoutAddress.trim().length < 5) {
      showToast('Пожалуйста, укажите адрес доставки в РБ', 'error');
      return;
    }
    
    setIsOrderCompleted(true);
    showToast('Ваш заказ успешно принят в обработку!', 'success');
  };

  const handleResetCheckout = () => {
    setCart([]);
    setIsOrderCompleted(false);
    setIsCartOpen(false);
    setCheckoutPhone('+375 ');
    setCheckoutAddress('');
    setCheckoutName('');
  };

  return (
    <div id="root-container" className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-600 selection:text-white">
      
      {/* Toast Notification */}
      {notification && (
        <div id="toast-notif" className={`fixed top-4 right-4 z-50 p-4 rounded-xl shadow-2xl flex items-center gap-3 border transition-all duration-300 transform translate-y-0 ${
          notification.type === 'success' ? 'bg-emerald-950/90 border-emerald-500/50 text-emerald-200' :
          notification.type === 'error' ? 'bg-rose-950/90 border-rose-500/50 text-rose-200' :
          'bg-slate-900/95 border-amber-500/50 text-amber-100'
        }`}>
          <CheckCircle2 className="w-5 h-5 shrink-0 text-amber-400" />
          <span className="text-sm font-medium">{notification.message}</span>
        </div>
      )}

      {/* HEADER SECTION - Beautiful Corporate App Style */}
      <header id="app-header" className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800/80 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Brand Logo & Name */}
            <div id="header-brand" className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
              <div className="bg-gradient-to-tr from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 transition-all p-2.5 rounded-xl shadow-md shadow-amber-900/20 text-slate-950">
                <Anchor className="w-6 h-6 stroke-[2.5]" />
              </div>
              <div>
                <h1 className="text-xl font-black tracking-tight text-white flex items-center gap-2">
                  <span>АкваМарин</span>
                  <span className="bg-amber-500/10 text-amber-400 text-[10px] font-bold px-2 py-0.5 rounded border border-amber-500/25">БЕЛАРУСЬ</span>
                </h1>
                <p className="text-[11px] text-slate-400 font-medium">Фирменный салон надувных лодок ПВХ и моторов</p>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav id="desktop-nav" className="hidden md:flex items-center gap-1">
              <button 
                id="nav-btn-home"
                onClick={() => { setActiveTab('home'); }}
                className={`px-4 py-2 rounded-xl text-xs uppercase tracking-wider font-bold transition-all ${activeTab === 'home' ? 'bg-amber-600/10 text-amber-400 border border-amber-500/20' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'}`}
              >
                Главная
              </button>
              <button 
                id="nav-btn-catalog"
                onClick={() => { setActiveTab('catalog'); }}
                className={`px-4 py-2 rounded-xl text-xs uppercase tracking-wider font-bold transition-all ${activeTab === 'catalog' ? 'bg-amber-600/10 text-amber-400 border border-amber-500/20' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'}`}
              >
                Каталог
              </button>
              <button 
                id="nav-btn-configurator"
                onClick={() => { setActiveTab('configurator'); }}
                className={`px-4 py-2 rounded-xl text-xs uppercase tracking-wider font-bold transition-all ${activeTab === 'configurator' ? 'bg-amber-600/10 text-amber-400 border border-amber-500/20' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'}`}
              >
                Конфигуратор лодки
              </button>
              {currentUser?.role === 'admin' && (
                <button 
                  id="nav-btn-admin"
                  onClick={() => { setActiveTab('admin'); }}
                  className={`px-4 py-2 rounded-xl text-xs uppercase tracking-wider font-bold transition-all flex items-center gap-1.5 ${activeTab === 'admin' ? 'bg-amber-600/10 text-amber-400 border border-amber-500/20' : 'text-slate-300 hover:text-white hover:bg-slate-800/50'}`}
                >
                  Управление салоном
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                </button>
              )}
            </nav>

            {/* User Account Area with Simulated Auth Info */}
            <div id="header-auth" className="flex items-center gap-3">
              
              {/* Simple Cart Indicator */}
              <div id="cart-indicator" className="relative cursor-pointer hover:bg-slate-800/60 p-2.5 rounded-xl transition-all" onClick={() => setIsCartOpen(true)}>
                <ShoppingBag className="w-5 h-5 text-slate-300" />
                {totalCartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-amber-500 text-slate-950 font-black text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-slate-900 shadow">
                    {totalCartCount}
                  </span>
                )}
              </div>

              {currentUser ? (
                <div className="relative">
                  {/* Logged In User Dropdown trigger */}
                  <button 
                    id="profile-dropdown-btn"
                    onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                    className="flex items-center gap-2.5 bg-slate-800/80 hover:bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700/60 transition-all text-left"
                  >
                    <div className="w-7 h-7 rounded-lg overflow-hidden bg-amber-500 text-slate-950 font-black flex items-center justify-center text-xs shrink-0">
                      {currentUser.avatar ? (
                        <img src={currentUser.avatar} alt="Avatar" className="w-full h-full object-cover" />
                      ) : (
                        <span>{currentUser.name.charAt(0).toUpperCase()}</span>
                      )}
                    </div>
                    <div className="hidden sm:block">
                      <p className="text-xs font-semibold text-slate-200 leading-none truncate max-w-[120px]">{currentUser.name}</p>
                      <p className="text-[9px] text-amber-400 font-mono mt-0.5 leading-none">{currentUser.role === 'admin' ? 'Администратор Василий' : 'Клиент'}</p>
                    </div>
                  </button>

                  {/* Dropdown Menu */}
                  {isUserDropdownOpen && (
                    <div id="profile-dropdown-menu" className="absolute right-0 mt-2 w-60 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-3.5 z-50 space-y-2">
                      <div className="p-2 border-b border-slate-800 text-center">
                        <div className="w-12 h-12 rounded-xl overflow-hidden bg-amber-600 text-slate-950 font-black flex items-center justify-center text-base mx-auto mb-2">
                          {currentUser.avatar ? (
                            <img src={currentUser.avatar} alt="Avatar" className="w-full h-full object-cover" />
                          ) : (
                            <span>{currentUser.name.charAt(0).toUpperCase()}</span>
                          )}
                        </div>
                        <p className="text-sm font-bold text-white truncate">{currentUser.name}</p>
                        <p className="text-xs text-slate-400 truncate">{currentUser.email}</p>
                        <span className="inline-block bg-amber-600/15 text-amber-500 font-mono text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full mt-1.5 border border-amber-500/20">
                          {currentUser.role === 'admin' ? 'Администратор Василий' : 'Клиент'}
                        </span>
                      </div>
                      <div className="space-y-1">
                        <button 
                          onClick={() => { setActiveTab('admin'); setIsUserDropdownOpen(false); }}
                          className="w-full text-left px-3 py-2 text-xs text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors flex items-center gap-2"
                        >
                          <SlidersHorizontal className="w-4 h-4 text-slate-400" />
                          Управление каталогом
                        </button>
                        <button 
                          onClick={handleLogout}
                          className="w-full text-left px-3 py-2 text-xs text-rose-400 hover:text-rose-300 hover:bg-rose-950/30 rounded-lg transition-colors flex items-center gap-2"
                        >
                          <LogOut className="w-4 h-4" />
                          Выйти из аккаунта
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <button 
                    id="btn-open-login"
                    onClick={() => setIsLoginModalOpen(true)}
                    className="text-xs font-bold text-slate-300 hover:text-white px-3 py-2 rounded-xl hover:bg-slate-800/50 transition-all"
                  >
                    Войти
                  </button>
                  <button 
                    id="btn-open-register"
                    onClick={() => setIsRegisterModalOpen(true)}
                    className="bg-amber-600 hover:bg-amber-500 transition-colors text-slate-950 font-bold text-xs px-3.5 py-2 rounded-xl"
                  >
                    Регистрация
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </header>

      {/* MAIN VIEWPORT */}
      <main className="flex-grow">
        
        {/* VIEW 1: HOME */}
        {activeTab === 'home' && (
          <div id="view-home" className="space-y-16 pb-20">
            
            {/* Marine Hero Banner */}
            <section className="relative bg-slate-900 border-b border-slate-800/80 py-20 sm:py-28 overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(217,119,6,0.1),transparent_50%)]"></div>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center space-y-6">
                <span className="inline-flex items-center gap-1.5 bg-amber-600/10 text-amber-400 text-xs font-bold px-4 py-1.5 rounded-full border border-amber-500/25 uppercase tracking-widest">
                  <Flame className="w-4 h-4 text-amber-500 animate-pulse" />
                  Сезонная распродажа в Минске
                </span>
                <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
                  Проверенные ПВХ Лодки для Рыбалки и Охоты
                </h1>
                <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
                  Ищете надежную лодку для водоемов Беларуси? В салоне «АкваМарин» представлен широчайший ассортимент гребных, моторных и килевых моделей ПВХ с быстрой доставкой по всей стране.
                </p>
                <div className="flex flex-wrap justify-center gap-4 pt-4">
                  <button 
                    onClick={() => setActiveTab('catalog')} 
                    className="bg-amber-600 hover:bg-amber-500 transition-all text-slate-950 font-bold px-7 py-4 rounded-xl shadow-xl shadow-amber-900/15 flex items-center gap-2"
                  >
                    <Ship className="w-5 h-5" />
                    Перейти в каталог лодок
                  </button>
                  <button 
                    onClick={() => setActiveTab('configurator')} 
                    className="bg-slate-800 hover:bg-slate-700/80 text-slate-200 font-bold px-7 py-4 rounded-xl border border-slate-700 transition-all flex items-center gap-2"
                  >
                    <Wrench className="w-5 h-5 text-amber-500" />
                    Сконфигурировать свою лодку
                  </button>
                </div>
              </div>
            </section>

            {/* Corporate Features */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl space-y-3">
                  <div className="bg-amber-500/10 w-12 h-12 rounded-xl flex items-center justify-center text-amber-400">
                    <Truck className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white">Доставка по Беларуси</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Быстрая и бережная доставка лодок курьерской службой в Минск, Брест, Гродно, Гомель, Витебск, Могилев и любые другие населенные пункты Беларуси.
                  </p>
                </div>
                <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl space-y-3">
                  <div className="bg-amber-500/10 w-12 h-12 rounded-xl flex items-center justify-center text-amber-400">
                    <Award className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white">Официальная гарантия</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Все лодки изготовлены из армированного пятислойного ПВХ материала плотностью от 850 до 1100 г/м² и имеют официальную заводскую гарантию до 5 лет.
                  </p>
                </div>
                <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl space-y-3">
                  <div className="bg-amber-500/10 w-12 h-12 rounded-xl flex items-center justify-center text-amber-400">
                    <SlidersHorizontal className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white">Индивидуальный подбор</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Используйте наш уникальный онлайн-конфигуратор, чтобы собрать лодку под индивидуальные задачи — подберите настил, весла, жилеты и мотор за пару кликов.
                  </p>
                </div>
              </div>
            </section>

            {/* Special Hot Deals From Vasily */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-slate-900/40 border border-slate-800/80 rounded-3xl p-6 sm:p-10 space-y-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-amber-600/5 rounded-full blur-3xl"></div>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black text-white">Рекомендации от эксперта салона</h2>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">Руководитель Василий рекомендует лучшие модели надувных лодок ПВХ для белорусских озер</p>
                  </div>
                  <button 
                    onClick={() => setActiveTab('catalog')} 
                    className="text-xs font-bold uppercase tracking-wider text-amber-400 hover:text-amber-300 flex items-center gap-1 shrink-0 transition-colors"
                  >
                    Смотреть весь каталог лодок
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {products.slice(0, 3).map(p => (
                    <div key={p.id} className="bg-slate-900 border border-slate-800/60 rounded-2xl overflow-hidden hover:border-slate-700 transition-all flex flex-col justify-between h-full group">
                      <div className="h-44 overflow-hidden relative">
                        <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300" />
                        <span className="absolute bottom-2.5 left-2.5 bg-slate-950/80 border border-slate-800 text-[10px] font-bold text-amber-500 px-2.5 py-0.5 rounded-lg">
                          Хит продаж
                        </span>
                      </div>
                      <div className="p-4 space-y-3 flex-grow flex flex-col justify-between">
                        <div className="space-y-1">
                          <h4 className="text-sm font-extrabold text-white">{p.name}</h4>
                          <p className="text-[11px] text-slate-400 line-clamp-2">{p.description}</p>
                        </div>
                        <div className="flex items-center justify-between border-t border-slate-800/80 pt-3">
                          <span className="text-[10px] text-slate-500 font-bold uppercase">Цена</span>
                          <span className="text-sm font-black text-amber-500">{p.price.toLocaleString('ru-RU')} BYN</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

          </div>
        )}

        {/* VIEW 2: CATALOG */}
        {activeTab === 'catalog' && (
          <div id="view-catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            
            {/* Catalog Filter Header with Live Counters */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h2 className="text-3xl font-black text-white">Выставочный зал лодок ПВХ</h2>
                <p className="text-sm text-slate-400 mt-1">Официальные цены в белорусских рублях (BYN)</p>
              </div>

              {/* Search Bar */}
              <div className="relative w-full md:w-80">
                <Search className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Поиск по марке, размеру, транцу..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-11 pr-4 py-2.5 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>
            </div>

            {/* Horizontal Categories Selector */}
            <div id="category-selector-row" className="flex flex-wrap gap-2 border-b border-slate-800 pb-5">
              <button 
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all border ${selectedCategory === 'all' ? 'bg-amber-600 border-amber-600 text-slate-950' : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'}`}
              >
                Все категории лодок
              </button>
              {categories.map(cat => (
                <button 
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id.toString())}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all border ${selectedCategory === cat.id.toString() ? 'bg-amber-600 border-amber-600 text-slate-950' : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Products Grid */}
            {paginatedProducts.length > 0 ? (
              <div id="products-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedProducts.map(product => {
                  const categoryName = categories.find(c => c.id === product.categoryId)?.name || 'Надувная лодка';
                  return (
                    <div 
                      key={product.id} 
                      className="bg-slate-900 border border-slate-800/80 rounded-2xl overflow-hidden hover:border-slate-700 transition-all flex flex-col group h-full shadow-lg"
                    >
                      {/* Image container */}
                      <div className="relative h-56 bg-slate-950 overflow-hidden">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-sm border border-slate-800 text-amber-500 text-[10px] font-bold px-2.5 py-1 rounded-lg">
                          {categoryName}
                        </div>
                        <div className="absolute bottom-3 right-3 flex gap-1.5">
                          {product.power > 0 ? (
                            <span className="bg-slate-950/80 backdrop-blur-sm border border-slate-800 text-slate-300 text-[9px] font-semibold px-2 py-0.5 rounded">
                              мотор до {product.power} л.с.
                            </span>
                          ) : (
                            <span className="bg-slate-950/80 backdrop-blur-sm border border-slate-800 text-amber-500 text-[9px] font-semibold px-2 py-0.5 rounded">
                              весельная лодка
                            </span>
                          )}
                          <span className="bg-slate-950/80 backdrop-blur-sm border border-slate-800 text-slate-300 text-[9px] font-semibold px-2 py-0.5 rounded">
                            длина {product.length} м
                          </span>
                        </div>
                      </div>

                      {/* Content details */}
                      <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <h3 className="text-lg font-black text-white group-hover:text-amber-400 transition-colors">{product.name}</h3>
                          <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">{product.description}</p>
                        </div>

                        <div className="space-y-4">
                          {/* Price in Belarusian Rubles */}
                          <div className="flex items-baseline justify-between border-t border-slate-800/80 pt-3.5">
                            <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">Цена в Минске</span>
                            <span className="text-xl font-black text-amber-500">
                              {product.price.toLocaleString('ru-RU')} <span className="text-xs font-bold text-slate-300">BYN</span>
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <button 
                              onClick={() => { setSelectedProduct(product); setIsDetailModalOpen(true); }}
                              className="w-full bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 font-semibold text-xs py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5"
                            >
                              <Eye className="w-4 h-4" />
                              Подробнее
                            </button>
                            <button 
                              onClick={() => handleAddToCart(product)}
                              className="w-full bg-amber-600 hover:bg-amber-500 text-slate-950 font-black text-xs py-2.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-1"
                            >
                              В корзину
                            </button>
                          </div>
                        </div>

                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 space-y-2">
                <p className="text-base font-bold">Таких лодок сейчас нет в наличии</p>
                <p className="text-xs text-slate-500">Попробуйте изменить категорию или очистить поисковый фильтр</p>
                <button onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }} className="text-xs text-amber-400 font-semibold underline mt-3 inline-block">Очистить все фильтры</button>
              </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 pt-6">
                <button 
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="bg-slate-900 border border-slate-800/80 px-3.5 py-2 rounded-xl text-slate-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs text-slate-400 font-medium">Страница {currentPage} из {totalPages}</span>
                <button 
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="bg-slate-900 border border-slate-800/80 px-3.5 py-2 rounded-xl text-slate-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

          </div>
        )}

        {/* VIEW 3: BOAT CONFIGURATOR */}
        {activeTab === 'configurator' && (
          <div id="view-configurator" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            <div className="text-center space-y-2 max-w-2xl mx-auto">
              <h2 className="text-3xl font-black text-white">Интерактивный конфигуратор надувных лодок</h2>
              <p className="text-xs sm:text-sm text-slate-400">
                Спроектируйте идеальное плавсредство под свои нужды. Выберите базовый корпус, тип настила, весла, дополнительное защитное снаряжение и подвесной мотор. Итоговый расчет стоимости производится автоматически.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Configuration Controls (Left) */}
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
                  
                  {/* Step 1: Base Boat */}
                  <div className="space-y-3">
                    <label className="block text-xs font-bold uppercase tracking-wider text-amber-500">Шаг 1: Выберите базовый корпус лодки</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {products.map(p => (
                        <div 
                          key={p.id}
                          onClick={() => setConfigBaseBoat(p.id)}
                          className={`p-3.5 rounded-xl border cursor-pointer transition-all ${configBaseBoat === p.id ? 'bg-amber-600/10 border-amber-500 text-white' : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'}`}
                        >
                          <p className="text-xs font-bold truncate">{p.name}</p>
                          <p className="text-[10px] text-slate-400 mt-1">Базовая цена: {p.price} BYN | Длина: {p.length}м</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Step 2: Floor Type */}
                  <div className="space-y-3">
                    <label className="block text-xs font-bold uppercase tracking-wider text-amber-500">Шаг 2: Тип пола / настила</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div 
                        onClick={() => setConfigFloor('slate')}
                        className={`p-3.5 rounded-xl border cursor-pointer text-center transition-all ${configFloor === 'slate' ? 'bg-amber-600/10 border-amber-500 text-white' : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'}`}
                      >
                        <p className="text-xs font-bold">Слань-книжка</p>
                        <p className="text-[10px] text-slate-400 mt-1">Входит в комплект</p>
                      </div>
                      <div 
                        onClick={() => setConfigFloor('aluminum')}
                        className={`p-3.5 rounded-xl border cursor-pointer text-center transition-all ${configFloor === 'aluminum' ? 'bg-amber-600/10 border-amber-500 text-white' : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'}`}
                      >
                        <p className="text-xs font-bold">Алюминиевый пайол</p>
                        <p className="text-[10px] text-amber-400 mt-1">+180 BYN</p>
                      </div>
                      <div 
                        onClick={() => setConfigFloor('airdeck')}
                        className={`p-3.5 rounded-xl border cursor-pointer text-center transition-all ${configFloor === 'airdeck' ? 'bg-amber-600/10 border-amber-500 text-white' : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'}`}
                      >
                        <p className="text-xs font-bold">Надувной AirDeck</p>
                        <p className="text-[10px] text-amber-400 mt-1">+240 BYN</p>
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Outboard Motor */}
                  <div className="space-y-3">
                    <label className="block text-xs font-bold uppercase tracking-wider text-amber-500">Шаг 3: Подвесной лодочный мотор</label>
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                      {[
                        { power: 0, desc: 'Без мотора', price: 0 },
                        { power: 5, desc: 'Yamaha 5 л.с.', price: 1450 },
                        { power: 9, desc: 'Tohatsu 9.8 л.с.', price: 2380 },
                        { power: 15, desc: 'Mercury 15 л.с.', price: 3600 }
                      ].map(m => (
                        <div 
                          key={m.power}
                          onClick={() => setConfigEnginePower(m.power)}
                          className={`p-3 rounded-xl border cursor-pointer text-center transition-all ${configEnginePower === m.power ? 'bg-amber-600/10 border-amber-500 text-white' : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'}`}
                        >
                          <p className="text-xs font-bold">{m.desc}</p>
                          <p className="text-[10px] text-amber-400 mt-1">{m.price === 0 ? 'В комплекте' : `+${m.price} BYN`}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Step 4: Accessories & safety */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">Комплект весел</label>
                      <select 
                        value={configOars} 
                        onChange={(e) => setConfigOars(e.target.value as any)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-300 focus:outline-none focus:border-amber-500"
                      >
                        <option value="standard">Стандартные весла (алюминий)</option>
                        <option value="reinforced">Усиленные весла с широкой лопастью (+55 BYN)</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">Безопасность на воде</label>
                      <label className="flex items-center gap-3 bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-xs text-slate-300 cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={configSafetyKit} 
                          onChange={(e) => setConfigOarsSafetyKit(e.target.checked)}
                          className="rounded border-slate-800 text-amber-500 bg-slate-950 focus:ring-amber-500" 
                        />
                        Спасательный жилет и конец Александрова (+95 BYN)
                      </label>
                    </div>
                  </div>

                </div>
              </div>

              {/* Price Calculation and Summary Preview (Right) */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl"></div>
                  
                  <h3 className="text-lg font-black text-white flex items-center gap-2 border-b border-slate-800 pb-3">
                    <SlidersHorizontal className="w-5 h-5 text-amber-500" />
                    Расчет комплектации
                  </h3>

                  {selectedBaseBoat && (
                    <div className="space-y-4">
                      {/* Base boat thumbnail */}
                      <div className="flex gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800">
                        <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0">
                          <img src={selectedBaseBoat.image} alt={selectedBaseBoat.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white">{selectedBaseBoat.name}</p>
                          <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">{selectedBaseBoat.description}</p>
                        </div>
                      </div>

                      {/* Specs calculation list */}
                      <div className="text-xs space-y-2.5 divide-y divide-slate-800/60 font-medium">
                        <div className="flex justify-between py-1.5 text-slate-300">
                          <span>Базовый корпус:</span>
                          <span className="font-bold text-white">{selectedBaseBoat.price} BYN</span>
                        </div>
                        <div className="flex justify-between py-1.5 text-slate-300">
                          <span>Тип дна / настил:</span>
                          <span className="font-bold text-white">
                            {configFloor === 'slate' ? 'Слань-книжка (0 BYN)' : configFloor === 'aluminum' ? 'Алюминиевый (+180 BYN)' : 'AirDeck (+240 BYN)'}
                          </span>
                        </div>
                        <div className="flex justify-between py-1.5 text-slate-300">
                          <span>Весла:</span>
                          <span className="font-bold text-white">
                            {configOars === 'standard' ? 'Стандарт (0 BYN)' : 'Усиленные (+55 BYN)'}
                          </span>
                        </div>
                        <div className="flex justify-between py-1.5 text-slate-300">
                          <span>Спаскомплект:</span>
                          <span className="font-bold text-white">
                            {configSafetyKit ? 'Включен (+95 BYN)' : 'Не выбран (0 BYN)'}
                          </span>
                        </div>
                        <div className="flex justify-between py-1.5 text-slate-300">
                          <span>Мотор:</span>
                          <span className="font-bold text-amber-400">
                            {configEnginePower === 0 ? 'Без мотора' : `Yamaha/Mercury +${configEnginePower === 5 ? 1450 : configEnginePower === 9 ? 2380 : 3600} BYN`}
                          </span>
                        </div>
                        <div className="flex justify-between items-baseline pt-3 text-sm">
                          <span className="text-xs text-slate-400 uppercase tracking-wider font-extrabold">Итоговая цена:</span>
                          <span className="text-2xl font-black text-amber-500">{calculateConfiguredPrice().toLocaleString('ru-RU')} BYN</span>
                        </div>
                      </div>

                      <div className="pt-2">
                        <button 
                          onClick={handleApplyConfigToCart}
                          className="w-full bg-amber-600 hover:bg-amber-500 text-slate-950 font-black py-3.5 rounded-xl shadow-lg shadow-amber-900/10 text-xs transition-colors"
                        >
                          Добавить комплектацию в корзину
                        </button>
                      </div>

                    </div>
                  )}

                </div>
              </div>

            </div>
          </div>
        )}

        {/* VIEW 4: ADMIN (Для Администратора Василия) */}
        {activeTab === 'admin' && currentUser?.role === 'admin' && (
          <div id="view-admin" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
              <div>
                <h2 className="text-3xl font-black text-white flex items-center gap-2">
                  <Shield className="w-8 h-8 text-amber-500" />
                  Управление салоном «АкваМарин»
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  Администратор: <span className="text-amber-400 font-bold">{currentUser.name}</span> | Добавление, редактирование и удаление лодок ПВХ в базе салона
                </p>
              </div>
              <button 
                onClick={openCreateModal}
                className="bg-amber-600 hover:bg-amber-500 transition-colors text-slate-950 font-black text-xs px-5 py-3 rounded-xl flex items-center gap-1.5 shrink-0"
              >
                <Plus className="w-4.5 h-4.5 stroke-[2.5]" />
                Добавить лодку
              </button>
            </div>

            {/* In-app CRUD Products Registry */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 bg-slate-950/60 text-slate-400 font-bold uppercase tracking-wider">
                      <th className="p-4">Изображение</th>
                      <th className="p-4">Наименование лодки ПВХ</th>
                      <th className="p-4 hidden md:table-cell">Технические характеристики</th>
                      <th className="p-4">Цена</th>
                      <th className="p-4 text-right">Действия</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 text-slate-300">
                    {products.map(p => (
                      <tr key={p.id} className="hover:bg-slate-800/30 transition-colors">
                        <td className="p-4">
                          <div className="w-16 h-12 rounded-lg overflow-hidden border border-slate-800 bg-slate-950">
                            <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                          </div>
                        </td>
                        <td className="p-4 font-bold">
                          <p className="text-white text-sm">{p.name}</p>
                          <p className="text-[10px] text-slate-500 font-normal line-clamp-1 mt-0.5">{p.description}</p>
                        </td>
                        <td className="p-4 hidden md:table-cell space-y-0.5 text-slate-400">
                          <p>Длина: <span className="text-white font-bold">{p.length} м</span></p>
                          <p>Макс. мотор: <span className="text-amber-500 font-bold">{p.power > 0 ? `${p.power} л.с.` : 'весельная'}</span></p>
                        </td>
                        <td className="p-4 font-black text-amber-500 text-sm">{p.price.toLocaleString('ru-RU')} BYN</td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <button 
                              onClick={() => openEditModal(p)}
                              className="p-2 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg transition-colors border border-transparent hover:border-slate-700/60"
                              title="Редактировать"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleDeleteProduct(p.id)}
                              className="p-2 hover:bg-rose-950/40 text-rose-400 hover:text-rose-300 rounded-lg transition-colors border border-transparent hover:border-rose-900/40"
                              title="Удалить"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

      </main>

      {/* FOOTER SECTION */}
      <footer id="app-footer" className="bg-slate-900 border-t border-slate-800/80 py-10 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-slate-800 pb-6">
            <div className="flex items-center gap-2">
              <Anchor className="w-5 h-5 text-amber-500" />
              <span className="font-extrabold text-white text-sm">АкваМарин Беларусь</span>
            </div>
            <p className="text-center md:text-left">
              © 2026 ООО «АкваМарин Трейд». Зарегистрировано в Торговом реестре Республики Беларусь. г. Минск, ул. Сурганова, 57Б.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>Фирменный магазин качественных гребных и моторных лодок ПВХ. Все цены указаны в белорусских рублях.</p>
            <div className="flex gap-4 font-bold text-slate-300">
              <span className="cursor-pointer hover:text-amber-400 transition-colors">Политика конфиденциальности</span>
              <span className="cursor-pointer hover:text-amber-400 transition-colors">Гарантия и возврат</span>
            </div>
          </div>
        </div>
      </footer>

      {/* SHOPPING CART OVERLAY DRAWER */}
      {isCartOpen && (
        <div id="cart-drawer-backdrop" className="fixed inset-0 bg-slate-950/80 z-50 backdrop-blur-sm flex justify-end">
          <div id="cart-drawer" className="w-full max-w-lg bg-slate-900 border-l border-slate-800 h-full flex flex-col justify-between p-6 shadow-2xl animate-slide-in">
            
            <div className="flex justify-between items-center border-b border-slate-800 pb-4">
              <h3 className="text-lg font-black text-white flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-amber-500" />
                Корзина заказа
              </h3>
              <button onClick={() => setIsCartOpen(false)} className="text-slate-400 hover:text-white p-1 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto py-4 space-y-4">
              {isOrderCompleted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="bg-emerald-500/10 w-16 h-12 rounded-2xl flex items-center justify-center text-emerald-400 mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="text-base font-black text-white">Заказ успешно сформирован!</h4>
                  <p className="text-xs text-slate-400 max-w-xs mx-auto">
                    Менеджер Василий свяжется с вами по указанному телефону <span className="text-amber-400 font-bold">{checkoutPhone}</span> в течение 15 минут для подтверждения условий доставки.
                  </p>
                  <button onClick={handleResetCheckout} className="bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl mt-4">
                    Вернуться к покупкам
                  </button>
                </div>
              ) : cart.length > 0 ? (
                <div className="space-y-3">
                  {cart.map((item, idx) => (
                    <div key={idx} className="flex gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800/80">
                      <div className="w-14 h-14 bg-slate-900 rounded-lg overflow-hidden shrink-0 border border-slate-800">
                        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-grow">
                        <p className="text-xs font-bold text-white line-clamp-1">{item.product.name}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">{item.product.description}</p>
                        <div className="flex items-center justify-between mt-2">
                          <p className="text-xs font-black text-amber-500">{item.product.price} BYN</p>
                          <button 
                            onClick={() => setCart(prev => prev.filter((_, i) => i !== idx))}
                            className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1 font-bold"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Удалить
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Checkout Form */}
                  <form onSubmit={handleCheckoutSubmit} className="border-t border-slate-800 pt-5 mt-6 space-y-4">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-amber-500">Оформить доставку лодки по Беларуси</h4>
                    
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">ФИО Получателя</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Например, Александр Прокопенко"
                        value={checkoutName}
                        onChange={(e) => setCheckoutName(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Контактный телефон в РБ</label>
                      <input 
                        type="text" 
                        required
                        placeholder="+375 (29) XXX-XX-XX"
                        value={checkoutPhone}
                        onChange={(e) => setCheckoutPhone(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Адрес доставки</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Укажите город, улицу, дом, квартиру"
                        value={checkoutAddress}
                        onChange={(e) => setCheckoutAddress(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 space-y-1.5">
                      <div className="flex justify-between text-xs text-slate-400">
                        <span>Стоимость товаров:</span>
                        <span className="text-white font-bold">{totalCartPrice} BYN</span>
                      </div>
                      <div className="flex justify-between text-xs text-slate-400">
                        <span>Доставка по РБ:</span>
                        <span className="text-emerald-400 font-bold">БЕСПЛАТНО</span>
                      </div>
                      <div className="flex justify-between items-baseline pt-2 border-t border-slate-800 text-xs uppercase tracking-wider font-extrabold text-slate-200">
                        <span>К оплате курьеру:</span>
                        <span className="text-lg font-black text-amber-500">{totalCartPrice} BYN</span>
                      </div>
                    </div>

                    <button 
                      type="submit" 
                      className="w-full bg-amber-600 hover:bg-amber-500 text-slate-950 font-black py-3 rounded-xl text-xs uppercase tracking-wider"
                    >
                      Подтвердить заказ
                    </button>
                  </form>
                </div>
              ) : (
                <div className="text-center py-20 space-y-2 text-slate-400">
                  <p className="text-sm font-bold">Ваша корзина пуста</p>
                  <p className="text-xs text-slate-500">Перейдите в каталог, чтобы выбрать подходящую надувную лодку</p>
                  <button onClick={() => { setIsCartOpen(false); setActiveTab('catalog'); }} className="text-xs text-amber-400 font-bold underline mt-3 inline-block">Перейти в каталог</button>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {/* DETAIL MODAL WINDOW FOR SELECTED BOAT */}
      {isDetailModalOpen && selectedProduct && (
        <div id="detail-modal-backdrop" className="fixed inset-0 bg-slate-950/80 z-50 backdrop-blur-sm flex items-center justify-center p-4">
          <div id="detail-modal" className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl p-6 relative space-y-6">
            <button onClick={() => setIsDetailModalOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-950/50 p-1.5 rounded-lg">
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              <div className="h-56 md:h-64 rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-black text-white">{selectedProduct.name}</h3>
                  <span className="text-[10px] bg-amber-500/10 border border-amber-500/20 text-amber-400 font-bold px-2 py-0.5 rounded mt-1.5 inline-block">
                    {categories.find(c => c.id === selectedProduct.categoryId)?.name || 'Лодки ПВХ'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs bg-slate-950 p-3 rounded-xl border border-slate-800 text-slate-300">
                  <div>
                    <span className="text-slate-500 block text-[9px] uppercase tracking-wider font-extrabold">Длина лодки</span>
                    <span className="font-bold text-white text-xs">{selectedProduct.length} м</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[9px] uppercase tracking-wider font-extrabold">Мощность мотора</span>
                    <span className="font-bold text-white text-xs">
                      {selectedProduct.power > 0 ? `до ${selectedProduct.power} л.с.` : 'весельная'}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">{selectedProduct.description}</p>
                
                <div className="border-t border-slate-800 pt-4 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] text-slate-500 block font-bold uppercase tracking-wider">Цена в салоне</span>
                    <span className="text-2xl font-black text-amber-500">{selectedProduct.price.toLocaleString('ru-RU')} BYN</span>
                  </div>
                  <button 
                    onClick={() => { handleAddToCart(selectedProduct); setIsDetailModalOpen(false); }}
                    className="bg-amber-600 hover:bg-amber-500 text-slate-950 font-black px-6 py-3 rounded-xl text-xs"
                  >
                    В корзину
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LOGIN MODAL */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 z-50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6 relative space-y-4">
            <button onClick={() => setIsLoginModalOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-black text-white">Вход в кабинет клиента</h3>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-slate-400">Email</label>
                <input 
                  type="email" 
                  required
                  placeholder="vasily@aquamarin.by" 
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-slate-400">Пароль</label>
                <input 
                  type="password" 
                  required
                  placeholder="******" 
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                />
              </div>
              <button type="submit" className="w-full bg-amber-600 hover:bg-amber-500 text-slate-950 font-black py-2.5 rounded-xl text-xs">
                Войти
              </button>
            </form>
          </div>
        </div>
      )}

      {/* REGISTER MODAL */}
      {isRegisterModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 z-50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6 relative space-y-4">
            <button onClick={() => setIsRegisterModalOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-black text-white">Регистрация в клубе «АкваМарин»</h3>
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-slate-400">Ваше имя</label>
                <input 
                  type="text" 
                  required
                  placeholder="Александр" 
                  value={registerName}
                  onChange={(e) => setRegisterName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-slate-400">Email</label>
                <input 
                  type="email" 
                  required
                  placeholder="your-email@mail.ru" 
                  value={registerEmail}
                  onChange={(e) => setRegisterEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-slate-400">Аватар</label>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, 'avatar')}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase text-slate-400">Пароль</label>
                <input 
                  type="password" 
                  required
                  placeholder="******" 
                  value={registerPassword}
                  onChange={(e) => setRegisterPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                />
              </div>
              <button type="submit" className="w-full bg-amber-600 hover:bg-amber-500 text-slate-950 font-black py-2.5 rounded-xl text-xs">
                Создать аккаунт
              </button>
            </form>
          </div>
        </div>
      )}

      {/* EDIT / CREATE PRODUCT MODAL */}
      {isProductModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 z-50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-2xl p-6 relative space-y-4 max-h-[90vh] overflow-y-auto">
            <button onClick={() => setIsProductModalOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-black text-white">
              {editingProduct ? 'Редактировать лодку ПВХ' : 'Добавить новую лодку'}
            </h3>
            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs font-medium">
              <div className="space-y-1">
                <label className="block text-[10px] font-bold uppercase text-slate-400">Наименование лодки</label>
                <input 
                  type="text" 
                  required
                  placeholder="Пример: Колибри К-240Т"
                  value={prodName}
                  onChange={(e) => setProdName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-bold uppercase text-slate-400">Описание / Особенности</label>
                <textarea 
                  required
                  placeholder="Введите полное описание лодки, ее комплектации и преимуществ..."
                  value={prodDescription}
                  rows={3}
                  onChange={(e) => setProdDescription(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold uppercase text-slate-400">Категория</label>
                  <select 
                    value={prodCategoryId}
                    onChange={(e) => setProdCategoryId(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none"
                  >
                    {categories.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold uppercase text-slate-400">Цена (BYN)</label>
                  <input 
                    type="number" 
                    required
                    placeholder="990"
                    value={prodPrice || ''}
                    onChange={(e) => setProdPrice(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold uppercase text-slate-400">Длина (в метрах)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    required
                    placeholder="3.2"
                    value={prodLength || ''}
                    onChange={(e) => setProdLength(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold uppercase text-slate-400">Макс. мотор (л.с., 0 если гребная)</label>
                  <input 
                    type="number" 
                    required
                    placeholder="15"
                    value={prodPower || 0}
                    onChange={(e) => setProdPower(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-bold uppercase text-slate-400">Изображение лодки (Загрузить локально)</label>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, 'boat')}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none"
                />
                <p className="text-[9px] text-slate-500">Либо укажите URL ссылку на картинку:</p>
                <input 
                  type="text" 
                  placeholder="https://..."
                  value={prodImage}
                  onChange={(e) => setProdImage(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none"
                />
              </div>

              <button type="submit" className="w-full bg-amber-600 hover:bg-amber-500 text-slate-950 font-black py-3 rounded-xl text-xs">
                Сохранить лодку в реестр
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
