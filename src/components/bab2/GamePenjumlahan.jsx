import React, { useState, useEffect, useRef, useCallback } from 'react';

const emojis = ['🍎', '🍊', '🍇', '🍓', '🍌'];

const QUESTION_POOL = (() => {
  const pool = [];
  for (let a = 1; a <= 9; a++)
    for (let b = 1; b <= 9; b++)
      if (a + b <= 10) pool.push({ a, b });
  return pool;
})();

const generateQuestions = () => {
  const shuffled = [...QUESTION_POOL].sort(() => Math.random() - 0.5).slice(0, 10);
  return shuffled.map(({ a, b }) => {
    const type = Math.random() > 0.5 ? 'a' : 'b';
    return { a, b, result: a + b, missing: type, answer: type === 'a' ? a : b, emoji: emojis[Math.floor(Math.random() * emojis.length)] };
  });
};

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const getScoreRating = (score) => {
  if (score === 100) return { text: "Luar Biasa! Sempurna! 🚀", stars: 5, class: "text-green-600" };
  if (score >= 80) return { text: "Hebat! Sangat Bagus! ⚡", stars: 4, class: "text-blue-600" };
  if (score >= 60) return { text: "Bagus! Terus Berlatih! 🏃", stars: 3, class: "text-yellow-600" };
  if (score >= 40) return { text: "Cukup! Ayo Semangat! 🐢", stars: 2, class: "text-orange-600" };
  return { text: "Ayo Berlatih Lagi! 💪", stars: 1, class: "text-red-600" };
};

