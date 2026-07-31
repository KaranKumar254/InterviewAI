import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Loader } from './components/core';

const LandingPage = lazy(() => import('./pages/LandingPage'));
const AuthBundle = lazy(() => import('./pages/AuthBundle'));
const AppBundle = lazy(() => import('./pages/AppBundle'));
const AdminBundle = lazy(() => import('./pages/AdminBundle'));

export default function App() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth/*" element={<AuthBundle />} />
        <Route path="/app/*" element={<AppBundle />} />
        <Route path="/admin/*" element={<AdminBundle />} />
      </Routes>
    </Suspense>
  );
}
