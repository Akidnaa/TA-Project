import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

/**
 * @searchdata  
 * title: Tentang Kami - MI Al-Ikhlas
 * description: Profil sekolah dan informasi tentang platform E-Class
 * keywords: [tentang, profil, sejarah, visi misi, tim pengembang]
 * type: about
 * path: /tentang
 */

export default function About() {
    const teamMembers = [
        {
            name: "Fatkhurrhn",
            role: "Pengembang Modul Bab 4 & 8",
            description: "Mengenal bentuk geometri dalam kehidupan sehari-hari serta dasar diagram dan penyajian data sederhana.",
            image: "/img/team/fatkhurrhn.png"
        },
        {
            name: "Shalsha",
            role: "Pengembang Modul Bab 3 & 6",
            description: "Memahami konsep pengurangan melalui permainan interaktif serta menggabungkan penjumlahan dan pengurangan dengan tantangan baru.",
            image: "/img/team/shalsha.png"
        },
        {
            name: "Dimas",
            role: "Pengembang Modul Bab 2 & 7",
            description: "Menguasai penjumlahan dasar dengan cara seru serta belajar mengukur dan membandingkan panjang benda.",
            image: "/img/team/dimas.png"
        }
    ];

    const facilities = [
        {
            name: "Ruang Kelas",
            description: "Nyaman & Modern",
            image: "/kelas/6.jpeg",
            bgColor: "bg-[#355485]/5"
        },
        {
            name: "Mushala",
            description: "Pusat Kegiatan",
            image: "/kelas/3.jpeg",
            bgColor: "bg-[#4f90c6]/5"
        },
        {
            name: "Perpustakaan",
            description: "Sumber Belajar",
            image: "/kelas/10.jpeg",
            bgColor: "bg-[#90b6d5]/5"
        },
        {
            name: "Lapangan",
            description: "Teknologi",
            image: "/kelas/9.jpeg",
            bgColor: "bg-[#cbdde9]/5"
        }
    ];

    return (
        <>
            <Navbar />

            {/* Hero Section */}
            <div className="relative bg-gradient-to-br from-[#355485] via-[#2a436c] to-[#1e2e4a] text-white py-16 overflow-hidden">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                   
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Tentang E-Class</h1>
                    <h2 className="text-2xl md:text-3xl font-semibold mb-4">Madrasah Ibtidaiyah Karakter Al-Ikhlas Depok</h2>
                    <p className="text-lg opacity-90 max-w-3xl mx-auto">
                        Platform pembelajaran berbasis game yang dirancang khusus untuk meningkatkan
                        minat belajar matematika siswa MI Al-Ikhlas Depok
                    </p>
                </div>
            </div>

            {/* School Information */}
            <div className="py-16 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Left Column - Profile */}
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 bg-gradient-to-r from-[#355485] to-[#4f90c6] rounded-xl flex items-center justify-center">
                                    <span className="text-2xl">🏫</span>
                                </div>
                                <h2 className="text-3xl font-bold text-[#355485]">Profil MI Al-Ikhlas</h2>
                            </div>

                            <div className="space-y-4 text-gray-600 leading-relaxed">
                                <p className="text-justify">
                                    Penelitian ini dilaksanakan di <strong className="text-[#355485]">MI Al-Ikhlas</strong>, sebuah Madrasah Ibtidaiyah
                                    yang berlokasi di Jl. Bhakti Abri Jl. Adul No.67, RT.3/RW.8, Sukamaju Baru,
                                    Kecamatan Tapos, Kota Depok, Jawa Barat 16455.
                                </p>

                                <div className="bg-gradient-to-r from-[#cbdde9]/30 to-[#90b6d5]/30 p-6 rounded-2xl border-l-4 border-[#355485]">
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className="text-2xl">🎯</span>
                                        <h3 className="font-bold text-[#355485] text-lg">Visi MI Al-Ikhlas</h3>
                                    </div>
                                    <p className="italic text-[#355485] font-medium text-justify">
                                        "Terwujudnya generasi Islam yang berakhlakul karimah, cerdas, terampil dan unggul dalam prestasi"
                                    </p>
                                </div>

                                <p className="text-justify">
                                    Visi ini dijabarkan ke dalam beberapa misi, di antaranya:
                                    <strong className="text-[#355485]"> mewujudkan pembelajaran yang berbasis Al-Qur'an dan Sunnah</strong>, serta
                                    <strong className="text-[#355485]"> penguatan perilaku dalam keseharian yang berlandaskan nilai-nilai Islam</strong>.
                                </p>

                                <p className="text-justify">
                                    Sebagai lembaga pendidikan dasar berbasis Islam, MI Al-Ikhlas berkomitmen
                                    membentuk generasi yang tidak hanya unggul secara akademik, tetapi juga
                                    memiliki akhlak yang mulia dan keterampilan hidup yang baik.
                                </p>

                                <div className="bg-[#f9fafb] p-5 rounded-xl border border-[#e5e7eb]">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-xl">📍</span>
                                        <h4 className="font-semibold text-[#355485]">Lokasi</h4>
                                    </div>
                                    <p className="text-sm text-justify">
                                        Jl. Bhakti Abri Jl. Adul No.67, RT.3/RW.8, Sukamaju Baru,
                                        Kecamatan Tapos, Kota Depok, Jawa Barat 16455
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Facilities */}
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-12 h-12 bg-gradient-to-r from-[#4f90c6] to-[#90b6d5] rounded-xl flex items-center justify-center">
                                    <span className="text-2xl">🏗️</span>
                                </div>
                                <h2 className="text-3xl font-bold text-[#355485]">Fasilitas Sekolah</h2>
                            </div>

                            <div className="grid grid-cols-2 gap-5">
                                {facilities.map((facility, index) => (
                                    <div
                                        key={index}
                                        className={`${facility.bgColor} rounded-2xl p-5 text-center border border-[#e5e7eb] hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
                                    >
                                        <div className="w-20 h-20 mx-auto mb-3 bg-white rounded-xl flex items-center justify-center shadow-md overflow-hidden">
                                            <img
                                                src={facility.image}
                                                alt={facility.name}
                                                className="w-16 h-16 object-cover"
                                                onError={(e) => {
                                                    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiBmaWxsPSIjY2JkZGU5Ii8+PHRleHQgeD0iMzAiIHk9IjMwIiBmb250LXNpemU9IjEyIiBmaWxsPSIjMzU1NDg1IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+SW1nPC90ZXh0Pjwvc3ZnPg==';
                                                }}
                                            />
                                        </div>
                                        <h3 className="font-bold text-gray-800 text-base">{facility.name}</h3>
                                        <p className="text-xs text-[#6b7280] mt-1">{facility.description}</p>
                                    </div>
                                ))}
                            </div>

                            {/* Additional Info */}
                            <div className="mt-6 p-5 bg-gradient-to-r from-[#f9fafb] to-white rounded-xl border border-[#e5e7eb]">
                                <div className="flex items-center gap-3 mb-3">
                                    <span className="text-2xl">🌿</span>
                                    <h3 className="font-bold text-[#355485]">Lingkungan Belajar</h3>
                                </div>
                                <p className="text-sm text-justify text-gray-600">
                                    Kondisi lingkungan belajar yang mendukung serta nilai-nilai religius yang
                                    tertanam kuat menjadikan MI Al-Ikhlas sebagai tempat yang tepat untuk
                                    pengembangan pendidikan karakter dan akademik.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Team Section */}
            <div className="py-16 bg-gradient-to-b from-[#f9fafb] to-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <div className="inline-flex p-3 bg-gradient-to-r from-[#355485] to-[#4f90c6] rounded-2xl mb-4">
                            <span className="text-3xl text-white">👥</span>
                        </div>
                        <h2 className="text-3xl font-bold text-[#355485] mb-4">Tim Pengembang</h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Tim yang berkomitmen menciptakan pengalaman belajar yang menyenangkan
                            untuk siswa MI Al-Ikhlas
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {teamMembers.map((member, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center border border-[#e5e7eb] group"
                            >
                                <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden bg-gradient-to-r from-[#355485] to-[#4f90c6] p-0.5">
                                    <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                                        <img
                                            src={member.image}
                                            alt={member.name}
                                            className="w-full h-full object-cover"
                                            onError={(e) => {
                                                e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iOTYiIGhlaWdodD0iOTYiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9Ijk2IiBoZWlnaHQ9Ijk2IiBmaWxsPSIjY2JkZGU5Ii8+PHRleHQgeD0iNDgiIHk9IjQ4IiBmb250LXNpemU9IjI0IiBmaWxsPSIjMzU1NDg1IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+PHNwYW4+PC9zcGFuPjwvdGV4dD48L3N2Zz4=';
                                            }}
                                        />
                                    </div>
                                </div>
                                <h3 className="font-bold text-gray-800 text-xl mb-1">{member.name}</h3>
                                <p className="text-[#4f90c6] font-semibold text-sm mb-3">{member.role}</p>
                                <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Project Purpose */}
            <div className="py-16 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10">
                        <div className="inline-flex p-3 bg-gradient-to-r from-[#355485] to-[#4f90c6] rounded-2xl mb-4">
                            <span className="text-3xl text-white">🎯</span>
                        </div>
                        <h2 className="text-3xl font-bold text-[#355485] mb-4">Tujuan Pengembangan</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            E-Class dikembangkan dengan tujuan utama untuk meningkatkan kualitas pembelajaran matematika
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-[#cbdde9]/20 to-white border border-[#e5e7eb] hover:shadow-lg transition-all">
                            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-[#355485] to-[#4f90c6] rounded-xl flex items-center justify-center">
                                <span className="text-3xl">📖</span>
                            </div>
                            <h3 className="font-bold text-[#355485] text-lg mb-2">Efektivitas Belajar</h3>
                            <p className="text-gray-600 text-sm">
                                Meningkatkan pemahaman konsep matematika melalui pendekatan game-based learning yang interaktif
                            </p>
                        </div>

                        <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-[#cbdde9]/20 to-white border border-[#e5e7eb] hover:shadow-lg transition-all">
                            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-[#4f90c6] to-[#90b6d5] rounded-xl flex items-center justify-center">
                                <span className="text-3xl">🎮</span>
                            </div>
                            <h3 className="font-bold text-[#355485] text-lg mb-2">Engagement Siswa</h3>
                            <p className="text-gray-600 text-sm">
                                Menghilangkan kejenuhan dan meningkatkan minat belajar siswa terhadap matematika
                            </p>
                        </div>

                        <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-[#cbdde9]/20 to-white border border-[#e5e7eb] hover:shadow-lg transition-all">
                            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-[#90b6d5] to-[#cbdde9] rounded-xl flex items-center justify-center">
                                <span className="text-3xl">💡</span>
                            </div>
                            <h3 className="font-bold text-[#355485] text-lg mb-2">Inovasi Pembelajaran</h3>
                            <p className="text-gray-600 text-sm">
                                Menyediakan media pembelajaran modern yang sesuai dengan perkembangan teknologi
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Call to Action */}
            <div className="py-12 bg-gradient-to-r from-[#355485] to-[#4f90c6]">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                        Siap Belajar Matematika dengan Cara yang Menyenangkan?
                    </h3>
                    <p className="text-white/80 mb-6">
                        Mulai petualangan belajarmu sekarang juga!
                    </p>
                    <a
                        href="/"
                        className="inline-flex items-center gap-2 bg-white text-[#355485] px-8 py-3 rounded-xl font-bold hover:bg-[#f9fafb] transition-all hover:scale-105"
                    >
                        <span>🚀</span>
                        Mulai Belajar
                    </a>
                </div>
            </div>

            <Footer />
        </>
    );
}