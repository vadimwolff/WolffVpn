import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Infinity as InfinityIcon, 
  Zap, 
  EyeOff,
  MapPin,
  Activity,
  Shield,
  Wifi,
  ChevronDown,
  Power,
  CheckCircle2,
  Lock,
  Crown,
  X,
  Apple,
  Smartphone,
  Monitor,
  Download
} from 'lucide-react';
import { locations, features } from './data';
import { Location } from './types';

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: Array<string>;
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed',
    platform: string
  }>;
  prompt(): Promise<void>;
}

declare global {
  interface WindowEventMap {
    beforeinstallprompt: BeforeInstallPromptEvent;
  }
}

const iconMap: Record<string, React.ElementType> = {
  'shield-check': ShieldCheck,
  'infinity': InfinityIcon,
  'zap': Zap,
  'eye-off': EyeOff,
};

type ConnectionStatus = 'disconnected' | 'connecting' | 'connected';

export default function App() {
  const [status, setStatus] = useState<ConnectionStatus>('disconnected');
  const [selectedLocation, setSelectedLocation] = useState<Location>(locations[0]);
  const [isLocationSelectorOpen, setIsLocationSelectorOpen] = useState(false);
  const [connectionTime, setConnectionTime] = useState(0);
  const [isProUser, setIsProUser] = useState(false);
  const [showPricingModal, setShowPricingModal] = useState(false);
  const [showInstallHelp, setShowInstallHelp] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const handler = (e: BeforeInstallPromptEvent) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleDownload = async (platform: string) => {
    if (platform === 'ios') {
      setShowInstallHelp(true);
      return;
    }

    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
      }
    } else {
      setShowInstallHelp(true);
    }
  };

  // Timer for connected state
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (status === 'connected') {
      interval = setInterval(() => {
        setConnectionTime((prev) => prev + 1);
      }, 1000);
    } else {
      setConnectionTime(0);
    }
    return () => clearInterval(interval);
  }, [status]);

  const toggleConnection = () => {
    if (status === 'disconnected') {
      setStatus('connecting');
      setTimeout(() => {
        setStatus('connected');
      }, 2500); // Simulate connection delay
    } else if (status === 'connected') {
      setStatus('disconnected');
    }
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const selectLocation = (loc: Location) => {
    if (loc.isPremium && !isProUser) {
      setIsLocationSelectorOpen(false);
      setShowPricingModal(true);
      return;
    }

    if (status !== 'connecting') {
      setSelectedLocation(loc);
      setIsLocationSelectorOpen(false);
      setStatus('disconnected');
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-200 font-sans selection:bg-brand-500/30">
      
      {/* Pricing Modal */}
      <AnimatePresence>
        {showPricingModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPricingModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-[#121214] border border-brand-500/30 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="absolute top-0 right-0 p-4 z-20">
                <button onClick={() => setShowPricingModal(false)} className="text-slate-400 hover:text-white transition-colors bg-black/20 rounded-full p-1 backdrop-blur-md">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="absolute -top-24 -right-24 w-48 h-48 bg-brand-500/20 blur-3xl rounded-full pointer-events-none"></div>

              <div className="relative z-10 flex flex-col items-center text-center p-6 sm:p-8 overflow-y-auto no-scrollbar">
                <div className="w-16 h-16 bg-gradient-to-br from-brand-500 to-amber-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-brand-500/20 shrink-0">
                  <Crown className="w-8 h-8 text-white" />
                </div>
                
                <h2 className="text-3xl font-display font-bold text-white mb-2">WolffVPN PRO</h2>
                <p className="text-slate-400 mb-8 max-w-sm">Откройте полный доступ ко всем функциям и серверам для максимальной свободы.</p>

                <div className="w-full space-y-4 mb-8 text-left">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-500 flex-shrink-0" />
                    <span className="text-sm">Эксклюзивные локации (США, Япония, UK и др.)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-500 flex-shrink-0" />
                    <span className="text-sm">Максимальная скорость (до 10 Гбит/с)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-500 flex-shrink-0" />
                    <span className="text-sm">Оптимизация для 4K Netflix, YouTube, Twitch</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-500 flex-shrink-0" />
                    <span className="text-sm">Приоритетная поддержка 24/7</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 w-full mb-8">
                  <button className="flex flex-col items-center justify-center p-4 rounded-xl border border-white/10 hover:border-brand-500/50 bg-white/5 transition-all">
                    <span className="text-sm text-slate-400 mb-1">1 Месяц</span>
                    <span className="text-xl font-bold text-white">290 ₽</span>
                  </button>
                  <button className="relative flex flex-col items-center justify-center p-4 rounded-xl border-2 border-brand-500 bg-brand-500/10 transition-all overflow-hidden">
                    <div className="absolute top-0 right-0 bg-brand-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-bl-lg">ВЫГОДНО</div>
                    <span className="text-sm text-brand-300 mb-1">1 Год</span>
                    <span className="text-xl font-bold text-white">190 ₽ <span className="text-xs text-slate-400 font-normal">/мес</span></span>
                  </button>
                </div>

                <button 
                  onClick={() => {
                    setIsProUser(true);
                    setShowPricingModal(false);
                  }}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 font-bold text-white shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 transition-shadow"
                >
                  Оформить подписку
                </button>
                <p className="text-xs text-slate-500 mt-4">Без привязки карты. Оплата в крипте или картой РФ.</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Install Help Modal */}
      <AnimatePresence>
        {showInstallHelp && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowInstallHelp(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-[#121214] border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="absolute top-0 right-0 p-4 z-20">
                <button onClick={() => setShowInstallHelp(false)} className="text-slate-400 hover:text-white transition-colors bg-black/20 rounded-full p-1 backdrop-blur-md">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="relative z-10 p-6 sm:p-8 overflow-y-auto no-scrollbar">
                <div className="w-12 h-12 bg-brand-500/20 rounded-2xl flex items-center justify-center mb-6 shrink-0">
                  <Download className="w-6 h-6 text-brand-500" />
                </div>
                <h2 className="text-2xl font-display font-bold text-white mb-2">Установка приложения</h2>
                <p className="text-slate-400 mb-6">Поскольку вы находитесь в браузере, установка происходит напрямую на домашний экран (технология PWA).</p>
                
                <div className="space-y-4">
                  <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <h3 className="text-white font-medium flex items-center gap-2 mb-2"><Apple className="w-4 h-4"/> iOS & iPadOS</h3>
                    <p className="text-sm text-slate-400">Нажмите иконку <b>Поделиться</b> в нижней панели Safari и выберите <b>"На экран «Домой»"</b>.</p>
                  </div>
                  <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <h3 className="text-white font-medium flex items-center gap-2 mb-2"><Smartphone className="w-4 h-4"/> Android</h3>
                    <p className="text-sm text-slate-400">Нажмите на меню (три точки) в настройках браузера Chrome и выберите <b>"Добавить на главный экран"</b>.</p>
                  </div>
                  <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <h3 className="text-white font-medium flex items-center gap-2 mb-2"><Monitor className="w-4 h-4"/> Windows / macOS</h3>
                    <p className="text-sm text-slate-400">Нажмите на <b>иконку установки</b> в правой части адресной строки вашего браузера (кнопка загрузки).</p>
                  </div>
                </div>
                
                <button 
                  onClick={() => setShowInstallHelp(false)}
                  className="w-full mt-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 font-medium text-white transition-colors"
                >
                  Понятно
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#0a0a0c]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white">
            <Shield className="w-6 h-6 text-brand-500" />
            <span className="font-display font-bold text-xl tracking-tight">WolffVPN</span>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium">
            <span className="hidden sm:flex text-emerald-400 items-center gap-1.5 bg-emerald-400/10 px-3 py-1 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Сеть доступна в РФ
            </span>
            {!isProUser ? (
              <button 
                onClick={() => setShowPricingModal(true)}
                className="bg-brand-500/10 text-brand-400 hover:bg-brand-500/20 px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
              >
                <Crown className="w-4 h-4" />
                <span>PRO</span>
              </button>
            ) : (
              <div className="bg-amber-500/10 text-amber-500 px-4 py-2 rounded-lg flex items-center gap-2">
                <Crown className="w-4 h-4" />
                <span>PRO Активен</span>
              </div>
            )}
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-[calc(100vh-140px)]">
          
          {/* Left Column: Copy */}
          <div className="order-2 lg:order-1 pt-4 lg:pt-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight text-white mb-6">
                Свободный интернет. <br className="hidden lg:block"/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-cyan-400">
                  Без ограничений.
                </span>
              </h1>
              <p className="text-base sm:text-xl text-slate-400 mb-8 sm:mb-10 max-w-xl">
                WolffVPN — это быстрый и безопасный VPN со свободным доступом к сети. 
                Используйте полностью бесплатные базовые серверы навсегда, или переходите на PRO для максимума возможностей.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mb-10 sm:mb-12">
                {features.map((feature, idx) => {
                  const Icon = iconMap[feature.icon] || Shield;
                  return (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                      className="p-5 rounded-2xl bg-white/[0.03] border border-white/5"
                    >
                      <Icon className="w-6 h-6 text-brand-500 mb-4" />
                      <h3 className="text-white font-medium mb-2">{feature.title}</h3>
                      <p className="text-sm text-slate-400 leading-relaxed">{feature.description}</p>
                    </motion.div>
                  );
                })}
              </div>

              {/* App Downloads */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="bg-white/[0.02] border border-white/5 rounded-3xl p-6 backdrop-blur-sm"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-brand-500/20 flex items-center justify-center shrink-0">
                      <Download className="w-5 h-5 text-brand-400 relative top-px" />
                    </div>
                    <div>
                      <h3 className="text-white font-medium text-lg">Установить приложение</h3>
                      <p className="text-sm text-slate-400">Единый аккаунт для всех устройств</p>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  {[
                    { id: 'ios', name: 'iOS / Mac', icon: Apple, color: 'text-slate-100' },
                    { id: 'android', name: 'Android', icon: Smartphone, color: 'text-emerald-400' },
                    { id: 'windows', name: 'Windows', icon: Monitor, color: 'text-cyan-400' }
                  ].map((platform) => {
                    return (
                      <button 
                        key={platform.id}
                        onClick={() => handleDownload(platform.id)}
                        className="relative overflow-hidden flex flex-col items-center justify-center gap-2.5 bg-white/5 hover:bg-white/10 border border-white/5 p-4 rounded-2xl transition-all hover:scale-105 active:scale-95"
                      >
                        <platform.icon className={`w-6 h-6 relative z-10 ${platform.color}`} />
                        <span className="text-[11px] sm:text-xs font-semibold text-slate-300 relative z-10 text-center leading-tight">
                          {platform.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Column: App UI Simulation */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full max-w-sm relative"
            >
              <div className="absolute -inset-1 bg-gradient-to-br from-brand-500/20 to-cyan-400/20 rounded-[2.5rem] blur-xl opacity-50"></div>
              
              <div className="relative bg-[#121214] border border-white/5 shadow-2xl rounded-[2rem] p-6 sm:p-8 overflow-hidden">
                {/* Status Indicator */}
                <div className="flex justify-between items-center mb-10 sm:mb-12">
                  <span className="text-sm font-medium text-slate-400">Статус</span>
                  <div className="flex items-center gap-2 border border-white/5 bg-white/5 px-3 py-1.5 rounded-full backdrop-blur-sm">
                    {status === 'connected' ? (
                      <>
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        <span className="text-emerald-400 text-xs font-semibold uppercase tracking-wider">Защищено</span>
                      </>
                    ) : status === 'connecting' ? (
                      <>
                        <Activity className="w-4 h-4 text-amber-400 animate-pulse" />
                        <span className="text-amber-400 text-xs font-semibold uppercase tracking-wider">Установка VPN туннеля...</span>
                      </>
                    ) : (
                      <>
                        <Shield className="w-4 h-4 text-slate-400" />
                        <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Отключен</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Big Connect Button */}
                <div className="flex justify-center mb-12 relative">
                  {/* Ripples when connected */}
                  {status === 'connected' && (
                    <div className="absolute inset-0 flex items-center justify-center">
                       <motion.div
                          animate={{ scale: [1, 2], opacity: [0.5, 0] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                          className="absolute w-32 h-32 rounded-full border border-emerald-500/30"
                       />
                       <motion.div
                          animate={{ scale: [1, 2.5], opacity: [0.3, 0] }}
                          transition={{ duration: 2, delay: 0.5, repeat: Infinity, ease: "easeOut" }}
                          className="absolute w-32 h-32 rounded-full border border-emerald-500/20"
                       />
                    </div>
                  )}

                  <motion.button
                    onClick={toggleConnection}
                    disabled={status === 'connecting'}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative z-10 w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500 shadow-[0_0_40px_rgba(0,0,0,0.5)] ${
                      status === 'connected' 
                        ? 'bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-emerald-500/20' 
                        : status === 'connecting'
                        ? 'bg-gradient-to-br from-amber-400 to-amber-600 shadow-amber-500/20'
                        : 'bg-gradient-to-br from-brand-500 to-brand-600 shadow-brand-500/20 hover:shadow-brand-500/40'
                    }`}
                  >
                    <Power className={`w-12 h-12 text-white ${status === 'connecting' ? 'animate-pulse' : ''}`} />
                  </motion.button>
                </div>

                {/* Connection Stats */}
                <div className="h-12 flex justify-center items-center mb-8">
                  <AnimatePresence mode="wait">
                    {status === 'connected' ? (
                      <motion.div 
                        key="stats"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex gap-8 text-center"
                      >
                        <div>
                          <div className="text-2xl font-mono text-white mb-1">{formatTime(connectionTime)}</div>
                          <div className="text-xs text-slate-400 uppercase tracking-wider font-medium">Время</div>
                        </div>
                        <div className="w-px bg-white/10"></div>
                        <div>
                          <div className="text-2xl font-mono text-white mb-1">{selectedLocation.ping}</div>
                          <div className="text-xs text-slate-400 uppercase tracking-wider font-medium">Пинг (ms)</div>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="hint"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-slate-500 text-sm"
                      >
                        Нажмите для защиты соединения
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Location Selector */}
                <div className="relative z-20">
                  <button 
                    onClick={() => setIsLocationSelectorOpen(!isLocationSelectorOpen)}
                    disabled={status === 'connecting'}
                    className={`w-full bg-white/5 border border-white/5 hover:bg-white/10 rounded-xl px-4 py-4 flex items-center justify-between transition-colors ${status === 'connecting' ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">{selectedLocation.flag}</div>
                      <div className="text-left">
                        <div className="text-white font-medium text-sm flex items-center gap-2">
                          {selectedLocation.country}
                          {selectedLocation.isPremium && <Crown className="w-3 h-3 text-amber-500" />}
                        </div>
                        <div className="text-slate-400 text-xs">{selectedLocation.city}</div>
                      </div>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${isLocationSelectorOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {isLocationSelectorOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute bottom-full left-0 right-0 mb-2 bg-[#1a1a1f] border border-white/10 rounded-xl shadow-2xl overflow-hidden"
                      >
                        <div className="max-h-64 overflow-y-auto no-scrollbar py-2">
                          {locations.map(loc => {
                            const isLocked = loc.isPremium && !isProUser;
                            
                            return (
                              <button
                                key={loc.id}
                                onClick={() => selectLocation(loc)}
                                className={`w-full px-4 py-3 flex items-center justify-between hover:bg-white/5 transition-colors ${loc.id === selectedLocation.id ? 'bg-white/5' : ''} ${isLocked ? 'opacity-75' : ''}`}
                              >
                                <div className="flex items-center gap-3">
                                  <span className="text-xl">{loc.flag}</span>
                                  <div className="text-left text-sm">
                                    <div className={`flex items-center gap-2 ${loc.id === selectedLocation.id ? 'text-white' : 'text-slate-300'}`}>
                                      {loc.country}
                                      {loc.isPremium && <Crown className="w-3 h-3 text-amber-500" />}
                                    </div>
                                  </div>
                                </div>
                                
                                {isLocked ? (
                                  <Lock className="w-4 h-4 text-slate-500" />
                                ) : loc.id === selectedLocation.id ? (
                                  <CheckCircle2 className="w-5 h-5 text-brand-500" />
                                ) : (
                                  <div className="flex items-center gap-1.5">
                                    <Wifi className={`w-4 h-4 ${loc.load < 50 ? 'text-emerald-400' : 'text-amber-400'}`} />
                                    <span className="text-xs text-slate-400">{loc.ping}ms</span>
                                  </div>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </div>
            </motion.div>
          </div>

        </div>
      </main>

    </div>
  );
}

