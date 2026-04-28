import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [code, setCode] = useState('');
  const [step, setStep] = useState<'phone' | 'code'>('phone');
  const [isLoading, setIsLoading] = useState(false);

  const handleNext = () => {
    if (step === 'phone' && phoneNumber.length >= 10) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setStep('code');
      }, 800);
    } else if (step === 'code' && code.length >= 4) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        onLogin();
      }, 1000);
    }
  };

  return (
    <div className="h-full flex flex-col px-8 pt-32 pb-10 bg-dark-bg relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-[-10%] left-[-20%] w-96 h-96 bg-neon-green/10 rounded-full blur-3xl" />
      <div className="absolute bottom-[-10%] right-[-20%] w-96 h-96 bg-electric-blue/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 flex-1 flex flex-col"
      >
        <div className="mb-14">
          <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(204,255,0,0.1)]">
            <Activity className="text-neon-green w-8 h-8" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">FitPulse</h1>
          <p className="text-white/50 text-sm">唤醒你的身体，开启新生活</p>
        </div>

        <div className="space-y-6 flex-1">
          <AnimatePresence mode="wait">
            {step === 'phone' ? (
              <motion.div 
                key="phone"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div>
                  <label className="text-xs text-white/50 mb-2 block uppercase tracking-wider font-medium">手机号</label>
                  <div className="flex bg-white/5 border border-white/10 rounded-2xl overflow-hidden focus-within:border-neon-green/50 focus-within:bg-white/10 transition-colors">
                    <div className="px-5 py-4 border-r border-white/10 flex items-center text-white/70 font-medium font-mono">
                      +86
                    </div>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                      placeholder="请输入手机号"
                      className="flex-1 bg-transparent px-5 py-4 text-white outline-none placeholder:text-white/20 font-medium"
                      autoFocus
                    />
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="code"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div>
                  <label className="text-xs text-white/50 mb-2 block uppercase tracking-wider font-medium">验证码</label>
                  <input
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                    placeholder="请输入 4 位验证码"
                    className="w-full bg-white/5 border border-white/10 px-5 py-4 text-white outline-none placeholder:text-white/20 rounded-2xl focus:border-neon-green/50 focus:bg-white/10 transition-colors font-medium tracking-[0.2em]"
                    maxLength={4}
                    autoFocus
                  />
                  <p className="text-xs text-white/40 mt-3 flex items-center">
                    验证码已发送至 +86 {phoneNumber.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')}
                    <button 
                      className="ml-auto text-neon-green/80 hover:text-neon-green"
                      onClick={() => { setStep('phone'); setCode(''); }}
                    >
                      修改
                    </button>
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <Button 
            onClick={handleNext}
            variant="neon" 
            className="w-full h-14 rounded-2xl text-[15px] mt-8 overflow-hidden relative group"
            disabled={isLoading || (step === 'phone' ? phoneNumber.length < 10 : code.length < 4)}
          >
            {isLoading ? (
               <motion.div
                 animate={{ rotate: 360 }}
                 transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                 className="w-5 h-5 border-2 border-black border-t-transparent rounded-full"
               />
            ) : step === 'phone' ? (
              <span className="flex items-center font-bold">
                获取验证码 <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            ) : (
              <span className="font-bold">登录</span>
            )}
          </Button>
        </div>
      </motion.div>

      <div className="relative z-10 text-center pb-2">
        <p className="text-[10px] text-white/30">
          登录即代表同意 <a href="#" className="text-white/50 hover:text-white underline underline-offset-2">用户协议</a> 和 <a href="#" className="text-white/50 hover:text-white underline underline-offset-2">隐私政策</a>
        </p>
      </div>
    </div>
  );
}
