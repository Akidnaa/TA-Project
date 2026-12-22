// src/app/panduan/page.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

/**
 * @searchdata  
 * title: Panduan Penggunaan - E-Class MI Al-Ikhlas
 * description: Panduan lengkap penggunaan aplikasi E-Class untuk guru dan siswa
 * keywords: [panduan, tutorial, cara menggunakan, e-class, game pembelajaran]
 * type: guide
 * path: /panduan
 */

export default function Panduan() {
    const [activeTab, setActiveTab] = useState('siswa');
    const [expandedSection, setExpandedSection] = useState(null);

    const toggleSection = (section) => {
        setExpandedSection(expandedSection === section ? null : section);
    };

    // Data bab yang benar sesuai dengan aplikasi


    const stepsSiswa = [
        {
            step: 1,
            title: "Pilih Bab & Game",
            description: "Dari halaman utama, pilih bab yang ingin dipelajari. Setiap bab memiliki game interaktif yang berbeda sesuai materi.",
            icon: "📚",
            tips: "Pilih bab sesuai dengan materi yang sedang dipelajari di sekolah"
        },
        {
            step: 2,
            title: "Masukkan Nama",
            description: "Siswa memasukkan nama pada halaman awal game. Nama akan tersimpan di riwayat permainan.",
            icon: "✏️",
            tips: "Gunakan nama panggilan yang mudah diingat"
        },
        {
            step: 3,
            title: "Pilih Mode Main",
            description: "Siswa dapat memilih bermain dengan nama atau sebagai tamu (guest). Mode guest tidak menyimpan riwayat.",
            icon: "🎮",
            tips: "Pilih mode dengan nama agar hasil tersimpan"
        },
        {
            step: 4,
            title: "Ikuti Petunjuk Game",
            description: "Baca petunjuk dan hint yang tersedia di setiap game untuk memahami cara bermain.",
            icon: "💡",
            tips: "Gunakan tombol hint jika merasa kesulitan"
        },
        {
            step: 5,
            title: "Mainkan Game",
            description: "Jawab pertanyaan atau selesaikan tantangan sesuai aturan main. Setiap jawaban benar mendapat poin.",
            icon: "🎯",
            tips: "Baca pertanyaan dengan teliti sebelum menjawab"
        },
        {
            step: 6,
            title: "Lihat & Cetak Hasil",
            description: "Setelah selesai, siswa dapat melihat skor akhir, waktu pengerjaan, dan mencetak sertifikat.",
            icon: "🏆",
            tips: "Cetak sertifikat sebagai bukti keberhasilan"
        }
    ];

    const stepsGuru = [
        {
            step: 1,
            title: "Akses Aplikasi",
            description: "Buka aplikasi E-Class melalui browser di laptop, tablet, atau smartphone. Tidak perlu login, akses langsung tersedia untuk umum.",
            icon: "🌐",
            tips: "Gunakan koneksi internet yang stabil"
        },
        {
            step: 2,
            title: "Pilih Bab & Game",
            description: "Dari halaman utama, pilih bab yang sesuai dengan materi yang akan diajarkan. Setiap bab memiliki game interaktif yang berbeda.",
            icon: "📚",
            tips: "Sesuaikan bab dengan RPP yang sedang diajarkan"
        },
        {
            step: 3,
            title: "Tampilkan ke Siswa",
            description: "Guru dapat menampilkan game di layar proyektor atau指导学生 untuk mengakses sendiri di perangkat masing-masing.",
            icon: "🖥️",
            tips: "Gunakan mode fullscreen untuk pengalaman lebih baik"
        },
        {
            step: 4,
            title: "Bimbing Siswa",
            description: "Guru membimbing siswa dalam memahami aturan main dan membantu jika ada kesulitan selama permainan.",
            icon: "👨‍🏫",
            tips: "Jelaskan tujuan pembelajaran sebelum mulai"
        },
        {
            step: 5,
            title: "Evaluasi Hasil",
            description: "Setelah selesai, guru dapat melihat skor dan hasil belajar siswa. Hasil dapat dicetak sebagai dokumentasi.",
            icon: "📊",
            tips: "Simpan sertifikat sebagai portofolio siswa"
        }
    ];

    const gameMechanics = [
        {
            game: "Tebak Bentuk dari Benda",
            description: "Siswa menebak nama benda berdasarkan gambar bentuk yang ditampilkan dengan menyusun huruf.",
            icon: "🧩",
            skills: ["Mengenal bentuk", "Membaca", "Menulis"],
            bab: "Bab 4"
        },
        {
            game: "Kelompokkan Bentuk",
            description: "Seret benda ke kategori bentuk yang sesuai (Segi empat, Segitiga, Lingkaran).",
            icon: "🎯",
            skills: ["Klasifikasi", "Analisis", "Motorik"],
            bab: "Bab 4"
        },
        {
            game: "Memory Shape Match",
            description: "Cari pasangan kartu bentuk yang sama dengan membuka kartu satu per satu.",
            icon: "🎴",
            skills: ["Memori", "Konsentrasi", "Pengenalan"],
            bab: "Bab 4"
        },
        {
            game: "Diagram Bentuk",
            description: "Membaca dan menganalisis data dari diagram batang untuk menjawab pertanyaan.",
            icon: "📊",
            skills: ["Membaca data", "Analisis", "Logika"],
            bab: "Bab 8"
        },
        {
            game: "Piktogram",
            description: "Menafsirkan data dari piktogram dengan menghitung jumlah ikon yang tersedia.",
            icon: "📈",
            skills: ["Interpretasi", "Berhitung", "Visual"],
            bab: "Bab 8"
        }
    ];

    const tipsGuru = [
        { title: "Persiapan Sebelum Kelas", desc: "Coba akses game terlebih dahulu untuk memastikan semua berjalan lancar.", icon: "✅" },
        { title: "Sesi Tanya Jawab", desc: "Selingi permainan dengan diskusi singkat untuk memastikan pemahaman siswa.", icon: "💬" },
        { title: "Gunakan Proyektor", desc: "Tampilkan game di layar besar agar semua siswa dapat melihat dengan jelas.", icon: "🖥️" },
        { title: "Buat Kelompok", desc: "Bagi siswa dalam kelompok kecil untuk bermain bersama dan berdiskusi.", icon: "👥" },
        { title: "Rekam Kemajuan", desc: "Simpan hasil cetakan sertifikat sebagai dokumentasi perkembangan siswa.", icon: "📁" }
    ];

    return (
        <>
            <Navbar />

            {/* Hero Section */}
            <div className="relative bg-gradient-to-br from-[#355485] via-[#2a436c] to-[#1e2e4a] text-white py-16 overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-10 left-10 text-6xl">📚</div>
                    <div className="absolute bottom-10 right-10 text-6xl">🎮</div>
                </div>
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Panduan Penggunaan E-Class</h1>
                    <h2 className="text-xl md:text-2xl font-semibold mb-4 opacity-90">Madrasah Ibtidaiyah Al-Ikhlas</h2>
                    <p className="text-lg opacity-90 max-w-2xl mx-auto">
                        Panduan lengkap untuk guru dan siswa dalam menggunakan aplikasi pembelajaran interaktif
                    </p>
                </div>
            </div>

            {/* Quick Navigation */}
            <div className="bg-white border-b border-[#e5e7eb] sticky top-0 z-40 shadow-sm">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap justify-center gap-2 py-3">
                        <a href="#untuk-siswa" className="px-4 py-2 rounded-xl bg-[#4f90c6] text-white text-sm font-medium hover:bg-[#355485] transition">👩‍🎓 Untuk Siswa</a>
                        <a href="#untuk-guru" className="px-4 py-2 rounded-xl bg-[#355485] text-white text-sm font-medium hover:bg-[#2a436c] transition">👨‍🏫 Untuk Guru</a>
                        <a href="#mekanisme" className="px-4 py-2 rounded-xl bg-[#cbdde9] text-[#355485] text-sm font-medium hover:bg-[#90b6d5] transition">🎮 Mekanisme Game</a>
                        <a href="#tips" className="px-4 py-2 rounded-xl bg-[#e5e7eb] text-[#6b7280] text-sm font-medium hover:bg-[#cbdde9] transition">💡 Tips & Trik</a>
                    </div>
                </div>
            </div>

            {/* Untuk Siswa Section */}
            <div className="py-12 bg-gradient-to-b from-[#f9fafb] to-white" id="untuk-siswa">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10">
                        <div className="inline-flex p-3 bg-gradient-to-r from-[#4f90c6] to-[#90b6d5] rounded-2xl mb-4">
                            <span className="text-3xl text-white">👩‍🎓</span>
                        </div>
                        <h2 className="text-3xl font-bold text-[#355485] mb-4">Panduan untuk Siswa</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Ikuti langkah-langkah berikut untuk memulai petualangan belajar matematika
                        </p>
                    </div>

                    <div className="space-y-5">
                        {stepsSiswa.map((item) => (
                            <div
                                key={item.step}
                                className="bg-white rounded-2xl p-5 border border-[#e5e7eb] shadow-sm hover:shadow-md transition-all"
                            >
                                <div className="flex flex-col md:flex-row md:items-center gap-5">
                                    <div className="flex-shrink-0">
                                        <div className="w-14 h-14 bg-gradient-to-r from-[#4f90c6] to-[#90b6d5] rounded-2xl flex items-center justify-center text-2xl text-white">
                                            {item.icon}
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                                            <span className="text-sm font-bold text-[#4f90c6] bg-[#cbdde9] px-3 py-1 rounded-full">Langkah {item.step}</span>
                                            <h3 className="text-lg font-bold text-[#355485]">{item.title}</h3>
                                        </div>
                                        <p className="text-gray-600 leading-relaxed text-sm">{item.description}</p>
                                        <div className="mt-2 flex items-center gap-2 text-xs text-[#4f90c6]">
                                            <span>💡</span>
                                            <span>{item.tips}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Untuk Guru Section */}
            <div className="py-12 bg-white" id="untuk-guru">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10">
                        <div className="inline-flex p-3 bg-gradient-to-r from-[#355485] to-[#4f90c6] rounded-2xl mb-4">
                            <span className="text-3xl text-white">👨‍🏫</span>
                        </div>
                        <h2 className="text-3xl font-bold text-[#355485] mb-4">Panduan untuk Guru</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Panduan menggunakan E-Class sebagai media pembelajaran interaktif di kelas
                        </p>
                    </div>

                    <div className="space-y-5">
                        {stepsGuru.map((item) => (
                            <div
                                key={item.step}
                                className="bg-[#f9fafb] rounded-2xl p-5 border border-[#e5e7eb] shadow-sm hover:shadow-md transition-all"
                            >
                                <div className="flex flex-col md:flex-row md:items-center gap-5">
                                    <div className="flex-shrink-0">
                                        <div className="w-14 h-14 bg-gradient-to-r from-[#355485] to-[#4f90c6] rounded-2xl flex items-center justify-center text-2xl text-white">
                                            {item.icon}
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                                            <span className="text-sm font-bold text-[#355485] bg-[#cbdde9] px-3 py-1 rounded-full">Langkah {item.step}</span>
                                            <h3 className="text-lg font-bold text-[#355485]">{item.title}</h3>
                                        </div>
                                        <p className="text-gray-600 leading-relaxed text-sm">{item.description}</p>
                                        <div className="mt-2 flex items-center gap-2 text-xs text-[#4f90c6]">
                                            <span>💡</span>
                                            <span>{item.tips}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>


            {/* Mekanisme Game */}
            <div className="py-12 bg-white" id="mekanisme">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10">
                        <div className="inline-flex p-3 bg-gradient-to-r from-[#4f90c6] to-[#90b6d5] rounded-2xl mb-4">
                            <span className="text-3xl text-white">🎮</span>
                        </div>
                        <h2 className="text-3xl font-bold text-[#355485] mb-4">Mekanisme Game</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Setiap game memiliki mekanisme yang berbeda untuk melatih berbagai kemampuan
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {gameMechanics.map((game, index) => (
                            <div
                                key={index}
                                className="bg-[#f9fafb] rounded-xl p-5 border border-[#e5e7eb] shadow-sm hover:shadow-md transition-all"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-gradient-to-r from-[#355485] to-[#4f90c6] rounded-xl flex items-center justify-center text-xl text-white flex-shrink-0">
                                        {game.icon}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                                            <h3 className="font-bold text-[#355485]">{game.game}</h3>
                                            <span className="text-xs bg-[#cbdde9] text-[#355485] px-2 py-0.5 rounded-full">{game.bab}</span>
                                        </div>
                                        <p className="text-gray-600 text-xs mb-2">{game.description}</p>
                                        <div className="flex flex-wrap gap-1">
                                            {game.skills.map((skill, i) => (
                                                <span key={i} className="text-xs bg-white text-[#4f90c6] px-2 py-0.5 rounded-full border border-[#cbdde9]">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Tips & Trik */}
            <div className="py-12 bg-gradient-to-b from-[#f9fafb] to-white" id="tips">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10">
                        <div className="inline-flex p-3 bg-gradient-to-r from-[#90b6d5] to-[#cbdde9] rounded-2xl mb-4">
                            <span className="text-3xl">💡</span>
                        </div>
                        <h2 className="text-3xl font-bold text-[#355485] mb-4">Tips & Trik</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Beberapa tips yang dapat membantu kelancaran proses belajar mengajar
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {tipsGuru.map((tip, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-xl p-4 border border-[#e5e7eb] hover:shadow-md transition-all"
                            >
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-8 h-8 bg-[#cbdde9] rounded-lg flex items-center justify-center text-lg">
                                        {tip.icon}
                                    </div>
                                    <h3 className="font-bold text-[#355485] text-sm">{tip.title}</h3>
                                </div>
                                <p className="text-gray-600 text-xs leading-relaxed">{tip.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Flowchart Section */}
            <div className="py-12 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10">
                        <div className="inline-flex p-3 bg-gradient-to-r from-[#355485] to-[#4f90c6] rounded-2xl mb-4">
                            <span className="text-3xl text-white">🔄</span>
                        </div>
                        <h2 className="text-3xl font-bold text-[#355485] mb-4">Alur Penggunaan</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Berikut adalah alur lengkap penggunaan aplikasi E-Class
                        </p>
                    </div>

                    <div className="relative">
                        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#355485] to-[#4f90c6] transform -translate-x-1/2"></div>

                        <div className="space-y-6">
                            {[
                                { step: 1, title: "Buka Aplikasi", desc: "Akses E-Class melalui browser di perangkat apapun", side: "left", icon: "🌐" },
                                { step: 2, title: "Pilih Bab", desc: "Pilih bab sesuai materi yang akan dipelajari", side: "right", icon: "📚" },
                                { step: 3, title: "Pilih Game", desc: "Pilih game interaktif dalam bab tersebut", side: "left", icon: "🎮" },
                                { step: 4, title: "Masukkan Nama", desc: "Siswa memasukkan nama untuk menyimpan hasil", side: "right", icon: "✏️" },
                                { step: 5, title: "Mainkan Game", desc: "Selesaikan tantangan dan kumpulkan poin", side: "left", icon: "🎯" },
                                { step: 6, title: "Cetak Sertifikat", desc: "Cetak hasil belajar sebagai dokumentasi", side: "right", icon: "🖨️" }
                            ].map((item) => (
                                <div key={item.step} className={`flex flex-col md:flex-row items-center gap-4 ${item.side === 'right' ? 'md:flex-row-reverse' : ''}`}>
                                    <div className="flex-1 md:w-1/2">
                                        <div className={`bg-[#f9fafb] rounded-xl p-4 border border-[#e5e7eb] shadow-sm ${item.side === 'right' ? 'md:text-right' : ''}`}>
                                            <div className="flex items-center gap-2 mb-1 justify-center md:justify-start">
                                                <div className="w-6 h-6 bg-[#355485] rounded-full flex items-center justify-center text-white text-xs font-bold">
                                                    {item.step}
                                                </div>
                                                <h3 className="font-bold text-[#355485] text-sm">{item.title}</h3>
                                            </div>
                                            <p className="text-gray-600 text-xs">{item.desc}</p>
                                        </div>
                                    </div>
                                    <div className="w-10 h-10 bg-gradient-to-r from-[#355485] to-[#4f90c6] rounded-full flex items-center justify-center text-lg text-white shadow-md z-10">
                                        {item.icon}
                                    </div>
                                    <div className="flex-1 md:w-1/2"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* FAQ Section */}
            <div className="py-12 bg-gradient-to-b from-[#f9fafb] to-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10">
                        <div className="inline-flex p-3 bg-gradient-to-r from-[#355485] to-[#4f90c6] rounded-2xl mb-4">
                            <span className="text-3xl text-white">❓</span>
                        </div>
                        <h2 className="text-3xl font-bold text-[#355485] mb-4">Pertanyaan Umum</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Jawaban atas pertanyaan yang sering diajukan
                        </p>
                    </div>

                    <div className="space-y-3">
                        {[
                            { q: "Apakah aplikasi bisa diakses dari HP?", a: "Ya, aplikasi E-Class dapat diakses dari laptop, tablet, maupun smartphone melalui browser." },
                            { q: "Apakah perlu koneksi internet?", a: "Ya, diperlukan koneksi internet untuk mengakses aplikasi karena berbasis web." },
                            { q: "Apakah perlu login untuk mengakses?", a: "Tidak perlu login. Aplikasi dapat diakses secara publik oleh siapa saja." },
                            { q: "Bagaimana cara menyimpan hasil belajar?", a: "Hasil belajar otomatis tersimpan di localStorage browser dan dapat dicetak sebagai sertifikat." },
                            { q: "Apakah ada batasan jumlah pemain?", a: "Tidak ada batasan, aplikasi dapat digunakan oleh seluruh siswa di kelas." },
                            { q: "Apakah game bisa diulang?", a: "Ya, siswa dapat mengulang game kapan saja untuk meningkatkan skor." }
                        ].map((faq, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-xl border border-[#e5e7eb] overflow-hidden"
                            >
                                <button
                                    onClick={() => toggleSection(index)}
                                    className="w-full p-4 text-left flex justify-between items-center hover:bg-[#f9fafb] transition-colors"
                                >
                                    <span className="font-semibold text-[#355485] text-sm">{faq.q}</span>
                                    <span className={`text-lg text-[#4f90c6] transition-transform ${expandedSection === index ? 'rotate-180' : ''}`}>
                                        ▼
                                    </span>
                                </button>
                                {expandedSection === index && (
                                    <div className="px-4 pb-4">
                                        <p className="text-gray-600 text-sm">{faq.a}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Call to Action */}
            <div className="py-10 bg-gradient-to-r from-[#355485] to-[#4f90c6]">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                        Siap Belajar Matematika dengan Cara yang Menyenangkan?
                    </h3>
                    <p className="text-white/80 mb-5 text-sm">
                        Mulai petualangan belajarmu sekarang juga!
                    </p>
                    <div className="flex flex-wrap justify-center gap-3">
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 bg-white text-[#355485] px-6 py-2.5 rounded-xl font-bold hover:bg-[#f9fafb] transition-all hover:scale-105 text-sm"
                        >
                            <span>🚀</span>
                            Mulai Sekarang
                        </Link>
                        <Link
                            to="/tentang"
                            className="inline-flex items-center gap-2 border-2 border-white text-white px-6 py-2.5 rounded-xl font-bold hover:bg-white/10 transition-all hover:scale-105 text-sm"
                        >
                            <span>ℹ️</span>
                            Tentang Kami
                        </Link>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
}