import React from 'react';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
    // Cek apakah user sudah login
    const isLoggedIn = localStorage.getItem('isLoggedIn');

    // Jika belum login, redirect ke halaman enter-token
    if (isLoggedIn !== 'true') {
        return <Navigate to="/enter-token" replace />;
    }

    // Jika sudah login, tampilkan children
    return children;
}

export default ProtectedRoute;