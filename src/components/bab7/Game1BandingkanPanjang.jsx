import React, { useState, useEffect, useRef, useCallback } from 'react';

// Pool 50 kelompok 4 angka unik berbeda (nilai 1–20)
const SOAL_POOL = (() => {
    const pool = [];
    const used = new Set();
    let attempts = 0;
    while (pool.length < 50 && attempts < 5000) {
        attempts++;
        const vals = [];
        const pick = new Set();
        while (pick.size < 4) {
            pick.add(Math.floor(Math.random() * 20) + 1);
        }
        pick.forEach(v => vals.push(v));
        const key = [...vals].sort((a, b) => a - b).join('-');
        if (used.has(key)) continue;
        used.add(key);
        pool.push(vals);
    }
    return pool;
})();

const generateSoal = () => {
    const shuffled = [...SOAL_POOL].sort(() => Math.random() - 0.5).slice(0, 10);
    return shuffled.map(vals => {
        // Acak urutan nilai sehingga nilai terbesar bisa jatuh di slot A, B, C, atau D secara acak
        const acak = [...vals].sort(() => Math.random() - 0.5);
        const [a, b, c, d] = acak;
        const maks = Math.max(a, b, c, d);
        // Cari label mana yang nilainya = maks
        const labelMap = ['A', 'B', 'C', 'D'];
        const benar = labelMap[acak.indexOf(maks)];
        // Pilihan selalu tampil urut A, B, C, D — isi (nilai) yang sudah diacak di atas
        return { a, b, c, d, benar };
    });
};

