import { useState, useEffect } from 'react';
import './index.css';
import Navbar from './components/Navbar/Navbar';
import Home from './pages/platform/Home';
import Register from './pages/platform/Register';
import Login from './pages/platform/Login';
import Dashboard from './pages/dashboard/Dashboard';
import PublicHall from './pages/salle/PublicHall';
import BookingSuccess from './pages/salle/BookingSuccess';
import RateHall from './pages/salle/RateHall';
import AdminDashboard from './admin/AdminDashboard';
import SuperAdmin from './pages/platform/SuperAdmin';
import Terms from './pages/platform/Terms';
import Privacy from './pages/platform/Privacy';
import HallShowcase from './pages/public/HallShowcase';
import NotFound from './components/NotFound/NotFound';
import PageTransition from './components/pageTransition/PageTransition';

// استدعاء مكون الواتساب العائم
import WhatsAppWidget from './components/WhatsAppWidget';

export default function App() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setPath(window.location.pathname);
    };

    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  // تحديد ما إذا كان المسار الحالي هو صفحة 404
  const knownPaths = [
    '/',
    '/register',
    '/login',
    '/dashboard',
    '/admin',
    '/super-admin',
    '/hall/demo',
    '/hall/success',
    '/hall/rate',
    '/terms',
    '/privacy'
  ];
  const isNotFound = !path.startsWith('/v/') && !knownPaths.includes(path);

  // إظهار Navbar والواتساب العائم في صفحات المنصة العامة وصفحة 404
  const isPlatformPage = 
    path === '/' || 
    path === '/login' || 
    path === '/register' || 
    path === '/terms' ||
    path === '/privacy' ||
    isNotFound;

  const renderPage = () => {
    // معالجة أي رابط ديناميكي للصالة يبتدئ بـ /v/
    if (path.startsWith('/v/')) {
      return <HallShowcase />;
    }

    switch (path) {
      case '/': return <Home />;
      case '/register': return <Register />;
      case '/login': return <Login />;
      case '/dashboard': return <Dashboard />;
      case '/admin': return <AdminDashboard />;
      case '/super-admin': return <SuperAdmin />;
      case '/hall/demo': return <PublicHall />;
      case '/hall/success': return <BookingSuccess />;
      case '/hall/rate': return <RateHall />;
      case '/terms': return <Terms />;
      case '/privacy': return <Privacy />;
      default: return <NotFound />;
    }
  };

  return (
    <div>
      {isPlatformPage && <Navbar />}
      <main>
        <PageTransition path={path}>
          {renderPage()}
        </PageTransition>
      </main>
      
      {/* ظهور زر الواتساب العائم في الصفحات العامة للمنصة */}
      {isPlatformPage && <WhatsAppWidget />}
    </div>
  );
}