import React, { useState, useEffect, useRef, useCallback } from 'react';

const Game3 = () => {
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
  const [leftItems, setLeftItems] = useState([]);
  const [rightItems, setRightItems] = useState([]);
  const [leftCount, setLeftCount] = useState(0);
  const [rightCount, setRightCount] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [scaleTilt, setScaleTilt] = useState('balanced');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(null);
  const [itemsType, setItemsType] = useState('animals');
  const [currentRound, setCurrentRound] = useState(1);
  const [gameRounds, setGameRounds] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const timerRef = useRef(null);
  const gameContainerRef = useRef(null);
  const fullscreenContentRef = useRef(null);

  // Audio refs
  const audioRefs = {
    benar: useRef(null),
    salah: useRef(null),
    berhasil: useRef(null),
    gagal: useRef(null)
  };

  const animals = ['🐶', '🐱', '🐰', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐔', '🐧', '🐦', '🐤'];
  const fruits = ['🍎', '🍌', '🍇', '🍓', '🍊', '🍋', '🍉', '🍑', '🍒', '🥭', '🍍', '🥥', '🥝', '🍐', '🍈'];

  const playSound = (type) => {
    const audio = audioRefs[type]?.current;
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  };

  // Inisialisasi round baru - RESET timbangan ke seimbang
  const initializeRound = () => {
    const newItemsType = Math.random() > 0.5 ? 'animals' : 'fruits';
    setItemsType(newItemsType);
    
    const newLeftCount = Math.floor(Math.random() * 10) + 11;
    const newRightCount = Math.floor(Math.random() * 10) + 11;
    
    const itemsList = newItemsType === 'animals' ? animals : fruits;
    
    const newLeftItems = [];
    const newRightItems = [];
    
    for (let i = 0; i < newLeftCount; i++) {
      newLeftItems.push(itemsList[Math.floor(Math.random() * itemsList.length)]);
    }
    
    for (let i = 0; i < newRightCount; i++) {
      newRightItems.push(itemsList[Math.floor(Math.random() * itemsList.length)]);
    }
    
    setLeftItems(newLeftItems);
    setRightItems(newRightItems);
    setLeftCount(newLeftCount);
    setRightCount(newRightCount);
    setSelectedAnswer(null);
    setShowResult(false);
    setIsCorrect(null);
    setIsProcessing(false);
    setScaleTilt('balanced');
  };

  const handleAnswer = (answer) => {
    if (selectedAnswer !== null || isProcessing || showResult) {
      return;
    }

    setIsProcessing(true);
    setSelectedAnswer(answer);
    
    let correctAnswer = '';
    if (leftCount > rightCount) correctAnswer = '>';
    else if (leftCount < rightCount) correctAnswer = '<';
    else correctAnswer = '=';
    
    const correct = answer === correctAnswer;
    setIsCorrect(correct);

    if (correct) {
      setScore(prev => prev + 10);
      playSound('benar');
    } else {
      playSound('salah');
    }
    
    // LOGIKA: yang lebih banyak TURUN (seperti gravitasi)
    if (leftCount > rightCount) {
      // Kiri lebih banyak -> Kiri TURUN, Kanan NAIK
      setScaleTilt('left-down');
    } else if (rightCount > leftCount) {
      // Kanan lebih banyak -> Kanan TURUN, Kiri NAIK
      setScaleTilt('right-down');
    } else {
      // Sama -> Seimbang
      setScaleTilt('balanced');
    }
    
    setShowResult(true);

    const roundEntry = {
      round: currentRound,
      leftCount,
      rightCount,
      answer,
      correct,
      itemsType
    };
    setGameRounds(prev => [...prev, roundEntry]);

    setTimeout(() => {
      if (currentRound < 10) {
        setCurrentRound(prev => prev + 1);
        initializeRound();
      } else {
        finishGame();
      }
    }, 1500);
  };

  const finishGame = () => {
    playSound('berhasil');
    const correctCount = score / 10;

    const newHistoryItem = {
      id: Date.now(),
      date: new Date().toLocaleString('id-ID'),
      playerName: isGuest ? 'Guest' : playerName,
      gameType: 'Perbandingan Timbangan',
      score: score,
      correctAnswers: correctCount,
      totalQuestions: 10,
      time: elapsedTime,
    };

    const newHistory = [newHistoryItem, ...history.slice(0, 9)];
    localStorage.setItem('scaleGameHistory', JSON.stringify(newHistory));
    setHistory(newHistory);
    setGameState('result');
  };

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        const element = fullscreenContentRef.current || gameContainerRef.current;
        if (element && element.requestFullscreen) {
          await element.requestFullscreen();
          setIsFullscreen(true);
        }
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch (err) {
      console.error('Fullscreen error:', err);
    }
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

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

  useEffect(() => {
    const saved = localStorage.getItem('scaleGameHistory');
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startGame = () => {
    if (!isGuest && !playerName.trim()) {
      alert('Silakan masukkan nama atau pilih mode Guest');
      return;
    }
    setScore(0);
    setCurrentRound(1);
    setGameRounds([]);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setShowResult(false);
    setIsProcessing(false);
    setScaleTilt('balanced');
    initializeRound();
    setGameState('playing');
    setStartTime(Date.now());
    setElapsedTime(0);
  };

  const resetGame = () => {
    setScore(0);
    setCurrentRound(1);
    setGameRounds([]);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setShowResult(false);
    setIsProcessing(false);
    setScaleTilt('balanced');
    initializeRound();
    setGameState('playing');
    setStartTime(Date.now());
    setElapsedTime(0);
  };

  const goToWelcome = () => {
    setGameState('welcome');
    setPlayerName('');
    setIsGuest(false);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setShowResult(false);
    setScaleTilt('balanced');
  };

  const deleteHistoryItem = (id) => {
    const newHistory = history.filter(item => item.id !== id);
    setHistory(newHistory);
    localStorage.setItem('scaleGameHistory', JSON.stringify(newHistory));
  };

  const clearAllHistory = () => {
    if (window.confirm('Yakin ingin menghapus semua riwayat?')) {
      setHistory([]);
      localStorage.removeItem('scaleGameHistory');
    }
  };

  const printResult = () => {
    const correctCount = score / 10;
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
          .details { margin-top: 20px; font-size: 14px; color: #374151; line-height: 1.8; }
          .details span { font-weight: bold; color: #355485; }
          .footer { margin-top: 30px; font-size: 16px; font-weight: bold; color: #355485; }
          .date { margin-top: 20px; font-size: 12px; color: #9ca3af; }
          @media print { body { background: white; } }
        </style>
      </head>
      <body>
        <div class="certificate">
          <div class="icon">⚖️</div>
          <h1>SERTIFIKAT</h1>
          <div class="subtitle">Game Perbandingan Timbangan (11-20)</div>
          <div class="recipient">Diberikan kepada</div>
          <div class="name">${isGuest ? 'Guest' : playerName}</div>
          <div class="score-label">TOTAL SKOR</div>
          <div class="score">${score}/100</div>
          <div class="stars">${score >= 80 ? '⭐'.repeat(5) : score >= 60 ? '⭐'.repeat(4) : score >= 40 ? '⭐'.repeat(3) : score >= 20 ? '⭐'.repeat(2) : '⭐'}</div>
          <div class="details">
            Waktu pengerjaan: <span>${formatTime(elapsedTime)}</span><br/>
            Jawaban benar: <span>${correctCount}/10</span><br/>
            Akurasi: <span>${Math.round((correctCount / 10) * 100)}%</span>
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

  // WELCOME SCREEN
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
                <div className="absolute top-4 right-4 opacity-20 text-7xl">⚖️</div>
                <div className="inline-flex p-4 bg-white/20 rounded-full mb-4 backdrop-blur-sm">
                  <span className="text-5xl">⚖️</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-extrabold">GAME PERBANDINGAN TIMBANGAN</h1>
                <p className="text-lg opacity-90">Membandingkan Jumlah 11-20</p>
                <p className="text-sm mt-2 opacity-80">10 Level | Sistem Poin | Timbangan Bergerak</p>
              </div>

              <div className="p-5 md:p-8 grid md:grid-cols-[1.2fr_1fr] gap-6">
                <div className="space-y-6">
                  <div className="bg-[#cbdde9] p-4 rounded-xl">
                    <h3 className="font-bold text-[#2a436c] mb-2">📋 Aturan Game:</h3>
                    <ul className="space-y-2 text-sm text-[#6b7280]">
                      <li>🎯 Ada <strong>10 level</strong> yang harus kamu selesaikan</li>
                      <li>⚖️ Perhatikan jumlah hewan/buah di kedua sisi timbangan</li>
                      <li>⬇️ <strong>Sisi yang LEBIH BANYAK akan TURUN</strong> </li>
                      <li>🤔 Pilih tanda yang tepat: <strong>&gt;</strong>, <strong>&lt;</strong>, atau <strong>=</strong></li>
                      <li>⭐ Dapatkan <strong>10 poin</strong> untuk setiap jawaban benar</li>
                    </ul>
                  </div>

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
                    className="w-full bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white text-lg font-bold py-4 rounded-xl shadow-md transition-all hover:scale-[1.02] active:scale-95"
                  >
                    🚀 Mulai Bermain
                  </button>

                  <button
                    onClick={toggleFullscreen}
                    className="w-full border-2 border-[#4f90c6] text-[#4f90c6] py-3 rounded-xl hover:bg-[#f0f7ff] transition-all"
                  >
                    ⛶ {isFullscreen ? 'Keluar Full Screen' : 'Full Screen'}
                  </button>
                </div>

                <div className="bg-[#f9fafb] rounded-2xl border p-4 flex flex-col max-h-[400px]">
                  <div className="flex justify-between items-center mb-3">
                    <h2 className="text-lg font-bold text-[#355485]">🏆 Riwayat Pemenang</h2>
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
                        <div className="text-xs text-gray-500 flex justify-between">
                          <span>⏱ {formatTime(item.time)}</span>
                          <span>🎯 {item.correctAnswers}/10</span>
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

  // RESULT SCREEN
  if (gameState === 'result') {
    const correctCount = score / 10;
    const accuracy = Math.round((correctCount / 10) * 100);
    const starRating = score >= 80 ? 5 : score >= 60 ? 4 : score >= 40 ? 3 : score >= 20 ? 2 : 1;
    const ratingText = score >= 80 ? "Hebat! 🚀" : score >= 60 ? "Bagus! ⚡" : score >= 40 ? "Cukup! 📚" : "Terus Belajar! 💪";

    return (
      <>
        <audio ref={audioRefs.benar} src="/audio/sound-benar.mp3" preload="auto" />
        <audio ref={audioRefs.salah} src="/audio/sound-salah.mp3" preload="auto" />
        <audio ref={audioRefs.berhasil} src="/audio/sound-berhasil.mp3" preload="auto" />
        <audio ref={audioRefs.gagal} src="/audio/sound-gagal.mp3" preload="auto" />

        <div ref={fullscreenContentRef} className="min-h-screen bg-gradient-to-br from-[#f9fafb] to-[#cbdde9] flex items-center justify-center p-4 md:p-6 font-sans">
          <div className="w-full max-w-2xl">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#e5e7eb]">
              <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] py-10 px-6 text-white text-center">
                <div className="inline-flex p-4 bg-white/20 rounded-full mb-4 backdrop-blur-sm shadow-md">
                  <span className="text-5xl">🏆</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-wide">SELAMAT!</h2>
                <p className="mt-2 text-lg opacity-90">{isGuest ? 'Guest' : playerName}</p>
                <p className="text-sm opacity-80">Kamu telah menyelesaikan 10 level perbandingan timbangan!</p>
              </div>

              <div className="p-6 md:p-8">
                <div className="text-center mb-8">
                  <div className="inline-block bg-gradient-to-r from-[#cbdde9] to-[#90b6d5] px-6 py-4 rounded-2xl shadow-inner">
                    <p className="text-xl md:text-2xl font-bold text-[#2a436c]">{ratingText}</p>
                    <div className="text-3xl mt-2 tracking-wider">{'⭐'.repeat(starRating)}</div>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4 mb-8">
                  <div className="bg-gradient-to-br from-[#355485]/5 to-[#4f90c6]/5 rounded-2xl p-4 text-center border border-[#e5e7eb] shadow-sm">
                    <p className="text-3xl md:text-4xl font-bold text-[#355485]">{score}</p>
                    <p className="text-xs text-[#6b7280] mt-1 uppercase tracking-wide">Skor</p>
                  </div>
                  <div className="bg-gradient-to-br from-[#355485]/5 to-[#4f90c6]/5 rounded-2xl p-4 text-center border border-[#e5e7eb] shadow-sm">
                    <p className="text-2xl md:text-3xl font-bold text-[#4f90c6]">{formatTime(elapsedTime)}</p>
                    <p className="text-xs text-[#6b7280] mt-1 uppercase tracking-wide">Waktu</p>
                  </div>
                  <div className="bg-gradient-to-br from-[#355485]/5 to-[#4f90c6]/5 rounded-2xl p-4 text-center border border-[#e5e7eb] shadow-sm">
                    <p className="text-2xl md:text-3xl font-bold text-[#355485]">{correctCount}/10</p>
                    <p className="text-xs text-[#6b7280] mt-1 uppercase tracking-wide">Benar</p>
                  </div>
                  <div className="bg-gradient-to-br from-[#355485]/5 to-[#4f90c6]/5 rounded-2xl p-4 text-center border border-[#e5e7eb] shadow-sm">
                    <p className="text-2xl md:text-3xl font-bold text-[#4f90c6]">{accuracy}%</p>
                    <p className="text-xs text-[#6b7280] mt-1 uppercase tracking-wide">Akurasi</p>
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

  // PLAYING SCREEN
  return (
    <>
      <audio ref={audioRefs.benar} src="/audio/sound-benar.mp3" preload="auto" />
      <audio ref={audioRefs.salah} src="/audio/sound-salah.mp3" preload="auto" />
      <audio ref={audioRefs.berhasil} src="/audio/sound-berhasil.mp3" preload="auto" />
      <audio ref={audioRefs.gagal} src="/audio/sound-gagal.mp3" preload="auto" />

      <div ref={fullscreenContentRef} className="min-h-screen bg-[#f9fafb] overflow-auto">
        <div className="max-w-5xl mx-auto p-3 md:p-6 pb-8">
          {/* Header */}
          <div className="bg-white rounded-2xl shadow-md border border-[#e5e7eb] p-3 md:p-5 mb-4 md:mb-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-3">
              <div className="text-left">
                <div className="text-xs md:text-sm text-[#6b7280]">👤 Pemain</div>
                <div className="text-base md:text-xl font-bold text-[#355485]">{isGuest ? 'Guest' : playerName}</div>
              </div>
              <div className="text-center">
                <div className="text-sm md:text-xl font-bold text-[#355485]">⚖️ Game Perbandingan Timbangan</div>
                <div className="text-xs md:text-base text-[#6b7280]">Level {currentRound} dari 10</div>
              </div>
              <div className="text-right">
                <div className="text-xs md:text-sm text-[#6b7280]">🏆 Skor</div>
                <div className="text-xl md:text-3xl font-bold text-[#4f90c6]">{score}</div>
              </div>
            </div>
            <div className="mt-3 md:mt-4">
              <div className="h-2 md:h-3 bg-[#e5e7eb] rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-[#4f90c6] to-[#355485] transition-all duration-500"
                  style={{ width: `${((currentRound - 1) / 10) * 100}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-xs md:text-sm text-[#6b7280] mt-1">
                <span>Level {currentRound} dari 10</span>
                <span>⏱️ {formatTime(elapsedTime)}</span>
              </div>
            </div>
          </div>

          {/* Game Area */}
          <div className={`bg-white rounded-2xl md:rounded-3xl border-2 border-[#e5e7eb] p-4 md:p-6 mb-4 md:mb-6 shadow-lg transition-all duration-300 ${isCorrect === true ? 'border-green-400' : isCorrect === false ? 'border-red-400' : ''}`}>
            
            <div className="text-center mb-4 md:mb-6">
              <div className="inline-flex bg-gradient-to-r from-[#cbdde9] to-[#90b6d5] px-4 md:px-6 py-1 md:py-2 rounded-full">
                <span className="text-white font-bold text-sm md:text-base">
                  {itemsType === 'animals' ? '🐾 Hewan Lucu 🐾' : '🍎 Buah Segar 🍎'}
                </span>
              </div>
            </div>

            {/* TIMBANGAN */}
            <div className="relative h-80 md:h-96 mb-8 md:mb-12">
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 md:w-32 h-5 md:h-6 rounded-full bg-[#9ca3af]"></div>
              <div className="absolute bottom-5 md:bottom-6 left-1/2 transform -translate-x-1/2 w-2 md:w-3 h-32 md:h-40 bg-[#6b7280]"></div>
              
              <div 
                className={`absolute top-24 md:top-32 left-1/2 transform -translate-x-1/2 w-80 md:w-96 h-5 md:h-6 transition-all duration-700 ${
                  scaleTilt === 'left-down' ? '-rotate-3' : 
                  scaleTilt === 'right-down' ? 'rotate-3' : ''
                }`}
                style={{ backgroundColor: '#2a436c' }}
              >
                {/* LEFT PAN */}
                <div 
                  className={`absolute -left-48 md:-left-56 w-48 md:w-52 h-44 md:h-56 rounded-full border-4 flex flex-wrap justify-center items-center p-3 md:p-4 overflow-hidden transition-all duration-500 
                    ${
                    scaleTilt === 'left-down'  ? 'left-pan-down' : 
                    scaleTilt === 'right-down'   ? 'left-pan-up' :
                     'left-pan-balanced'
                }`}
                  style={{ borderColor: '#4f90c6', backgroundColor: '#cbdde9' }}
                >
                  {leftItems.slice(0, 16).map((item, index) => (
                    <span key={index} className="text-xl md:text-2xl m-0.5 md:m-1 inline-block animate-bounce-slow">{item}</span>
                  ))}
                  {leftItems.length > 16 && (
                    <span className="text-xs md:text-sm font-bold text-[#355485]">+{leftItems.length - 16} lagi</span>
                  )}
                  <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 px-3 md:px-4 py-0.5 md:py-1 rounded-full bg-[#4f90c6]">
                    {/* ANGKA DIPERBESAR DI SINI */}
                    <span className="font-bold text-white text-6xl md:text-6xl">{leftCount}</span>
                  </div>
                </div>
                
                {/* RIGHT PAN */}
                <div 
                  className={`absolute -right-48 md:-right-56 w-48 md:w-52 h-44 md:h-56 rounded-full border-4 flex flex-wrap justify-center items-center p-3 md:p-4 overflow-hidden transition-all duration-500 
                    ${
                   scaleTilt === 'right-down' ? 'right-pan-down' : 
                   scaleTilt === 'left-down' ? 'right-pan-up' :
                    'right-pan-balanced'
                 }`}
                  style={{ borderColor: '#4f90c6', backgroundColor: '#cbdde9' }}
                >
                  {rightItems.slice(0, 16).map((item, index) => (
                    <span key={index} className="text-xl md:text-2xl m-0.5 md:m-1 inline-block animate-bounce-slow">{item}</span>
                  ))}
                  {rightItems.length > 16 && (
                    <span className="text-xs md:text-sm font-bold text-[#355485]">+{rightItems.length - 16} lagi</span>
                  )}
                  <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 px-3 md:px-4 py-0.5 md:py-1 rounded-full bg-[#4f90c6]">
                    {/* ANGKA DIPERBESAR DI SINI */}
                    <span className="font-bold text-white text-6xl md:text-6xl">{rightCount}</span>
                  </div>
                </div>
              </div>
              
              <div className="absolute top-24 md:top-32 left-1/2 transform -translate-x-1/2 w-6 md:w-8 h-6 md:h-8 rounded-full bg-[#355485]"></div>
            </div>

            <div className="text-center mb-6 md:mb-8">
              <h2 className="text-2xl md:text-3xl font-bold mb-2 md:mb-4 text-[#2a436c]">Mana yang lebih banyak?</h2>
        
            </div>

            {/* Pilihan Jawaban */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3 md:gap-6 mb-6 md:mb-8">
              <button
                onClick={() => handleAnswer('>')}
                disabled={selectedAnswer !== null || showResult}
                className={`flex flex-col items-center p-4 md:p-6 rounded-2xl transition-all w-full sm:w-auto min-w-[140px] md:min-w-[180px] cursor-pointer ${
                  selectedAnswer === '>' ? 'ring-4 ring-offset-2 scale-105' : 'hover:scale-105'
                } ${(selectedAnswer !== null || showResult) ? 'opacity-70 cursor-not-allowed' : ''}`}
                style={{ backgroundColor: selectedAnswer === '>' ? '#4f90c6' : '#90b6d5', color: '#ffffff', borderWidth: 3, borderColor: '#4f90c6' }}
              >
                <span className="text-5xl md:text-6xl mb-2 md:mb-3">{'>'}</span>
                <span className="text-sm md:text-lg font-bold text-center">Kiri Lebih Banyak</span>
              </button>
              <button
                onClick={() => handleAnswer('<')}
                disabled={selectedAnswer !== null || showResult}
                className={`flex flex-col items-center p-4 md:p-6 rounded-2xl transition-all w-full sm:w-auto min-w-[140px] md:min-w-[180px] cursor-pointer ${
                  selectedAnswer === '<' ? 'ring-4 ring-offset-2 scale-105' : 'hover:scale-105'
                } ${(selectedAnswer !== null || showResult) ? 'opacity-70 cursor-not-allowed' : ''}`}
                style={{ backgroundColor: selectedAnswer === '<' ? '#4f90c6' : '#90b6d5', color: '#ffffff', borderWidth: 3, borderColor: '#4f90c6' }}
              >
                <span className="text-5xl md:text-6xl mb-2 md:mb-3">{'<'}</span>
                <span className="text-sm md:text-lg font-bold text-center">Kanan Lebih Banyak</span>
              </button>
              <button
                onClick={() => handleAnswer('=')}
                disabled={selectedAnswer !== null || showResult}
                className={`flex flex-col items-center p-4 md:p-6 rounded-2xl transition-all w-full sm:w-auto min-w-[140px] md:min-w-[180px] cursor-pointer ${
                  selectedAnswer === '=' ? 'ring-4 ring-offset-2 scale-105' : 'hover:scale-105'
                } ${(selectedAnswer !== null || showResult) ? 'opacity-70 cursor-not-allowed' : ''}`}
                style={{ backgroundColor: selectedAnswer === '=' ? '#4f90c6' : '#90b6d5', color: '#ffffff', borderWidth: 3, borderColor: '#4f90c6' }}
              >
                <span className="text-5xl md:text-6xl mb-2 md:mb-3">{'='}</span>
                <span className="text-sm md:text-lg font-bold text-center">Sama Dengan</span>
              </button>
            </div>

            {showResult && (
              <div className={`mt-6 md:mt-8 p-4 md:p-6 rounded-2xl text-center ${isCorrect ? 'animate-bounce-slow' : 'animate-shake'}`}
                style={{ backgroundColor: isCorrect ? '#cbdde9' : '#f9fafb', borderColor: isCorrect ? '#4f90c6' : '#9ca3af', borderWidth: 3 }}>
                <div className="flex flex-col items-center">
                  <span className="text-4xl md:text-5xl mb-3 md:mb-4">{isCorrect ? '🎉' : '😅'}</span>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2" style={{ color: isCorrect ? '#2a436c' : '#6b7280' }}>
                    {isCorrect ? 'Horee! Benar!' : 'Ups, coba lagi!'}
                  </h3>
                  <p className="text-base md:text-xl text-[#6b7280]">{leftCount} : {rightCount}</p>
                </div>
              </div>
            )}
          </div>

          {/* History Rounds */}
          {gameRounds.length > 0 && (
            <div className="bg-white rounded-2xl md:rounded-3xl border border-[#e5e7eb] p-3 md:p-5 shadow-lg">
              <h3 className="text-base md:text-xl font-bold text-[#355485] mb-2 md:mb-4 flex items-center gap-2">📝 History Jawaban ({gameRounds.length}/10)</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-10 gap-2">
                {gameRounds.map((round, index) => (
                  <div key={index} className="p-2 md:p-3 rounded-lg text-center" style={{ backgroundColor: round.correct ? '#cbdde9' : '#f9fafb', borderColor: round.correct ? '#4f90c6' : '#9ca3af', borderWidth: 1, color: '#6b7280' }}>
                    <div className="font-bold text-xs md:text-sm">Lv {round.round}</div>
                    <div className="text-xs">{round.leftCount} {round.answer} {round.rightCount}</div>
                    <div className="text-base md:text-lg">{round.correct ? '✅' : '❌'}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-2 md:gap-3 mt-4 md:mt-6">
            <button onClick={toggleFullscreen} className="flex-1 bg-white border-2 border-[#4f90c6] text-[#4f90c6] py-2 md:py-3 rounded-lg md:rounded-xl hover:bg-[#f9fafb] transition-all font-semibold active:scale-95 flex items-center justify-center gap-1 md:gap-2 text-sm md:text-base cursor-pointer">⛶ {isFullscreen ? 'Keluar' : 'Full Screen'}</button>
            <button onClick={goToWelcome} className="px-4 md:px-6 bg-[#e5e7eb] text-[#6b7280] py-2 md:py-3 rounded-lg md:rounded-xl hover:bg-[#cbdde9] transition-all font-semibold active:scale-95 flex items-center gap-1 md:gap-2 text-sm md:text-base cursor-pointer">🏠 Keluar</button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes bounceSlow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
      
        
       /* YANG BERAT = TURUN */
       .left-pan-down,
       .right-pan-down {
       top: 40px !important;
       transition: all 0.5s ease;
       }

       /* YANG RINGAN = NAIK */
       .left-pan-up,
       .right-pan-up {
       top: 0px !important;
       transition: all 0.5s ease;
       }

       /* SEIMBANG */
       .left-pan-balanced,
       .right-pan-balanced {
       top: 20px !important;
       transition: all 0.5s ease;
       }
        
        .rotate-3 {
          transform: translateX(-50%) rotate(3deg);
        }
        .-rotate-3 {
          transform: translateX(-50%) rotate(-3deg);
        }
        
        .animate-bounce { animation: bounce 0.5s ease-in-out infinite; }
        .animate-bounce-slow { animation: bounceSlow 0.8s ease-in-out infinite; }
        .animate-shake { animation: shake 0.5s ease-in-out; }
      `}</style>
    </>
  );
};

export default Game3;