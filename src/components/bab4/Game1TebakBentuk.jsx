// src/components/bab4/TebakBentukDariBenda.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import soalData from '../../data/DataTebakBentukDariBenda.json';

const TebakBentukDariBenda = () => {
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
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [shuffledQuestions, setShuffledQuestions] = useState([]);
    const [shapeOptions, setShapeOptions] = useState([]);
    const [draggedItem, setDraggedItem] = useState(null);
    const [dropZoneStatus, setDropZoneStatus] = useState({});
    const [showFeedback, setShowFeedback] = useState(false);
    const [feedbackMessage, setFeedbackMessage] = useState('');
    const [feedbackType, setFeedbackType] = useState('');
    const [completedQuestions, setCompletedQuestions] = useState({});

    const timerRef = useRef(null);
    const gameContainerRef = useRef(null);

    // Audio refs
    const audioRefs = {
        benar: useRef(null),
        salah: useRef(null),
        berhasil: useRef(null),
        gagal: useRef(null)
    };

    const soalBank = soalData.soalBank;
    const shapeOptionsData = soalData.shapeOptions;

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
        const saved = localStorage.getItem('tebakBentukHistory');
        if (saved) setHistory(JSON.parse(saved));
    }, []);

    // Timer
    useEffect(() => {
        if (gameState === 'playing' && startTime) {
            timerRef.current = setInterval(() => {
                setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
            }, 1000);
        } else {
            clearInterval(timerRef.current);
        }
        return () => clearInterval(timerRef.current);
    }, [gameState, startTime]);

    const shuffleArray = (array) => {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    };

    // Ambil 5 soal random dari bank soal
    const acakSoal = () => {
        const shuffled = shuffleArray([...soalBank]).slice(0, 10);
        setShuffledQuestions(shuffled);
        setShapeOptions(shapeOptionsData);
        setDropZoneStatus({});
        setCompletedQuestions({});
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const getSpeedRating = (totalTime, correctAnswers) => {
        const avgTimePerQuestion = totalTime / 10;
        if (avgTimePerQuestion <= 8 && correctAnswers >= 4) return { text: "Kamu Sangat Cepat! 🚀", stars: 5, class: "text-green-600" };
        if (avgTimePerQuestion <= 15 && correctAnswers >= 3) return { text: "Kamu Cepat! ⚡", stars: 4, class: "text-blue-600" };
        if (avgTimePerQuestion <= 22 && correctAnswers >= 3) return { text: "Kamu Cukup Cepat! 🏃", stars: 3, class: "text-yellow-600" };
        if (avgTimePerQuestion <= 30) return { text: "Kamu Normal! 🐢", stars: 2, class: "text-orange-600" };
        return { text: "Kamu Perlu Latihan Lagi! 💪", stars: 1, class: "text-red-600" };
    };

    const handleDragStart = (e, item) => {
        if (showFeedback) return;
        setDraggedItem(item);
        e.dataTransfer.setData('text/plain', JSON.stringify(item));
        e.dataTransfer.effectAllowed = 'move';
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    };

    const handleDrop = (e, shapeId, questionId) => {
        e.preventDefault();
        if (showFeedback) return;

        const dragged = draggedItem;
        if (!dragged) return;

        if (completedQuestions[questionId]) return;

        const currentSoal = shuffledQuestions.find(q => q.id === questionId);

        // 🔴 PERBAIKAN: Bandingkan shapeId target dengan correctShape
        // Cari nama bentuk dari shapeId yang di-drop
        const droppedShape = shapeOptions.find(s => s.id === shapeId);
        const isCorrect = droppedShape.id === currentSoal.correctShape;

        // Untuk debugging
        console.log("Bentuk target (tempat drop):", droppedShape.id);
        console.log("Bentuk yang benar:", currentSoal.correctShape);
        console.log("Apakah sama?", isCorrect);

        setDropZoneStatus(prev => ({
            ...prev,
            [questionId]: {
                droppedShapeId: shapeId,
                isCorrect: isCorrect,
                shapeName: droppedShape.name
            }
        }));

        setCompletedQuestions(prev => ({
            ...prev,
            [questionId]: true
        }));

        setShowFeedback(true);

        if (isCorrect) {
            playSound('benar');
            setScore(prev => prev + 20);
            setFeedbackMessage(`✅ Benar! ${currentSoal.name} berbentuk ${droppedShape.name}! +20 Poin`);
            setFeedbackType('success');
        } else {
            playSound('salah');
            setScore(prev => Math.max(0, prev - 10));
            setFeedbackMessage(`❌ Salah! ${currentSoal.name} bukan berbentuk ${droppedShape.name}. Bentuk yang benar adalah ${currentSoal.correctShape}. -10 Poin`);
            setFeedbackType('error');
        }

        setTimeout(() => {
            setShowFeedback(false);
            setFeedbackMessage('');
            setFeedbackType('');
            setDraggedItem(null);

            if (currentQuestion + 1 < shuffledQuestions.length) {
                setCurrentQuestion(currentQuestion + 1);
            } else {
                finishGame();
            }
        }, 1500);
    };

    const finishGame = () => {
        const finalTime = elapsedTime;
        // Hitung jumlah benar dari skor
        let correctAnswers = Math.round((score + 100) / 30);
        if (correctAnswers < 0) correctAnswers = 0;
        if (correctAnswers > 10) correctAnswers = 10;

        const finalScore = score;
        playSound('berhasil');

        const speedRating = getSpeedRating(finalTime, correctAnswers);
        const newHistoryItem = {
            id: Date.now(),
            date: new Date().toLocaleString('id-ID'),
            playerName: isGuest ? 'Guest' : playerName,
            score: finalScore,
            correctAnswers: correctAnswers,
            totalQuestions: 5,
            time: finalTime,
            speedRating: speedRating.text,
            stars: speedRating.stars
        };

        const newHistory = [newHistoryItem, ...history.slice(0, 9)];
        localStorage.setItem('tebakBentukHistory', JSON.stringify(newHistory));
        setHistory(newHistory);
        setGameState('result');
    };

    const startGame = () => {
        if (!isGuest && !playerName.trim()) {
            alert('Silakan masukkan nama atau pilih mode Guest');
            return;
        }
        acakSoal();
        setCurrentQuestion(0);
        setScore(0);
        setDropZoneStatus({});
        setCompletedQuestions({});
        setShowFeedback(false);
        setFeedbackMessage('');
        setElapsedTime(0);
        setStartTime(Date.now());
        setGameState('playing');
    };

    const resetGame = () => {
        acakSoal();
        setCurrentQuestion(0);
        setScore(0);
        setDropZoneStatus({});
        setCompletedQuestions({});
        setShowFeedback(false);
        setFeedbackMessage('');
        setElapsedTime(0);
        setStartTime(Date.now());
        setGameState('playing');
    };

    const deleteHistoryItem = (id) => {
        const newHistory = history.filter(item => item.id !== id);
        setHistory(newHistory);
        localStorage.setItem('tebakBentukHistory', JSON.stringify(newHistory));
    };

    const clearAllHistory = () => {
        if (window.confirm('Yakin ingin menghapus semua riwayat?')) {
            setHistory([]);
            localStorage.removeItem('tebakBentukHistory');
        }
    };

    const printHistoryItem = (item) => {
        const printWindow = window.open('', '_blank');
        const printHTML = `
      <html>
      <head>
        <title>Sertifikat - ${item.playerName}</title>
        <style>
          body { font-family: 'Segoe UI', Tahoma, sans-serif; margin: 0; background: #f3f4f6; display: flex; justify-content: center; align-items: center; height: 100vh; }
          .certificate { background: white; padding: 50px 40px; width: 700px; text-align: center; border: 10px solid #355485; position: relative; }
          .certificate::before { content: ""; position: absolute; top: 15px; left: 15px; right: 15px; bottom: 15px; border: 2px solid #90b6d5; }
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
          <div class="subtitle">Tebak Bentuk Dari Benda</div>
          <div class="recipient">Diberikan kepada</div>
          <div class="name">${item.playerName}</div>
          <div class="score-label">TOTAL SKOR</div>
          <div class="score">${item.score}</div>
          <div class="stars">${'⭐'.repeat(item.stars)}</div>
          <div class="rating">${item.speedRating}</div>
          <div class="details">
            Waktu pengerjaan: <span>${Math.floor(item.time / 60)}:${(item.time % 60).toString().padStart(2, '0')}</span><br/>
            Jawaban benar: <span>${item.correctAnswers}/10</span><br/>
            Persentase: <span>${(item.correctAnswers / 10) * 100}%</span>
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
        let correctAnswers = Math.round((score + 50) / 30);
        if (correctAnswers < 0) correctAnswers = 0;
        if (correctAnswers > 5) correctAnswers = 5;

        const speedRating = getSpeedRating(elapsedTime, correctAnswers);
        const printWindow = window.open('', '_blank');
        const printHTML = `
      <html>
      <head>
        <title>Sertifikat - ${isGuest ? 'Guest' : playerName}</title>
        <style>
          body { font-family: 'Segoe UI', Tahoma, sans-serif; margin: 0; background: #f3f4f6; display: flex; justify-content: center; align-items: center; height: 100vh; }
          .certificate { background: white; padding: 50px 40px; width: 700px; text-align: center; border: 10px solid #355485; position: relative; }
          .certificate::before { content: ""; position: absolute; top: 15px; left: 15px; right: 15px; bottom: 15px; border: 2px solid #90b6d5; }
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
          <div class="subtitle">Tebak Bentuk Dari Benda</div>
          <div class="recipient">Diberikan kepada</div>
          <div class="name">${isGuest ? 'Guest' : playerName}</div>
          <div class="score-label">TOTAL SKOR</div>
          <div class="score">${score}</div>
          <div class="stars">${'⭐'.repeat(speedRating.stars)}</div>
          <div class="rating">${speedRating.text}</div>
          <div class="details">
            Waktu pengerjaan: <span>${formatTime(elapsedTime)}</span><br/>
            Jawaban benar: <span>${correctAnswers}/5</span><br/>
            Persentase: <span>${(correctAnswers / 5) * 100}%</span>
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
    };

    const progress = shuffledQuestions.length > 0 ? ((currentQuestion + 1) / shuffledQuestions.length) * 100 : 0;
    const currentSoal = shuffledQuestions[currentQuestion];

    // Halaman Welcome
    if (gameState === 'welcome') {
        return (
            <>
                <audio ref={audioRefs.benar} src="/audio/sound-benar.mp3" preload="auto" />
                <audio ref={audioRefs.salah} src="/audio/sound-salah.mp3" preload="auto" />
                <audio ref={audioRefs.berhasil} src="/audio/sound-berhasil.mp3" preload="auto" />
                <audio ref={audioRefs.gagal} src="/audio/sound-gagal.mp3" preload="auto" />

                <div ref={gameContainerRef} className="min-h-screen bg-gradient-to-br from-[#f8fafc] to-[#dbeafe] flex items-center justify-center p-4 md:p-6 font-sans">
                    <div className="w-full max-w-6xl">
                        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#e5e7eb]">
                            <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] p-8 text-white text-center relative">
                                <div className="absolute top-4 right-4 opacity-20 text-7xl">🧩</div>
                                <div className="inline-flex p-4 bg-white/20 rounded-full mb-4 backdrop-blur-sm">
                                    <span className="text-5xl">🧩</span>
                                </div>
                                <h1 className="text-3xl md:text-4xl font-extrabold">TEBAK BENTUK</h1>
                                <p className="text-lg opacity-90">Dari Benda</p>
                                <p className="text-sm mt-2 opacity-80">Drag & Drop benda ke bentuk yang sesuai!</p>
                                <p className="text-sm mt-2 bg-white/20 inline-block px-3 py-1 rounded-full">
                                    📚 Bank Soal: {soalBank.length} soal | 🎲 Random 5 soal setiap permainan
                                </p>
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
                                        onClick={startGame}
                                        className="w-full bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white text-lg font-bold py-4 rounded-xl shadow-md hover:scale-[1.02] active:scale-95 transition-all"
                                    >
                                        🚀 Mulai Bermain (10 Soal)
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
                                                    <span>🎯 {item.correctAnswers}/10</span>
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
            </>
        );
    }

    // Halaman Result
    if (gameState === 'result') {
        let correctAnswers = Math.round((score + 50) / 30);
        if (correctAnswers < 0) correctAnswers = 0;
        if (correctAnswers > 5) correctAnswers = 5;

        const speedRating = getSpeedRating(elapsedTime, correctAnswers);
        const percentage = (correctAnswers / 5) * 100;

        return (
            <>
                <audio ref={audioRefs.benar} src="/audio/sound-benar.mp3" preload="auto" />
                <audio ref={audioRefs.salah} src="/audio/sound-salah.mp3" preload="auto" />
                <audio ref={audioRefs.berhasil} src="/audio/sound-berhasil.mp3" preload="auto" />
                <audio ref={audioRefs.gagal} src="/audio/sound-gagal.mp3" preload="auto" />

                <div ref={gameContainerRef} className="min-h-screen bg-gradient-to-br from-[#f9fafb] to-[#cbdde9] flex items-center justify-center p-4 md:p-6 font-sans">
                    <div className="w-full max-w-2xl">
                        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#e5e7eb]">
                            <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] py-10 px-6 text-white text-center">
                                <div className="inline-flex p-4 bg-white/20 rounded-full mb-4 backdrop-blur-sm shadow-md">
                                    <span className="text-5xl">🏆</span>
                                </div>
                                <h2 className="text-3xl md:text-4xl font-extrabold tracking-wide">SELAMAT!</h2>
                                <p className="mt-2 text-lg opacity-90">{isGuest ? 'Guest' : playerName}</p>
                                <p className="text-sm opacity-80">Kamu telah menyelesaikan 5 soal!</p>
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
                                        <p className="text-2xl md:text-3xl font-bold text-[#4f90c6]">{correctAnswers}/10</p>
                                        <p className="text-xs text-[#6b7280] mt-1 uppercase tracking-wide">Benar</p>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <button onClick={resetGame} className="w-full bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white text-lg md:text-xl font-bold py-4 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2">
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
            </>
        );
    }

    // Halaman Playing
    if (gameState === 'playing' && currentSoal) {
        const dropStatus = dropZoneStatus[currentSoal.id];

        return (
            <>
                <audio ref={audioRefs.benar} src="/audio/sound-benar.mp3" preload="auto" />
                <audio ref={audioRefs.salah} src="/audio/sound-salah.mp3" preload="auto" />
                <audio ref={audioRefs.berhasil} src="/audio/sound-berhasil.mp3" preload="auto" />
                <audio ref={audioRefs.gagal} src="/audio/sound-gagal.mp3" preload="auto" />

                <div ref={gameContainerRef} className="min-h-screen bg-gradient-to-br from-[#f9fafb] to-[#cbdde9] flex items-center justify-center p-6 font-sans">
                    <div className="w-full max-w-7xl">
                        {/* Header Progress */}
                        <div className="bg-white rounded-2xl p-5 shadow-xl border border-[#e5e7eb] mb-6">
                            <div className="flex justify-between items-center mb-4 flex-wrap gap-3">
                                <div className="flex items-center gap-3">
                                    <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white px-5 py-2 rounded-xl font-bold text-lg shadow-md">
                                        Tebak Bentuk
                                    </div>
                                    <div className="text-[#4f90c6] font-bold text-lg flex items-center gap-1">
                                        <span className="text-2xl">🧩</span>
                                        <span>{currentQuestion + 1}/{shuffledQuestions.length}</span>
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
                            <p className="text-right text-xs text-[#6b7280] mt-1">Pemain: {isGuest ? 'Guest' : playerName}</p>
                        </div>

                        {/* Main Content - Drag & Drop Area */}
                        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-[#e5e7eb]">
                            <div className="bg-gradient-to-r from-[#cbdde9] to-[#90b6d5] p-6 text-center">
                                <h3 className="text-2xl font-bold text-[#355485]">Seret Benda ke Bentuk yang Sesuai!</h3>
                                <p className="text-sm text-[#6b7280] mt-1">Drag gambar benda ke kotak bentuk di bawah ini</p>
                            </div>

                            <div className="p-8">
                                {/* Benda yang bisa di-drag */}
                                <div className="mb-12">
                                    <p className="text-center text-[#6b7280] mb-4 text-lg font-medium">✨ Benda yang akan ditebak ✨</p>
                                    <div
                                        className="w-48 h-48 mx-auto bg-gradient-to-br from-[#f9fafb] to-[#e5e7eb] rounded-3xl flex items-center justify-center shadow-xl border-4 border-[#90b6d5] cursor-grab active:cursor-grabbing hover:scale-105 transition-transform"
                                        draggable={!showFeedback && !dropStatus}
                                        onDragStart={(e) => handleDragStart(e, { id: currentSoal.correctShape, name: currentSoal.correctShape, emoji: currentSoal.shapeImage })}
                                        onDragOver={handleDragOver}
                                    >
                                        <span className="text-7xl">{currentSoal.image}</span>
                                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                            <span className="text-4xl opacity-20">✨</span>
                                        </div>
                                    </div>
                                    <p className="text-center text-[#355485] font-bold mt-3 text-lg">{currentSoal.name}</p>
                                    <p className="text-center text-[#6b7280] text-sm">{currentSoal.description}</p>
                                </div>

                                {/* Area Bentuk - Target Drop */}
                                <div>
                                    <p className="text-center text-[#6b7280] mb-4 text-lg font-medium">📦 Taruh ke bentuk yang tepat di sini 📦</p>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        {shapeOptions.map((shape) => {
                                            const isDroppedHere = dropStatus && dropStatus.droppedShapeId === shape.id;
                                            const isCorrect = dropStatus && dropStatus.isCorrect;
                                            const isWrong = dropStatus && !dropStatus.isCorrect;

                                            let dropzoneClass = "bg-gradient-to-br from-[#f9fafb] to-[#e5e7eb] border-4 border-dashed border-[#90b6d5]";

                                            if (isDroppedHere && isCorrect) {
                                                dropzoneClass = "bg-gradient-to-br from-green-100 to-green-200 border-4 border-solid border-green-500 shadow-lg";
                                            } else if (isDroppedHere && isWrong) {
                                                dropzoneClass = "bg-gradient-to-br from-red-100 to-red-200 border-4 border-solid border-red-500 shadow-lg";
                                            }

                                            return (
                                                <div
                                                    key={shape.id}
                                                    className={`${dropzoneClass} rounded-2xl p-4 text-center transition-all hover:scale-105 cursor-pointer`}
                                                    onDragOver={handleDragOver}
                                                    onDrop={(e) => handleDrop(e, shape.id, currentSoal.id)}
                                                >
                                                    <div className="w-24 h-24 mx-auto bg-white rounded-xl flex items-center justify-center shadow-md mb-3">
                                                        <span className="text-5xl">{shape.image}</span>
                                                    </div>
                                                    <p className="font-bold text-[#355485]">{shape.name}</p>
                                                    {/* <p className="text-xs text-[#6b7280]">{shape.icon}</p> */}

                                                    {/* Tanda centang / silang */}
                                                    {isDroppedHere && isCorrect && (
                                                        <div className="mt-2 text-green-600 text-2xl">✅</div>
                                                    )}
                                                    {isDroppedHere && isWrong && (
                                                        <div className="mt-2 text-red-600 text-2xl">❌</div>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Feedback Message */}
                                {showFeedback && (
                                    <div className={`mt-8 p-4 rounded-xl text-center ${feedbackType === 'success' ? 'bg-green-50 border border-green-300' : 'bg-red-50 border border-red-300'}`}>
                                        <p className={`font-bold text-lg ${feedbackType === 'success' ? 'text-green-700' : 'text-red-700'}`}>
                                            {feedbackMessage}
                                        </p>
                                        <p className="text-xs text-[#9ca3af] mt-2">
                                            {currentQuestion + 1 < shuffledQuestions.length ? 'Soal berikutnya akan dimulai...' : 'Game akan segera berakhir...'}
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Controls Footer */}
                            <div className="bg-[#f9fafb] p-5 border-t border-[#e5e7eb] flex gap-3">
                                <button onClick={toggleFullscreen} className="flex-1 bg-white border-2 border-[#4f90c6] text-[#4f90c6] py-3 rounded-xl hover:bg-[#f9fafb] transition-all font-semibold active:scale-95 flex items-center justify-center gap-2">
                                    <span className="text-xl">⛶</span> {isFullscreen ? 'Keluar Full Screen' : 'Full Screen'}
                                </button>
                                <button onClick={goToWelcome} className="px-6 bg-[#e5e7eb] text-[#6b7280] py-3 rounded-xl hover:bg-[#cbdde9] transition-all font-semibold active:scale-95 flex items-center gap-2">
                                    <span>🏠</span> Keluar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </>
        );
    }

    // Loading state
    return (
        <div ref={gameContainerRef} className="min-h-screen bg-gradient-to-br from-[#f9fafb] to-[#cbdde9] flex items-center justify-center">
            <div className="text-center">
                <div className="w-16 h-16 border-4 border-[#cbdde9] border-t-[#355485] rounded-full animate-spin mx-auto mb-4" />
                <p className="text-[#6b7280]">Memuat game...</p>
            </div>
        </div>
    );
};

export default TebakBentukDariBenda;