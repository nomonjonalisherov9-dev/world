import React, { useState, useEffect, useCallback } from 'react';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import BackgroundSlider from './components/BackgroundSlider';
import Footer from './components/Footer';
import SearchModal from './components/SearchModal';
import SpeciesModal from './components/SpeciesModal';
import AdminModal from './components/AdminModal';
import Toast from './components/Toast';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import IslandDetailPage from './pages/IslandDetailPage';
import SpecialRegionPage from './pages/SpecialRegionPage';
import WildlifePage from './pages/WildlifePage';
import ComparePage from './pages/ComparePage';

function parseHash() {
  const raw = window.location.hash.replace(/^#/, '');
  return raw || '/';
}

function PangeaShell() {
  const [route, setRoute] = useState(parseHash);
  const [searchOpen, setSearchOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [activeSpecies, setActiveSpecies] = useState(null);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((path) => {
    const normalized = path.startsWith('/') ? path : `/${path}`;
    window.location.hash = `#${normalized}`;
    setRoute(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const renderPage = () => {
    if (route.startsWith('/special/')) {
      const regionId = route.replace('/special/', '').split('?')[0];
      return (
        <SpecialRegionPage
          key={regionId}
          regionId={regionId}
          navigate={navigate}
          onSelectSpecies={setActiveSpecies}
        />
      );
    }
    if (route.startsWith('/island/')) {
      const islandId = route.replace('/island/', '').split('?')[0];
      return (
        <IslandDetailPage
          key={islandId}
          islandId={islandId}
          navigate={navigate}
          onSelectSpecies={setActiveSpecies}
        />
      );
    }
    if (route.startsWith('/catalog')) {
      return <CatalogPage navigate={navigate} />;
    }
    if (route.startsWith('/wildlife')) {
      return <WildlifePage onSelectSpecies={setActiveSpecies} />;
    }
    if (route.startsWith('/compare')) {
      return <ComparePage navigate={navigate} onSelectSpecies={setActiveSpecies} />;
    }
    return <HomePage navigate={navigate} onSelectSpecies={setActiveSpecies} />;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        currentPath={route}
        navigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
      />
      <main className="flex-1">{renderPage()}</main>
      <BackgroundSlider />
      <Footer onOpenAdmin={() => setAdminOpen(true)} />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        navigate={navigate}
        onSelectSpecies={setActiveSpecies}
      />
      <SpeciesModal
        species={activeSpecies}
        onClose={() => setActiveSpecies(null)}
        navigate={navigate}
      />
      <AdminModal open={adminOpen} onClose={() => setAdminOpen(false)} />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <PangeaShell />
    </AppProvider>
  );
}
