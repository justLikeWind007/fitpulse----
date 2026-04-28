import { motion } from 'motion/react';
import { Bell, ChevronRight, Flame, Trophy, Clock, MapPin, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface HomeScreenProps {
  onBookClick: () => void;
  onCheckInClick: () => void;
}

export default function HomeScreen({ onBookClick, onCheckInClick }: HomeScreenProps) {
  return (
    <div className="pb-24 pt-14 px-6 space-y-8">
      {/* Header */}
      <header className="flex justify-between items-center">
        <div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl font-bold text-white"
          >
            早安, <span className="text-neon-green">Alex</span>
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="flex items-center space-x-2 text-white/60 text-sm mt-1"
          >
            <Flame size={14} className="text-orange-500" />
            <span>本周消耗 1,240 kcal</span>
          </motion.div>
        </div>
        <Button variant="ghost" size="icon" className="rounded-full bg-white/5 text-white">
          <Bell size={20} />
        </Button>
      </header>

      {/* Next Class Card */}
      <section>
        <div className="flex justify-between items-end mb-4">
          <h2 className="text-lg font-semibold text-white">下一节课</h2>
          <span className="text-xs text-neon-green">2小时后开始</span>
        </div>
        <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-white/10 overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Clock size={120} />
          </div>
          <CardContent className="p-5 relative z-10">
            <div className="flex justify-between items-start mb-6">
              <div>
                <Badge variant="neon" className="mb-2">今日 18:00</Badge>
                <h3 className="text-2xl font-bold text-white mb-1">Body Pump 核心轰炸</h3>
                <div className="flex items-center text-white/60 text-sm">
                  <MapPin size={14} className="mr-1" />
                  <span>Studio A • Coach Mike</span>
                </div>
              </div>
            </div>
            
            <div className="flex gap-3">
              <Button onClick={onCheckInClick} variant="neon" className="flex-1 h-10 text-sm">
                签到入场
              </Button>
              <Button variant="outline" className="flex-1 h-10 text-sm border-white/20 text-white hover:bg-white/10">
                查看详情
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Membership Status */}
      <section>
        <Card className="bg-electric-blue/10 border-electric-blue/20">
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-electric-blue text-xs font-bold uppercase tracking-wider mb-1">Pro Membership</p>
              <h3 className="text-xl font-bold text-white">年卡会员</h3>
              <p className="text-white/50 text-xs mt-1">有效期至 2026.12.31</p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-bold text-white">248</span>
              <p className="text-white/50 text-xs">剩余天数</p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Banner / Promotions */}
      <section>
        <h2 className="text-lg font-semibold text-white mb-4">最新活动</h2>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 -mx-6 px-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="min-w-[280px] h-[160px] rounded-2xl bg-white/5 relative overflow-hidden shrink-0">
               {/* Placeholder Image */}
               <img 
                 src={`https://picsum.photos/seed/fitness${i}/600/400`} 
                 alt="Promo" 
                 className="absolute inset-0 w-full h-full object-cover opacity-60"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent p-4 flex flex-col justify-end">
                 <Badge className="w-fit mb-2 bg-orange-500 hover:bg-orange-600 text-white border-none">限时特惠</Badge>
                 <h4 className="text-white font-bold">夏日燃脂挑战赛 Vol.{i}</h4>
                 <p className="text-white/70 text-xs">赢取万元大奖与私教课程</p>
               </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Actions */}
      <section className="grid grid-cols-2 gap-3">
        <Button onClick={onBookClick} className="h-auto py-4 flex flex-col items-start bg-white/5 hover:bg-white/10 border border-white/5">
          <div className="w-8 h-8 rounded-full bg-neon-green/20 flex items-center justify-center text-neon-green mb-2">
            <Calendar size={16} />
          </div>
          <span className="text-white font-medium">预约私教</span>
          <span className="text-white/40 text-xs">一对一专业指导</span>
        </Button>
        <Button className="h-auto py-4 flex flex-col items-start bg-white/5 hover:bg-white/10 border border-white/5">
          <div className="w-8 h-8 rounded-full bg-electric-blue/20 flex items-center justify-center text-electric-blue mb-2">
            <Trophy size={16} />
          </div>
          <span className="text-white font-medium">排行榜</span>
          <span className="text-white/40 text-xs">查看本周排名</span>
        </Button>
      </section>
    </div>
  );
}
