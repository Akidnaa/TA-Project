import React, { useState, useEffect, useRef, useCallback } from 'react';

const Game1 = () => {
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
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showFeedback, setShowFeedback] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [gameMode, setGameMode] = useState(null);

  const timerRef = useRef(null);
  const gameContainerRef = useRef(null);

  // Audio refs
  const audioRefs = {
    benar: useRef(null),
    salah: useRef(null),
    berhasil: useRef(null),
    gagal: useRef(null)
  };

  // ==================== BANK SOAL 100 SOAL (50 Penjumlahan + 50 Pengurangan) ====================
  
  // 50 SOAL PENJUMLAHAN (angka 11-20)
  const additionData = [
    // Hasil 16
    { num1: 11, num2: 5, answer: 16 }, { num1: 10, num2: 6, answer: 16 },
    { num1: 9, num2: 7, answer: 16 }, { num1: 8, num2: 8, answer: 16 },
    { num1: 12, num2: 4, answer: 16 }, { num1: 13, num2: 3, answer: 16 },
    { num1: 14, num2: 2, answer: 16 }, { num1: 15, num2: 1, answer: 16 },
    // Hasil 17
    { num1: 12, num2: 5, answer: 17 }, { num1: 10, num2: 7, answer: 17 },
    { num1: 9, num2: 8, answer: 17 }, { num1: 11, num2: 6, answer: 17 },
    { num1: 13, num2: 4, answer: 17 }, { num1: 14, num2: 3, answer: 17 },
    { num1: 15, num2: 2, answer: 17 }, { num1: 16, num2: 1, answer: 17 },
    // Hasil 18
    { num1: 13, num2: 5, answer: 18 }, { num1: 10, num2: 8, answer: 18 },
    { num1: 9, num2: 9, answer: 18 }, { num1: 11, num2: 7, answer: 18 },
    { num1: 12, num2: 6, answer: 18 }, { num1: 14, num2: 4, answer: 18 },
    { num1: 15, num2: 3, answer: 18 }, { num1: 16, num2: 2, answer: 18 },
    { num1: 17, num2: 1, answer: 18 },
    // Hasil 19
    { num1: 14, num2: 5, answer: 19 }, { num1: 10, num2: 9, answer: 19 },
    { num1: 11, num2: 8, answer: 19 }, { num1: 12, num2: 7, answer: 19 },
    { num1: 13, num2: 6, answer: 19 }, { num1: 15, num2: 4, answer: 19 },
    { num1: 16, num2: 3, answer: 19 }, { num1: 17, num2: 2, answer: 19 },
    { num1: 18, num2: 1, answer: 19 },
    // Hasil 20
    { num1: 15, num2: 5, answer: 20 }, { num1: 10, num2: 10, answer: 20 },
    { num1: 11, num2: 9, answer: 20 }, { num1: 12, num2: 8, answer: 20 },
    { num1: 13, num2: 7, answer: 20 }, { num1: 14, num2: 6, answer: 20 },
    { num1: 16, num2: 4, answer: 20 }, { num1: 17, num2: 3, answer: 20 },
    { num1: 18, num2: 2, answer: 20 }, { num1: 19, num2: 1, answer: 20 },
    // Tambahan variasi
    { num1: 7, num2: 9, answer: 16 }, { num1: 6, num2: 10, answer: 16 },
    { num1: 8, num2: 9, answer: 17 }, { num1: 7, num2: 10, answer: 17 },
    { num1: 9, num2: 10, answer: 19 }, { num1: 8, num2: 11, answer: 19 },
    { num1: 9, num2: 11, answer: 20 }, { num1: 10, num2: 11, answer: 21 }
  ].filter(q => q.answer <= 20);

  // 50 SOAL PENGURANGAN (angka 11-20)
  const subtractionData = [
    // Hasil 5
    { num1: 16, num2: 11, answer: 5 }, { num1: 15, num2: 10, answer: 5 },
    { num1: 14, num2: 9, answer: 5 }, { num1: 13, num2: 8, answer: 5 },
    { num1: 12, num2: 7, answer: 5 }, { num1: 11, num2: 6, answer: 5 },
    // Hasil 6
    { num1: 17, num2: 11, answer: 6 }, { num1: 16, num2: 10, answer: 6 },
    { num1: 15, num2: 9, answer: 6 }, { num1: 14, num2: 8, answer: 6 },
    { num1: 13, num2: 7, answer: 6 }, { num1: 12, num2: 6, answer: 6 },
    { num1: 11, num2: 5, answer: 6 },
    // Hasil 7
    { num1: 18, num2: 11, answer: 7 }, { num1: 17, num2: 10, answer: 7 },
    { num1: 16, num2: 9, answer: 7 }, { num1: 15, num2: 8, answer: 7 },
    { num1: 14, num2: 7, answer: 7 }, { num1: 13, num2: 6, answer: 7 },
    { num1: 12, num2: 5, answer: 7 }, { num1: 11, num2: 4, answer: 7 },
    // Hasil 8
    { num1: 19, num2: 11, answer: 8 }, { num1: 18, num2: 10, answer: 8 },
    { num1: 17, num2: 9, answer: 8 }, { num1: 16, num2: 8, answer: 8 },
    { num1: 15, num2: 7, answer: 8 }, { num1: 14, num2: 6, answer: 8 },
    { num1: 13, num2: 5, answer: 8 }, { num1: 12, num2: 4, answer: 8 },
    { num1: 11, num2: 3, answer: 8 },
    // Hasil 9
    { num1: 20, num2: 11, answer: 9 }, { num1: 19, num2: 10, answer: 9 },
    { num1: 18, num2: 9, answer: 9 }, { num1: 17, num2: 8, answer: 9 },
    { num1: 16, num2: 7, answer: 9 }, { num1: 15, num2: 6, answer: 9 },
    { num1: 14, num2: 5, answer: 9 }, { num1: 13, num2: 4, answer: 9 },
    { num1: 12, num2: 3, answer: 9 }, { num1: 11, num2: 2, answer: 9 },
    // Hasil 10
    { num1: 20, num2: 10, answer: 10 }, { num1: 19, num2: 9, answer: 10 },
    { num1: 18, num2: 8, answer: 10 }, { num1: 17, num2: 7, answer: 10 },
    { num1: 16, num2: 6, answer: 10 }, { num1: 15, num2: 5, answer: 10 },
    { num1: 14, num2: 4, answer: 10 }, { num1: 13, num2: 3, answer: 10 },
    { num1: 12, num2: 2, answer: 10 }, { num1: 11, num2: 1, answer: 10 }
  ];

  // Emoji untuk visualisasi
  const emojiList = ['🍎', '🍌', '🍊', '🍇', '🍓', '🍉', '🥭', '🍍', '🍒', '🍐'];

  // Fungsi ambil soal acak dari bank soal
  const ambilSoalAcak = (mode, count = 10) => {
    const bankSoal = mode === 'penjumlahan' ? additionData : subtractionData;
    
    const shuffledBank = [...bankSoal];
    for (let i = shuffledBank.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledBank[i], shuffledBank[j]] = [shuffledBank[j], shuffledBank[i]];
    }
    
    const selectedSoal = shuffledBank.slice(0, count);
    
    return selectedSoal.map((soal, idx) => {
      const answer = soal.answer;
      const emoji = emojiList[idx % emojiList.length];
      const operation = mode === 'penjumlahan' ? '+' : '-';
      
      const pilihan = [
        { id: 'A', text: `${answer + 2}`, benar: false },
        { id: 'B', text: `${answer}`, benar: true },
        { id: 'C', text: `${answer + 1}`, benar: false },
        { id: 'D', text: `${answer - 1 > 0 ? answer - 1 : answer + 3}`, benar: false }
      ].sort(() => Math.random() - 0.5);
      
      return {
        id: Date.now() + Math.random() + soal.num1 + soal.num2,
        title: mode === 'penjumlahan' ? "Penjumlahan" : "Pengurangan",
        emoji: emoji,
        operation: operation,
        num1: soal.num1,
        num2: soal.num2,
        correctAnswer: soal.answer,
        pilihan: pilihan,
        jawaban: pilihan.find(p => p.benar === true).id
      };
    });
  };

  const playSound = (type) => {
    const audio = audioRefs[type].current;
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  };

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        const element = gameContainerRef.current;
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
    const saved = localStorage.getItem('mathGameHistory');
    if (saved) setHistory(JSON.parse(saved));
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

  const acakSoal = () => {
    if (gameMode === 'penjumlahan') {
      const soalBaru = ambilSoalAcak('penjumlahan', 10);
      setShuffledQuestions(soalBaru);
    } else {
      const soalBaru = ambilSoalAcak('pengurangan', 10);
      setShuffledQuestions(soalBaru);
    }
    setSelectedAnswers({});
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getSpeedRating = (totalTime, correctAnswers) => {
    const avgTimePerQuestion = totalTime / 10;
    if (avgTimePerQuestion <= 10 && correctAnswers >= 8) return { text: "Kamu Sangat Cepat! 🚀", stars: 5, class: "text-green-600" };
    if (avgTimePerQuestion <= 18 && correctAnswers >= 7) return { text: "Kamu Cepat! ⚡", stars: 4, class: "text-blue-600" };
    if (avgTimePerQuestion <= 25 && correctAnswers >= 6) return { text: "Kamu Cukup Cepat! 🏃", stars: 3, class: "text-yellow-600" };
    if (avgTimePerQuestion <= 30) return { text: "Kamu Normal! 🐢", stars: 2, class: "text-orange-600" };
    return { text: "Kamu Perlu Latihan Lagi! 💪", stars: 1, class: "text-red-600" };
  };

  const handleAnswer = (answerId) => {
    if (showFeedback) return;

    const currentSoal = shuffledQuestions[currentQuestion];
    const isCorrect = answerId === currentSoal.jawaban;

    setSelectedAnswers(prev => ({
      ...prev,
      [currentSoal.id]: answerId
    }));

    setShowFeedback(true);

    if (isCorrect) {
      playSound('benar');
      setScore(prev => prev + 20);
    } else {
      playSound('salah');
      setScore(prev => Math.max(0, prev - 10));
    }

    setTimeout(() => {
      if (currentQuestion + 1 < shuffledQuestions.length) {
        setCurrentQuestion(currentQuestion + 1);
        setShowFeedback(false);
        setShowHint(false);
      } else {
        finishGame();
      }
    }, 2000);
  };

  const finishGame = () => {
    const finalTime = elapsedTime;
    let correctAnswers = 0;
    shuffledQuestions.forEach(soal => {
      const selected = selectedAnswers[soal.id];
      if (selected === soal.jawaban) correctAnswers++;
    });

    const finalScore = score;
    playSound('berhasil');

    const speedRating = getSpeedRating(finalTime, correctAnswers);
    const newHistoryItem = {
      id: Date.now(),
      date: new Date().toLocaleString('id-ID'),
      playerName: isGuest ? 'Guest' : playerName,
      mode: gameMode,
      score: finalScore,
      correctAnswers: correctAnswers,
      totalQuestions: 10,
      time: finalTime,
      speedRating: speedRating.text,
      stars: speedRating.stars
    };

    const newHistory = [newHistoryItem, ...history.slice(0, 9)];
    localStorage.setItem('mathGameHistory', JSON.stringify(newHistory));
    setHistory(newHistory);
    setGameState('result');
  };

  const startGame = () => {
    if (!isGuest && !playerName.trim()) {
      alert('Silakan masukkan nama atau pilih mode Guest');
      return;
    }
    if (!gameMode) {
      alert('Pilih mode game dulu! Penjumlahan atau Pengurangan');
      return;
    }
    acakSoal();
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswers({});
    setShowFeedback(false);
    setShowHint(false);
    setElapsedTime(0);
    setStartTime(Date.now());
    setGameState('playing');
  };

  const resetGame = () => {
    acakSoal();
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswers({});
    setShowFeedback(false);
    setShowHint(false);
    setElapsedTime(0);
    setStartTime(Date.now());
    setGameState('playing');
  };

  const selectGameMode = (mode) => {
    setGameMode(mode);
  };

  const deleteHistoryItem = (id) => {
    const newHistory = history.filter(item => item.id !== id);
    setHistory(newHistory);
    localStorage.setItem('mathGameHistory', JSON.stringify(newHistory));
  };

  const clearAllHistory = () => {
    if (window.confirm('Yakin ingin menghapus semua riwayat?')) {
      setHistory([]);
      localStorage.removeItem('mathGameHistory');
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
          <div class="icon">${item.mode === 'penjumlahan' ? '➕' : '➖'}</div>
          <h1>SERTIFIKAT</h1>
          <div class="subtitle">Game Matematika Level 2</div>
          <div class="recipient">Diberikan kepada</div>
          <div class="name">${item.playerName}</div>
          <div class="score-label">TOTAL SKOR</div>
          <div class="score">${item.score}</div>
          <div class="stars">${'⭐'.repeat(item.stars)}</div>
          <div class="rating">${item.speedRating}</div>
          <div class="details">
            Mode: <span>${item.mode === 'penjumlahan' ? 'Penjumlahan' : 'Pengurangan'}</span><br/>
            Waktu pengerjaan: <span>${formatTime(item.time)}</span><br/>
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
    let correctAnswers = 0;
    shuffledQuestions.forEach(soal => {
      const selected = selectedAnswers[soal.id];
      if (selected === soal.jawaban) correctAnswers++;
    });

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
          <div class="icon">${gameMode === 'penjumlahan' ? '➕' : '➖'}</div>
          <h1>SERTIFIKAT</h1>
          <div class="subtitle">Game Matematika Level 2</div>
          <div class="recipient">Diberikan kepada</div>
          <div class="name">${isGuest ? 'Guest' : playerName}</div>
          <div class="score-label">TOTAL SKOR</div>
          <div class="score">${score}</div>
          <div class="stars">${'⭐'.repeat(speedRating.stars)}</div>
          <div class="rating">${speedRating.text}</div>
          <div class="details">
            Mode: <span>${gameMode === 'penjumlahan' ? 'Penjumlahan' : 'Pengurangan'}</span><br/>
            Waktu pengerjaan: <span>${formatTime(elapsedTime)}</span><br/>
            Jawaban benar: <span>${correctAnswers}/10</span><br/>
            Persentase: <span>${(correctAnswers / 10) * 100}%</span>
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
    setGameMode(null);
  };

  // Visualisasi benda
  const renderVisualization = (soal) => {
    const { num1, num2, emoji, operation } = soal;
    const totalItems = operation === '+' ? num1 + num2 : num1;
    const takenItems = operation === '-' ? num2 : 0;
    
    return (
      <div className="flex flex-wrap justify-center gap-2 mb-4 max-h-[200px] overflow-y-auto p-2">
        {Array.from({ length: Math.min(totalItems, 20) }).map((_, i) => {
          let bgColor = '#4f90c6';
          let label = '';
          
          if (operation === '+') {
            if (i < num1) {
              bgColor = '#FF6B6B';
              label = 'awal';
            } else {
              bgColor = '#4ECDC4';
              label = 'tambah';
            }
          } else {
            if (i < takenItems) {
              bgColor = '#FF6B6B';
              label = 'diambil';
            } else {
              bgColor = '#4ECDC4';
              label = 'tersisa';
            }
          }
          
          return (
            <div key={i} className="flex flex-col items-center">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center text-2xl md:text-3xl shadow-md" style={{ backgroundColor: bgColor }}>
                {emoji}
              </div>
              {label && (
                <div className="text-[10px] md:text-xs font-bold mt-1 px-1 py-0.5 rounded-full bg-white shadow-sm">
                  {label}
                </div>
              )}
            </div>
          );
        })}
        {totalItems > 20 && (
          <div className="text-xs text-gray-500 w-full text-center mt-2">
            + {totalItems - 20} item lainnya
          </div>
        )}
      </div>
    );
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
                <div className="absolute top-4 right-4 opacity-20 text-7xl">🧮</div>
                <div className="inline-flex p-4 bg-white/20 rounded-full mb-4 backdrop-blur-sm">
                  <span className="text-5xl">🧮</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-extrabold">GAME MATEMATIKA LEVEL 2</h1>
                <p className="text-lg opacity-90">Penjumlahan & Pengurangan 11-20</p>
            
              </div>

              <div className="p-5 md:p-8 grid md:grid-cols-[1.2fr_1fr] gap-6">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#355485] mb-2">Pilih Mode Game</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => selectGameMode('penjumlahan')}
                        className={`p-4 rounded-xl transition-all ${gameMode === 'penjumlahan' ? 'ring-4 ring-[#4ECDC4] bg-[#E5F7F5]' : 'bg-[#f9fafb] border-2 border-[#e5e7eb]'}`}
                      >
                        <div className="text-3xl mb-1">➕</div>
                        <div className="font-bold text-[#355485]">Penjumlahan</div>
                        <div className="text-xs text-[#6b7280]">11 - 20</div>
                      </button>
                      <button
                        onClick={() => selectGameMode('pengurangan')}
                        className={`p-4 rounded-xl transition-all ${gameMode === 'pengurangan' ? 'ring-4 ring-[#4ECDC4] bg-[#E5F7F5]' : 'bg-[#f9fafb] border-2 border-[#e5e7eb]'}`}
                      >
                        <div className="text-3xl mb-1">➖</div>
                        <div className="font-bold text-[#355485]">Pengurangan</div>
                        <div className="text-xs text-[#6b7280]">11 - 20</div>
                      </button>
                    </div>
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
                    disabled={!gameMode}
                    className={`w-full bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white text-lg font-bold py-4 rounded-xl shadow-md transition-all ${!gameMode ? 'opacity-50 cursor-not-allowed' : 'hover:scale-[1.02] active:scale-95'}`}
                  >
                    🚀 {gameMode ? `Mulai ${gameMode === 'penjumlahan' ? 'Penjumlahan' : 'Pengurangan'}` : 'Pilih Mode Dulu'}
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
                          <span>{item.mode === 'penjumlahan' ? '➕' : '➖'}</span>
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
    let correctAnswers = 0;
    shuffledQuestions.forEach(soal => {
      const selected = selectedAnswers[soal.id];
      if (selected === soal.jawaban) correctAnswers++;
    });

    const speedRating = getSpeedRating(elapsedTime, correctAnswers);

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
                  <span className="text-5xl">🧮</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-extrabold tracking-wide">SELAMAT!</h2>
                <p className="mt-2 text-lg opacity-90">{isGuest ? 'Guest' : playerName}</p>
                <p className="text-sm opacity-80">Kamu telah menyelesaikan 10 soal {gameMode === 'penjumlahan' ? 'penjumlahan' : 'pengurangan'}!</p>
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
                    🔄 Main Lagi (10 Soal Baru)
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
    const selectedAnswer = selectedAnswers[currentSoal.id];

    return (
      <>
        <audio ref={audioRefs.benar} src="/audio/sound-benar.mp3" preload="auto" />
        <audio ref={audioRefs.salah} src="/audio/sound-salah.mp3" preload="auto" />
        <audio ref={audioRefs.berhasil} src="/audio/sound-berhasil.mp3" preload="auto" />
        <audio ref={audioRefs.gagal} src="/audio/sound-gagal.mp3" preload="auto" />

        <div ref={gameContainerRef} className="min-h-screen bg-gradient-to-br from-[#f9fafb] to-[#cbdde9] p-4 font-sans overflow-auto">
          <div className="max-w-4xl mx-auto">
            {/* Header Progress */}
            <div className="bg-white rounded-2xl p-4 shadow-xl border border-[#e5e7eb] mb-4">
              <div className="flex justify-between items-center mb-3 flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white px-3 py-1 rounded-lg font-bold text-sm">
                    {gameMode === 'penjumlahan' ? 'Penjumlahan' : 'Pengurangan'}
                  </div>
                  <div className="text-[#4f90c6] font-bold flex items-center gap-1">
                    <span className="text-xl">{gameMode === 'penjumlahan' ? '➕' : '➖'}</span>
                    <span>{currentQuestion + 1}/{shuffledQuestions.length}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 bg-[#f9fafb] px-3 py-1 rounded-lg border border-[#e5e7eb]">
                    <span className="text-lg text-[#4f90c6]">⏱️</span>
                    <span className="font-mono text-lg font-bold text-[#355485]">{formatTime(elapsedTime)}</span>
                  </div>
                  <div className="flex items-center gap-1 bg-[#f9fafb] px-3 py-1 rounded-lg border border-[#e5e7eb]">
                    <span className="text-lg text-[#4f90c6]">⭐</span>
                    <span className="font-mono text-lg font-bold text-[#355485]">{score}</span>
                  </div>
                </div>
              </div>
              <div className="w-full bg-[#e5e7eb] rounded-full h-2 overflow-hidden">
                <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] h-full rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>
              <p className="text-right text-xs text-[#6b7280] mt-1">Pemain: {isGuest ? 'Guest' : playerName}</p>
            </div>

            {/* Main Content */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-[#e5e7eb]">
              {/* Header Visualisasi */}
              <div className="bg-gradient-to-r from-[#cbdde9] to-[#90b6d5] p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-md">
                    <span className="text-2xl">{gameMode === 'penjumlahan' ? '➕' : '➖'}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#355485]">Visualisasi Soal</h3>
                    <p className="text-xs text-[#6b7280]">Lihat gambar untuk membantu menghitung</p>
                  </div>
                </div>
              </div>

              {/* Visualisasi */}
              <div className="p-4">
                {renderVisualization(currentSoal)}

                {/* Kalkulator */}
                <div className="mt-4 p-3 rounded-lg bg-[#f0f7ff]">
                  <div className="text-center font-bold text-sm mb-2 text-[#355485]">🧮 Cara Menghitung:</div>
                  <div className="flex items-center justify-center gap-2 text-lg flex-wrap">
                    <div className="px-3 py-1 rounded-lg bg-[#FF6B6B] text-white font-bold">{currentSoal.num1}</div>
                    <div className="text-[#355485] text-xl font-bold">{currentSoal.operation}</div>
                    <div className="px-3 py-1 rounded-lg bg-[#4ECDC4] text-white font-bold">{currentSoal.num2}</div>
                    <div className="text-[#355485] text-xl font-bold">=</div>
                    <div className="px-3 py-1 rounded-lg bg-[#FFD166] text-[#355485] font-bold border border-[#FF9F43] min-w-[50px] text-center">
                      <span className="text-xl">❓</span>
                    </div>
                  </div>
                </div>

                {/* Hint Button */}
                <button
                  onClick={() => setShowHint(!showHint)}
                  className="w-full mt-4 py-2 bg-gradient-to-r from-[#cbdde9] to-[#90b6d5] hover:from-[#90b6d5] hover:to-[#4f90c6] text-[#355485] font-bold rounded-lg transition-all text-sm"
                >
                  💡 {showHint ? 'Sembunyikan Petunjuk' : 'Tampilkan Petunjuk'}
                </button>

                {showHint && !showFeedback && (
                  <div className="mt-2 p-2 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm text-[#6b7280]">💡 {currentSoal.operation === '+' ? 'Jumlahkan' : 'Kurangi'} {currentSoal.num1} {currentSoal.operation} {currentSoal.num2} = ?</p>
                  </div>
                )}
              </div>

              {/* Soal */}
              <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] p-4">
                <h3 className="text-white font-bold flex items-center gap-2">
                  <span>❓</span> Pertanyaan
                </h3>
              </div>

              <div className="p-4">
                <div className="p-4 bg-[#f9fafb] rounded-lg border border-[#e5e7eb] mb-4 text-center">
                  <div className="text-3xl md:text-4xl font-bold text-[#2a436c]">
                    {currentSoal.num1} {currentSoal.operation} {currentSoal.num2} = ?
                  </div>
                </div>

                <div className="space-y-2">
                  {currentSoal.pilihan.map((option) => {
                    const isSelected = selectedAnswer === option.id;
                    const isCorrectAnswer = option.id === currentSoal.jawaban;
                    return (
                      <button
                        key={option.id}
                        onClick={() => handleAnswer(option.id)}
                        disabled={showFeedback}
                        className={`
                          w-full p-3 rounded-lg text-left transition-all duration-300
                          ${isSelected && showFeedback
                            ? isCorrectAnswer
                              ? 'bg-green-100 border-2 border-green-400'
                              : 'bg-red-100 border-2 border-red-400'
                            : showFeedback && isCorrectAnswer && !isSelected
                              ? 'bg-green-100 border-2 border-green-400'
                              : isSelected
                                ? 'bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white'
                                : 'bg-[#f9fafb] border-2 border-[#e5e7eb] hover:border-[#4f90c6] hover:shadow-md'
                          }
                        `}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-sm
                            ${isSelected && !showFeedback ? 'bg-white text-[#355485]' :
                              isSelected && showFeedback ? (isCorrectAnswer ? 'bg-green-500 text-white' : 'bg-red-500 text-white') :
                                showFeedback && isCorrectAnswer && !isSelected ? 'bg-green-500 text-white' :
                                  'bg-[#cbdde9] text-[#355485]'}`}>
                            {option.id}
                          </div>
                          <div className="flex-1 font-medium text-base">{option.text}</div>
                          {isSelected && showFeedback && (
                            <span className="text-xl">{isCorrectAnswer ? '✅' : '❌'}</span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {showFeedback && (
                  <div className={`mt-4 p-3 rounded-lg text-center ${selectedAnswer === currentSoal.jawaban ? 'bg-green-50 border border-green-300' : 'bg-red-50 border border-red-300'}`}>
                    <p className={`font-bold text-sm ${selectedAnswer === currentSoal.jawaban ? 'text-green-700' : 'text-red-700'}`}>
                      {selectedAnswer === currentSoal.jawaban ? '✅ BENAR! +20 Poin' : '❌ SALAH! -10 Poin'}
                    </p>
                    {selectedAnswer !== currentSoal.jawaban && (
                      <p className="text-xs text-[#6b7280] mt-1">
                        Jawaban benar: {currentSoal.pilihan.find(p => p.id === currentSoal.jawaban)?.text}
                      </p>
                    )}
                    <p className="text-xs text-[#9ca3af] mt-1">Soal berikutnya akan dimulai...</p>
                  </div>
                )}
              </div>
            </div>

            {/* Tombol Bawah */}
            <div className="flex gap-2 mt-4">
              <button onClick={toggleFullscreen} className="flex-1 bg-white border-2 border-[#4f90c6] text-[#4f90c6] py-2 rounded-lg hover:bg-[#f9fafb] transition-all font-semibold active:scale-95 flex items-center justify-center gap-1 text-sm">
                <span>⛶</span> {isFullscreen ? 'Keluar Full Screen' : 'Full Screen'}
              </button>
              <button onClick={goToWelcome} className="px-4 bg-[#e5e7eb] text-[#6b7280] py-2 rounded-lg hover:bg-[#cbdde9] transition-all font-semibold active:scale-95 flex items-center gap-1 text-sm">
                <span>🏠</span> Keluar
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <div ref={gameContainerRef} className="min-h-screen bg-gradient-to-br from-[#f9fafb] to-[#cbdde9] flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-[#cbdde9] border-t-[#355485] rounded-full animate-spin mx-auto mb-4" />
        <p className="text-[#6b7280]">Memuat game...</p>
      </div>
    </div>
  );
};

export default Game1;