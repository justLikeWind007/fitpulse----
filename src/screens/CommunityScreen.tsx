import { motion } from 'motion/react';
import { MessageSquare, Heart, Share2 } from 'lucide-react';

const POSTS = [
  {
    id: 1,
    user: 'Coach Mike',
    avatar: 'https://picsum.photos/seed/mike/100/100',
    time: '2小时前',
    content: '今天的 Body Pump 大家都太棒了！核心力量肉眼可见的提升 💪 记得课后补充蛋白质！',
    image: 'https://picsum.photos/seed/gym1/600/400',
    likes: 42,
    comments: 12
  },
  {
    id: 2,
    user: 'FitPulse Official',
    avatar: 'https://picsum.photos/seed/logo/100/100',
    time: '5小时前',
    content: '📢 新课预告：下周一晚 20:00 新增《空中瑜伽》体验课，限额 10 人，手慢无！',
    image: null,
    likes: 128,
    comments: 45
  },
  {
    id: 3,
    user: 'Sarah Yoga',
    avatar: 'https://picsum.photos/seed/sarah/100/100',
    time: '昨天',
    content: '早安🧘‍♀️ 呼吸，感受当下的力量。',
    image: 'https://picsum.photos/seed/yoga/600/600',
    likes: 89,
    comments: 8
  }
];

export default function CommunityScreen() {
  return (
    <div className="pb-24 pt-14 px-0 bg-dark-bg min-h-full">
      <div className="px-6 mb-6">
        <h1 className="text-2xl font-bold text-white">社区动态</h1>
      </div>

      <div className="space-y-6">
        {POSTS.map((post, i) => (
          <motion.div 
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="border-b border-white/5 pb-6 last:border-0"
          >
            <div className="px-6 flex items-center mb-3">
              <img src={post.avatar} alt={post.user} className="w-10 h-10 rounded-full mr-3 object-cover" referrerPolicy="no-referrer" />
              <div>
                <h3 className="text-white font-medium text-sm">{post.user}</h3>
                <p className="text-white/40 text-xs">{post.time}</p>
              </div>
            </div>

            <div className="px-6 mb-3">
              <p className="text-white/90 text-sm leading-relaxed">{post.content}</p>
            </div>

            {post.image && (
              <div className="mb-4">
                <img src={post.image} alt="Post" className="w-full h-64 object-cover" referrerPolicy="no-referrer" />
              </div>
            )}

            <div className="px-6 flex items-center space-x-6">
              <button className="flex items-center space-x-1 text-white/60 hover:text-neon-green transition-colors">
                <Heart size={18} />
                <span className="text-xs">{post.likes}</span>
              </button>
              <button className="flex items-center space-x-1 text-white/60 hover:text-white transition-colors">
                <MessageSquare size={18} />
                <span className="text-xs">{post.comments}</span>
              </button>
              <button className="flex items-center space-x-1 text-white/60 hover:text-white transition-colors ml-auto">
                <Share2 size={18} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
