import { useState, useEffect } from 'react';
import { auth, signInWithGoogle, logout } from '../lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { UserProfile } from '../types';
import { LogIn, LogOut, User as UserIcon, Menu, X, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export default function Navbar({ onNavigate, currentPage }: NavbarProps) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
        if (userDoc.exists()) {
          const data = userDoc.data() as UserProfile;
          // Ensure admin email always has admin role in state even if DB is outdated
          if (currentUser.email === 'dingstudio77@gmail.com' && data.role !== 'admin') {
            data.role = 'admin';
          }
          setProfile(data);
        } else {
          const newProfile: UserProfile = {
            uid: currentUser.uid,
            email: currentUser.email!,
            displayName: currentUser.displayName,
            photoURL: currentUser.photoURL,
            role: currentUser.email === 'dingstudio77@gmail.com' ? 'admin' : 'client',
            createdAt: new Date().toISOString(),
          };
          await setDoc(doc(db, 'users', currentUser.uid), newProfile);
          setProfile(newProfile);
        }
      } else {
        setProfile(null);
      }
    });
    return () => unsubscribe();
  }, []);

  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLogin = async () => {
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
  };

  const navItems = [
    { id: 'home', label: '홈' },
    { id: 'services', label: '서비스' },
    { id: 'portfolio', label: '포트폴리오' },
    { id: 'reviews', label: '후기' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="w-8 h-8 bg-mint-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">C</span>
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">CleanExpert</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-mint-600",
                  currentPage === item.id ? "text-mint-600" : "text-slate-600"
                )}
              >
                {item.label}
              </button>
            ))}
            {(profile?.role === 'admin' || user?.email === 'dingstudio77@gmail.com') && (
              <button
                onClick={() => onNavigate('admin')}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-mint-600",
                  currentPage === 'admin' ? "text-mint-600" : "text-slate-600"
                )}
              >
                관리자
              </button>
            )}
            {user ? (
              <div className="flex items-center gap-4">
                <button
                  onClick={() => onNavigate('my-bookings')}
                  className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-mint-600"
                >
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="" className="w-8 h-8 rounded-full" referrerPolicy="no-referrer" />
                  ) : (
                    <UserIcon className="w-5 h-5" />
                  )}
                  <span>내 예약</span>
                </button>
                <button
                  onClick={logout}
                  className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                  title="로그아웃"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button
                onClick={handleLogin}
                disabled={isLoggingIn}
                className="flex items-center gap-2 bg-mint-500 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-mint-600 transition-all shadow-sm disabled:opacity-50"
              >
                {isLoggingIn ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogIn className="w-4 h-4" />}
                <span>{isLoggingIn ? '로그인 중...' : '로그인'}</span>
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            {user && (
              <button onClick={() => onNavigate('my-bookings')}>
                <img src={user.photoURL || ''} alt="" className="w-8 h-8 rounded-full" referrerPolicy="no-referrer" />
              </button>
            )}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-600">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 py-4 px-4 space-y-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                setIsMenuOpen(false);
              }}
              className="block w-full text-left py-2 text-slate-600 font-medium"
            >
              {item.label}
            </button>
          ))}
          {(profile?.role === 'admin' || user?.email === 'dingstudio77@gmail.com') && (
            <button
              onClick={() => {
                onNavigate('admin');
                setIsMenuOpen(false);
              }}
              className="block w-full text-left py-2 text-slate-600 font-medium"
            >
              관리자
            </button>
          )}
          {!user && (
            <button
              onClick={handleLogin}
              disabled={isLoggingIn}
              className="w-full bg-mint-500 text-white px-4 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoggingIn ? <Loader2 className="w-5 h-5 animate-spin" /> : <LogIn className="w-5 h-5" />}
              {isLoggingIn ? '로그인 중...' : '로그인'}
            </button>
          )}
          {user && (
            <button
              onClick={logout}
              className="w-full border border-slate-200 text-slate-600 px-4 py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
            >
              <LogOut className="w-5 h-5" />
              로그아웃
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
