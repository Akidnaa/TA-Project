import React, { useState, useEffect, useRef, useCallback } from 'react';

// Pool 20 nilai unik 1–20
const SOAL_POOL = Array.from({ length: 20 }, (_, i) => i + 1);

const generateSoal = () => {
    return [...SOAL_POOL].sort(() => Math.random() - 0.5).slice(0, 10);
};

const GameUkurPanjang = () => {
    const [gameState, setGameState] = useState('welcome');
    const [playerName, setPlayerName] = useState('');
    const [isGuest, setIsGuest] = useState(false);
    const [score, setScore] = useState(0);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [history, setHistory] = useState([]);
    const [elapsedTime, setElapsedTime] = useState(0);

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [soal, setSoal] = useState([]);
    const [jawaban, setJawaban] = useState('');
    const [showFeedback, setShowFeedback] = useState(false);
    const [lastCorrect, setLastCorrect] = useState(null);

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
        const saved = localStorage.getItem('ukur_panjang_history_v2');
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
        setJawaban('');
        setShowFeedback(false);
        setLastCorrect(null);
        setGameState('playing');
    };

    const handleAnswer = () => {
        if (jawaban === '') { alert('Jawaban tidak boleh kosong!'); return; }
        if (showFeedback) return;
        playSound('klik');
        const panjang = soal[currentQuestion];
        const benar = Number(jawaban) === panjang;
        setLastCorrect(benar);
        setShowFeedback(true);
        if (benar) { setScore(s => s + 10); playSound('benar'); } else playSound('salah');
        setTimeout(() => {
            if (currentQuestion < 9) {
                setCurrentQuestion(q => q + 1);
                setJawaban('');
                setShowFeedback(false);
                setLastCorrect(null);
            } else {
                finishGame(benar);
            }
        }, 1500);
    };

    const finishGame = (lc) => {
        clearInterval(timerRef.current);
        const finalScore = score + (lc ? 10 : 0);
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
        localStorage.setItem('ukur_panjang_history_v2', JSON.stringify(newHistory));
        setHistory(newHistory);
        setTimeout(() => setGameState('result'), 1500);
    };

    const resetGame = () => {
        setSoal(generateSoal());
        setCurrentQuestion(0);
        setScore(0);
        setElapsedTime(0);
        setJawaban('');
        setShowFeedback(false);
        setLastCorrect(null);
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
        localStorage.setItem('ukur_panjang_history_v2', JSON.stringify(newHistory));
    };

    const clearAllHistory = () => {
        if (window.confirm('Yakin ingin menghapus semua riwayat?')) {
            setHistory([]);
            localStorage.removeItem('ukur_panjang_history_v2');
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
                <div class="subtitle">Ukur Panjang</div>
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
                <div class="subtitle">Ukur Panjang</div>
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

    // ── WELCOME SCREEN ──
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
                            <h1 className="text-3xl md:text-4xl font-extrabold">UKUR PANJANG</h1>
                            <p className="text-lg opacity-90">Baca Penggaris dan Ukur Panjang Benda</p>
                            <p className="text-sm mt-2 opacity-80">Ketik panjang benda yang tampil di penggaris — 10 soal!</p>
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

    // ── RESULT SCREEN ──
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
        const panjang = soal[currentQuestion];
        const progress = (currentQuestion / 10) * 100;
        const cellW = 34;
        const maxTick = Math.min(panjang + 2, 20);
        const svgW = (maxTick + 1) * cellW;
        const svgH = 36;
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
                                    Ukur Panjang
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
                            {/* Soal - Penggaris */}
                            <div>
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#4f90c6] to-[#355485] flex items-center justify-center">
                                        <span className="text-2xl text-white">📏</span>
                                    </div>
                                    <div>
                                        <div className="text-sm text-[#4f90c6] font-bold">SOAL #{currentQuestion + 1}</div>
                                        <h3 className="text-2xl font-bold text-[#355485]">Berapa panjang benda ini?</h3>
                                    </div>
                                </div>
                                <div className="mb-8">
                                    <p className="text-sm text-[#9ca3af] mb-3 text-center">Baca penggaris dengan teliti!</p>
                                    <div className="overflow-x-auto">
                                        <div style={{ minWidth: svgW + 4 }}>
                                            <svg width={svgW} height={svgH} style={{ display: 'block' }}>
                                                <line x1={0} y1={svgH - 2} x2={svgW} y2={svgH - 2} stroke="black" strokeWidth={2} />
                                                {[...Array(maxTick + 1)].map((_, i) => {
                                                    const x = i * cellW;
                                                    const tickH = i % 5 === 0 ? 16 : 9;
                                                    return (
                                                        <g key={i}>
                                                            <line x1={x} y1={svgH - 2} x2={x} y2={svgH - 2 - tickH} stroke="black" strokeWidth={i % 5 === 0 ? 2 : 1.5} />
                                                            <text x={x} y={svgH - 2 - tickH - 3} textAnchor="middle" fontSize={i % 5 === 0 ? 12 : 10} fontWeight="bold" fill="#374151">{i}</text>
                                                        </g>
                                                    );
                                                })}
                                            </svg>
                                            <div
                                                className={`h-8 mt-1 rounded-r-lg transition-all shadow-md ${showFeedback ? lastCorrect ? 'bg-green-400' : 'bg-red-400' : 'bg-[#4f90c6]'}`}
                                                style={{ width: `${panjang * cellW}px`, marginLeft: 0 }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Jawaban - Input */}
                            <div>
                                <h3 className="text-xl font-bold text-[#355485] mb-6 flex items-center gap-3">
                                    <span className="text-2xl">✏️</span> Tulis Jawabanmu!
                                </h3>
                                <div className="text-center mb-8">
                                    <p className="text-[#6b7280] text-lg mb-6">Panjang benda adalah ...</p>
                                    <div className="flex items-center justify-center gap-4">
                                        <input
                                            type="number"
                                            value={jawaban}
                                            onChange={e => setJawaban(e.target.value)}
                                            onKeyDown={e => e.key === 'Enter' && handleAnswer()}
                                            disabled={showFeedback}
                                            placeholder="?"
                                            className={`w-32 h-20 text-4xl font-bold text-center rounded-2xl border-4 focus:outline-none transition-all
                                                ${showFeedback
                                                    ? lastCorrect
                                                        ? 'border-green-400 bg-green-50 text-green-700'
                                                        : 'border-red-400 bg-red-50 text-red-700'
                                                    : 'border-[#cbdde9] focus:border-[#4f90c6] text-[#355485]'}
                                            `}
                                        />
                                        <span className="text-2xl font-bold text-[#6b7280]">cm</span>
                                    </div>
                                    {showFeedback && (
                                        <div className={`mt-6 p-4 rounded-xl text-center font-semibold text-lg ${lastCorrect ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                                            {lastCorrect ? '🎉 Jawaban Benar! +10 poin' : `❌ Jawaban Salah! Panjangnya ${panjang} cm`}
                                        </div>
                                    )}
                                </div>
                                <button
                                    onClick={handleAnswer}
                                    disabled={showFeedback || jawaban === ''}
                                    className="w-full bg-gradient-to-r from-[#4f90c6] to-[#355485] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-5 px-8 rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg text-xl"
                                >
                                    ✅ Jawab
                                </button>
                                <div className="mt-6 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-xl">
                                    <div className="flex items-start gap-3">
                                        <span className="text-2xl">💡</span>
                                        <div>
                                            <div className="font-bold text-[#355485] mb-1">Tips:</div>
                                            <p className="text-[#6b7280] text-sm">Perhatikan di angka berapa batang biru berakhir pada penggaris!</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-[#e5e7eb]">
                            <p className="text-xs text-[#6b7280] text-center">✨ Lihat penggaris di sebelah kiri, lalu ketik angka panjangnya! ✨</p>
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

export default GameUkurPanjang;