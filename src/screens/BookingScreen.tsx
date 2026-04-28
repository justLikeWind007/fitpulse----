import { useState } from 'react';
import { motion } from 'motion/react';
import { format, addDays, isSameDay } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { Search, Filter, Clock, User, Zap, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

// Mock Data
const CLASSES = [
  { id: 1, name: 'Body Pump 核心轰炸', time: '18:00', duration: '60min', coach: 'Mike', spots: 2, type: 'strength', intensity: 5 },
  { id: 2, name: 'Hatha Yoga 哈他瑜伽', time: '19:15', duration: '60min', coach: 'Sarah', spots: 8, type: 'yoga', intensity: 2 },
  { id: 3, name: 'HIIT 极速燃脂', time: '20:30', duration: '45min', coach: 'Alex', spots: 0, type: 'cardio', intensity: 5 },
  { id: 4, name: 'Pilates 普拉提', time: '12:00', duration: '60min', coach: 'Linda', spots: 5, type: 'yoga', intensity: 3 },
  { id: 5, name: 'Boxing 搏击操', time: '14:00', duration: '50min', coach: 'Tyson', spots: 12, type: 'cardio', intensity: 4 },
];

const DATES = Array.from({ length: 14 }, (_, i) => addDays(new Date(), i));

export default function BookingScreen() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  const [bookingId, setBookingId] = useState<number | null>(null);

  const handleBook = (id: number) => {
    setBookingId(id);
    setTimeout(() => {
      setBookingId(null);
      // In a real app, this would update the backend
      alert('预约成功！请准时参加课程。');
    }, 1500);
  };

  // Simulate loading when date changes
  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setLoading(true);
    setTimeout(() => setLoading(false), 600);
  };

  return (
    <div className="h-full flex flex-col pt-14 bg-dark-bg">
      {/* Header & Filter */}
      <div className="px-6 pb-4 shrink-0 space-y-4 bg-dark-bg z-10">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white">课程预约</h1>
          <Button variant="ghost" size="icon" className="text-white/60">
            <Search size={20} />
          </Button>
        </div>
        
        {/* Date Picker */}
        <div className="flex space-x-3 overflow-x-auto no-scrollbar pb-2 -mx-6 px-6">
          {DATES.map((date, i) => {
            const isSelected = isSameDay(date, selectedDate);
            return (
              <button
                key={i}
                onClick={() => handleDateSelect(date)}
                className={`flex flex-col items-center justify-center min-w-[60px] h-[72px] rounded-2xl transition-all ${
                  isSelected 
                    ? 'bg-neon-green text-black scale-105 shadow-[0_0_15px_rgba(204,255,0,0.3)]' 
                    : 'bg-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                <span className="text-xs font-medium mb-1">{format(date, 'EEE', { locale: zhCN })}</span>
                <span className={`text-xl font-bold ${isSelected ? 'text-black' : 'text-white'}`}>
                  {format(date, 'd')}
                </span>
              </button>
            );
          })}
        </div>

        {/* Category Filter */}
        <div className="flex space-x-2 overflow-x-auto no-scrollbar -mx-6 px-6">
          {['全部', '力量', '有氧', '瑜伽', '舞蹈'].map((cat) => (
            <button
              key={cat}
              className="px-4 py-1.5 rounded-full text-xs font-medium bg-white/5 text-white/70 border border-white/10 whitespace-nowrap hover:bg-white/10 hover:text-white transition-colors"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Class List */}
      <div className="flex-1 overflow-y-auto px-6 pb-24 space-y-4">
        {loading ? (
          // Skeletons
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="w-full h-32 rounded-2xl bg-white/5 p-4 flex flex-col justify-between animate-pulse">
               <div className="flex justify-between">
                 <div className="w-20 h-6 bg-white/10 rounded" />
                 <div className="w-12 h-6 bg-white/10 rounded" />
               </div>
               <div className="w-40 h-8 bg-white/10 rounded" />
               <div className="flex gap-2">
                 <div className="w-16 h-4 bg-white/10 rounded" />
                 <div className="w-16 h-4 bg-white/10 rounded" />
               </div>
            </div>
          ))
        ) : (
          CLASSES.map((cls, index) => (
            <div key={cls.id} className="relative">
              {/* Background Swipe Actions */}
              <div className="absolute inset-0 bg-red-500/20 rounded-2xl flex justify-end items-center px-6 overflow-hidden">
                <div className="flex flex-col items-center justify-center text-red-500">
                  <Heart size={20} className="mb-1" />
                  <span className="text-[10px] font-bold tracking-widest">收藏</span>
                </div>
              </div>

              {/* Foreground Swipeable Card */}
              <motion.div
                drag="x"
                dragConstraints={{ left: -80, right: 0 }}
                dragElastic={0.1}
                whileTap={{ cursor: "grabbing" }}
                initial={{ opacity: 0, y: 20, x: 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group relative bg-card-bg border border-white/5 rounded-2xl p-5 hover:border-white/20 transition-colors cursor-grab active:cursor-grabbing"
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="border-white/20 text-white/80 font-mono">
                    {cls.time}
                  </Badge>
                  <span className="text-xs text-white/40">{cls.duration}</span>
                </div>
                {cls.spots <= 3 && cls.spots > 0 && (
                  <span className="text-xs text-red-500 font-bold animate-pulse">
                    仅剩 {cls.spots} 席
                  </span>
                )}
                {cls.spots === 0 && (
                  <span className="text-xs text-white/40 font-medium">
                    已满员
                  </span>
                )}
              </div>

              <h3 className="text-lg font-bold text-white mb-3">{cls.name}</h3>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center text-xs text-white/60">
                    <User size={14} className="mr-1" />
                    {cls.coach}
                  </div>
                  <div className="flex items-center text-xs text-white/60">
                    <Zap size={14} className="mr-1 text-neon-green" />
                    {'★'.repeat(cls.intensity)}
                  </div>
                </div>

                <Button 
                  size="sm" 
                  variant={cls.spots === 0 ? "outline" : "neon"}
                  disabled={cls.spots === 0 || bookingId === cls.id}
                  onClick={() => handleBook(cls.id)}
                  className={cls.spots === 0 ? "text-white/40 border-white/10" : "h-9 px-6"}
                >
                  {bookingId === cls.id ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      className="w-4 h-4 border-2 border-black border-t-transparent rounded-full"
                    />
                  ) : (
                    cls.spots === 0 ? "候补" : "预约"
                  )}
                </Button>
              </div>
            </motion.div>
            </div>
          ))
        )}
        
        <div className="h-8" /> {/* Spacer */}
      </div>
    </div>
  );
}
