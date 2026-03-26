import { Ticket, Users } from 'lucide-react';

export default function Promo() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Coupon Promo */}
          <div className="bg-mint-500 rounded-[40px] p-10 text-white flex items-center justify-between overflow-hidden relative">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-lg text-xs font-bold mb-4">
                <Ticket className="w-4 h-4" /> 첫 만남 기념
              </div>
              <h3 className="text-3xl font-bold mb-4">
                당신과의 첫만남을 기념하며,<br />
                특별한 할인쿠폰
              </h3>
              <p className="text-mint-100 text-sm">CleanExpert에 오신 것을 환영합니다! 첫 방문 고객님께 드리는 선물</p>
            </div>
            <div className="hidden lg:block relative z-10">
              <div className="w-32 h-32 bg-white rounded-full flex flex-col items-center justify-center text-mint-600 shadow-xl rotate-12">
                <span className="text-3xl font-black">25%</span>
                <span className="text-xs font-bold uppercase tracking-widest">OFF</span>
              </div>
            </div>
          </div>

          {/* Member Promo */}
          <div className="bg-slate-900 rounded-[40px] p-10 text-white flex items-center justify-between overflow-hidden relative">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-lg text-xs font-bold mb-4">
                <Users className="w-4 h-4" /> 인재 채용
              </div>
              <h3 className="text-3xl font-bold mb-4">
                CleanExpert와 함께할<br />
                멤버를 찾습니다!
              </h3>
              <p className="text-slate-400 text-sm">업계 최고 대우, CleanExpert와 함께할 특별한 멤버를 찾고 있습니다.</p>
            </div>
            <div className="hidden lg:block opacity-50">
               <Users className="w-32 h-32 text-mint-500" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
