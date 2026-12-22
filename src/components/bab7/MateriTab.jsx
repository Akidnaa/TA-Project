// src/components/bab7/MateriTab.jsx
import React from 'react';

const MateriTab = ({ gameComponents, activeGame, setActiveGame, setActiveTab }) => {
    const materiPokok = [
        "Mengenal konsep panjang dan pendek dalam kehidupan sehari-hari",
        "Membandingkan panjang dua benda menggunakan istilah lebih panjang, lebih pendek, atau sama panjang",
        "Mengurutkan beberapa benda dari terpendek ke terpanjang atau sebaliknya",
        "Mengukur panjang benda menggunakan satuan tidak baku (pensil, jengkal, langkah kaki)",
        "Membaca penggaris sederhana untuk menentukan panjang suatu benda"
    ];

    const games = gameComponents || [
        {
            id: 1,
            icon: "📏",
            title: "Bandingkan Panjangnya",
            subMateri: "Membandingkan Panjang Benda",
            description: "Menentukan mana benda yang lebih panjang atau lebih pendek dari dua benda yang dibandingkan.",
            color: "from-[#4f90c6] to-[#90b6d5]",
            component: true,
        },
        {
            id: 2,
            icon: "📐",
            title: "Urutkan Panjangnya",
            subMateri: "Mengurutkan Panjang Benda",
            description: "Mengurutkan beberapa benda berdasarkan ukuran panjangnya secara berurutan.",
            color: "from-[#355485] to-[#2a436c]",
            component: true,
        },
        {
            id: 3,
            icon: "📌",
            title: "Ukur dengan Penggaris",
            subMateri: "Pengukuran Satuan Tidak Baku",
            description: "Membaca penggaris dan menentukan panjang benda yang ditampilkan dalam satuan cm.",
            color: "from-purple-500 to-pink-500",
            component: true,
        },
    ];

    const subMateriTopics = {
        1: [
            "Mengenal istilah 'lebih panjang' dan 'lebih pendek'",
            "Membandingkan panjang dua benda secara langsung melalui visual batang",
            "Menggunakan kata 'sama panjang' untuk benda yang sejajar",
            "Melatih penalaran perbandingan dengan bilangan acak 1–20",
            "Menerapkan perbandingan pada benda-benda di sekitar rumah dan sekolah"
        ],
        2: [
            "Mengurutkan 3 benda dari terpendek ke terpanjang",
            "Memilih urutan yang benar dari 4 pilihan jawaban yang tersedia",
            "Memahami posisi relatif benda dalam urutan panjang",
            "Melatih logika perbandingan bertingkat dengan bilangan acak 1–20"
        ],
        3: [
            "Membaca penggaris dengan memperhatikan angka dari 0 sampai ujung benda",
            "Menentukan panjang benda dalam satuan cm berdasarkan tampilan penggaris",
            "Mengenal konsep pengukuran mulai dari angka 0",
            "Melatih transisi dari pengukuran tidak baku ke pengukuran baku (cm)"
        ],
    };

    return (
        <div className="space-y-12">
            {/* Materi Pokok */}
            <div>
                <h2 className="text-3xl font-bold text-[#355485] mb-8 flex items-center gap-3">
                    <span>📚</span>
                    Materi Pokok Pembelajaran
                </h2>
                <div className="bg-white rounded-2xl border border-[#e5e7eb] overflow-hidden">
                    <div className="bg-gradient-to-r from-[#355485] to-[#2a436c] text-white p-6">
                        <h3 className="text-xl font-bold">Kompetensi Dasar</h3>
                        <p className="opacity-90">Mengenal konsep pengukuran panjang dan penerapannya menggunakan satuan tidak baku</p>
                    </div>
                    <div className="p-6">
                        <ul className="space-y-4">
                            {materiPokok.map((materi, index) => (
                                <li key={index} className="flex items-start gap-4">
                                    <div className="w-8 h-8 bg-gradient-to-r from-[#4f90c6] to-[#90b6d5] rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                                        {index + 1}
                                    </div>
                                    <span className="text-[#355485] pt-1">{materi}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Contoh Soal per Game */}
            <div>
                <h2 className="text-3xl font-bold text-[#355485] mb-8 flex items-center gap-3">
                    <span>📐</span>
                    Contoh Soal dalam Game
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Game 1 - Bandingkan */}
                    <div className="bg-gradient-to-br from-[#f0f7ff] to-white rounded-2xl p-6 border border-[#cbdde9]">
                        <h4 className="font-bold text-[#355485] mb-1 text-base">📏 Bandingkan Panjangnya</h4>
                        <p className="text-xs text-[#6b7280] mb-4">Pilih benda yang lebih panjang</p>
                        <div className="bg-white rounded-xl p-4 border border-[#e5e7eb] shadow-sm mb-3">
                            <p className="text-xs text-[#9ca3af] text-center mb-3">Mana yang lebih panjang?</p>
                            <div className="space-y-3">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-bold text-[#355485] w-4">A</span>
                                    <div className="h-5 bg-[#4f90c6] rounded-full" style={{ width: '75%' }}></div>
                                    <span className="text-xs text-[#6b7280]">15</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-bold text-[#355485] w-4">B</span>
                                    <div className="h-5 bg-[#90b6d5] rounded-full" style={{ width: '40%' }}></div>
                                    <span className="text-xs text-[#6b7280]">8</span>
                                </div>
                            </div>
                        </div>
                        <div className="bg-green-50 rounded-xl p-3 text-center border border-green-200">
                            <span className="text-green-700 font-semibold text-sm">Jawaban: A</span>
                            <span className="text-[#6b7280] text-xs ml-1">(15 lebih panjang dari 8)</span>
                        </div>
                    </div>

                    {/* Game 2 - Urutkan */}
                    <div className="bg-gradient-to-br from-[#f0f7ff] to-white rounded-2xl p-6 border border-[#cbdde9]">
                        <h4 className="font-bold text-[#355485] mb-1 text-base">📐 Urutkan Panjangnya</h4>
                        <p className="text-xs text-[#6b7280] mb-4">Pilih urutan dari terpendek ke terpanjang</p>
                        <div className="bg-white rounded-xl p-4 border border-[#e5e7eb] shadow-sm mb-3">
                            <p className="text-xs text-[#9ca3af] text-center mb-3">Urutkan: 12, 5, 9</p>
                            <div className="grid grid-cols-2 gap-1">
                                {['5, 9, 12', '9, 5, 12', '12, 9, 5', '5, 12, 9'].map((opt, i) => (
                                    <div key={i} className={`text-sm py-2 px-2 rounded-lg text-center font-semibold ${opt === '5, 9, 12' ? 'bg-green-500 text-white' : 'bg-[#f9fafb] text-[#6b7280] border'}`}>
                                        {opt}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-green-50 rounded-xl p-3 text-center border border-green-200">
                            <span className="text-green-700 font-semibold text-sm">Jawaban: 5, 9, 12</span>
                            <span className="text-[#6b7280] text-xs ml-1">(terpendek ke terpanjang)</span>
                        </div>
                    </div>

                    {/* Game 3 - Ukur */}
                    <div className="bg-gradient-to-br from-[#fdf4ff] to-white rounded-2xl p-6 border border-purple-200">
                        <h4 className="font-bold text-[#355485] mb-1 text-base">📌 Ukur dengan Penggaris</h4>
                        <p className="text-xs text-[#6b7280] mb-4">Baca penggaris dan ketik panjangnya</p>
                        <div className="bg-white rounded-xl p-4 border border-[#e5e7eb] shadow-sm mb-3">
                            <p className="text-xs text-[#9ca3af] text-center mb-3">Berapa panjang benda ini?</p>
                            {/* Mini ruler visual */}
                            <div className="overflow-hidden">
                                <div className="flex border-b border-gray-400 text-xs" style={{ fontSize: '9px' }}>
                                    {[0,1,2,3,4,5,6].map(n => (
                                        <div key={n} className="flex-1 text-center border-l border-gray-400 pb-0.5 text-[#6b7280]">{n}</div>
                                    ))}
                                </div>
                                <div className="h-4 bg-purple-400 rounded mt-1" style={{ width: '71%' }}></div>
                            </div>
                            <p className="text-center text-xs text-[#9ca3af] mt-2">Ketik jawabanmu: __ cm</p>
                        </div>
                        <div className="bg-green-50 rounded-xl p-3 text-center border border-green-200">
                            <span className="text-green-700 font-semibold text-sm">Jawaban: 5 cm</span>
                            <span className="text-[#6b7280] text-xs ml-1">(baca dari 0 ke ujung)</span>
                        </div>
                    </div>
                </div>

                <div className="mt-4 p-5 bg-yellow-50 border-2 border-yellow-200 rounded-2xl">
                    <div className="flex items-start gap-3">
                        <span className="text-2xl">💡</span>
                        <div>
                            <div className="font-bold text-[#355485] mb-1">Tips Umum:</div>
                            <p className="text-[#6b7280] text-sm">
                                Untuk membandingkan, lihat batang mana yang ujungnya lebih jauh ke kanan.
                                Untuk mengurutkan, temukan dulu yang paling pendek baru yang paling panjang.
                                Untuk membaca penggaris, <strong>selalu mulai hitungan dari angka 0</strong>.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Konsep Kunci */}
            <div>
                <h2 className="text-3xl font-bold text-[#355485] mb-8 flex items-center gap-3">
                    <span>🔑</span>
                    Konsep Kunci Pengukuran Panjang
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-[#f0f7ff] to-white rounded-2xl p-6 border border-[#cbdde9]">
                        <h4 className="font-bold text-[#355485] mb-3 text-base">📏 Membandingkan</h4>
                        <p className="text-[#6b7280] text-sm mb-4">Melihat dua benda berdampingan untuk menentukan mana yang lebih panjang</p>
                        <div className="bg-white rounded-xl p-3 border border-[#e5e7eb] space-y-2">
                            <div className="flex items-center gap-2">
                                <div className="h-3 bg-[#4f90c6] rounded-full" style={{ width: '80%' }}></div>
                                <span className="text-xs text-[#355485] font-semibold">Panjang</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="h-3 bg-[#90b6d5] rounded-full" style={{ width: '45%' }}></div>
                                <span className="text-xs text-[#6b7280]">Pendek</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-[#f0f7ff] to-white rounded-2xl p-6 border border-[#cbdde9]">
                        <h4 className="font-bold text-[#355485] mb-3 text-base">📐 Mengurutkan</h4>
                        <p className="text-[#6b7280] text-sm mb-4">Menyusun beberapa benda dari yang paling pendek hingga paling panjang</p>
                        <div className="bg-white rounded-xl p-3 border border-[#e5e7eb] space-y-2">
                            {[25, 50, 75, 95].map((w, i) => (
                                <div key={i} className="flex items-center gap-2">
                                    <div className="h-3 bg-gradient-to-r from-[#4f90c6] to-[#90b6d5] rounded-full transition-all" style={{ width: `${w}%` }}></div>
                                    <span className="text-xs text-[#6b7280]">{i + 1}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-[#f0f7ff] to-white rounded-2xl p-6 border border-[#cbdde9]">
                        <h4 className="font-bold text-[#355485] mb-3 text-base">📌 Mengukur</h4>
                        <p className="text-[#6b7280] text-sm mb-4">Menggunakan benda sehari-hari sebagai alat ukur tidak baku</p>
                        <div className="bg-white rounded-xl p-3 border border-[#e5e7eb] space-y-2">
                            {[
                                { icon: "✋", label: "Jengkal" },
                                { icon: "✏️", label: "Pensil" },
                                { icon: "👣", label: "Langkah Kaki" },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-2 text-sm text-[#355485]">
                                    <span>{item.icon}</span>
                                    <span>{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-4 p-5 bg-yellow-50 border-2 border-yellow-200 rounded-2xl">
                    <div className="flex items-start gap-3">
                        <span className="text-2xl">💡</span>
                        <div>
                            <div className="font-bold text-[#355485] mb-1">Ingat!</div>
                            <p className="text-[#6b7280] text-sm">
                                Satuan tidak baku menghasilkan ukuran yang <strong>berbeda-beda</strong> tergantung orangnya.
                                Itulah mengapa matematika menggunakan satuan baku seperti cm dan meter agar semua orang mendapat hasil yang sama.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Sub Materi Detail */}
            <div>
                <h2 className="text-3xl font-bold text-[#355485] mb-8">Sub Materi Pembelajaran</h2>
                <div className="space-y-6">
                    {games.map((game) => (
                        <div
                            key={game.id}
                            className={`bg-gradient-to-br from-white to-[#f9fafb] rounded-2xl p-6 border hover:shadow-lg transition-all duration-300
                ${game.component
                                    ? 'border-[#4f90c6] cursor-pointer hover:border-[#355485]'
                                    : 'border-[#e5e7eb] opacity-75'
                                }`}
                            onClick={() => {
                                if (game.component) {
                                    if (setActiveGame) setActiveGame(game.id);
                                    setActiveTab('game');
                                }
                            }}
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${game.color} flex items-center justify-center text-white text-xl`}>
                                    {game.icon}
                                </div>
                                <div>
                                    <h3 className="font-bold text-[#355485] text-lg">
                                        Sub Materi {String.fromCharCode(96 + game.id)}: {game.subMateri}
                                    </h3>
                                    <p className="text-[#6b7280] text-sm">{game.description}</p>
                                    <div className="mt-2">
                                        <span className={`text-xs font-medium px-2 py-1 rounded-full
                      ${game.component
                                                ? 'bg-[#f0f7ff] text-[#4f90c6]'
                                                : 'bg-[#e5e7eb] text-[#9ca3af]'
                                            }`}>
                                            {game.component ? '🎮 Game Tersedia' : '🕐 Game Segera Hadir'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="ml-16">
                                <h4 className="font-semibold text-[#355485] mb-2">Yang akan dipelajari:</h4>
                                <ul className="text-[#6b7280] text-sm space-y-1">
                                    {(subMateriTopics[game.id] || []).map((topic, i) => (
                                        <li key={i}>• {topic}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Tips Belajar */}
            <div className="bg-gradient-to-r from-[#f0f7ff] to-[#e3f2fd] rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-[#355485] mb-6 text-center">💡 Tips Belajar Efektif</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white rounded-xl p-5">
                        <div className="text-3xl mb-3">🎯</div>
                        <h4 className="font-bold text-[#355485] mb-2">Mulai dari Membandingkan</h4>
                        <p className="text-[#6b7280] text-sm">
                            Mulai dari game "Bandingkan Panjangnya" yang paling sederhana, lalu lanjut ke mengurutkan, baru membaca penggaris
                        </p>
                    </div>
                    <div className="bg-white rounded-xl p-5">
                        <div className="text-3xl mb-3">✋</div>
                        <h4 className="font-bold text-[#355485] mb-2">Praktik Langsung</h4>
                        <p className="text-[#6b7280] text-sm">
                            Ukur meja, buku, atau kotak pensil menggunakan jengkal atau pensil untuk memahami satuan tidak baku secara nyata
                        </p>
                    </div>
                    <div className="bg-white rounded-xl p-5">
                        <div className="text-3xl mb-3">🔄</div>
                        <h4 className="font-bold text-[#355485] mb-2">Ulangi dan Praktik</h4>
                        <p className="text-[#6b7280] text-sm">
                            Mainkan game berulang kali untuk menguatkan pemahaman konsep lebih panjang, lebih pendek, dan urutan
                        </p>
                    </div>
                    <div className="bg-white rounded-xl p-5">
                        <div className="text-3xl mb-3">🏆</div>
                        <h4 className="font-bold text-[#355485] mb-2">Targetkan Skor Tinggi</h4>
                        <p className="text-[#6b7280] text-sm">
                            Coba capai skor ≥ 70 di setiap game sebagai tanda kamu sudah memahami materi pengukuran panjang
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MateriTab;