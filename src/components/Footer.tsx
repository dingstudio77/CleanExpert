import { Mail, Phone, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-mint-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">C</span>
              </div>
              <span className="text-xl font-bold text-white tracking-tight">CleanExpert</span>
            </div>
            <p className="text-lg mb-8 max-w-sm">
              청소가 아니라, 공간을 바꿉니다. 
              전문가가 아니면 만들 수 없는 결과를 약속합니다.
            </p>
            <div className="flex gap-4">
              <button className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-mint-500 transition-colors">
                <Instagram className="w-5 h-5 text-white" />
              </button>
              <button className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-mint-500 transition-colors">
                <Facebook className="w-5 h-5 text-white" />
              </button>
              <button className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-mint-500 transition-colors">
                <Youtube className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">서비스</h4>
            <ul className="space-y-4">
              <li><button className="hover:text-white transition-colors">입주 청소</button></li>
              <li><button className="hover:text-white transition-colors">이사 청소</button></li>
              <li><button className="hover:text-white transition-colors">생활 청소</button></li>
              <li><button className="hover:text-white transition-colors">정기 방문 청소</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">고객지원</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4" />
                <span>1588-0000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4" />
                <span>help@cleanexpert.com</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4" />
                <span>서울특별시 강남구 테헤란로 123</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-sm flex flex-col md:flex-row justify-between gap-4">
          <p>© 2024 CleanExpert. All rights reserved.</p>
          <div className="flex gap-8">
            <button className="hover:text-white transition-colors">이용약관</button>
            <button className="hover:text-white transition-colors font-bold">개인정보처리방침</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
