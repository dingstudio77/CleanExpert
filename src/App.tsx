import { useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, signInWithGoogle } from './lib/firebase';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Promo from './components/Promo';
import Portfolio from './components/Portfolio';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import BookingForm from './components/BookingForm';
import AdminDashboard from './components/AdminDashboard';
import MyBookings from './components/MyBookings';
import { Sparkles } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleBookNow = async () => {
    if (!user) {
      if (isLoggingIn) return;
      setIsLoggingIn(true);
      try {
        await signInWithGoogle();
      } catch (error: any) {
        if (error.code !== 'auth/cancelled-popup-request' && error.code !== 'auth/popup-closed-by-user') {
          console.error("Login failed", error);
        }
      } finally {
        setIsLoggingIn(false);
      }
    } else {
      setCurrentPage('booking');
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <Hero onBookNow={handleBookNow} isLoggingIn={isLoggingIn} />
            <Features onBookNow={handleBookNow} />
            <Services />
            <Pricing />
            <Promo />
            <Portfolio />
            <Reviews />
          </>
        );
      case 'booking':
        return (
          <div className="pt-32 pb-20 min-h-screen bg-slate-50">
            <BookingForm onSuccess={() => setCurrentPage('my-bookings')} />
          </div>
        );
      case 'admin':
        return <AdminDashboard />;
      case 'my-bookings':
        return <MyBookings />;
      case 'services':
        return <div className="pt-20"><Services /></div>;
      case 'portfolio':
        return <div className="pt-20"><Portfolio /></div>;
      case 'reviews':
        return <div className="pt-20"><Reviews /></div>;
      default:
        return <Hero onBookNow={handleBookNow} />;
    }
  };

  if (!isAuthReady) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-white">
        <Sparkles className="w-12 h-12 text-mint-500 animate-pulse mb-4" />
        <p className="text-slate-500 font-medium">CleanExpert를 불러오는 중...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-mint-100 selection:text-mint-900">
      <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
      <main>
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}
