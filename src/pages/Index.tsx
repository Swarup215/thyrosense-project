
import React, { useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import PredictByLab from '@/components/PredictByLab';
import PredictBySymptoms from '@/components/PredictBySymptoms';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Login from '@/components/Login';
import SignUp from '@/components/SignUp';

const Index = () => {
  const [currentPage, setCurrentPage] = useState('home');

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'lab-reports':
        return <PredictByLab onNavigate={handleNavigate} />;
      case 'symptoms':
        return <PredictBySymptoms onNavigate={handleNavigate} />;
      case 'about':
        return <About onNavigate={handleNavigate} />;
      case 'contact':
        return <Contact onNavigate={handleNavigate} />;
      case 'login':
        return <Login onNavigate={handleNavigate} />;
      case 'signup':
        return <SignUp onNavigate={handleNavigate} />;
      default:
        return <Hero onNavigate={handleNavigate} />;
    }
  };

  // Don't show header and footer on login/signup pages
  const isAuthPage = currentPage === 'login' || currentPage === 'signup';

  return (
    <div className="min-h-screen bg-background">
      {!isAuthPage && <Header onNavigate={handleNavigate} currentPage={currentPage} />}
      <main>
        {renderCurrentPage()}
      </main>
      {!isAuthPage && <Footer onNavigate={handleNavigate} />}
    </div>
  );
};

export default Index;
