import { Plus } from 'lucide-react';

export default function Services() {
  const services = [
    {
      title: "욕실청소",
      desc: "세면대, 욕조, 욕실 용품 살균 및 세척 서비스",
      img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "거실청소",
      desc: "소파 표면 살균 처리 및 바닥 세척 서비스",
      img: "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "아이방 청소",
      desc: "아이들 장난감 살균 및 침구 먼지 제거 서비스",
      img: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "다용도실 청소",
      desc: "베란다, 세탁실 등 찌든때 제거 서비스",
      img: "https://images.unsplash.com/photo-1584622781564-1d9876a13d00?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">CleanExpert 서비스 자세히보기</h2>
          <p className="text-slate-500">매주, 집으로 찾아가는 CleanExpert 정기구독 서비스! 장소별 청소 방법을 확인해 보세요.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden mb-6">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-mint-500 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity scale-50 group-hover:scale-100 duration-300">
                  <Plus className="w-6 h-6" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{service.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
