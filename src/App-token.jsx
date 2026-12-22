import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AutoToTop from './components/AutoToTop';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import About from './pages/About';
import Try from './pages/Try';
import ComingSoon from './pages/ComingSoon';
import EnterToken from './pages/EnterToken';
import IndexBab2 from './pages/bab2/IndexBab2';
import IndexBab3 from './pages/bab3/IndexBab3';
import IndexBab4 from './pages/bab4/IndexBab4';
import IndexBab6 from './pages/bab6/IndexBab6';
import IndexBab7 from './pages/bab7/IndexBab7';
import IndexBab8 from './pages/bab8/IndexBab8';
import Panduan from './pages/Panduan';
import TokenList from './pages/TokenList';

function App() {
  return (
    <Router>
      <AutoToTop />
      <Routes>
        <Route path="/enter-token" element={<EnterToken />} />
        <Route path="/enter-token.list" element={<TokenList />} />

        {/* Protected Routes - semua route dibungkus ProtectedRoute */}
        <Route path="/" element={
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        } />

        <Route path="/try" element={
          <ProtectedRoute>
            <Try />
          </ProtectedRoute>
        } />

        <Route path="/tentang" element={
          <ProtectedRoute>
            <About />
          </ProtectedRoute>
        } />

        <Route path="/panduan" element={
          <ProtectedRoute>
            <Panduan />
          </ProtectedRoute>
        } />

        {/* route semester 1 */}
        <Route path="/s1/bab2" element={
          <ProtectedRoute>
            <IndexBab2 />
          </ProtectedRoute>
        } />

        <Route path="/s1/bab3" element={
          <ProtectedRoute>
            <IndexBab3 />
          </ProtectedRoute>
        } />

        <Route path="/s1/bab4" element={
          <ProtectedRoute>
            <IndexBab4 />
          </ProtectedRoute>
        } />

        {/* route semester 2 */}
        <Route path="/s2/bab6" element={
          <ProtectedRoute>
            <IndexBab6 />
          </ProtectedRoute>
        } />

        <Route path="/s2/bab7" element={
          <ProtectedRoute>
            <IndexBab7 />
          </ProtectedRoute>
        } />

        <Route path="/s2/bab8" element={
          <ProtectedRoute>
            <IndexBab8 />
          </ProtectedRoute>
        } />

        {/* Catch-all untuk halaman yang tidak ada */}
        <Route path="/comingsoon" element={<ComingSoon />} />
        <Route path="*" element={<Navigate to="/comingsoon" replace />} />
      </Routes>
    </Router>
  );
}

export default App;