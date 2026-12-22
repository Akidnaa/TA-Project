// src/components/penjumlahan/MateriTab.jsx
import React from 'react';

const MateriTab = ({ setActiveTab }) => {
    const materiPokok = [
        "Pengertian penjumlahan sebagai penggabungan dua kelompok bilangan",
        "Menjumlahkan dua bilangan cacah antara 1 sampai 10",
        "Menemukan angka yang hilang dalam kalimat penjumlahan",
        "Menggunakan benda konkret dan gambar untuk memahami penjumlahan",
        "Menerapkan penjumlahan dalam soal cerita sederhana"
    ];

    const subMateri = [
        {
            id: 1,
            icon: "➕",
            title: "Sub Materi a: Cari Angka yang Hilang",
            gameName: "Game Penjumlahan",
            description: "Melatih kemampuan menemukan angka yang hilang dalam kalimat penjumlahan dua bilangan 1–10",
            gradient: "from-[#4f90c6] to-[#90b6d5]",
            available: true,
            topics: [
                "Memahami konsep dasar penjumlahan (a + b = c)",
                "Menjumlahkan dua bilangan dengan bantuan gambar emoji buah",
                "Menemukan angka yang hilang: ? + b = c atau a + ? = c",
                "Menggunakan rumus ? = c − b untuk menemukan jawaban",
                "Melatih kecepatan dan ketepatan dalam berhitung"
            ]
        },
        {
            id: 2,
            icon: "🎯",
            title: "Sub Materi b: Pilihan Ganda",
            gameName: "Game Pilihan Ganda",
            description: "Menghitung hasil penjumlahan dua bilangan dan memilih jawaban yang benar dari empat pilihan",
            gradient: "from-[#355485] to-[#2a436c]",
            available: true,
            topics: [
                "Menghitung hasil penjumlahan dua bilangan (a + b = ?)",
                "Membedakan jawaban yang benar dari pilihan yang mirip",
                "Melatih ketelitian memilih di antara 4 opsi jawaban",
                "Soal diacak dari kombinasi bilangan 1–5 + 1–5",
                "Mengembangkan pemahaman nilai bilangan secara mendalam"
            ]
        },
        {
            id: 3,
            icon: "✏️",
            title: "Sub Materi c: Hitung Jumlahnya",
            gameName: "Hitung Jumlahnya",
            description: "Belajar penjumlahan secara visual dengan menghitung emoji buah di kiri dan kanan lalu mengetik hasilnya",
            gradient: "from-emerald-500 to-teal-500",
            available: true,
            topics: [
                "Menghitung kelompok benda secara visual (emoji buah)",
                "Menggabungkan dua kelompok dan menghitung totalnya",
                "Melatih transisi dari berhitung konkret ke abstrak",
                "Menuliskan hasil penjumlahan dengan benar",
                "Membangun fondasi kuat sebelum beralih ke soal abstrak"
            ]
        },
    ];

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
                        <p className="opacity-90">Mengenal operasi penjumlahan dan penerapannya dalam kehidupan sehari-hari</p>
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
                    <span>🔢</span>
                    Contoh Soal dalam Game
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Game 1 */}
                    <div className="bg-gradient-to-br from-[#f0f7ff] to-white rounded-2xl p-6 border border-[#cbdde9]">
                        <h4 className="font-bold text-[#355485] mb-1 text-base">➕ Game Penjumlahan</h4>
                        <p className="text-xs text-[#6b7280] mb-4">Cari angka yang hilang</p>
                        <div className="bg-white rounded-xl p-4 text-center border border-[#e5e7eb] shadow-sm mb-3">
                            <div className="text-3xl font-bold text-[#355485]">? + 3 = 7</div>
                            <div className="text-[#6b7280] text-xs mt-1">Ketik angkanya</div>
                        </div>
                        <div className="bg-green-50 rounded-xl p-3 text-center border border-green-200">
                            <span className="text-green-700 font-semibold text-sm">Jawaban: 4</span>
                            <span className="text-[#6b7280] text-xs ml-1">(7 − 3 = 4)</span>
                        </div>
                    </div>

                    {/* Game 2 */}
                    <div className="bg-gradient-to-br from-[#f0f7ff] to-white rounded-2xl p-6 border border-[#cbdde9]">
                        <h4 className="font-bold text-[#355485] mb-1 text-base">🎯 Pilihan Ganda</h4>
                        <p className="text-xs text-[#6b7280] mb-4">Pilih jawaban yang benar</p>
                        <div className="bg-white rounded-xl p-4 text-center border border-[#e5e7eb] shadow-sm mb-3">
                            <div className="text-3xl font-bold text-[#355485]">4 + 5 = ?</div>
                            <div className="grid grid-cols-2 gap-1 mt-2">
                                {['7', '8', '9', '10'].map((opt, i) => (
                                    <div key={i} className={`text-sm py-1 rounded-lg text-center font-semibold ${opt === '9' ? 'bg-green-500 text-white' : 'bg-[#f9fafb] text-[#6b7280] border'}`}>
                                        {opt}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-green-50 rounded-xl p-3 text-center border border-green-200">
                            <span className="text-green-700 font-semibold text-sm">Jawaban: 9</span>
                            <span className="text-[#6b7280] text-xs ml-1">(pilih C)</span>
                        </div>
                    </div>

                    {/* Game 3 */}
                    <div className="bg-gradient-to-br from-[#f0fff8] to-white rounded-2xl p-6 border border-emerald-200">
                        <h4 className="font-bold text-[#355485] mb-1 text-base">✏️ Hitung Jumlahnya</h4>
                        <p className="text-xs text-[#6b7280] mb-4">Hitung visual emoji buah</p>
                        <div className="bg-white rounded-xl p-4 text-center border border-[#e5e7eb] shadow-sm mb-3">
                            <div className="text-2xl mb-1">🍎🍎🍎 + 🍎🍎</div>
                            <div className="text-3xl font-bold text-[#355485]">3 + 2 = ?</div>
                            <div className="text-[#6b7280] text-xs mt-1">Ketik hasilnya</div>
                        </div>
                        <div className="bg-green-50 rounded-xl p-3 text-center border border-green-200">
                            <span className="text-green-700 font-semibold text-sm">Jawaban: 5</span>
                            <span className="text-[#6b7280] text-xs ml-1">(hitung semua 🍎)</span>
                        </div>
                    </div>
                </div>

                <div className="mt-4 p-5 bg-yellow-50 border-2 border-yellow-200 rounded-2xl">
                    <div className="flex items-start gap-3">
                        <span className="text-2xl">💡</span>
                        <div>
                            <div className="font-bold text-[#355485] mb-1">Tips Umum:</div>
                            <p className="text-[#6b7280] text-sm">
                                Untuk soal cari angka hilang, gunakan rumus pengurangan: jika <strong>? + b = c</strong>, maka <strong>? = c − b</strong>.
                                Untuk soal visual, hitung jumlah emoji satu per satu sebelum mengetik jawaban.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Sub Materi Detail */}
            <div>
                <h2 className="text-3xl font-bold text-[#355485] mb-8">Sub Materi Pembelajaran</h2>
                <div className="space-y-6">
                    {subMateri.map((game) => (
                        <div
                            key={game.id}
                            className={`bg-gradient-to-br from-white to-[#f9fafb] rounded-2xl p-6 border hover:shadow-lg transition-all duration-300
                ${game.available ? 'border-[#4f90c6] cursor-pointer hover:border-[#355485]' : 'border-[#e5e7eb] opacity-75'}`}
                            onClick={() => { if (game.available) setActiveTab('game'); }}
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${game.gradient} flex items-center justify-center text-white text-xl`}>
                                    {game.icon}
                                </div>
                                <div>
                                    <h3 className="font-bold text-[#355485] text-lg">{game.title}</h3>
                                    <p className="text-[#6b7280] text-sm">{game.description}</p>
                                    <div className="mt-2">
                                        <span className={`text-xs font-medium px-2 py-1 rounded-full
                      ${game.available ? 'bg-[#f0f7ff] text-[#4f90c6]' : 'bg-[#e5e7eb] text-[#9ca3af]'}`}>
                                            {game.available ? `🎮 ${game.gameName}` : '🕐 Segera Hadir'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="ml-16">
                                <h4 className="font-semibold text-[#355485] mb-2">Yang akan dipelajari:</h4>
                                <ul className="text-[#6b7280] text-sm space-y-1">
                                    {game.topics.map((topic, i) => (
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
                        <h4 className="font-bold text-[#355485] mb-2">Mulai dari Game Visual</h4>
                        <p className="text-[#6b7280] text-sm">
                            Mulai dari game "Hitung Jumlahnya" yang visual, lalu tingkat ke Pilihan Ganda, baru Game Penjumlahan yang lebih menantang
                        </p>
                    </div>
                    <div className="bg-white rounded-xl p-5">
                        <div className="text-3xl mb-3">🔄</div>
                        <h4 className="font-bold text-[#355485] mb-2">Ulangi dan Praktik</h4>
                        <p className="text-[#6b7280] text-sm">
                            Mainkan setiap game berulang kali untuk menguatkan pemahaman dan meningkatkan kecepatan menjawab
                        </p>
                    </div>
                    <div className="bg-white rounded-xl p-5">
                        <div className="text-3xl mb-3">🍎</div>
                        <h4 className="font-bold text-[#355485] mb-2">Gunakan Benda Nyata</h4>
                        <p className="text-[#6b7280] text-sm">
                            Gunakan benda di sekitar seperti batu, kelereng, atau jari tangan untuk membantu menghitung sebelum bermain
                        </p>
                    </div>
                    <div className="bg-white rounded-xl p-5">
                        <div className="text-3xl mb-3">🏆</div>
                        <h4 className="font-bold text-[#355485] mb-2">Targetkan Skor Sempurna</h4>
                        <p className="text-[#6b7280] text-sm">
                            Coba capai skor 100 di ketiga game sebagai tantangan. Skor ≥ 70 sudah dinyatakan BERHASIL!
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MateriTab;