import React, { useState, useEffect } from 'react';
import tokenData from '../data/token.json';

function TokenList() {
    const [tokens, setTokens] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredTokens, setFilteredTokens] = useState([]);
    const [selectedToken, setSelectedToken] = useState(null);

    useEffect(() => {
        // Load tokens dari file JSON
        setTokens(tokenData.tokens);
        setFilteredTokens(tokenData.tokens);
    }, []);

    useEffect(() => {
        // Filter tokens berdasarkan search
        const filtered = tokens.filter(token =>
            token.sekolah.toLowerCase().includes(searchTerm.toLowerCase()) ||
            token.token.toLowerCase().includes(searchTerm.toLowerCase()) ||
            token.penanggungJawab.toLowerCase().includes(searchTerm.toLowerCase()) ||
            token.alamat.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredTokens(filtered);
    }, [searchTerm, tokens]);

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const copyToClipboard = (token) => {
        navigator.clipboard.writeText(token);
        alert('Token berhasil disalin!');
    };

    const getTokenStatus = (createdAt, updatedAt) => {
        if (createdAt !== updatedAt) {
            return { text: 'Diperbarui', color: 'text-yellow-600', bg: 'bg-yellow-100' };
        }
        return { text: 'Aktif', color: 'text-green-600', bg: 'bg-green-100' };
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#f9fafb] to-[#cbdde9] py-8 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-[#355485] rounded-2xl shadow-lg mb-4">
                            <span className="text-3xl">🔑</span>
                        </div>
                        <h1 className="text-3xl font-bold text-[#355485] mb-2">
                            Daftar Token Akses
                        </h1>
                        <p className="text-[#6b7280]">
                            Kelola dan lihat semua token yang tersedia
                        </p>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white rounded-xl shadow-md p-4 border border-[#e5e7eb]">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-[#6b7280]">Total Token</p>
                                <p className="text-2xl font-bold text-[#355485]">{tokens.length}</p>
                            </div>
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">🔑</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-md p-4 border border-[#e5e7eb]">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-[#6b7280]">Total Sekolah</p>
                                <p className="text-2xl font-bold text-[#355485]">{tokens.length}</p>
                            </div>
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">🏫</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-md p-4 border border-[#e5e7eb]">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-[#6b7280]">Token Aktif</p>
                                <p className="text-2xl font-bold text-[#355485]">{tokens.length}</p>
                            </div>
                            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">✅</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-md p-4 border border-[#e5e7eb]">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-[#6b7280]">Terakhir Update</p>
                                <p className="text-sm font-semibold text-[#355485]">
                                    {tokens.length > 0 ? formatDate(tokens[tokens.length - 1].updatedAt).split(',')[0] : '-'}
                                </p>
                            </div>
                            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                                <span className="text-2xl">📅</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Search and Filter Bar */}
                <div className="bg-white rounded-xl shadow-md p-6 mb-8 border border-[#e5e7eb]">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1">
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg className="h-5 w-5 text-[#9ca3af]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    placeholder="Cari berdasarkan sekolah, token, penanggung jawab, atau alamat..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 border border-[#e5e7eb] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4f90c6] focus:border-transparent"
                                />
                            </div>
                        </div>
                        <div className="text-sm text-[#6b7280] flex items-center">
                            Menampilkan {filteredTokens.length} dari {tokens.length} token
                        </div>
                    </div>
                </div>

                {/* Token Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredTokens.map((token) => {
                        const status = getTokenStatus(token.createdAt, token.updatedAt);
                        return (
                            <div
                                key={token.id}
                                className="bg-white rounded-xl shadow-md overflow-hidden border border-[#e5e7eb] hover:shadow-lg transition-shadow cursor-pointer"
                                onClick={() => setSelectedToken(selectedToken?.id === token.id ? null : token)}
                            >
                                <div className="p-6">
                                    {/* Header */}
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                                                    {status.text}
                                                </span>
                                            </div>
                                            <h3 className="font-semibold text-[#355485] text-lg mb-1">
                                                {token.sekolah}
                                            </h3>
                                        </div>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                copyToClipboard(token.token);
                                            }}
                                            className="text-[#4f90c6] hover:text-[#355485] transition-colors"
                                            title="Salin token"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                                            </svg>
                                        </button>
                                    </div>

                                    {/* Token */}
                                    <div className="mb-4">
                                        <div className="bg-gray-50 rounded-lg p-3 border border-[#e5e7eb]">
                                            <p className="font-mono text-sm text-[#355485] font-semibold break-all">
                                                {token.token}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Info Ringkas */}
                                    <div className="space-y-2 text-sm">
                                        <div className="flex items-start gap-2">
                                            <svg className="w-4 h-4 text-[#6b7280] mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                            <span className="text-[#6b7280]">{token.alamat}</span>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <svg className="w-4 h-4 text-[#6b7280] mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                            </svg>
                                            <span className="text-[#6b7280]">{token.penanggungJawab}</span>
                                        </div>
                                    </div>

                                    {/* Expand Indicator */}
                                    <div className="mt-4 flex justify-center">
                                        <svg className={`w-5 h-5 text-[#9ca3af] transition-transform ${selectedToken?.id === token.id ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                </div>

                                {/* Expanded Details */}
                                {selectedToken?.id === token.id && (
                                    <div className="border-t border-[#e5e7eb] bg-gray-50 p-6">
                                        <h4 className="font-semibold text-[#355485] mb-3">Detail Lengkap</h4>
                                        <div className="space-y-2 text-sm">
                                            <div className="grid grid-cols-2 gap-2">
                                                <span className="text-[#6b7280]">ID Token:</span>
                                                <span className="text-[#374151] font-mono text-xs">{token.id}</span>
                                            </div>
                                            <div className="grid grid-cols-2 gap-2">
                                                <span className="text-[#6b7280]">Dibuat pada:</span>
                                                <span className="text-[#374151]">{formatDate(token.createdAt)}</span>
                                            </div>
                                            {token.createdAt !== token.updatedAt && (
                                                <div className="grid grid-cols-2 gap-2">
                                                    <span className="text-[#6b7280]">Diperbarui pada:</span>
                                                    <span className="text-[#374151]">{formatDate(token.updatedAt)}</span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="mt-4 flex gap-2">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    copyToClipboard(token.token);
                                                }}
                                                className="flex-1 px-3 py-2 bg-[#355485] text-white rounded-lg hover:bg-[#2a436c] transition-colors text-sm font-medium"
                                            >
                                                Salin Token
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Empty State */}
                {filteredTokens.length === 0 && (
                    <div className="bg-white rounded-xl shadow-md p-12 text-center border border-[#e5e7eb]">
                        <div className="text-6xl mb-4">🔍</div>
                        <h3 className="text-xl font-semibold text-[#355485] mb-2">
                            Tidak ada token ditemukan
                        </h3>
                        <p className="text-[#6b7280]">
                            Coba dengan kata kunci pencarian yang berbeda
                        </p>
                    </div>
                )}

                {/* Footer */}
                <div className="text-center mt-8">
                    <p className="text-xs text-[#9ca3af]">
                        © 2026 E-Class Educatify. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default TokenList;