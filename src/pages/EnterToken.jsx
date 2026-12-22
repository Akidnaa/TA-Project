import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import tokenData from '../data/token.json';

function EnterToken() {
    const navigate = useNavigate();
    const [token, setToken] = useState('');
    const [isVerifying, setIsVerifying] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [tokenDetails, setTokenDetails] = useState(null);

    // Cek apakah sudah login saat komponen di-mount
    useEffect(() => {
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        // Gunakan timeout untuk menghindari race condition
        if (isLoggedIn === 'true') {
            navigate('/', { replace: true });
        }
    }, [navigate]);

    // Fungsi untuk verifikasi token
    const verifyToken = (inputToken) => {
        // Cari token yang cocok di dalam data JSON
        const foundToken = tokenData.tokens.find(t => t.token === inputToken);

        if (foundToken) {
            // Token valid, simpan data token ke state
            setTokenDetails({
                sekolah: foundToken.sekolah,
                alamat: foundToken.alamat,
                penanggungJawab: foundToken.penanggungJawab
            });
            setError('');
            return true;
        } else {
            // Token tidak valid
            if (inputToken.trim() !== '') {
                setError('Token tidak valid. Silakan coba lagi atau hubungi admin.');
            }
            setTokenDetails(null);
            return false;
        }
    };

    // Handle perubahan input token
    const handleTokenChange = (e) => {
        const value = e.target.value;
        setToken(value);
        setError('');

        // Reset tokenDetails jika input kosong
        if (!value.trim()) {
            setTokenDetails(null);
            setIsVerifying(false);
            return;
        }

        setIsVerifying(true);

        // Debounce untuk verifikasi
        const timeoutId = setTimeout(() => {
            verifyToken(value);
            setIsVerifying(false);
        }, 500);

        return () => clearTimeout(timeoutId);
    };

    // Handle submit form
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!token.trim()) {
            setError('Masukkan token terlebih dahulu');
            return;
        }

        if (!tokenDetails) {
            setError('Token tidak valid');
            return;
        }

        setIsLoading(true);

        // Simpan data ke localStorage
        localStorage.setItem('authToken', token);
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('tokenData', JSON.stringify(tokenDetails));

        // Kasih delay sedikit untuk UX
        setTimeout(() => {
            setIsLoading(false);
            // Redirect ke home page dengan replace
            navigate('/', { replace: true });
        }, 500);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#f9fafb] to-[#cbdde9] flex items-center justify-center px-4 py-8">
            <div className="max-w-md w-full">
                {/* Logo/Brand */}
                <div className="text-center mb-8">
                    {/* <div className="inline-flex items-center justify-center w-20 h-20 bg-[#355485] rounded-2xl shadow-lg mb-4">
                        <span className="text-3xl">📚</span>
                    </div> */}
                    <h1 className="text-3xl font-bold text-[#355485] mb-2">
                        E-Class Eductify
                    </h1>
                    <p className="text-[#6b7280]">
                        Platform Pembelajaran Interaktif
                    </p>
                </div>

                {/* Token Input Card */}
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-[#e5e7eb]">
                    <div className="p-8">
                        <h2 className="text-xl font-semibold text-[#355485] text-center mb-6">
                            Masukkan Token Akses
                        </h2>

                        <form onSubmit={handleSubmit}>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-[#374151] mb-2">
                                    Token Akses
                                </label>
                                <input
                                    type="text"
                                    value={token}
                                    onChange={handleTokenChange}
                                    placeholder="Contoh: kai_2NRhqdsLST7xqFa"
                                    className="w-full px-4 py-3 border border-[#e5e7eb] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4f90c6] focus:border-transparent font-mono text-sm"
                                    autoComplete="off"
                                />

                                {/* Verifikasi loading indicator */}
                                {isVerifying && (
                                    <div className="mt-2 flex items-center gap-2 text-sm text-[#6b7280]">
                                        <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Memverifikasi token...
                                    </div>
                                )}
                            </div>

                            {/* Auto Display Token Details */}
                            {tokenDetails && !isVerifying && (
                                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className="font-semibold text-green-800">Token Valid!</span>
                                    </div>
                                    <div className="space-y-2 text-sm">
                                        <div>
                                            <span className="font-medium text-[#374151]">Sekolah:</span>
                                            <span className="ml-2 text-[#6b7280]">{tokenDetails.sekolah}</span>
                                        </div>
                                        <div>
                                            <span className="font-medium text-[#374151]">Alamat:</span>
                                            <span className="ml-2 text-[#6b7280]">{tokenDetails.alamat}</span>
                                        </div>
                                        <div>
                                            <span className="font-medium text-[#374151]">Penanggung Jawab:</span>
                                            <span className="ml-2 text-[#6b7280]">{tokenDetails.penanggungJawab}</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {error && (
                                <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={isLoading || !tokenDetails}
                                className="w-full py-3 bg-[#355485] text-white rounded-lg hover:bg-[#2a436c] transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {isLoading ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Memverifikasi...
                                    </>
                                ) : (
                                    tokenDetails ? 'Masuk ke Aplikasi' : 'Masukkan Token Terlebih Dahulu'
                                )}
                            </button>
                        </form>

                        <div className="mt-6 pt-6 border-t border-[#e5e7eb]">
                            <p className="text-xs text-center text-[#9ca3af]">
                                Token dapat diperoleh dari <b><a href="https://liinks.vercel.app/">pihak developer</a></b>.
                                <br />
                                Setiap token bersifat rahasia dan jangan dibagikan kepada orang lain.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Footer Info */}
                <div className="text-center mt-6">
                    <p className="text-xs text-[#9ca3af]">
                        © 2026 E-Class Educatify. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default EnterToken;