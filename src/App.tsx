import React from 'react';
import { AppShell } from './components/AppShell';
import { AuthModal } from './components/AuthModal';
import { LandingPage } from './components/LandingPage';
import { TemuKampusProvider, useTemuKampus } from './context/TemuKampusContext';

const TemuKampusRoot: React.FC = () => {
  const { viewMode } = useTemuKampus();

  return (
    <>
      {viewMode === 'landing' ? <LandingPage /> : <AppShell />}
      <AuthModal />
    </>
  );
};

export default function App() {
  return (
    <TemuKampusProvider>
      <TemuKampusRoot />
    </TemuKampusProvider>
  );
}
