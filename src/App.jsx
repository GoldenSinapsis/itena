import { useState } from 'react';
import useLenis from './hooks/useLenis';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import UmkmSection from './components/UmkmSection';
import Luxury3dSection from './components/Luxury3dSection';
import AcademicSection from './components/AcademicSection';
import PortfolioSection from './components/PortfolioSection';
import DeveloperSection from './components/DeveloperSection';
import OrderBuilderSection from './components/OrderBuilderSection';
import Footer from './components/Footer';
import ChatbotWidget from './components/ChatbotWidget';

import id from './data/locales/id.json';
import en from './data/locales/en.json';

const translations = { id, en };

export default function App() {
  const [lang, setLang] = useState('id');
  const t = translations[lang];

  useLenis();

  return (
    <AppProvider>
      <div className="min-h-screen">
        <Navbar t={t} lang={lang} setLang={setLang} />
        <main>
          <Hero t={t} lang={lang} setLang={setLang} />
          <UmkmSection t={t} />
          <Luxury3dSection t={t} />
          <AcademicSection t={t} />
          <PortfolioSection t={t} lang={lang} />
          <DeveloperSection t={t} />
          <OrderBuilderSection t={t} />
        </main>
        <Footer t={t} />
        <ChatbotWidget lang={lang} />
      </div>
    </AppProvider>
  );
}