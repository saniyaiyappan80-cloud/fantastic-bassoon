
import React, { useState } from 'react';
import { User } from './types';
import { validateActivationCode } from './services/firebaseService';

import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Plans from './components/Plans';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import LoginModal from './components/LoginModal';
import AnimatedBackground from './components/AnimatedBackground';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const handleLogin = async (code: string) => {
    const userData = await validateActivationCode(code);
    if (userData) {
      setUser(userData);
      setIsLoginModalOpen(false);
    } else {
      throw new Error('رمز التفعيل غير صالح');
    }
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="bg-brand-bg-start text-white min-h-screen overflow-x-hidden">
      <AnimatedBackground />
      <div className="relative z-10">
        <Header 
          isLoggedIn={!!user} 
          onLoginClick={() => setIsLoginModalOpen(true)}
          onLogoutClick={handleLogout}
          onDashboardClick={() => { /* In a real app this might scroll to dashboard or change route */ }}
        />
        <main>
          {user ? (
            <Dashboard user={user} onRenew={() => alert('تجديد الاشتراك!')} />
          ) : (
            <>
              <Hero onStartClick={() => setIsLoginModalOpen(true)} />
              <div id="features" className="py-10"><Features /></div>
              <div id="plans" className="py-10"><Plans onSelectPlan={() => setIsLoginModalOpen(true)} /></div>
              <div id="contact" className="py-10"><Contact /></div>
            </>
          )}
        </main>
        <Footer />
      </div>
      
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)}
        onSubmit={handleLogin}
      />
    </div>
  );
}

export default App;
