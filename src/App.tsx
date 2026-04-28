import { useState, useEffect } from 'react';
import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Calendar, Users, User, QrCode, X, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

// Screens
import HomeScreen from '@/screens/HomeScreen';
import BookingScreen from '@/screens/BookingScreen';
import CommunityScreen from '@/screens/CommunityScreen';
import ProfileScreen from '@/screens/ProfileScreen';
import LoginScreen from '@/screens/LoginScreen';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'book' | 'community' | 'profile'>('home');
  const [showCheckIn, setShowCheckIn] = useState(false);

  // Mock checking in state
  const [checkInStatus, setCheckInStatus] = useState<'idle' | 'scanning' | 'success'>('idle');

  useEffect(() => {
    if (showCheckIn) {
      setCheckInStatus('scanning');
      // Simulate scan success after 3 seconds
      const timer = setTimeout(() => {
        setCheckInStatus('success');
      }, 3000);
      return () => clearTimeout(timer);
    } else {
      setCheckInStatus('idle');
    }
  }, [showCheckIn]);

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen onBookClick={() => setActiveTab('book')} onCheckInClick={() => setShowCheckIn(true)} />;
      case 'book':
        return <BookingScreen />;
      case 'community':
        return <CommunityScreen />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return <HomeScreen onBookClick={() => setActiveTab('book')} onCheckInClick={() => setShowCheckIn(true)} />;
    }
  };

  return (
    <div className="min-h-screen w-full bg-black flex justify-center items-center p-0 sm:p-4 md:p-8">
      {/* Mobile Container */}
      <div className="w-full h-[100dvh] sm:h-[844px] sm:w-[390px] bg-dark-bg sm:rounded-[40px] relative overflow-hidden shadow-2xl border-0 sm:border-[8px] border-gray-900 flex flex-col">
        
        {/* Dynamic Island / Notch Placeholder (Desktop only visual) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[35px] bg-black rounded-b-[20px] z-50 hidden sm:block"></div>

        {/* Status Bar Placeholder */}
        <div className="w-full h-12 shrink-0 z-40 bg-gradient-to-b from-black/80 to-transparent absolute top-0 pointer-events-none"></div>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto no-scrollbar relative bg-dark-bg">
          <AnimatePresence mode="wait">
            {!isAuthenticated ? (
              <motion.div
                key="login"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.98 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 z-50 bg-dark-bg"
              >
                <LoginScreen onLogin={() => setIsAuthenticated(true)} />
              </motion.div>
            ) : (
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="h-full"
              >
                {renderScreen()}
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Bottom Navigation */}
        <AnimatePresence>
          {isAuthenticated && (
            <motion.nav 
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="h-[88px] bg-black/90 backdrop-blur-lg border-t border-white/10 flex items-start justify-around pt-4 px-2 shrink-0 z-40 pb-8 absolute bottom-0 w-full"
            >
              <NavButton 
                active={activeTab === 'home'} 
                onClick={() => setActiveTab('home')} 
                icon={<Home size={24} />} 
                label="首页" 
              />
              <NavButton 
                active={activeTab === 'book'} 
                onClick={() => setActiveTab('book')} 
                icon={<Calendar size={24} />} 
                label="约课" 
              />
              
              {/* Floating Check-in Button in Center */}
              <div className="relative -top-8">
                <button 
                  onClick={() => setShowCheckIn(true)}
                  className="w-16 h-16 rounded-full bg-neon-green text-black flex items-center justify-center shadow-[0_0_20px_rgba(204,255,0,0.4)] hover:scale-105 transition-transform active:scale-95"
                >
                  <QrCode size={28} />
                </button>
              </div>

              <NavButton 
                active={activeTab === 'community'} 
                onClick={() => setActiveTab('community')} 
                icon={<Users size={24} />} 
                label="动态" 
              />
              <NavButton 
                active={activeTab === 'profile'} 
                onClick={() => setActiveTab('profile')} 
                icon={<User size={24} />} 
                label="我的" 
              />
            </motion.nav>
          )}
        </AnimatePresence>

        {/* Check-in Modal */}
        <AnimatePresence>
          {showCheckIn && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 bg-black/95 backdrop-blur-sm flex flex-col items-center justify-center p-6"
            >
              <button 
                onClick={() => setShowCheckIn(false)}
                className="absolute top-12 right-6 text-white/60 hover:text-white"
              >
                <X size={32} />
              </button>

              <div className="w-full max-w-[300px] aspect-square bg-white rounded-3xl p-4 flex items-center justify-center relative overflow-hidden">
                {checkInStatus === 'success' ? (
                  <motion.div 
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex flex-col items-center text-green-600"
                  >
                    <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-4">
                      <Check size={48} />
                    </div>
                    <span className="text-xl font-bold">签到成功</span>
                  </motion.div>
                ) : (
                  <>
                    <div className="w-full h-full bg-black rounded-xl relative">
                        {/* Mock QR Code Pattern */}
                        <div className="absolute inset-2 grid grid-cols-6 grid-rows-6 gap-1 opacity-90">
                            {Array.from({ length: 36 }).map((_, i) => (
                                <div key={i} className={cn("bg-white rounded-sm", Math.random() > 0.5 ? "opacity-100" : "opacity-0")} />
                            ))}
                        </div>
                        {/* Corner Markers */}
                        <div className="absolute top-2 left-2 w-12 h-12 border-4 border-white rounded-lg"></div>
                        <div className="absolute top-2 right-2 w-12 h-12 border-4 border-white rounded-lg"></div>
                        <div className="absolute bottom-2 left-2 w-12 h-12 border-4 border-white rounded-lg"></div>
                    </div>
                    
                    {/* Scan Line Animation */}
                    <motion.div 
                      className="absolute top-0 left-0 w-full h-1 bg-neon-green shadow-[0_0_15px_#ccff00]"
                      animate={{ top: ['0%', '100%', '0%'] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                    />
                  </>
                )}
              </div>

              <div className="mt-8 text-center space-y-2">
                <h2 className="text-2xl font-bold text-white">
                    {checkInStatus === 'success' ? '欢迎回来!' : '扫码签到'}
                </h2>
                <p className="text-white/50">
                    {checkInStatus === 'success' ? '祝您训练愉快' : '请将二维码对准闸机扫描口'}
                </p>
              </div>

              {checkInStatus === 'idle' || checkInStatus === 'scanning' ? (
                 <div className="mt-8 text-neon-green text-sm animate-pulse">
                    二维码每 60 秒自动刷新
                 </div>
              ) : null}

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center space-y-1 w-16 transition-colors",
        active ? "text-neon-green" : "text-white/40 hover:text-white/70"
      )}
    >
      <div className="relative">
        {icon}
        {active && (
          <motion.div 
            layoutId="nav-indicator"
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-neon-green"
          />
        )}
      </div>
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
}
