import React from 'react';
import { Link } from 'react-router-dom';

// Component ChapterCard
const ChapterCard = ({ chapter, onClick }) => {
    const CardContent = ({ children }) => {
        if (onClick) {
            return (
                <div onClick={onClick} className="cursor-pointer">
                    {children}
                </div>
            );
        }
        return (
            <Link to={chapter.link || '/'} className="block">
                {children}
            </Link>
        );
    };

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow duration-300">
            <CardContent>
                {/* Image Section - Ukuran asli tanpa batasan */}
                <div className="w-full overflow-hidden bg-gray-100">
                    <img
                        src={chapter.image}
                        alt={chapter.subtitle}
                        className="w-full object-cover"
                    />
                </div>

                <div
                    className="h-1.5 w-full"
                    style={{ backgroundColor: chapter.color }}
                />

                <div className="p-5">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-1">
                        {chapter.subtitle}
                    </h3>

                    <p className="text-gray-500 text-sm mb-5 leading-relaxed line-clamp-2">
                        {chapter.description}
                    </p>

                    <button className={`w-full ${chapter.completed ? 'bg-green-100 text-green-700' : 'bg-[#4f90c6] text-white hover:bg-[#3a7aad]'} font-medium py-2.5 rounded-lg transition-colors duration-200 text-center text-sm`}>
                        {chapter.completed ? '✓ Selesai' : '🎮 Mulai Bermain'}
                    </button>
                </div>
            </CardContent>
        </div>
    );
};

// Main Component ChaptersSection
export default function ChaptersSection({ searchQuery }) {
    const chapters = [
        // Semester 1
        {
            id: 1,
            subtitle: "Ayo Membilang sampai 10",
            color: "#355485",
            description: "Yuk kenalan sama angka 1-10 lewat game seru! Cocok banget buat pemula.",
            image: "/img/bab1-s1.png",
            completed: false,
            link: "/s1/bab1",
            semester: 1
        },
        {
            id: 2,
            subtitle: "Penjumlahan sampai 10",
            color: "#2a436c",
            description: "Asyiknya belajar tambah-tambahan! Dijamin anti bosan dengan mini games keren.",
            image: "/img/bab2.png",
            completed: false,
            link: "/s1/bab2",
            semester: 1
        },
        {
            id: 3,
            subtitle: "Pengurangan sampai 10",
            color: "#4f90c6",
            description: "Siapa bilang kurang-kurangan susah? Yuk buktikan kalau kamu jago matematika!",
            image: "/img/bab3.png",
            completed: false,
            link: "/s1/bab3",
            semester: 1
        },
        {
            id: 4,
            subtitle: "Mengenal Bentuk",
            color: "#90b6d5",
            description: "Lingkaran, segitiga, persegi... semuanya ada di sekitarmu! Ayo temukan bentuk-bentuk seru.",
            image: "/img/bab4.png",
            completed: false,
            link: "/s1/bab4",
            semester: 1
        },
        // Semester 2
        {
            id: 5,
            subtitle: "Ayo Membilang sampai dengan 20",
            color: "#355485",
            description: "Nambah tantangan, nambah seru! Yuk lanjut petualangan berhitung sampai angka 20.",
            image: "/img/bab5.png",
            completed: false,
            link: "/s2/bab5",
            semester: 2
        },
        {
            id: 6,
            subtitle: "Penjumlahan dan Pengurangan sampai dengan 20",
            color: "#2a436c",
            description: "Dua skill sekaligus! Tambah dan kurang makin jago dengan game yang bikin ketagihan.",
            image: "/img/bab6.png",
            completed: false,
            link: "/s2/bab6",
            semester: 2
        },
        {
            id: 7,
            subtitle: "Perbandingan Ukuran",
            color: "#4f90c6",
            description: "Besar-kecil, panjang-pendek... yuk belajar bandingin ukuran sambil main seru!",
            image: "/img/bab7.png",
            completed: false,
            link: "/s2/bab7",
            semester: 2
        },
        {
            id: 8,
            subtitle: "Mengenal Diagram",
            color: "#90b6d5",
            description: "Bikin diagram itu gampang lho! Ayo belajar baca data dengan cara paling asyik.",
            image: "/img/bab8.png",
            completed: false,
            link: "/s2/bab8",
            semester: 2
        },
    ];

    const filteredChapters = chapters.filter(chapter =>
        chapter.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        chapter.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const semester1Chapters = filteredChapters.filter(chapter => chapter.semester === 1);
    const semester2Chapters = filteredChapters.filter(chapter => chapter.semester === 2);

    return (
        <div className="py-8 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-bold text-gray-800 mb-3">
                        Materi Pembelajaran
                    </h2>
                    <p className="text-gray-500 max-w-2xl mx-auto">
                        Jelajahi materi matematika untuk siswa MI
                    </p>
                </div>

                {/* Semester 1 */}
                {semester1Chapters.length > 0 && (
                    <div className="mb-10">
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white text-sm font-bold">
                                1
                            </div>
                            <h3 className="text-xl font-bold text-gray-800">Semester 1</h3>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {semester1Chapters.map((chapter) => (
                                <ChapterCard key={chapter.id} chapter={chapter} />
                            ))}
                        </div>
                    </div>
                )}

                {/* Semester 2 */}
                {semester2Chapters.length > 0 && (
                    <div className="mb-10">
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center text-white text-sm font-bold">
                                2
                            </div>
                            <h3 className="text-xl font-bold text-gray-800">Semester 2</h3>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {semester2Chapters.map((chapter) => (
                                <ChapterCard key={chapter.id} chapter={chapter} />
                            ))}
                        </div>
                    </div>
                )}

                {/* Empty State */}
                {filteredChapters.length === 0 && (
                    <div className="text-center py-12">
                        <div className="text-5xl mb-3">🔍</div>
                        <h3 className="text-lg font-medium text-gray-600 mb-1">Bab tidak ditemukan</h3>
                        <p className="text-gray-400 text-sm">Coba kata kunci lain</p>
                    </div>
                )}

                
            </div>
        </div>
    );
}