export default function Pricing() {
  const plans = [
    {
      title: "주 1회",
      period: "1개월 이용권",
      desc: "CleanExpert 서비스를 체험하고 결정하세요",
      price: "8",
      color: "border-sky-500"
    },
    {
      title: "주 1회",
      period: "6개월 이용권",
      desc: "6개월 정기구독 시 특별한 할인이 시작됩니다!",
      price: "7.5",
      color: "border-orange-500"
    },
    {
      title: "주 2회",
      period: "1개월 이용권",
      desc: "고객님들이 가장 많이 추천하시는 일주일 2회 구독 이용권",
      price: "15",
      color: "border-mint-500"
    },
    {
      title: "주 2회",
      period: "6개월 이용권",
      desc: "특별한 할인을 더하다! CleanExpert 프리미엄 서비스",
      price: "12",
      color: "border-red-500"
    }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">CleanExpert 서비스요금 알아보기</h2>
          <p className="text-slate-500">합리적인 가격으로 만나는 프리미엄 청소 서비스</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, index) => (
            <div key={index} className={`bg-white p-8 rounded-2xl border-2 ${plan.color} flex flex-col items-center text-center shadow-sm hover:shadow-xl transition-all`}>
              <div className="text-lg font-bold text-slate-900 mb-1">{plan.title}</div>
              <div className="text-sm font-medium text-slate-500 mb-6">{plan.period}</div>
              <p className="text-xs text-slate-400 mb-8 h-10">{plan.desc}</p>
              <div className="flex items-baseline gap-1">
                <span className="text-sm font-bold">월</span>
                <span className="text-4xl font-black text-slate-900">{plan.price}</span>
                <span className="text-sm font-bold">만원</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
