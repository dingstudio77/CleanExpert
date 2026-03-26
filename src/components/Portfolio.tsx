import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState('all');

  const projects = [
    {
      id: 1,
      category: 'move-in',
      title: '강남구 아파트 입주 청소',
      before: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600',
      after: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=600',
      description: '공사 분진과 시멘트 가루를 완벽하게 제거하였습니다.'
    },
    {
      id: 2,
      category: 'regular',
      title: '서초구 빌라 정기 청소',
      before: 'https://images.unsplash.com/photo-1584622781564-1d9876a13d00?auto=format&fit=crop&q=80&w=600',
      after: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&q=80&w=600',
      description: '주방 기름때와 욕실 물때를 집중 케어하였습니다.'
    }
  ];

  const filteredProjects = activeTab === 'all' ? projects : projects.filter(p => p.category === activeTab);

  return (
    <section id="portfolio" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">사진으로 확인하세요</h2>
          <p className="text-slate-600 text-lg">결과가 다릅니다. 전문가의 손길을 직접 확인해 보세요.</p>
        </div>

        <div className="flex justify-center gap-4 mb-12">
          {['all', 'move-in', 'move-out', 'regular'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full font-bold transition-all ${
                activeTab === tab ? 'bg-mint-600 text-white' : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              {tab === 'all' ? '전체' : tab === 'move-in' ? '입주' : tab === 'move-out' ? '이사' : '생활'}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {filteredProjects.map((project) => (
            <div key={project.id} className="bg-white p-6 rounded-[40px] shadow-sm border border-slate-100">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="relative group">
                  <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-white px-3 py-1 rounded-lg text-xs font-bold z-10">BEFORE</div>
                  <img src={project.before} alt="Before" className="w-full aspect-square object-cover rounded-2xl" referrerPolicy="no-referrer" />
                </div>
                <div className="relative group">
                  <div className="absolute top-4 left-4 bg-mint-600 text-white px-3 py-1 rounded-lg text-xs font-bold z-10">AFTER</div>
                  <img src={project.after} alt="After" className="w-full aspect-square object-cover rounded-2xl" referrerPolicy="no-referrer" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{project.title}</h3>
              <p className="text-slate-500 leading-relaxed">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
