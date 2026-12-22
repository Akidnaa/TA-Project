// src/components/bab7/InfoTab.jsx
import React from 'react';

const InfoTab = ({ setActiveTab }) => {
    const learningObjectives = [
        {
            icon: "📏",
            title: "Pemahaman Konsep",
            description: "Memahami konsep panjang dan pendek dalam kehidupan sehari-hari"
        },
        {
            icon: "🔍",
            title: "Kemampuan Membandingkan",
            description: "Membandingkan panjang dua benda menggunakan istilah lebih panjang, lebih pendek, atau sama panjang"
        },
        {
            icon: "🔢",
            title: "Kemampuan Mengurutkan",
            description: "Mengurutkan beberapa benda dari terpendek ke terpanjang atau sebaliknya"
        },
        {
            icon: "✨",
            title: "Pengukuran Tidak Baku",
            description: "Mengukur panjang benda menggunakan satuan tidak baku seperti jengkal, pensil, dan langkah kaki"
        }
    ];

    const games = [
        {
            id: 1,
            icon: "📏",
            title: "Bandingkan Panjangnya",
            subMateri: "Membandingkan Panjang Benda",
            description: "Tentukan mana benda yang lebih panjang atau lebih pendek dari dua benda yang ditampilkan secara visual.",
            gradient: "from-[#4f90c6] to-[#90b6d5]",
            badgeColor: "bg-blue-50 text-blue-600",
            badgeBg: "bg-[#f0f7ff] text-[#355485]",
            badges: ["10 Soal", "Visual Batang", "Timer", "Riwayat"],
            available: true,
        },
        {
            id: 2,
            icon: "📐",
            title: "Urutkan Panjangnya",
            subMateri: "Mengurutkan Panjang Benda",
            description: "Pilih urutan yang benar dari tiga benda berdasarkan panjangnya, dari terpendek ke terpanjang.",
            gradient: "from-[#355485] to-[#2a436c]",
            badgeColor: "bg-[#f0f7ff] text-[#355485]",
            badgeBg: "bg-[#f0f7ff] text-[#2a436c]",
            badges: ["10 Soal", "4 Pilihan", "Timer", "Riwayat"],
            available: true,
        },
        {
            id: 3,
            icon: "📌",
            title: "Ukur dengan Penggaris",
            subMateri: "Pengukuran Satuan Tidak Baku",
            description: "Baca penggaris dan ukur panjang benda yang ditampilkan, lalu ketik hasilnya dalam satuan cm.",
            gradient: "from-purple-500 to-pink-500",
            badgeColor: "bg-purple-50 text-purple-600",
            badgeBg: "bg-purple-50 text-purple-700",
            badges: ["10 Soal", "Visual Penggaris", "Ketik Jawaban", "Riwayat"],
            available: true,
        },
    ];

    const gameRules = [
        { icon: "1️⃣", text: "Isi nama sebelum bermain (atau mainkan sebagai tamu tanpa nama)" },
        { icon: "2️⃣", text: "Setiap permainan terdiri dari 10 soal pengukuran panjang" },
        { icon: "3️⃣", text: "Setiap jawaban benar mendapatkan 10 poin" },
        { icon: "4️⃣", text: "Skor ≥ 70 dinyatakan BERHASIL" },
        { icon: "5️⃣", text: "Riwayat 5 permainan terakhir tersimpan otomatis" },
        { icon: "6️⃣", text: "Tersedia mode layar penuh untuk pengalaman bermain lebih baik" },
    ];

    return (
        <div className="space-y-12">
            {/* Learning Objectives */}
            <div>
                <h2 className="text-3xl font-bold text-[#355485] mb-8 flex items-center gap-3">
                    <span>🎯</span>
                    Tujuan Pembelajaran
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {learningObjectives.map((item, index) => (
                        <div
                            key={index}
                            className="bg-gradient-to-br from-[#f9fafb] to-white rounded-2xl p-6 border border-[#e5e7eb]
                       hover:border-[#cbdde9] transition-all duration-300 group hover:shadow-lg"
                        >
                            <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
                                {item.icon}
                            </div>
                            <h3 className="font-bold text-[#355485] text-lg mb-2">{item.title}</h3>
                            <p className="text-[#6b7280] text-sm leading-relaxed">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Game Rules */}
            <div>
                <h2 className="text-3xl font-bold text-[#355485] mb-8 flex items-center gap-3">
                    <span>📘</span>
                    Aturan Permainan
                </h2>
                <div className="bg-white rounded-2xl border border-[#e5e7eb] overflow-hidden">
                    <div className="bg-gradient-to-r from-[#4f90c6] to-[#90b6d5] text-white p-6">
                        <h3 className="text-xl font-bold">Cara Bermain Game Pengukuran Panjang</h3>
                        <p className="opacity-90 text-sm mt-1">Berlaku untuk semua game yang tersedia di bab ini</p>
                    </div>
                    <div className="p-6">
                        <ul className="space-y-4">
                            {gameRules.map((rule, index) => (
                                <li key={index} className="flex items-start gap-4">
                                    <div className="text-2xl flex-shrink-0">{rule.icon}</div>
                                    <span className="text-[#355485] pt-1">{rule.text}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Game Cards */}
            <div>
                <h2 className="text-3xl font-bold text-[#355485] mb-8 flex items-center gap-3">
                    <span>🎮</span>
                    Permainan yang Tersedia
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {games.map((game) => (
                        <div
                            key={game.id}
                            className="rounded-2xl p-6 border-2 border-[#e5e7eb] hover:border-[#355485] hover:shadow-xl
                       cursor-pointer bg-white transition-all duration-300 group"
                            onClick={() => setActiveTab('game')}
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-white text-2xl
                  bg-gradient-to-br ${game.gradient} group-hover:scale-110 transition-transform duration-300`}>
                                    {game.icon}
                                </div>
                                <div>
                                    <h3 className="font-bold text-[#355485] text-lg">{game.title}</h3>
                                    <div className="text-sm text-[#6b7280]">{game.subMateri}</div>
                                </div>
                            </div>

                            <p className="text-[#6b7280] text-sm mb-4">{game.description}</p>

                            <div className="flex items-center justify-between mb-4">
                                <span className={`text-xs font-medium px-3 py-1 rounded-full ${game.badgeBg}`}>
                                    Sub Materi {String.fromCharCode(96 + game.id)}
                                </span>
                                <button
                                    onClick={(e) => { e.stopPropagation(); setActiveTab('game'); }}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium text-white
                    bg-gradient-to-r ${game.gradient} transition-all duration-300 hover:scale-105 hover:shadow-md`}
                                >
                                    Mainkan
                                </button>
                            </div>

                            <div className="pt-4 border-t border-gray-100">
                                <div className="flex flex-wrap gap-2">
                                    {game.badges.map((badge, i) => (
                                        <span key={i} className={`text-xs px-2 py-1 rounded-full ${game.badgeColor}`}>
                                            {badge}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Scoring Info */}
            <div className="bg-gradient-to-r from-[#f0f7ff] to-[#e3f2fd] rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-[#355485] mb-6 text-center">📊 Sistem Penilaian</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="text-center bg-white rounded-xl p-4 shadow-sm">
                        <div className="text-3xl font-bold text-[#355485] mb-2">10</div>
                        <div className="text-sm text-[#6b7280]">Soal per Sesi</div>
                    </div>
                    <div className="text-center bg-white rounded-xl p-4 shadow-sm">
                        <div className="text-3xl font-bold text-[#355485] mb-2">10</div>
                        <div className="text-sm text-[#6b7280]">Poin per Soal</div>
                    </div>
                    <div className="text-center bg-white rounded-xl p-4 shadow-sm">
                        <div className="text-3xl font-bold text-green-600 mb-2">≥70</div>
                        <div className="text-sm text-[#6b7280]">Skor Berhasil</div>
                    </div>
                    <div className="text-center bg-white rounded-xl p-4 shadow-sm">
                        <div className="text-3xl font-bold text-[#355485] mb-2">5</div>
                        <div className="text-sm text-[#6b7280]">Riwayat Tersimpan</div>
                    </div>
                </div>
            </div>

            {/* CTA */}
            <div className="text-center">
                <button
                    onClick={() => setActiveTab('game')}
                    className="px-10 py-4 bg-gradient-to-r from-[#4f90c6] to-[#355485] text-white text-lg font-bold
                   rounded-2xl hover:opacity-90 hover:scale-105 transition-all duration-300 shadow-lg"
                >
                    🎮 Mulai Bermain Sekarang
                </button>
            </div>
        </div>
    );
};

export default InfoTab;