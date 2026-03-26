import { Shield, Sparkles, Users, Zap } from 'lucide-react';

export default function Trust() {
  const features = [
    {
      icon: <Users className="w-6 h-6 text-mint-600" />,
      title: "동일 팀 방문 시스템",
      description: "매번 새로운 사람이 아닌, 우리 집을 잘 아는 전담팀이 방문합니다."
    },
    {
      icon: <Shield className="w-6 h-6 text-mint-600" />,
      title: "전문 장비 사용",
      description: "고성능 산업용 장비로 보이지 않는 미세먼지까지 완벽 제거합니다."
    },
    {
      icon: <Sparkles className="w-6 h-6 text-mint-600" />,
      title: "친환경 케어",
      description: "아이와 반려동물에게 무해한 프리미엄 친환경 세제를 사용합니다."
    },
    {
      icon: <Zap className="w-6 h-6 text-mint-600" />,
      title: "디테일 살균 서비스",
      description: "단순 청소를 넘어 고온 스팀 살균으로 유해균을 99.9% 박멸합니다."
    }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            한 번 맡기면 계속 찾게 되는 이유가 있습니다
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            CleanExpert는 단순한 청소를 넘어 고객님의 삶의 질을 높이는 공간 케어 서비스를 제공합니다.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-mint-50 rounded-2xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
