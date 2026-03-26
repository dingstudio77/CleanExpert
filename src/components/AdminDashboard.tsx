import { useState, useEffect } from 'react';
import { db, auth } from '../lib/firebase';
import { collection, query, orderBy, onSnapshot, doc, updateDoc, getDoc } from 'firebase/firestore';
import { Booking, BookingStatus } from '../types';
import { Calendar, Clock, MapPin, User, CheckCircle2, XCircle, Clock4, Loader2, ShieldAlert } from 'lucide-react';
import { cn } from '../lib/utils';
import { onAuthStateChanged } from 'firebase/auth';

enum OperationType {
  GET = 'get',
  UPDATE = 'update',
}

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setIsAdmin(false);
        setLoading(false);
        return;
      }

      // Check if user is admin
      try {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        const userData = userDoc.data();
        const isAdminUser = userData?.role === 'admin' || user.email === 'dingstudio77@gmail.com';
        setIsAdmin(isAdminUser);

        if (isAdminUser) {
          const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
          const unsubscribeSnapshot = onSnapshot(q, (snapshot) => {
            const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Booking));
            setBookings(data);
            setLoading(false);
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
            setError("데이터를 불러오는 중 오류가 발생했습니다.");
            setLoading(false);
          });
          return () => unsubscribeSnapshot();
        } else {
          setLoading(false);
        }
      } catch (err) {
        console.error("Admin check failed", err);
        setIsAdmin(false);
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  const updateStatus = async (id: string, status: BookingStatus) => {
    try {
      await updateDoc(doc(db, 'bookings', id), { status });
    } catch (err: any) {
      const errInfo = {
        error: err.message,
        operationType: OperationType.UPDATE,
        path: `bookings/${id}`,
        authInfo: {
          userId: auth.currentUser?.uid,
          email: auth.currentUser?.email,
        }
      };
      console.error('Firestore Error: ', JSON.stringify(errInfo));
      alert("상태 업데이트에 실패했습니다.");
    }
  };

  const getStatusIcon = (status: BookingStatus) => {
    switch (status) {
      case 'confirmed': return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case 'cancelled': return <XCircle className="w-5 h-5 text-red-500" />;
      case 'completed': return <CheckCircle2 className="w-5 h-5 text-mint-500" />;
      default: return <Clock4 className="w-5 h-5 text-yellow-500" />;
    }
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen"><Loader2 className="w-10 h-10 animate-spin text-mint-600" /></div>;

  if (isAdmin === false) {
    return (
      <div className="pt-32 pb-20 max-w-4xl mx-auto px-4 text-center">
        <ShieldAlert className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">접근 권한이 없습니다</h2>
        <p className="text-slate-600">관리자 계정으로 로그인해 주세요.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-32 pb-20 max-w-4xl mx-auto px-4 text-center">
        <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <p className="text-slate-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-3xl font-bold text-slate-900">예약 관리 시스템</h2>
        <div className="flex gap-4">
          <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
            <span className="text-sm text-slate-500">전체 예약: </span>
            <span className="font-bold">{bookings.length}</span>
          </div>
          <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
            <span className="text-sm text-slate-500">대기 중: </span>
            <span className="font-bold text-yellow-600">{bookings.filter(b => b.status === 'pending').length}</span>
          </div>
        </div>
      </div>

      <div className="grid gap-6">
        {bookings.map((booking) => (
          <div key={booking.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-4 flex-1">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "px-3 py-1 rounded-lg text-xs font-bold uppercase",
                    booking.status === 'pending' ? "bg-yellow-50 text-yellow-600" :
                    booking.status === 'confirmed' ? "bg-green-50 text-green-600" :
                    booking.status === 'completed' ? "bg-mint-50 text-mint-600" : "bg-red-50 text-red-600"
                  )}>
                    {booking.status}
                  </div>
                  <span className="text-slate-400 text-sm">{new Date(booking.createdAt).toLocaleString()}</span>
                </div>
                
                <h3 className="text-xl font-bold text-slate-900">{booking.serviceType} - {booking.size}</h3>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">{booking.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{booking.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600 sm:col-span-2">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{booking.address}</span>
                  </div>
                </div>
                {booking.notes && (
                  <div className="p-3 bg-slate-50 rounded-xl text-sm text-slate-500 italic">
                    "{booking.notes}"
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateStatus(booking.id!, 'confirmed')}
                  className="px-4 py-2 bg-green-50 text-green-600 rounded-xl font-bold text-sm hover:bg-green-100 transition-colors"
                >
                  확정
                </button>
                <button
                  onClick={() => updateStatus(booking.id!, 'completed')}
                  className="px-4 py-2 bg-mint-50 text-mint-600 rounded-xl font-bold text-sm hover:bg-mint-100 transition-colors"
                >
                  완료
                </button>
                <button
                  onClick={() => updateStatus(booking.id!, 'cancelled')}
                  className="px-4 py-2 bg-red-50 text-red-600 rounded-xl font-bold text-sm hover:bg-red-100 transition-colors"
                >
                  취소
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
