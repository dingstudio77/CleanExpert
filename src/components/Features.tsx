import { Smartphone, Calendar } from 'lucide-react';

interface FeaturesProps {
  onBookNow: () => void;
}

export default function Features({ onBookNow }: FeaturesProps) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* App Feature */}
          <div className="relative overflow-hidden rounded-[40px] bg-sky-500 p-10 text-white group">
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-4">
                CleanExpert 앱으로<br />
                편하고 쉽게!
              </h3>
              <p className="text-sky-100 mb-8 max-w-[240px]">
                모바일 앱으로 언제 어디서나 쉽게 서비스를 신청하고 관리하세요.
              </p>
              <button className="px-6 py-3 bg-white/20 backdrop-blur-md rounded-full font-bold text-sm hover:bg-white/30 transition-all flex items-center gap-2">
                앱 다운로드 <Smartphone className="w-4 h-4" />
              </button>
            </div>
            <div className="absolute right-[-20px] bottom-[-40px] w-64 h-80 bg-white/10 rounded-t-[40px] rotate-12 group-hover:rotate-6 transition-transform duration-500" />
          </div>

          {/* Schedule Feature */}
          <div className="relative overflow-hidden rounded-[40px] bg-orange-500 p-10 text-white group">
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-4">
                내가 원하는 날짜에<br />
                청소 서비스!
              </h3>
              <p className="text-orange-100 mb-8 max-w-[240px]">
                서비스 신청일 자유롭게 변경 가능! 바쁜 일정에도 걱정 마세요.
              </p>
              <button 
                onClick={onBookNow}
                className="px-6 py-3 bg-white/20 backdrop-blur-md rounded-full font-bold text-sm hover:bg-white/30 transition-all flex items-center gap-2"
              >
                서비스 날짜 설정하기 <Calendar className="w-4 h-4" />
              </button>
            </div>
            <div className="absolute right-[-20px] bottom-[-40px] w-64 h-80 bg-white/10 rounded-t-[40px] -rotate-12 group-hover:-rotate-6 transition-transform duration-500" />
          </div>
        </div>
      </div>
    </section>
  );
}
