import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { RoutesTab } from './components/RoutesTab';
import { PricesTab } from './components/PricesTab';
import { HistoryTab } from './components/HistoryTab';
import { MapTab } from './components/MapTab';
import { PremiumTab } from './components/PremiumTab';

function AppContent() {
  const { state } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-[#0a0a0f] text-gray-900 dark:text-white">
      <Header />
      <Navigation />
      
      <main className="flex-1 max-w-screen-2xl mx-auto w-full px-4 sm:px-6 py-6 pb-24 sm:pb-8">
        {state.activeTab === 'routes' && <RoutesTab />}
        {state.activeTab === 'prices' && <PricesTab />}
        {state.activeTab === 'history' && <HistoryTab />}
        {state.activeTab === 'map' && <MapTab />}
        {state.activeTab === 'premium' && <PremiumTab />}
      </main>

      {/* Footer */}
      <footer className="hidden sm:block text-center py-4 text-xs text-gray-400 dark:text-gray-600 border-t border-gray-200/50 dark:border-white/5">
        Данные предоставлены{' '}
        <a
          href="https://www.albion-online-data.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-orange-500 hover:underline"
        >
          Albion Online Data Project
        </a>
        {' '}· Albion Online — торговая марка Sandbox Interactive GmbH · Сайт не аффилирован с разработчиком
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