export default function GamePenjumlahan() {
  const [gameState, setGameState] = useState('welcome');
  const [playerName, setPlayerName] = useState('');
  const [isGuest, setIsGuest] = useState(false);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [history, setHistory] = useState([]);

  // Playing states
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [input, setInput] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackType, setFeedbackType] = useState(null);

  const timerRef = useRef(null);
  const gameContainerRef = useRef(null);
  const audioRefs = { benar: useRef(null), salah: useRef(null), berhasil: useRef(null), gagal: useRef(null), klik: useRef(null) };

  useEffect(() => {
    const saved = localStorage.getItem('game_penjumlahan_v2_history');
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  useEffect(() => {
    if (gameState === 'playing') {
      timerRef.current = setInterval(() => setTime(t => t + 1), 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [gameState]);

  useEffect(() => {
    const handleFullscreenChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const playSound = (type) => {
    const audio = audioRefs[type]?.current;
    if (audio) { audio.currentTime = 0; audio.play().catch(() => {}); }
  };

  const toggleFullscreen = useCallback(async () => {
    if (!document.fullscreenElement) {
      try { await gameContainerRef.current.requestFullscreen(); setIsFullscreen(true); } catch (e) {}
    } else {
      try { await document.exitFullscreen(); setIsFullscreen(false); } catch (e) {}
    }
  }, []);

  const handleStartGame = () => {
    if (!isGuest && !playerName.trim()) { alert('Silakan masukkan nama atau pilih mode Tamu'); return; }
    setQuestions(generateQuestions());
    setCurrentQuestion(0); setScore(0); setTime(0);
    setInput(''); setShowFeedback(false); setFeedbackType(null);
    setGameState('playing');
  };

  const submit = () => {
    if (showFeedback || input === '') return;
    playSound('klik');
    const q = questions[currentQuestion];
    const benar = Number(input) === q.answer;
    if (benar) { setScore(s => s + 10); playSound('benar'); }
    else playSound('salah');
    setFeedbackType(benar ? 'benar' : 'salah');
    setShowFeedback(true);
    setTimeout(() => {
      setShowFeedback(false); setFeedbackType(null); setInput('');
      if (currentQuestion === 9) {
        const finalScore = score + (benar ? 10 : 0);
        const correctAnswers = Math.floor(score / 10) + (benar ? 1 : 0);
        const rating = getScoreRating(finalScore);
        const newItem = {
          id: Date.now(),
          date: new Date().toLocaleString('id-ID'),
          playerName: isGuest ? 'Tamu' : playerName,
          score: finalScore, correctAnswers, time,
          rating: rating.text, stars: rating.stars, ratingClass: rating.class,
        };
        const newHistory = [newItem, ...history.slice(0, 9)];
        localStorage.setItem('game_penjumlahan_v2_history', JSON.stringify(newHistory));
        setHistory(newHistory);
        setScore(finalScore);
        if (finalScore >= 70) playSound('berhasil'); else playSound('gagal');
        setTimeout(() => setGameState('result'), 1500);
      } else {
        setCurrentQuestion(i => i + 1);
      }
    }, 2000);
  };

  const handleKeyDown = (e) => { if (e.key === 'Enter') submit(); };

  const resetGame = () => {
    setQuestions(generateQuestions());
    setCurrentQuestion(0); setScore(0); setTime(0);
    setInput(''); setShowFeedback(false); setFeedbackType(null);
  };

  const goToWelcome = () => { setGameState('welcome'); setPlayerName(''); setIsGuest(false); resetGame(); };

  const deleteHistoryItem = (id) => {
    const newH = history.filter(item => item.id !== id);
    setHistory(newH);
    localStorage.setItem('game_penjumlahan_v2_history', JSON.stringify(newH));
  };

  const clearAllHistory = () => {
    if (window.confirm('Yakin ingin menghapus semua riwayat?')) {
      setHistory([]);
      localStorage.removeItem('game_penjumlahan_v2_history');
    }
  };

  const printHistoryItem = (item) => {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html><head><title>Sertifikat - ${item.playerName}</title>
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
      </style></head>
      <body><div class="certificate">
        <div class="icon">🏆</div>
        <h1>SERTIFIKAT</h1>
        <div class="subtitle">Game Susun Angka - Penjumlahan</div>
        <div class="recipient">Diberikan kepada</div>
        <div class="name">${item.playerName}</div>
        <div class="score-label">TOTAL SKOR</div>
        <div class="score">${item.score}</div>
        <div class="stars">${'⭐'.repeat(item.stars)}</div>
        <div class="rating">${item.rating}</div>
        <div class="details">
          Jawaban Benar: <span>${item.correctAnswers}/10</span><br/>
          Waktu: <span>${formatTime(item.time)}</span>
        </div>
        <div class="footer">Selamat! Terus tingkatkan kemampuanmu! 🎉</div>
        <div class="date">Dicetak pada: ${new Date().toLocaleString('id-ID')}</div>
      </div></body></html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  const printResult = () => {
    if (history.length === 0) return;
    printHistoryItem(history[0]);
  };

  // ===================== WELCOME SCREEN =====================
  if (gameState === 'welcome') {
    return (
      <div ref={gameContainerRef} className="min-h-screen bg-gradient-to-br from-[#f8fafc] to-[#dbeafe] flex items-center justify-center p-4 md:p-6 font-sans">
        <audio ref={audioRefs.benar} src="/audio/sound-benar.mp3" preload="auto" />
        <audio ref={audioRefs.salah} src="/audio/sound-salah.mp3" preload="auto" />
        <audio ref={audioRefs.berhasil} src="/audio/sound-berhasil.mp3" preload="auto" />
        <audio ref={audioRefs.gagal} src="/audio/sound-gagal.mp3" preload="auto" />
        <audio ref={audioRefs.klik} src="/audio/klik.mp3" preload="auto" />
        <div className="w-full max-w-6xl">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#e5e7eb]">
            <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] p-8 text-white text-center relative">
              <div className="absolute top-4 right-4 opacity-20 text-7xl">🔢</div>
              <div className="inline-flex p-4 bg-white/20 rounded-full mb-4 backdrop-blur-sm">
                <span className="text-5xl">🔢</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold">SUSUN ANGKA</h1>
              <p className="text-lg opacity-90">Temukan Angka yang Hilang</p>
              <p className="text-sm mt-2 opacity-80">Isi angka yang tepat untuk melengkapi penjumlahan!</p>
            </div>

            <div className="p-5 md:p-8 grid md:grid-cols-[1.2fr_1fr] gap-6">
              {/* LEFT */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-[#355485] mb-2">Nama Pemain</label>
                  <input
                    type="text"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleStartGame()}
                    placeholder="Masukkan nama kamu..."
                    disabled={isGuest}
                    className="w-full px-5 py-4 rounded-xl border-2 border-[#e5e7eb] focus:border-[#4f90c6] focus:outline-none text-lg"
                  />
                </div>

                <div className="flex items-center gap-3 p-4 bg-[#f9fafb] rounded-xl border">
                  <input type="checkbox" id="guest" checked={isGuest}
                    onChange={(e) => { setIsGuest(e.target.checked); if (e.target.checked) setPlayerName(''); }}
                    className="w-5 h-5" />
                  <label htmlFor="guest" className="text-sm text-[#6b7280]">Main sebagai Tamu</label>
                </div>

                <button onClick={handleStartGame}
                  className="w-full bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white text-lg font-bold py-4 rounded-xl shadow-md hover:scale-[1.02] active:scale-95 transition-all">
                  🚀 Mulai Bermain
                </button>

                <button onClick={toggleFullscreen}
                  className="w-full border-2 border-[#4f90c6] text-[#4f90c6] py-3 rounded-xl hover:bg-[#f0f7ff]">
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
                  {history.length === 0 && <p className="text-sm text-gray-400 text-center mt-10">Belum ada riwayat</p>}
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
                        <span>✅ {item.correctAnswers}/10</span>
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

  // ===================== RESULT SCREEN =====================
  if (gameState === 'result') {
    const scoreRating = getScoreRating(score);
    return (
      <div ref={gameContainerRef} className="min-h-screen bg-gradient-to-br from-[#f9fafb] to-[#cbdde9] flex items-center justify-center p-4 md:p-6 font-sans">
        <audio ref={audioRefs.benar} src="/audio/sound-benar.mp3" preload="auto" />
        <audio ref={audioRefs.salah} src="/audio/sound-salah.mp3" preload="auto" />
        <audio ref={audioRefs.berhasil} src="/audio/sound-berhasil.mp3" preload="auto" />
        <audio ref={audioRefs.gagal} src="/audio/sound-gagal.mp3" preload="auto" />
        <audio ref={audioRefs.klik} src="/audio/klik.mp3" preload="auto" />
        <div className="w-full max-w-2xl">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#e5e7eb]">
            <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] py-10 px-6 text-white text-center">
              <div className="inline-flex p-4 bg-white/20 rounded-full mb-4 backdrop-blur-sm shadow-md">
                <span className="text-5xl">🏆</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-wide">SELAMAT!</h2>
              <p className="mt-2 text-lg opacity-90">{isGuest ? 'Tamu' : playerName}</p>
              <p className="text-sm opacity-80">Kamu menyelesaikan 10 soal penjumlahan!</p>
            </div>
            <div className="p-6 md:p-8">
              <div className="text-center mb-8">
                <div className="inline-block bg-gradient-to-r from-[#cbdde9] to-[#90b6d5] px-6 py-4 rounded-2xl shadow-inner">
                  <p className={`text-xl md:text-2xl font-bold ${scoreRating.class}`}>{scoreRating.text}</p>
                  <div className="text-3xl mt-2 tracking-wider">{'⭐'.repeat(scoreRating.stars)}</div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-gradient-to-br from-[#355485]/5 to-[#4f90c6]/5 rounded-2xl p-4 text-center border border-[#e5e7eb] shadow-sm">
                  <p className="text-3xl md:text-4xl font-bold text-[#355485]">{score}</p>
                  <p className="text-xs text-[#6b7280] mt-1 uppercase tracking-wide">Total Skor</p>
                </div>
                <div className="bg-gradient-to-br from-[#355485]/5 to-[#4f90c6]/5 rounded-2xl p-4 text-center border border-[#e5e7eb] shadow-sm">
                  <p className="text-2xl md:text-3xl font-bold text-[#4f90c6]">{formatTime(time)}</p>
                  <p className="text-xs text-[#6b7280] mt-1 uppercase tracking-wide">Waktu</p>
                </div>
                <div className="bg-gradient-to-br from-[#355485]/5 to-[#4f90c6]/5 rounded-2xl p-4 text-center border border-[#e5e7eb] shadow-sm">
                  <p className="text-2xl md:text-3xl font-bold text-[#4f90c6]">{Math.floor(score / 10)}/10</p>
                  <p className="text-xs text-[#6b7280] mt-1 uppercase tracking-wide">Benar</p>
                </div>
              </div>
              <div className="space-y-3">
                <button onClick={() => { resetGame(); setGameState('playing'); }}
                  className="w-full bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white text-lg md:text-xl font-bold py-4 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2">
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

  // ===================== PLAYING SCREEN =====================
  if (gameState === 'playing' && questions.length > 0) {
    const q = questions[currentQuestion];
    const progress = ((currentQuestion) / 10) * 100;

    return (
      <div ref={gameContainerRef} className="min-h-screen bg-gradient-to-br from-[#f9fafb] to-[#cbdde9] flex items-center justify-center p-6 font-sans">
        <audio ref={audioRefs.benar} src="/audio/sound-benar.mp3" preload="auto" />
        <audio ref={audioRefs.salah} src="/audio/sound-salah.mp3" preload="auto" />
        <audio ref={audioRefs.berhasil} src="/audio/sound-berhasil.mp3" preload="auto" />
        <audio ref={audioRefs.gagal} src="/audio/sound-gagal.mp3" preload="auto" />
        <audio ref={audioRefs.klik} src="/audio/klik.mp3" preload="auto" />
        <div className="w-full max-w-5xl">
          {/* Header */}
          <div className="bg-white rounded-2xl p-5 shadow-xl border border-[#e5e7eb] mb-6">
            <div className="flex justify-between items-center mb-4 flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white px-5 py-2 rounded-xl font-bold text-lg shadow-md">Susun Angka</div>
                <div className="text-[#4f90c6] font-bold text-lg flex items-center gap-1">
                  <span className="text-2xl">🔢</span>
                  <span>{currentQuestion + 1}/10 Soal</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-[#f9fafb] px-4 py-2 rounded-xl border border-[#e5e7eb]">
                  <span className="text-xl text-[#4f90c6]">⏱️</span>
                  <span className="font-mono text-xl font-bold text-[#355485]">{formatTime(time)}</span>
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
              {/* LEFT - Question Visual */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#4f90c6] to-[#355485] flex items-center justify-center">
                    <span className="text-2xl text-white">❓</span>
                  </div>
                  <div>
                    <div className="text-sm text-[#4f90c6] font-bold">SOAL #{currentQuestion + 1}</div>
                    <h3 className="text-2xl font-bold text-[#355485]">Berapa angka yang hilang?</h3>
                  </div>
                </div>
                <div className="text-center mb-8">
                  <div className="flex justify-center gap-6 text-5xl mb-6">
                    <div className="animate-bounce">{q.emoji.repeat(q.a)}</div>
                    <span className="text-3xl self-center text-[#355485] font-bold">+</span>
                    <div className="animate-bounce" style={{ animationDelay: '0.2s' }}>{q.emoji.repeat(q.b)}</div>
                  </div>
                </div>
                <div className="text-center py-6 bg-gradient-to-r from-[#f0f7ff] to-white rounded-2xl border-2 border-[#cbdde9]">
                  <div className="text-5xl font-bold text-[#355485]">
                    {q.missing === 'a'
                      ? <span><span className="text-[#4f90c6]">?</span> + {q.b} = {q.result}</span>
                      : <span>{q.a} + <span className="text-[#4f90c6]">?</span> = {q.result}</span>}
                  </div>
                  <p className="text-sm text-[#9ca3af] mt-3">Temukan nilai yang menggantikan tanda tanya</p>
                </div>
              </div>

              {/* RIGHT - Answer */}
              <div>
                <h3 className="text-xl font-bold text-[#355485] mb-6 flex items-center gap-3">
                  <span className="text-2xl">✏️</span> Masukkan Jawabanmu!
                </h3>
                <div className="flex flex-col items-center gap-6">
                  <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleKeyDown}
                    disabled={showFeedback}
                    className="border-4 border-[#cbdde9] focus:border-[#4f90c6] focus:outline-none text-4xl p-5 w-48 text-center rounded-2xl text-[#355485] font-bold transition-all"
                    placeholder="?" type="number" min="0" max="10" />
                  <button onClick={submit} disabled={showFeedback || input === ''}
                    className="w-full bg-gradient-to-r from-[#4f90c6] to-[#355485] disabled:opacity-50 text-white font-bold py-5 px-8 rounded-xl transition-all hover:scale-[1.02] shadow-lg text-xl">
                    ✅ Jawab Sekarang
                  </button>
                </div>
                {showFeedback && (
                  <div className={`mt-6 p-6 rounded-xl text-center shadow-lg ${feedbackType === 'benar' ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-4 border-green-300' : 'bg-gradient-to-r from-red-50 to-pink-50 border-4 border-red-300'}`}>
                    <span className="text-4xl">{feedbackType === 'benar' ? '🎉' : '💪'}</span>
                    <div className={`text-2xl font-bold mt-2 ${feedbackType === 'benar' ? 'text-green-700' : 'text-red-700'}`}>
                      {feedbackType === 'benar' ? 'HOREEE! BENAR!' : 'AYO COBA LAGI!'}
                    </div>
                    <p className="text-[#6b7280] mt-2">{feedbackType === 'benar' ? 'Kamu mendapat 10 poin!' : `Jawaban yang benar: ${q.answer}`}</p>
                  </div>
                )}
                {!showFeedback && (
                  <div className="mt-6 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-xl">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">💡</span>
                      <div>
                        <div className="font-bold text-[#355485] mb-1">Petunjuk:</div>
                        <p className="text-[#6b7280]">
                          {q.missing === 'a' ? `? + ${q.b} = ${q.result}, jadi ? = ${q.result} - ${q.b}` : `${q.a} + ? = ${q.result}, jadi ? = ${q.result} - ${q.a}`}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#e5e7eb]">
              <p className="text-xs text-[#6b7280] text-center">✨ Isi angka yang hilang dari persamaan penjumlahan! ✨</p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex gap-3 mt-6">
            <button onClick={toggleFullscreen} className="flex-1 bg-white border-2 border-[#4f90c6] text-[#4f90c6] py-3 rounded-xl hover:bg-[#f9fafb] transition-all font-semibold active:scale-95 flex items-center justify-center gap-2">
              <span className="text-xl">⛶</span> {isFullscreen ? 'Keluar Full Screen' : 'Full Screen'}
            </button>
            <button onClick={() => { resetGame(); }} className="flex-1 bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white py-3 rounded-xl font-semibold active:scale-95 flex items-center justify-center gap-2">
              🔄 Reset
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
        <h3 className="text-xl font-bold text-[#355485] mb-2">Menyiapkan Permainan...</h3>
      </div>
    </div>
  );
}