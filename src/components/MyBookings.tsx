import { useState, useEffect } from 'react';
import { db, auth } from '../lib/firebase';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { Booking } from '../types';
import { Calendar, Clock, MapPin, CheckCircle2, XCircle, Clock4, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { onAuthStateChanged } from 'firebase/auth';

enum OperationType {
  GET = 'get',
}

export default function MyBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (!user) {
        setBookings([]);
        setLoading(false);
        return;
      }

      const q = query(
        collection(db, 'bookings'),
        where('userId', '==', user.uid),
        orderBy('createdAt', 'desc')
      );

      const unsubscribeSnapshot = onSnapshot(q, (snapshot) => {
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Booking));
        setBookings(data);
        setLoading(false);
        setError(null);
      }, (err) => {
        const errInfo = {
          error: err.message,
          operationType: OperationType.GET,
          path: 'bookings',
          authInfo: {
            userId: auth.currentUser?.uid,
            email: auth.currentUser?.email,
          }
        };
        console.error('Firestore Error: ', JSON.stringify(errInfo));
        setError("예약 내역을 불러오는 중 오류가 발생했습니다.");
        setLoading(false);
      });

      return () => unsubscribeSnapshot();
    });

    return () => unsubscribeAuth();
  }, []);

  if (loading) return <div className="flex items-center justify-center min-h-screen"><Loader2 className="w-10 h-10 animate-spin text-mint-600" /></div>;

  if (error) {
    return (
      <div className="pt-32 pb-20 max-w-4xl mx-auto px-4 text-center">
        <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <p className="text-slate-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen">
      <h2 className="text-3xl font-bold text-slate-900 mb-12">내 예약 내역</h2>

      {bookings.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-[40px] border border-slate-100 shadow-sm">
          <Calendar className="w-16 h-16 text-slate-200 mx-auto mb-6" />
          <p className="text-slate-500 text-lg">아직 예약 내역이 없습니다.</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {bookings.map((booking) => (
            <div key={booking.id} className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "px-3 py-1 rounded-lg text-xs font-bold uppercase",
                      booking.status === 'pending' ? "bg-yellow-50 text-yellow-600" :
                      booking.status === 'confirmed' ? "bg-green-50 text-green-600" :
                      booking.status === 'completed' ? "bg-mint-50 text-mint-600" : "bg-red-50 text-red-600"
                    )}>
                      {booking.status === 'pending' ? '대기 중' : 
                       booking.status === 'confirmed' ? '예약 확정' :
                       booking.status === 'completed' ? '청소 완료' : '취소됨'}
                    </div>
                    <span className="text-slate-400 text-sm">{new Date(booking.createdAt).toLocaleDateString()}</span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-slate-900">{booking.serviceType}</h3>
                  
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Calendar className="w-4 h-4" />
                      <span className="font-medium">{booking.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600">
                      <Clock className="w-4 h-4" />
                      <span className="font-medium">{booking.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-600 sm:col-span-2">
                      <MapPin className="w-4 h-4" />
                      <span className="font-medium">{booking.address}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {booking.status === 'pending' && <Clock4 className="w-8 h-8 text-yellow-500" />}
                  {booking.status === 'confirmed' && <CheckCircle2 className="w-8 h-8 text-green-500" />}
                  {booking.status === 'completed' && <CheckCircle2 className="w-8 h-8 text-mint-500" />}
                  {booking.status === 'cancelled' && <XCircle className="w-8 h-8 text-red-500" />}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
