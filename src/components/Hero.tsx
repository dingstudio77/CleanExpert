import { motion } from 'motion/react';
import { ArrowRight, Loader2 } from 'lucide-react';

interface HeroProps {
  onBookNow: () => void;
  isLoggingIn?: boolean;
}

export default function Hero({ onBookNow, isLoggingIn }: HeroProps) {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=2000"
          alt="Cleaning Background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-mint-200 font-bold tracking-[0.2em] mb-4 uppercase text-sm">CleanExpert Service</p>
          <h1 className="text-4xl md:text-7xl font-bold mb-6 leading-tight">
            매주 찾아가는<br />
            <span className="text-mint-200">청소 구독 서비스</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl mx-auto leading-relaxed">
            매주, 집으로 찾아가는 프리미엄 청소 정기구독 서비스!<br />
            특별한 교육을 수료한 청소 전문가가 당신의 집을 깨끗하게 관리해 드립니다.
          </p>
          
          <button
            onClick={onBookNow}
            disabled={isLoggingIn}
            className="inline-flex items-center gap-2 px-10 py-5 bg-mint-500 text-white rounded-full font-bold text-xl hover:bg-mint-600 transition-all shadow-2xl shadow-mint-900/20 group disabled:opacity-50"
          >
            {isLoggingIn ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                로그인 중...
              </>
            ) : (
              <>
                정기구독 서비스 신청하기
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </motion.div>
      </div>

      {/* Bottom Wave Decor */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent z-10" />
    </section>
  );
}
