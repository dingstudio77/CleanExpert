import { useState } from 'react';
import { db, auth } from '../lib/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { ServiceType } from '../types';
import { Calendar as CalendarIcon, MapPin, Home, Clock, CheckCircle2, Loader2, CalendarDays } from 'lucide-react';
import DatePicker, { registerLocale } from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';

registerLocale('ko', ko);

interface BookingFormProps {
  onSuccess: () => void;
}

export default function BookingForm({ onSuccess }: BookingFormProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    serviceType: 'regular' as ServiceType,
    date: new Date(),
    time: '09:00',
    address: '',
    size: '20평 이하',
    notes: ''
  });

  const handleSubmit = async () => {
    if (!auth.currentUser) return;
    setLoading(true);
    try {
      await addDoc(collection(db, 'bookings'), {
        userId: auth.currentUser.uid,
        serviceType: formData.serviceType,
        date: format(formData.date, 'yyyy-MM-dd'),
        time: formData.time,
        address: formData.address,
        size: formData.size,
        notes: formData.notes,
        status: 'pending',
        createdAt: new Date().toISOString()
      });
      setStep(4);
      setTimeout(onSuccess, 3000);
    } catch (error) {
      console.error("Booking failed", error);
    } finally {
      setLoading(false);
    }
  };

  const serviceOptions = [
    { id: 'regular', label: '생활 청소', icon: <Home className="w-5 h-5" /> },
    { id: 'move-in', label: '입주 청소', icon: <CheckCircle2 className="w-5 h-5" /> },
    { id: 'move-out', label: '이사 청소', icon: <CheckCircle2 className="w-5 h-5" /> },
    { id: 'deep', label: '특수 청소', icon: <CheckCircle2 className="w-5 h-5" /> }
  ];

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 sm:p-12 rounded-[40px] shadow-2xl border border-slate-100">
      {step < 4 && (
        <div className="flex justify-between mb-12">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                step === s ? 'bg-mint-500 text-white shadow-lg shadow-mint-200' : 
                step > s ? 'bg-green-500 text-white' : 'bg-slate-100 text-slate-400'
              }`}>
                {step > s ? <CheckCircle2 className="w-6 h-6" /> : s}
              </div>
              <div className="hidden sm:block text-sm font-bold text-slate-400">
                {s === 1 ? '서비스' : s === 2 ? '일정' : '정보'}
              </div>
            </div>
          ))}
        </div>
      )}

      {step === 1 && (
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-900 mb-8">어떤 서비스가 필요하신가요?</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {serviceOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setFormData({ ...formData, serviceType: opt.id as ServiceType })}
                className={`p-6 rounded-2xl border-2 transition-all flex items-center gap-4 ${
                  formData.serviceType === opt.id ? 'border-mint-500 bg-mint-50' : 'border-slate-100 hover:border-slate-200'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  formData.serviceType === opt.id ? 'bg-mint-500 text-white' : 'bg-slate-100 text-slate-400'
                }`}>
                  {opt.icon}
                </div>
                <span className="font-bold text-slate-900">{opt.label}</span>
              </button>
            ))}
          </div>
          <button
            onClick={() => setStep(2)}
            className="w-full mt-8 py-4 bg-mint-500 text-white rounded-2xl font-bold text-lg hover:bg-mint-600 transition-all"
          >
            다음 단계로
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">언제 방문해 드릴까요?</h3>
            <p className="text-slate-500">원하시는 날짜와 시간을 선택해 주세요.</p>
          </div>

          {/* Selection Summary */}
          <div className="flex items-center justify-center gap-4 p-4 bg-mint-50 rounded-2xl border border-mint-100">
            <div className="flex items-center gap-2 text-mint-700 font-bold">
              <CalendarDays className="w-5 h-5" />
              {format(formData.date, 'yyyy년 MM월 dd일 (eee)', { locale: ko })}
            </div>
            <div className="w-px h-4 bg-mint-200" />
            <div className="flex items-center gap-2 text-mint-700 font-bold">
              <Clock className="w-5 h-5" />
              {formData.time}
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
              <label className="text-sm font-bold text-slate-500 flex items-center gap-2 mb-4">
                <CalendarIcon className="w-4 h-4 text-mint-500" /> 서비스 날짜 설정
              </label>
              <div className="flex justify-center">
                <DatePicker
                  selected={formData.date}
                  onChange={(date) => setFormData({ ...formData, date: date || new Date() })}
                  minDate={new Date()}
                  inline
                  locale="ko"
                  calendarClassName="!border-none !shadow-none !bg-transparent"
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-500 flex items-center gap-2">
                <Clock className="w-4 h-4 text-mint-500" /> 방문 시간 선택
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'].map(t => (
                  <button
                    key={t}
                    onClick={() => setFormData({ ...formData, time: t })}
                    className={`py-3 rounded-xl text-sm font-bold transition-all border-2 ${
                      formData.time === t 
                        ? 'bg-mint-500 text-white border-mint-500 shadow-lg shadow-mint-100' 
                        : 'bg-white text-slate-600 border-slate-100 hover:border-slate-200'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-4 mt-12">
            <button 
              onClick={() => setStep(1)} 
              className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-colors"
            >
              이전
            </button>
            <button 
              onClick={() => setStep(3)} 
              className="flex-[2] py-4 bg-mint-500 text-white rounded-2xl font-bold hover:bg-mint-600 transition-all shadow-lg shadow-mint-100"
            >
              다음 단계로
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-slate-900 mb-8">상세 정보를 입력해 주세요</h3>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-500 flex items-center gap-2">
                <MapPin className="w-4 h-4" /> 주소
              </label>
              <input
                type="text"
                placeholder="상세 주소를 입력해 주세요"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-mint-500 outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-500 flex items-center gap-2">
                <Home className="w-4 h-4" /> 평수 선택
              </label>
              <select
                value={formData.size}
                onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-mint-500 outline-none"
              >
                {['20평 이하', '20-30평', '30-40평', '40평 이상'].map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-500">요청사항 (선택)</label>
              <textarea
                placeholder="추가로 전달하실 내용을 적어주세요"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-mint-500 outline-none h-32 resize-none"
              />
            </div>
          </div>
          <div className="flex gap-4 mt-8">
            <button onClick={() => setStep(2)} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold">이전</button>
            <button
              onClick={handleSubmit}
              disabled={loading || !formData.address}
              className="flex-[2] py-4 bg-mint-500 text-white rounded-2xl font-bold disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading && <Loader2 className="w-5 h-5 animate-spin" />}
              예약 완료하기
            </button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-12 h-12 text-green-600" />
          </div>
          <h3 className="text-3xl font-bold text-slate-900 mb-4">예약이 접수되었습니다!</h3>
          <p className="text-slate-600 mb-8">담당자가 확인 후 곧 연락드리겠습니다.</p>
          <div className="bg-slate-50 p-6 rounded-2xl text-left space-y-2">
            <div className="flex justify-between"><span className="text-slate-500">서비스</span><span className="font-bold">{formData.serviceType}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">일정</span><span className="font-bold">{format(formData.date, 'yyyy-MM-dd')} {formData.time}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">주소</span><span className="font-bold">{formData.address}</span></div>
          </div>
        </div>
      )}
    </div>
  );
}
