import { Star, Quote } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      name: "김지수",
      content: "진짜 새집 됐어요… 공사 먼지 때문에 걱정 많았는데 구석구석 너무 깨끗하게 해주셔서 감동받았습니다.",
      rating: 5,
      date: "2024.03.15"
    },
    {
      name: "이민호",
      content: "이 정도면 가격이 안 아까움. 다른 업체보다 훨씬 꼼꼼하고 친절하세요. 다음에도 무조건 여기 이용할게요.",
      rating: 5,
      date: "2024.03.10"
    },
    {
      name: "박서연",
      content: "주방 기름때가 너무 심해서 포기하고 있었는데, 새 주방처럼 만들어 주셨어요. 전문가의 손길은 다르네요!",
      rating: 5,
      date: "2024.03.05"
    }
  ];

  return (
    <section id="reviews" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">고객이 다시 찾는 이유</h2>
          <p className="text-slate-600 text-lg">결과로 증명합니다. 실제 이용 고객님들의 생생한 후기입니다.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm relative group hover:shadow-xl transition-all">
              <div className="absolute top-8 right-8 text-mint-50 opacity-20 group-hover:opacity-100 transition-opacity">
                <Quote className="w-12 h-12 text-mint-600" />
              </div>
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-slate-700 text-lg leading-relaxed mb-8 italic">"{review.content}"</p>
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">{review.name} 고객님</span>
                <span className="text-sm text-slate-400">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