const GameBandingkanPanjang = () => {
    const [gameState, setGameState] = useState('welcome');
    const [playerName, setPlayerName] = useState('');
    const [isGuest, setIsGuest] = useState(false);
    const [score, setScore] = useState(0);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [history, setHistory] = useState([]);
    const [elapsedTime, setElapsedTime] = useState(0);

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [soal, setSoal] = useState([]);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [showFeedback, setShowFeedback] = useState(false);

    const timerRef = useRef(null);
    const startTimeRef = useRef(null);
    const gameContainerRef = useRef(null);
    const audioBenarRef = useRef(null);
    const audioSalahRef = useRef(null);
    const audioBerhasilRef = useRef(null);
    const audioGagalRef = useRef(null);
    const audioKlikRef = useRef(null);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const getSpeedRating = (totalTime, totalScore) => {
        const pct = totalScore;
        if (pct === 100) return { text: "Sempurna! 🌟", stars: 5, class: "text-yellow-600" };
        if (pct >= 80) return { text: "Luar Biasa! 🚀", stars: 4, class: "text-green-600" };
        if (pct >= 60) return { text: "Bagus! ⚡", stars: 3, class: "text-blue-600" };
        if (pct >= 40) return { text: "Cukup Baik! 🏃", stars: 2, class: "text-orange-600" };
        return { text: "Ayo Latihan Lagi! 💪", stars: 1, class: "text-red-600" };
    };

    useEffect(() => {
        const saved = localStorage.getItem('bandingkan_panjang_history_v2');
        if (saved) setHistory(JSON.parse(saved));
    }, []);

    useEffect(() => {
        const handleFsChange = () => setIsFullscreen(!!document.fullscreenElement);
        document.addEventListener('fullscreenchange', handleFsChange);
        return () => document.removeEventListener('fullscreenchange', handleFsChange);
    }, []);

    useEffect(() => {
        if (gameState === 'playing') {
            startTimeRef.current = Date.now() - elapsedTime * 1000;
            timerRef.current = setInterval(() => {
                setElapsedTime(Math.floor((Date.now() - startTimeRef.current) / 1000));
            }, 1000);
        } else {
            clearInterval(timerRef.current);
        }
        return () => clearInterval(timerRef.current);
    }, [gameState]);

    const toggleFullscreen = useCallback(async () => {
        if (!document.fullscreenElement) {
            try { await gameContainerRef.current.requestFullscreen(); setIsFullscreen(true); } catch (err) {}
        } else {
            try { await document.exitFullscreen(); setIsFullscreen(false); } catch (err) {}
        }
    }, []);

    const playSound = (type) => {
        const map = { benar: audioBenarRef, salah: audioSalahRef, berhasil: audioBerhasilRef, gagal: audioGagalRef, klik: audioKlikRef };
        try { if (map[type]?.current) { map[type].current.currentTime = 0; map[type].current.play(); } } catch (e) {}
    };

    const handleStartGame = () => {
        if (!isGuest && !playerName.trim()) { alert('Silakan masukkan nama atau pilih mode Guest'); return; }
        setSoal(generateSoal());
        setCurrentQuestion(0);
        setScore(0);
        setElapsedTime(0);
        setSelectedAnswer(null);
        setShowFeedback(false);
        setGameState('playing');
    };

    const handleAnswer = (pilihan) => {
        if (showFeedback) return;
        playSound('klik');
        setSelectedAnswer(pilihan);
        setShowFeedback(true);
        const benar = pilihan === soal[currentQuestion].benar;
        if (benar) { setScore(s => s + 10); playSound('benar'); } else playSound('salah');
        setTimeout(() => {
            if (currentQuestion < 9) {
                setCurrentQuestion(q => q + 1);
                setSelectedAnswer(null);
                setShowFeedback(false);
            } else {
                finishGame(benar);
            }
        }, 1500);
    };

    const finishGame = (lastCorrect) => {
        clearInterval(timerRef.current);
        const finalScore = score + (lastCorrect ? 10 : 0);
        setScore(finalScore);
        if (finalScore >= 70) playSound('berhasil'); else playSound('gagal');
        const speedRating = getSpeedRating(elapsedTime, finalScore);
        const newItem = {
            id: Date.now(),
            date: new Date().toLocaleString('id-ID'),
            playerName: isGuest ? 'Guest' : playerName,
            score: finalScore,
            time: elapsedTime,
            correctAnswers: Math.floor(finalScore / 10),
            speedRating: speedRating.text,
            stars: speedRating.stars,
            speedClass: speedRating.class
        };
        const newHistory = [newItem, ...history.slice(0, 9)];
        localStorage.setItem('bandingkan_panjang_history_v2', JSON.stringify(newHistory));
        setHistory(newHistory);
        setTimeout(() => setGameState('result'), 1500);
    };

    const resetGame = () => {
        setSoal(generateSoal());
        setCurrentQuestion(0);
        setScore(0);
        setElapsedTime(0);
        setSelectedAnswer(null);
        setShowFeedback(false);
    };

    const goToWelcome = () => {
        setGameState('welcome');
        setPlayerName('');
        setIsGuest(false);
        resetGame();
    };

    const deleteHistoryItem = (id) => {
        const newHistory = history.filter(item => item.id !== id);
        setHistory(newHistory);
        localStorage.setItem('bandingkan_panjang_history_v2', JSON.stringify(newHistory));
    };

    const clearAllHistory = () => {
        if (window.confirm('Yakin ingin menghapus semua riwayat?')) {
            setHistory([]);
            localStorage.removeItem('bandingkan_panjang_history_v2');
        }
    };

    const printResult = () => {
        const speedRating = getSpeedRating(elapsedTime, score);
        const pw = window.open('', '_blank');
        pw.document.write(`
            <html><head><title>Sertifikat - ${isGuest ? 'Guest' : playerName}</title>
            <style>
                body { font-family: 'Segoe UI', Tahoma, sans-serif; background: #f0f4f8; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; }
                .certificate { background: white; border-radius: 24px; padding: 48px; max-width: 500px; width: 100%; text-align: center; box-shadow: 0 20px 60px rgba(53,84,133,0.15); border: 3px solid #4f90c6; }
                .icon { font-size: 64px; margin-bottom: 16px; }
                h1 { color: #355485; font-size: 32px; margin: 0 0 8px; letter-spacing: 4px; }
                .subtitle { color: #4f90c6; font-size: 18px; margin-bottom: 24px; }
                .recipient { color: #6b7280; font-size: 14px; text-transform: uppercase; letter-spacing: 2px; }
                .name { color: #355485; font-size: 36px; font-weight: 900; margin: 8px 0 24px; }
                .score-label { color: #6b7280; font-size: 12px; text-transform: uppercase; letter-spacing: 2px; }
                .score { color: #355485; font-size: 72px; font-weight: 900; line-height: 1; }
                .stars { font-size: 32px; margin: 12px 0; }
                .rating { font-size: 20px; font-weight: bold; color: #4f90c6; margin-bottom: 24px; }
                .details { background: #f9fafb; border-radius: 12px; padding: 16px; margin: 16px 0; text-align: left; }
                .details span { color: #355485; font-weight: bold; }
                .footer { margin-top: 30px; font-size: 16px; font-weight: bold; color: #355485; }
                .date { margin-top: 20px; font-size: 12px; color: #9ca3af; }
                @media print { body { background: white; } .certificate { box-shadow: none; } }
            </style></head><body>
            <div class="certificate">
                <div class="icon">🏆</div>
                <h1>SERTIFIKAT</h1>
                <div class="subtitle">Bandingkan Panjang</div>
                <div class="recipient">Diberikan kepada</div>
                <div class="name">${isGuest ? 'Guest' : playerName}</div>
                <div class="score-label">TOTAL SKOR</div>
                <div class="score">${score}</div>
                <div class="stars">${'⭐'.repeat(speedRating.stars)}</div>
                <div class="rating">${speedRating.text}</div>
                <div class="details">
                    Waktu: <span>${formatTime(elapsedTime)}</span><br/>
                    Jawaban Benar: <span>${Math.floor(score / 10)}/10</span><br/>
                    Persentase: <span>${score}%</span>
                </div>
                <div class="footer">Selamat! Kamu Hebat! 🎉</div>
                <div class="date">Dicetak pada: ${new Date().toLocaleString('id-ID')}</div>
            </div></body></html>
        `);
        pw.document.close();
        pw.print();
    };

    const printHistoryItem = (item) => {
        const pw = window.open('', '_blank');
        pw.document.write(`
            <html><head><title>Sertifikat - ${item.playerName}</title>
            <style>
                body { font-family: 'Segoe UI', Tahoma, sans-serif; background: #f0f4f8; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; }
                .certificate { background: white; border-radius: 24px; padding: 48px; max-width: 500px; width: 100%; text-align: center; box-shadow: 0 20px 60px rgba(53,84,133,0.15); border: 3px solid #4f90c6; }
                .icon { font-size: 64px; margin-bottom: 16px; }
                h1 { color: #355485; font-size: 32px; margin: 0 0 8px; letter-spacing: 4px; }
                .subtitle { color: #4f90c6; font-size: 18px; margin-bottom: 24px; }
                .recipient { color: #6b7280; font-size: 14px; text-transform: uppercase; letter-spacing: 2px; }
                .name { color: #355485; font-size: 36px; font-weight: 900; margin: 8px 0 24px; }
                .score-label { color: #6b7280; font-size: 12px; text-transform: uppercase; letter-spacing: 2px; }
                .score { color: #355485; font-size: 72px; font-weight: 900; line-height: 1; }
                .stars { font-size: 32px; margin: 12px 0; }
                .rating { font-size: 20px; font-weight: bold; color: #4f90c6; margin-bottom: 24px; }
                .details { background: #f9fafb; border-radius: 12px; padding: 16px; margin: 16px 0; text-align: left; }
                .details span { color: #355485; font-weight: bold; }
                .footer { margin-top: 30px; font-size: 16px; font-weight: bold; color: #355485; }
                .date { margin-top: 20px; font-size: 12px; color: #9ca3af; }
                @media print { body { background: white; } .certificate { box-shadow: none; } }
            </style></head><body>
            <div class="certificate">
                <div class="icon">🏆</div>
                <h1>SERTIFIKAT</h1>
                <div class="subtitle">Bandingkan Panjang</div>
                <div class="recipient">Diberikan kepada</div>
                <div class="name">${item.playerName}</div>
                <div class="score-label">TOTAL SKOR</div>
                <div class="score">${item.score}</div>
                <div class="stars">${'⭐'.repeat(item.stars)}</div>
                <div class="rating">${item.speedRating}</div>
                <div class="details">
                    Waktu: <span>${formatTime(item.time)}</span><br/>
                    Jawaban Benar: <span>${item.correctAnswers}/10</span>
                </div>
                <div class="footer">Selamat! Kamu Hebat! 🎉</div>
                <div class="date">Dicetak pada: ${new Date().toLocaleString('id-ID')}</div>
            </div></body></html>
        `);
        pw.document.close();
        pw.print();
    };

    // ── WELCOME SCREEN (sama persis dengan Game3PuzzleBentuk) ──
    if (gameState === 'welcome') {
        return (
            <div ref={gameContainerRef} className="min-h-screen bg-gradient-to-br from-[#f8fafc] to-[#dbeafe] flex items-center justify-center p-4 md:p-6 font-sans">
                <audio ref={audioBenarRef} src="/audio/sound-benar.mp3" preload="auto" />
                <audio ref={audioSalahRef} src="/audio/sound-salah.mp3" preload="auto" />
                <audio ref={audioBerhasilRef} src="/audio/sound-berhasil.mp3" preload="auto" />
                <audio ref={audioGagalRef} src="/audio/sound-gagal.mp3" preload="auto" />
                <audio ref={audioKlikRef} src="/audio/klik.mp3" preload="auto" />
                <div className="w-full max-w-6xl">
                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#e5e7eb]">
                        {/* Header Banner */}
                        <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] p-8 text-white text-center relative">
                            <div className="absolute top-4 right-4 opacity-20 text-7xl">📏</div>
                            <div className="inline-flex p-4 bg-white/20 rounded-full mb-4 backdrop-blur-sm">
                                <span className="text-5xl">📏</span>
                            </div>
                            <h1 className="text-3xl md:text-4xl font-extrabold">BANDINGKAN PANJANG</h1>
                            <p className="text-lg opacity-90">Temukan Batang yang Paling Panjang</p>
                            <p className="text-sm mt-2 opacity-80">Pilih batang terpanjang dari 4 pilihan — 10 soal!</p>
                        </div>

                        <div className="p-5 md:p-8 grid md:grid-cols-[1.2fr_1fr] gap-6">
                            {/* LEFT - Player */}
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-semibold text-[#355485] mb-2">Nama Pemain</label>
                                    <input
                                        type="text"
                                        value={playerName}
                                        onChange={(e) => setPlayerName(e.target.value)}
                                        placeholder="Masukkan nama kamu..."
                                        disabled={isGuest}
                                        className="w-full px-5 py-4 rounded-xl border-2 border-[#e5e7eb] focus:border-[#4f90c6] focus:outline-none text-lg"
                                    />
                                </div>

                                <div className="flex items-center gap-3 p-4 bg-[#f9fafb] rounded-xl border">
                                    <input
                                        type="checkbox"
                                        id="guest"
                                        checked={isGuest}
                                        onChange={(e) => { setIsGuest(e.target.checked); if (e.target.checked) setPlayerName(''); }}
                                        className="w-5 h-5"
                                    />
                                    <label htmlFor="guest" className="text-sm text-[#6b7280]">Main sebagai Guest</label>
                                </div>

                                <button
                                    onClick={handleStartGame}
                                    className="w-full bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white text-lg font-bold py-4 rounded-xl shadow-md hover:scale-[1.02] active:scale-95 transition-all"
                                >
                                    🚀 Mulai Bermain
                                </button>

                                <button
                                    onClick={toggleFullscreen}
                                    className="w-full border-2 border-[#4f90c6] text-[#4f90c6] py-3 rounded-xl hover:bg-[#f0f7ff]"
                                >
                                    ⛶ {isFullscreen ? 'Keluar Full Screen' : 'Full Screen'}
                                </button>
                            </div>

                            {/* RIGHT - History */}
                            <div className="bg-[#f9fafb] rounded-2xl border p-4 flex flex-col max-h-[400px]">
                                <div className="flex justify-between items-center mb-3">
                                    <h2 className="text-lg font-bold text-[#355485]">📊 Riwayat</h2>
                                    {history.length > 0 && (
                                        <button onClick={clearAllHistory} className="text-xs px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600">Hapus</button>
                                    )}
                                </div>
                                <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                                    {history.length === 0 && (
                                        <p className="text-sm text-gray-400 text-center mt-10">Belum ada riwayat</p>
                                    )}
                                    {history.map((item) => (
                                        <div key={item.id} className="bg-white rounded-xl p-3 border hover:shadow transition-all">
                                            <div className="flex justify-between items-start mb-1">
                                                <div>
                                                    <p className="font-semibold text-[#355485] text-sm">{item.playerName}</p>
                                                    <p className="text-[10px] text-gray-400">{item.date}</p>
                                                </div>
                                                <span className="text-xs bg-[#355485] text-white px-2 py-1 rounded">{item.score}</span>
                                            </div>
                                            <div className="text-xs text-gray-500 flex justify-between mb-2">
                                                <span>⏱ {formatTime(item.time)}</span>
                                                <span>🎯 {item.correctAnswers}/10 benar</span>
                                            </div>
                                            <div className="text-yellow-500 text-xs mb-2">{'⭐'.repeat(item.stars)}</div>
                                            <div className="flex gap-1">
                                                <button onClick={() => printHistoryItem(item)} className="flex-1 text-xs bg-[#4f90c6] text-white py-1 rounded hover:bg-[#355485]">Cetak</button>
                                                <button onClick={() => deleteHistoryItem(item.id)} className="px-2 text-xs bg-red-100 text-red-500 rounded hover:bg-red-500 hover:text-white">✕</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // ── RESULT SCREEN (sama persis dengan Game3PuzzleBentuk) ──
    if (gameState === 'result') {
        const speedRating = getSpeedRating(elapsedTime, score);
        return (
            <div ref={gameContainerRef} className="min-h-screen bg-gradient-to-br from-[#f9fafb] to-[#cbdde9] flex items-center justify-center p-4 md:p-6 font-sans">
                <audio ref={audioBenarRef} src="/audio/sound-benar.mp3" preload="auto" />
                <audio ref={audioSalahRef} src="/audio/sound-salah.mp3" preload="auto" />
                <audio ref={audioBerhasilRef} src="/audio/sound-berhasil.mp3" preload="auto" />
                <audio ref={audioGagalRef} src="/audio/sound-gagal.mp3" preload="auto" />
                <audio ref={audioKlikRef} src="/audio/klik.mp3" preload="auto" />
                <div className="w-full max-w-2xl">
                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#e5e7eb]">
                        {/* Header */}
                        <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] py-10 px-6 text-white text-center">
                            <div className="inline-flex p-4 bg-white/20 rounded-full mb-4 backdrop-blur-sm shadow-md">
                                <span className="text-5xl">🏆</span>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-extrabold tracking-wide">SELAMAT!</h2>
                            <p className="mt-2 text-lg opacity-90">{isGuest ? 'Guest' : playerName}</p>
                            <p className="text-sm opacity-80">Kamu telah menyelesaikan semua 10 soal!</p>
                        </div>
                        <div className="p-6 md:p-8">
                            <div className="text-center mb-8">
                                <div className="inline-block bg-gradient-to-r from-[#cbdde9] to-[#90b6d5] px-6 py-4 rounded-2xl shadow-inner">
                                    <p className={`text-xl md:text-2xl font-bold ${speedRating.class}`}>{speedRating.text}</p>
                                    <div className="text-3xl mt-2 tracking-wider">{'⭐'.repeat(speedRating.stars)}</div>
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-4 mb-8">
                                <div className="bg-gradient-to-br from-[#355485]/5 to-[#4f90c6]/5 rounded-2xl p-4 text-center border border-[#e5e7eb] shadow-sm">
                                    <p className="text-3xl md:text-4xl font-bold text-[#355485]">{score}</p>
                                    <p className="text-xs text-[#6b7280] mt-1 uppercase tracking-wide">Total Skor</p>
                                </div>
                                <div className="bg-gradient-to-br from-[#355485]/5 to-[#4f90c6]/5 rounded-2xl p-4 text-center border border-[#e5e7eb] shadow-sm">
                                    <p className="text-2xl md:text-3xl font-bold text-[#4f90c6]">{formatTime(elapsedTime)}</p>
                                    <p className="text-xs text-[#6b7280] mt-1 uppercase tracking-wide">Waktu</p>
                                </div>
                                <div className="bg-gradient-to-br from-[#355485]/5 to-[#4f90c6]/5 rounded-2xl p-4 text-center border border-[#e5e7eb] shadow-sm">
                                    <p className="text-2xl md:text-3xl font-bold text-[#4f90c6]">{Math.floor(score / 10)}/10</p>
                                    <p className="text-xs text-[#6b7280] mt-1 uppercase tracking-wide">Benar</p>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <button
                                    onClick={() => { resetGame(); setGameState('playing'); }}
                                    className="w-full bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white text-lg md:text-xl font-bold py-4 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
                                >
                                    🔄 Main Lagi
                                </button>
                                <div className="grid grid-cols-2 gap-3">
                                    <button onClick={goToWelcome} className="bg-white border-2 border-[#4f90c6] text-[#4f90c6] py-3 rounded-xl font-semibold hover:bg-[#f9fafb] active:scale-95 transition-all flex items-center justify-center gap-2">🏠 Menu</button>
                                    <button onClick={printResult} className="bg-gradient-to-r from-[#4f90c6] to-[#90b6d5] text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2">🖨️ Cetak</button>
                                </div>
                                <button onClick={toggleFullscreen} className="w-full bg-[#f3f4f6] text-[#6b7280] py-3 rounded-xl font-medium hover:bg-[#e5e7eb] active:scale-95 transition-all flex items-center justify-center gap-2">⛶ {isFullscreen ? 'Keluar Full Screen' : 'Full Screen'}</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // ── PLAYING SCREEN ──
    if (gameState === 'playing' && soal.length > 0) {
        const q = soal[currentQuestion];
        const progress = (currentQuestion / 10) * 100;
        return (
            <div ref={gameContainerRef} className="min-h-screen bg-gradient-to-br from-[#f9fafb] to-[#cbdde9] flex items-center justify-center p-6 font-sans">
                <audio ref={audioBenarRef} src="/audio/sound-benar.mp3" preload="auto" />
                <audio ref={audioSalahRef} src="/audio/sound-salah.mp3" preload="auto" />
                <audio ref={audioBerhasilRef} src="/audio/sound-berhasil.mp3" preload="auto" />
                <audio ref={audioGagalRef} src="/audio/sound-gagal.mp3" preload="auto" />
                <audio ref={audioKlikRef} src="/audio/klik.mp3" preload="auto" />
                <div className="w-full max-w-5xl">
                    {/* Header */}
                    <div className="bg-white rounded-2xl p-5 shadow-xl border border-[#e5e7eb] mb-6">
                        <div className="flex justify-between items-center mb-4 flex-wrap gap-3">
                            <div className="flex items-center gap-3">
                                <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white px-5 py-2 rounded-xl font-bold text-lg shadow-md">
                                    Bandingkan Panjang
                                </div>
                                <div className="text-[#4f90c6] font-bold text-lg flex items-center gap-1">
                                    <span className="text-2xl">📏</span>
                                    <span>Soal {currentQuestion + 1}/10</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="flex items-center gap-2 bg-[#f9fafb] px-4 py-2 rounded-xl border border-[#e5e7eb]">
                                    <span className="text-xl text-[#4f90c6]">⏱️</span>
                                    <span className="font-mono text-xl font-bold text-[#355485]">{formatTime(elapsedTime)}</span>
                                </div>
                                <div className="flex items-center gap-2 bg-[#f9fafb] px-4 py-2 rounded-xl border border-[#e5e7eb]">
                                    <span className="text-xl text-[#4f90c6]">⭐</span>
                                    <span className="font-mono text-xl font-bold text-[#355485]">{score}</span>
                                </div>
                            </div>
                        </div>
                        <div className="w-full bg-[#e5e7eb] rounded-full h-3 overflow-hidden">
                            <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] h-full rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
                        </div>
                    </div>

                    {/* Game Content */}
                    <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 border border-[#e5e7eb]">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {/* Soal - Batang Visual */}
                            <div>
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#4f90c6] to-[#355485] flex items-center justify-center">
                                        <span className="text-2xl text-white">❓</span>
                                    </div>
                                    <div>
                                        <div className="text-sm text-[#4f90c6] font-bold">SOAL #{currentQuestion + 1}</div>
                                        <h3 className="text-2xl font-bold text-[#355485]">Mana yang paling panjang?</h3>
                                    </div>
                                </div>
                                {(() => {
                                    const batang = [{ label: 'A', val: q.a }, { label: 'B', val: q.b }, { label: 'C', val: q.c }, { label: 'D', val: q.d }];
                                    const maxVal = Math.max(q.a, q.b, q.c, q.d);
                                    return (
                                        <div className="flex justify-center items-end gap-6" style={{ height: maxVal * 6 + 70 }}>
                                            {batang.map(({ label, val }) => (
                                                <div key={label} className="flex flex-col items-center justify-end">
                                                    <div className="text-xs text-[#9ca3af] mb-1 font-semibold">{val} cm</div>
                                                    <div className="rounded-t-lg transition-all duration-500 bg-[#90b6d5]" style={{ height: val * 6, width: 44 }} />
                                                    <div className="mt-2 w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold border-4 border-[#cbdde9] text-[#9ca3af]">{label}</div>
                                                </div>
                                            ))}
                                        </div>
                                    );
                                })()}
                            </div>

                            {/* Pilihan Jawaban */}
                            <div>
                                <h3 className="text-xl font-bold text-[#355485] mb-6 flex items-center gap-3">
                                    <span className="text-2xl">🎯</span> Pilih Batang yang Paling Panjang!
                                </h3>
                                <div className="grid grid-cols-1 gap-3">
                                    {['A', 'B', 'C', 'D'].map((label) => {
                                        const nilaiMap = { A: q.a, B: q.b, C: q.c, D: q.d };
                                        const val = nilaiMap[label];
                                        const terpilih = selectedAnswer === label;
                                        const benar = label === q.benar;
                                        return (
                                            <button key={label} onClick={() => handleAnswer(label)} disabled={showFeedback}
                                                className={`w-full p-5 rounded-xl text-left transition-all duration-300 transform hover:scale-[1.02]
                                                    ${terpilih ? benar
                                                        ? 'bg-gradient-to-r from-green-100 to-emerald-100 border-4 border-green-400 text-green-900 shadow-lg'
                                                        : 'bg-gradient-to-r from-red-100 to-pink-100 border-4 border-red-400 text-red-900 shadow-lg'
                                                        : 'bg-gradient-to-r from-[#f9fafb] to-white border-2 border-[#e5e7eb] hover:border-[#90b6d5] hover:shadow-md text-[#355485]'}
                                                    ${showFeedback && benar && !terpilih ? 'bg-gradient-to-r from-green-100 to-emerald-100 border-4 border-green-400 text-green-900 shadow-lg' : ''}
                                                `}>
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center font-bold text-lg flex-none
                                                        ${terpilih ? benar ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                                                            : showFeedback && benar ? 'bg-green-500 text-white' : 'bg-[#cbdde9] text-[#355485]'}`}>
                                                        {label}
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="text-lg font-bold">Batang {label} — {val} cm</div>
                                                        {terpilih && <div className="text-sm mt-1 animate-pulse">{benar ? '🎉 Jawaban Benar!' : '❌ Jawaban Salah'}</div>}
                                                    </div>
                                                    {terpilih && <span className="text-3xl animate-bounce">{benar ? '✅' : '❌'}</span>}
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-[#e5e7eb]">
                            <p className="text-xs text-[#6b7280] text-center">✨ Lihat batang-batang di sebelah kiri, lalu pilih yang paling panjang! ✨</p>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="flex gap-3 mt-6">
                        <button onClick={toggleFullscreen} className="flex-1 bg-white border-2 border-[#4f90c6] text-[#4f90c6] py-3 rounded-xl hover:bg-[#f9fafb] transition-all font-semibold active:scale-95 flex items-center justify-center gap-2">
                            <span className="text-xl">⛶</span> {isFullscreen ? 'Keluar Full Screen' : 'Full Screen'}
                        </button>
                        <button onClick={goToWelcome} className="px-6 bg-[#e5e7eb] text-[#6b7280] py-3 rounded-xl hover:bg-[#cbdde9] transition-all font-semibold active:scale-95 flex items-center gap-2">
                            <span>🏠</span> Keluar
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div ref={gameContainerRef} className="min-h-screen bg-gradient-to-br from-[#f9fafb] to-[#cbdde9] flex items-center justify-center">
            <div className="text-center">
                <div className="w-24 h-24 border-4 border-[#cbdde9] border-t-[#4f90c6] rounded-full animate-spin mx-auto mb-4" />
                <h3 className="text-xl font-bold text-[#355485]">Menyiapkan Permainan...</h3>
            </div>
        </div>
    );
};

export default GameBandingkanPanjang;