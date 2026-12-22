// MemoryShapeGame.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';

const MemoryShapeGame = () => {
    // Game States
    const [gameState, setGameState] = useState('welcome');
    const [playerName, setPlayerName] = useState('');
    const [isGuest, setIsGuest] = useState(false);
    const [score, setScore] = useState(0);
    const [startTime, setStartTime] = useState(null);
    const [elapsedTime, setElapsedTime] = useState(0);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [history, setHistory] = useState([]);

    // Game specific states
    const [cards, setCards] = useState([]);
    const [flippedIndices, setFlippedIndices] = useState([]);
    const [matchedPairs, setMatchedPairs] = useState([]);
    const [moves, setMoves] = useState(0);
    const [gameCompleted, setGameCompleted] = useState(false);
    const [disableClicks, setDisableClicks] = useState(false);
    const [gameStarted, setGameStarted] = useState(false);

    const timerRef = useRef(null);
    const gameContainerRef = useRef(null);

    // Audio refs
    const audioRefs = {
        benar: useRef(null),
        salah: useRef(null),
        berhasil: useRef(null),
        gagal: useRef(null)
    };

    // Data pasangan bentuk (9 pasang) - menggunakan gambar
    const shapePairs = [
        { id: 1, name: 'Lingkaran', image: '/img/lingkaran.png', color: 'from-[#355485] to-[#4f90c6]' },
        { id: 2, name: 'Segitiga', image: '/img/segitiga.png', color: 'from-[#4f90c6] to-[#90b6d5]' },
        { id: 3, name: 'Persegi', image: '/img/persegi.png', color: 'from-[#355485] to-[#2a436c]' },
        { id: 4, name: 'Persegi Panjang', image: '/img/persegi-panjang.png', color: 'from-[#90b6d5] to-[#cbdde9]' },
        { id: 5, name: 'Jajar Genjang', image: '/img/jajar-genjang.png', color: 'from-[#4f90c6] to-[#355485]' },
        { id: 6, name: 'Trapesium', image: '/img/trapesium.png', color: 'from-[#cbdde9] to-[#90b6d5]' },
        { id: 7, name: 'Belah Ketupat', image: '/img/belah-ketupat.png', color: 'from-[#355485] to-[#4f90c6]' },
        { id: 8, name: 'Layang-layang', image: '/img/layang-layang.png', color: 'from-[#4f90c6] to-[#90b6d5]' },
        { id: 9, name: 'Segitiga Siku', image: '/img/segitiga-siku.png', color: 'from-[#90b6d5] to-[#cbdde9]' }
    ];

    // Membuat kartu awal (18 kartu = 9 pasang)
    const createInitialCards = () => {
        let cardsArray = [];
        shapePairs.forEach(pair => {
            // Tambah 2 kartu untuk setiap pasangan
            cardsArray.push({
                id: Math.random(),
                pairId: pair.id,
                name: pair.name,
                image: pair.image,
                color: pair.color,
                isFlipped: false,
                isMatched: false
            });
            cardsArray.push({
                id: Math.random(),
                pairId: pair.id,
                name: pair.name,
                image: pair.image,
                color: pair.color,
                isFlipped: false,
                isMatched: false
            });
        });
        return shuffleArray(cardsArray);
    };

    // Acak kartu
    const shuffleArray = (array) => {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    };

    const playSound = (type) => {
        const audio = audioRefs[type].current;
        if (audio) {
            audio.currentTime = 0;
            audio.play().catch(e => console.log('Audio play failed:', e));
        }
    };

    const toggleFullscreen = useCallback(async () => {
        if (!document.fullscreenElement) {
            try {
                await gameContainerRef.current.requestFullscreen();
                setIsFullscreen(true);
            } catch (err) {
                console.error('Error:', err);
            }
        } else {
            try {
                await document.exitFullscreen();
                setIsFullscreen(false);
            } catch (err) {
                console.error('Error:', err);
            }
        }
    }, []);

    useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };
        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
    }, []);

    // Load history dari localStorage
    useEffect(() => {
        const saved = localStorage.getItem('memoryShapeHistory');
        if (saved) setHistory(JSON.parse(saved));
    }, []);

    // Timer
    useEffect(() => {
        if (gameState === 'playing' && gameStarted && !gameCompleted && startTime) {
            timerRef.current = setInterval(() => {
                setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
            }, 1000);
        } else {
            clearInterval(timerRef.current);
        }
        return () => clearInterval(timerRef.current);
    }, [gameState, gameStarted, gameCompleted, startTime]);

    // Cek kemenangan
    useEffect(() => {
        if (matchedPairs.length === 9 && gameStarted && gameState === 'playing') {
            finishGame();
        }
    }, [matchedPairs]);

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const getSpeedRating = (totalTime, totalMoves) => {
        const avgTimePerMove = totalTime / totalMoves;
        if (avgTimePerMove <= 2) return { text: "Kamu Sangat Cepat! 🚀", stars: 5, class: "text-green-600" };
        if (avgTimePerMove <= 4) return { text: "Kamu Cepat! ⚡", stars: 4, class: "text-blue-600" };
        if (avgTimePerMove <= 6) return { text: "Kamu Cukup Cepat! 🏃", stars: 3, class: "text-yellow-600" };
        if (avgTimePerMove <= 8) return { text: "Kamu Normal! 🐢", stars: 2, class: "text-orange-600" };
        return { text: "Kamu Perlu Latihan Lagi! 💪", stars: 1, class: "text-red-600" };
    };

    const calculateScore = (timeTaken, movesCount) => {
        let baseScore = 900; // 9 pasang * 100
        const timeBonus = Math.max(0, 500 - (timeTaken * 2));
        const movePenalty = movesCount * 5;
        const speedMultiplier = movesCount < 30 ? 1.5 : movesCount < 45 ? 1.2 : 1;
        return Math.max(100, Math.floor((baseScore + timeBonus - movePenalty) * speedMultiplier));
    };

    // Handle klik kartu
    const handleCardClick = (index) => {
        if (disableClicks || gameCompleted || gameState !== 'playing') return;

        const card = cards[index];
        if (card.isMatched || card.isFlipped) return;

        if (!gameStarted) {
            setGameStarted(true);
            setStartTime(Date.now());
        }

        const newCards = [...cards];
        newCards[index].isFlipped = true;
        setCards(newCards);

        const newFlipped = [...flippedIndices, index];
        setFlippedIndices(newFlipped);

        if (newFlipped.length === 2) {
            setMoves(prev => prev + 1);
            setDisableClicks(true);

            const firstCard = cards[newFlipped[0]];
            const secondCard = cards[newFlipped[1]];

            if (firstCard.pairId === secondCard.pairId) {
                playSound('benar');
                setTimeout(() => {
                    const matchedCards = [...cards];
                    matchedCards[newFlipped[0]].isMatched = true;
                    matchedCards[newFlipped[1]].isMatched = true;
                    setCards(matchedCards);
                    setMatchedPairs(prev => [...prev, firstCard.pairId]);
                    setFlippedIndices([]);
                    setDisableClicks(false);
                }, 500);
            } else {
                playSound('salah');
                setTimeout(() => {
                    const resetCards = [...cards];
                    resetCards[newFlipped[0]].isFlipped = false;
                    resetCards[newFlipped[1]].isFlipped = false;
                    setCards(resetCards);
                    setFlippedIndices([]);
                    setDisableClicks(false);
                }, 800);
            }
        }
    };

    const finishGame = () => {
        const finalTime = elapsedTime;
        const finalScore = calculateScore(finalTime, moves);
        setScore(finalScore);
        setGameCompleted(true);
        setGameStarted(false);
        playSound('berhasil');

        const speedRating = getSpeedRating(finalTime, moves);
        const newHistoryItem = {
            id: Date.now(),
            date: new Date().toLocaleString('id-ID'),
            playerName: isGuest ? 'Guest' : playerName,
            score: finalScore,
            time: finalTime,
            moves: moves,
            speedRating: speedRating.text,
            stars: speedRating.stars,
            speedClass: speedRating.class
        };

        const newHistory = [newHistoryItem, ...history.slice(0, 9)];
        localStorage.setItem('memoryShapeHistory', JSON.stringify(newHistory));
        setHistory(newHistory);

        setTimeout(() => {
            setGameState('result');
        }, 1500);
    };

    const resetGame = () => {
        setCards(createInitialCards());
        setFlippedIndices([]);
        setMatchedPairs([]);
        setMoves(0);
        setGameCompleted(false);
        setDisableClicks(false);
        setGameStarted(false);
        setElapsedTime(0);
        setStartTime(null);
    };

    const handleStartGame = () => {
        if (!isGuest && !playerName.trim()) {
            alert('Silakan masukkan nama atau pilih mode Guest');
            return;
        }
        setCards(createInitialCards());
        setFlippedIndices([]);
        setMatchedPairs([]);
        setMoves(0);
        setGameCompleted(false);
        setDisableClicks(false);
        setGameStarted(false);
        setElapsedTime(0);
        setStartTime(null);
        setGameState('playing');
    };

    const deleteHistoryItem = (id) => {
        const newHistory = history.filter(item => item.id !== id);
        setHistory(newHistory);
        localStorage.setItem('memoryShapeHistory', JSON.stringify(newHistory));
    };

    const clearAllHistory = () => {
        if (window.confirm('Yakin ingin menghapus semua riwayat?')) {
            setHistory([]);
            localStorage.removeItem('memoryShapeHistory');
        }
    };

    const printHistoryItem = (item) => {
        const printWindow = window.open('', '_blank');
        const printHTML = `
            <html>
            <head>
                <title>Sertifikat - ${item.playerName}</title>
                <style>
                    body { 
                        font-family: 'Segoe UI', Tahoma, sans-serif; 
                        margin: 0;
                        background: #f3f4f6;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        height: 100vh;
                    }
                    .certificate { 
                        background: white; 
                        padding: 50px 40px; 
                        width: 700px;
                        text-align: center;
                        border: 10px solid #355485;
                        position: relative;
                    }
                    .certificate::before {
                        content: "";
                        position: absolute;
                        top: 15px;
                        left: 15px;
                        right: 15px;
                        bottom: 15px;
                        border: 2px solid #90b6d5;
                    }
                    .icon { font-size: 70px; margin-bottom: 10px; }
                    h1 { font-size: 34px; color: #355485; margin: 10px 0; letter-spacing: 2px; }
                    .subtitle { color: #6b7280; font-size: 16px; margin-bottom: 25px; }
                    .recipient { font-size: 14px; color: #9ca3af; margin-top: 10px; }
                    .name { font-size: 36px; font-weight: bold; color: #355485; margin: 15px 0 25px; border-bottom: 2px dashed #cbdde9; display: inline-block; padding-bottom: 8px; }
                    .score-label { font-size: 12px; letter-spacing: 2px; color: #9ca3af; }
                    .score { font-size: 60px; color: #355485; font-weight: bold; margin: 10px 0; }
                    .stars { font-size: 32px; margin: 10px 0; }
                    .rating { font-size: 18px; color: #4f90c6; font-weight: bold; margin-bottom: 20px; }
                    .details { margin-top: 20px; font-size: 14px; color: #374151; line-height: 1.8; }
                    .details span { font-weight: bold; color: #355485; }
                    .footer { margin-top: 30px; font-size: 16px; font-weight: bold; color: #355485; }
                    .date { margin-top: 20px; font-size: 12px; color: #9ca3af; }
                    @media print { body { background: white; } .certificate { box-shadow: none; } }
                </style>
            </head>
            <body>
                <div class="certificate">
                    <div class="icon">🏆</div>
                    <h1>SERTIFIKAT</h1>
                    <div class="subtitle">Memory Shape Match</div>
                    <div class="recipient">Diberikan kepada</div>
                    <div class="name">${item.playerName}</div>
                    <div class="score-label">TOTAL SKOR</div>
                    <div class="score">${item.score}</div>
                    <div class="stars">${'⭐'.repeat(item.stars)}</div>
                    <div class="rating">${item.speedRating}</div>
                    <div class="details">
                        Waktu pengerjaan: <span>${Math.floor(item.time / 60)}:${(item.time % 60).toString().padStart(2, '0')}</span><br/>
                        Langkah: <span>${item.moves}</span><br/>
                        Pasangan: <span>9/9</span>
                    </div>
                    <div class="footer">Selamat! Terus tingkatkan kemampuanmu! 🎉</div>
                    <div class="date">Dicetak pada: ${new Date().toLocaleString('id-ID')}</div>
                </div>
            </body>
            </html>
        `;
        printWindow.document.write(printHTML);
        printWindow.document.close();
        printWindow.print();
    };

    const printResult = () => {
        const speedRating = getSpeedRating(elapsedTime, moves);
        const printWindow = window.open('', '_blank');
        const printHTML = `
            <html>
            <head>
                <title>Sertifikat - ${isGuest ? 'Guest' : playerName}</title>
                <style>
                    body { 
                        font-family: 'Segoe UI', Tahoma, sans-serif; 
                        margin: 0;
                        background: #f3f4f6;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        height: 100vh;
                    }
                    .certificate { 
                        background: white; 
                        padding: 50px 40px; 
                        width: 700px;
                        text-align: center;
                        border: 10px solid #355485;
                        position: relative;
                    }
                    .certificate::before {
                        content: "";
                        position: absolute;
                        top: 15px;
                        left: 15px;
                        right: 15px;
                        bottom: 15px;
                        border: 2px solid #90b6d5;
                    }
                    .icon { font-size: 70px; margin-bottom: 10px; }
                    h1 { font-size: 34px; color: #355485; margin: 10px 0; letter-spacing: 2px; }
                    .subtitle { color: #6b7280; font-size: 16px; margin-bottom: 25px; }
                    .recipient { font-size: 14px; color: #9ca3af; margin-top: 10px; }
                    .name { font-size: 36px; font-weight: bold; color: #355485; margin: 15px 0 25px; border-bottom: 2px dashed #cbdde9; display: inline-block; padding-bottom: 8px; }
                    .score-label { font-size: 12px; letter-spacing: 2px; color: #9ca3af; }
                    .score { font-size: 60px; color: #355485; font-weight: bold; margin: 10px 0; }
                    .stars { font-size: 32px; margin: 10px 0; }
                    .rating { font-size: 18px; color: #4f90c6; font-weight: bold; margin-bottom: 20px; }
                    .details { margin-top: 20px; font-size: 14px; color: #374151; line-height: 1.8; }
                    .details span { font-weight: bold; color: #355485; }
                    .footer { margin-top: 30px; font-size: 16px; font-weight: bold; color: #355485; }
                    .date { margin-top: 20px; font-size: 12px; color: #9ca3af; }
                    @media print { body { background: white; } .certificate { box-shadow: none; } }
                </style>
            </head>
            <body>
                <div class="certificate">
                    <div class="icon">🏆</div>
                    <h1>SERTIFIKAT</h1>
                    <div class="subtitle">Memory Shape Match</div>
                    <div class="recipient">Diberikan kepada</div>
                    <div class="name">${isGuest ? 'Guest' : playerName}</div>
                    <div class="score-label">TOTAL SKOR</div>
                    <div class="score">${score}</div>
                    <div class="stars">${'⭐'.repeat(speedRating.stars)}</div>
                    <div class="rating">${speedRating.text}</div>
                    <div class="details">
                        Waktu pengerjaan: <span>${formatTime(elapsedTime)}</span><br/>
                        Langkah: <span>${moves}</span><br/>
                        Pasangan: <span>9/9</span>
                    </div>
                    <div class="footer">Selamat! Kamu Hebat! 🎉</div>
                    <div class="date">Dicetak pada: ${new Date().toLocaleString('id-ID')}</div>
                </div>
            </body>
            </html>
        `;
        printWindow.document.write(printHTML);
        printWindow.document.close();
        printWindow.print();
    };

    const goToWelcome = () => {
        setGameState('welcome');
        setPlayerName('');
        setIsGuest(false);
        resetGame();
    };

    // Halaman Welcome
    if (gameState === 'welcome') {
        return (
            <div ref={gameContainerRef} className="min-h-screen bg-gradient-to-br from-[#f8fafc] to-[#dbeafe] flex items-center justify-center p-4 md:p-6 font-sans">
                <div className="w-full max-w-6xl">
                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#e5e7eb]">
                        <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] p-8 text-white text-center relative">
                            <div className="absolute top-4 right-4 opacity-20 text-7xl">🧠</div>
                            <div className="inline-flex p-4 bg-white/20 rounded-full mb-4 backdrop-blur-sm">
                                <span className="text-5xl">🎴</span>
                            </div>
                            <h1 className="text-3xl md:text-4xl font-extrabold">MEMORY SHAPE MATCH</h1>
                            <p className="text-lg opacity-90">Cari Pasangan Bentuk yang Sama</p>
                            <p className="text-sm mt-2 opacity-80">Klik kartu untuk membuka, temukan 9 pasangan!</p>
                        </div>

                        <div className="p-5 md:p-8 grid md:grid-cols-[1.2fr_1fr] gap-6">
                            {/* LEFT - PLAYER */}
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
                                        onChange={(e) => {
                                            setIsGuest(e.target.checked);
                                            if (e.target.checked) setPlayerName('');
                                        }}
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

                            {/* RIGHT - HISTORY */}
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
                                                <span>🎯 {item.moves} langkah</span>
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

    // Halaman Hasil
    if (gameState === 'result') {
        const speedRating = getSpeedRating(elapsedTime, moves);
        return (
            <div ref={gameContainerRef} className="min-h-screen bg-gradient-to-br from-[#f9fafb] to-[#cbdde9] flex items-center justify-center p-4 md:p-6 font-sans">
                <div className="w-full max-w-2xl">
                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#e5e7eb]">
                        <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] py-10 px-6 text-white text-center">
                            <div className="inline-flex p-4 bg-white/20 rounded-full mb-4 backdrop-blur-sm shadow-md">
                                <span className="text-5xl">🏆</span>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-extrabold tracking-wide">SELAMAT!</h2>
                            <p className="mt-2 text-lg opacity-90">{isGuest ? 'Guest' : playerName}</p>
                            <p className="text-sm opacity-80">Kamu menemukan semua 9 pasangan!</p>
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
                                    <p className="text-2xl md:text-3xl font-bold text-[#4f90c6]">{moves}</p>
                                    <p className="text-xs text-[#6b7280] mt-1 uppercase tracking-wide">Langkah</p>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <button onClick={() => { resetGame(); setGameState('playing'); setStartTime(Date.now()); }} className="w-full bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white text-lg md:text-xl font-bold py-4 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2">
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

    // Halaman Bermain
    const progress = (matchedPairs.length / 9) * 100;

    return (
        <div ref={gameContainerRef} className="min-h-screen bg-gradient-to-br from-[#f9fafb] to-[#cbdde9] flex items-center justify-center p-6 font-sans">
            <audio ref={audioRefs.benar} src="/audio/sound-benar.mp3" preload="auto" />
            <audio ref={audioRefs.salah} src="/audio/sound-salah.mp3" preload="auto" />
            <audio ref={audioRefs.berhasil} src="/audio/sound-berhasil.mp3" preload="auto" />
            <audio ref={audioRefs.gagal} src="/audio/sound-gagal.mp3" preload="auto" />

            <div className="w-full max-w-5xl">
                {/* Header */}
                <div className="bg-white rounded-2xl p-5 shadow-xl border border-[#e5e7eb] mb-6">
                    <div className="flex justify-between items-center mb-4 flex-wrap gap-3">
                        <div className="flex items-center gap-3">
                            <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white px-5 py-2 rounded-xl font-bold text-lg shadow-md">
                                Memory Match
                            </div>
                            <div className="text-[#4f90c6] font-bold text-lg flex items-center gap-1">
                                <span className="text-2xl">🎴</span>
                                <span>{matchedPairs.length}/9 Pasang</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2 bg-[#f9fafb] px-4 py-2 rounded-xl border border-[#e5e7eb]">
                                <span className="text-xl text-[#4f90c6]">⏱️</span>
                                <span className="font-mono text-xl font-bold text-[#355485]">{formatTime(elapsedTime)}</span>
                            </div>
                            <div className="flex items-center gap-2 bg-[#f9fafb] px-4 py-2 rounded-xl border border-[#e5e7eb]">
                                <span className="text-xl text-[#4f90c6]">🖱️</span>
                                <span className="font-mono text-xl font-bold text-[#355485]">{moves}</span>
                            </div>
                        </div>
                    </div>

                    <div className="w-full bg-[#e5e7eb] rounded-full h-3 overflow-hidden">
                        <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] h-full rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
                    </div>
                </div>

                {/* Game Grid - 18 Cards (3x6) */}
                <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 border border-[#e5e7eb]">
                    <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                        {cards.map((card, index) => (
                            <div
                                key={card.id}
                                onClick={() => handleCardClick(index)}
                                className={`
                    aspect-square rounded-xl cursor-pointer
                    transition-all duration-300 transform
                    flex items-center justify-center
                    ${card.isMatched
                                        ? 'opacity-40 cursor-default scale-95 bg-gradient-to-br from-gray-300 to-gray-400'
                                        : card.isFlipped
                                            ? 'bg-white shadow-xl scale-105 ring-4 ring-[#4f90c6] ring-offset-2'
                                            : 'bg-gradient-to-br from-[#cbdde9] to-[#90b6d5] hover:from-[#90b6d5] hover:to-[#cbdde9] hover:scale-105 shadow-lg'
                                    }
                `}
                            >
                                {card.isFlipped || card.isMatched ? (
                                    <div className="text-center">
                                        <img
                                            src={card.image}
                                            alt={card.name}
                                            className="w-12 h-12 md:w-16 md:h-16 object-contain drop-shadow-md"
                                            onError={(e) => {
                                                e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiBmaWxsPSIjY2JkZGU5Ii8+PHRleHQgeD0iMzAiIHk9IjMwIiBmb250LXNpemU9IjEwIiBmaWxsPSIjMzU1NDg1IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+eDwvdGV4dD48L3N2Zz4=';
                                            }}
                                        />
                                        <div className="text-[8px] md:text-xs mt-1 text-[#355485] font-semibold hidden md:block">{card.name}</div>
                                    </div>
                                ) : (
                                    <div className="text-center">
                                        <div className="text-3xl md:text-4xl text-[#355485]/50">?</div>
                                        <div className="text-[8px] text-[#355485]/30 mt-1 hidden md:block">kartu</div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Legend */}
                    <div className="mt-6 pt-4 border-t border-[#e5e7eb]">
                        <p className="text-xs text-[#6b7280] text-center">✨ Klik kartu untuk membuka, cari 2 kartu dengan bentuk yang sama! ✨</p>
                    </div>
                </div>

                {/* Controls */}
                <div className="flex gap-3 mt-6">
                    <button onClick={toggleFullscreen} className="flex-1 bg-white border-2 border-[#4f90c6] text-[#4f90c6] py-3 rounded-xl hover:bg-[#f9fafb] transition-all font-semibold active:scale-95 flex items-center justify-center gap-2">
                        <span className="text-xl">⛶</span> {isFullscreen ? 'Keluar Full Screen' : 'Full Screen'}
                    </button>
                    <button onClick={() => { resetGame(); setStartTime(Date.now()); }} className="flex-1 bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white py-3 rounded-xl hover:from-[#2a436c] hover:to-[#355485] transition-all font-semibold active:scale-95 flex items-center justify-center gap-2">
                        🔄 Reset Game
                    </button>
                    <button onClick={goToWelcome} className="px-6 bg-[#e5e7eb] text-[#6b7280] py-3 rounded-xl hover:bg-[#cbdde9] transition-all font-semibold active:scale-95 flex items-center gap-2">
                        <span>🏠</span> Keluar
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MemoryShapeGame;