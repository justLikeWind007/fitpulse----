import { motion } from 'motion/react';
import { Settings, CreditCard, Heart, FileText, MessageCircle, ChevronRight, Award, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function ProfileScreen() {
  return (
    <div className="pb-24 pt-0 bg-dark-bg min-h-full">
      {/* Header Background */}
      <div className="h-48 bg-gradient-to-b from-white/10 to-dark-bg relative">
        <div className="absolute top-14 right-6">
          <Button variant="ghost" size="icon" className="text-white">
            <Settings size={24} />
          </Button>
        </div>
      </div>

      {/* Profile Info */}
      <div className="px-6 -mt-20 relative z-10">
        <div className="flex flex-col items-center mb-8">
          <div className="w-28 h-28 rounded-full border-4 border-dark-bg bg-gray-800 overflow-hidden mb-4 relative group">
             <img 
               src="https://picsum.photos/seed/avatar1/200/200" 
               alt="Avatar" 
               className="w-full h-full object-cover"
               referrerPolicy="no-referrer"
             />
             <div className="absolute bottom-0 w-full h-1/3 bg-black/50 flex items-center justify-center text-[10px] text-white backdrop-blur-sm">
                编辑
             </div>
          </div>
          <h1 className="text-2xl font-bold text-white">Alex Chen</h1>
          <p className="text-white/50 text-sm">加入 FitPulse 第 128 天</p>
        </div>

        {/* Stats / Gamification */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <Card className="bg-white/5 border-white/10">
            <CardContent className="p-4 flex flex-col items-center justify-center text-center">
              <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-500 mb-2">
                <TrendingUp size={20} />
              </div>
              <span className="text-2xl font-bold text-white">42</span>
              <span className="text-xs text-white/40">累计训练(小时)</span>
            </CardContent>
          </Card>
          <Card className="bg-white/5 border-white/10">
            <CardContent className="p-4 flex flex-col items-center justify-center text-center">
              <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-500 mb-2">
                <Award size={20} />
              </div>
              <span className="text-2xl font-bold text-white">12</span>
              <span className="text-xs text-white/40">获得勋章</span>
            </CardContent>
          </Card>
        </div>

        {/* Menu Grid */}
        <div className="bg-card-bg rounded-3xl p-2 grid grid-cols-3 gap-2 mb-6">
          {[
            { icon: CreditCard, label: '消费记录', color: 'text-blue-400' },
            { icon: Heart, label: '体测数据', color: 'text-pink-400' },
            { icon: FileText, label: '我的卡券', color: 'text-yellow-400' },
            { icon: MessageCircle, label: '联系客服', color: 'text-green-400' },
            { icon: FileText, label: '请假申请', color: 'text-white/60' },
            { icon: Settings, label: '更多设置', color: 'text-white/60' },
          ].map((item, i) => (
            <button key={i} className="flex flex-col items-center justify-center p-4 rounded-2xl hover:bg-white/5 transition-colors aspect-square">
              <item.icon size={24} className={`mb-2 ${item.color}`} />
              <span className="text-xs text-white/70">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-neon-green/20 to-electric-blue/20 p-6 border border-white/10 flex justify-between items-center">
            <div>
                <h3 className="text-white font-bold">邀请好友</h3>
                <p className="text-xs text-white/60 mt-1">各得 7 天会员时长</p>
            </div>
            <Button size="sm" variant="outline" className="border-white/20 text-white">
                去邀请
            </Button>
        </div>
      </div>
    </div>
  );
}
