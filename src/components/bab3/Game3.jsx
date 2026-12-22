import React, { useState, useEffect, useRef } from 'react';

export default function Game3() {
  // Game States
  const [gameState, setGameState] = useState('welcome');
  const [playerName, setPlayerName] = useState('');
  const [isGuest, setIsGuest] = useState(false);
  const [score, setScore] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showFullscreen, setShowFullscreen] = useState(false);
  const [gameHistory, setGameHistory] = useState(() => {
    const saved = localStorage.getItem('mathGameHistory');
    return saved ? JSON.parse(saved) : [];
  });
  
  // State untuk drag & drop
  const [gameQuestions, setGameQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState({});
  const [answerOptions, setAnswerOptions] = useState([]);
  const [droppedElements, setDroppedElements] = useState([]);
  const [showFeedback, setShowFeedback] = useState(null);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [showTutorial, setShowTutorial] = useState(true);
  const [startTime, setStartTime] = useState(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const gameContainerRef = useRef(null);
  const dropAreaRef = useRef(null);
  const timerRef = useRef(null);
  
  // ==================== SOUND SYSTEM DENGAN FILE AUDIO LOKAL ====================
  const audioRefs = {
    benar: useRef(null),
    salah: useRef(null),
    berhasil: useRef(null),
    gagal: useRef(null)
  };
  
  const playSound = (type) => {
    const audio = audioRefs[type].current;
    if (audio) {
      audio.currentTime = 0;
      audio.volume = 1.0;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  };
  
  // Timer effect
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
  
  // Fullscreen effect
  useEffect(() => {
    const handleFullscreenChange = () => {
      setShowFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);
  
  const colors = {
    primary: '#355485',
    primaryDark: '#2a436c',
    accent: '#4f90c6',
    softBlue: '#90b6d5',
    lightBlue: '#cbdde9',
    background: '#f9fafb',
    textGray: '#6b7280',
    borderGray: '#e5e7eb',
    mutedGray: '#9ca3af',
    white: '#ffffff'
  };
  
  const animalValues = {
    '🐵': { name: 'Monyet', value: 1 },
    '🐘': { name: 'Gajah', value: 2 },
    '🐢': { name: 'Kura-kura', value: 3 },
    '🐶': { name: 'Anjing', value: 4 },
    '🐱': { name: 'Kucing', value: 5 },
    '🐰': { name: 'Kelinci', value: 6 },
    '🐳': { name: 'Paus', value: 7 },
    '🦁': { name: 'Singa', value: 8 },
    '🐼': { name: 'Panda', value: 9 },
    '🐦': { name: 'Burung', value: 10 }
  };
  
  // ==================== 50 SOAL LENGKAP (SEMUA HASIL POSITIF 1-10) ====================
  const allQuestions = [
    // Soal 1-10 (Hasil 5,4,2,3,5,4,3,7,4,3)
    { problem: '🐳 - 🐘 = ?', answer: [7, 2, 5], description: 'Paus dikurangi Gajah' },
    { problem: '🦁 - 🐶 = ?', answer: [8, 4, 4], description: 'Singa dikurangi Anjing' },
    { problem: '🐱 - 🐢 = ?', answer: [5, 3, 2], description: 'Kucing dikurangi Kura-kura' },
    { problem: '🐼 - 🐰 = ?', answer: [9, 6, 3], description: 'Panda dikurangi Kelinci' },
    { problem: '🐦 - 🐱 = ?', answer: [10, 5, 5], description: 'Burung dikurangi Kucing' },
    { problem: '🐳 - 🐢 = ?', answer: [7, 3, 4], description: 'Paus dikurangi Kura-kura' },
    { problem: '🦁 - 🐱 = ?', answer: [8, 5, 3], description: 'Singa dikurangi Kucing' },
    { problem: '🐼 - 🐘 = ?', answer: [9, 2, 7], description: 'Panda dikurangi Gajah' },
    { problem: '🐦 - 🐰 = ?', answer: [10, 6, 4], description: 'Burung dikurangi Kelinci' },
    { problem: '🐳 - 🐶 = ?', answer: [7, 4, 3], description: 'Paus dikurangi Anjing' },
    
    // Soal 11-20 (Hasil 6,3,6,6,2,5,1,5,8,1)
    { problem: '🦁 - 🐘 = ?', answer: [8, 2, 6], description: 'Singa dikurangi Gajah' },
    { problem: '🐱 - 🐘 = ?', answer: [5, 2, 3], description: 'Kucing dikurangi Gajah' },
    { problem: '🐼 - 🐢 = ?', answer: [9, 3, 6], description: 'Panda dikurangi Kura-kura' },
    { problem: '🐦 - 🐶 = ?', answer: [10, 4, 6], description: 'Burung dikurangi Anjing' },
    { problem: '🐳 - 🐱 = ?', answer: [7, 5, 2], description: 'Paus dikurangi Kucing' },
    { problem: '🦁 - 🐢 = ?', answer: [8, 3, 5], description: 'Singa dikurangi Kura-kura' },
    { problem: '🐱 - 🐶 = ?', answer: [5, 4, 1], description: 'Kucing dikurangi Anjing' },
    { problem: '🐼 - 🐶 = ?', answer: [9, 4, 5], description: 'Panda dikurangi Anjing' },
    { problem: '🐦 - 🐘 = ?', answer: [10, 2, 8], description: 'Burung dikurangi Gajah' },
    { problem: '🐳 - 🐰 = ?', answer: [7, 6, 1], description: 'Paus dikurangi Kelinci' },
    
    // Soal 21-30 (Hasil 2,4,7,3,1,6,7,4,8,9)
    { problem: '🦁 - 🐰 = ?', answer: [8, 6, 2], description: 'Singa dikurangi Kelinci' },
    { problem: '🐼 - 🐱 = ?', answer: [9, 5, 4], description: 'Panda dikurangi Kucing' },
    { problem: '🐦 - 🐢 = ?', answer: [10, 3, 7], description: 'Burung dikurangi Kura-kura' },
    { problem: '🐰 - 🐢 = ?', answer: [6, 3, 3], description: 'Kelinci dikurangi Kura-kura' },
    { problem: '🐦 - 🐼 = ?', answer: [10, 9, 1], description: 'Burung dikurangi Panda' },
    { problem: '🐳 - 🐵 = ?', answer: [7, 1, 6], description: 'Paus dikurangi Monyet' },
    { problem: '🦁 - 🐵 = ?', answer: [8, 1, 7], description: 'Singa dikurangi Monyet' },
    { problem: '🐱 - 🐵 = ?', answer: [5, 1, 4], description: 'Kucing dikurangi Monyet' },
    { problem: '🐼 - 🐵 = ?', answer: [9, 1, 8], description: 'Panda dikurangi Monyet' },
    { problem: '🐦 - 🐵 = ?', answer: [10, 1, 9], description: 'Burung dikurangi Monyet' },
    
    // Soal 31-40 (Hasil 2,4,1,1,1,3,5,2,3,1)
    { problem: '🐶 - 🐘 = ?', answer: [4, 2, 2], description: 'Anjing dikurangi Gajah' },
    { problem: '🐰 - 🐘 = ?', answer: [6, 2, 4], description: 'Kelinci dikurangi Gajah' },
    { problem: '🐢 - 🐘 = ?', answer: [3, 2, 1], description: 'Kura-kura dikurangi Gajah' },
    { problem: '🐶 - 🐢 = ?', answer: [4, 3, 1], description: 'Anjing dikurangi Kura-kura' },
    { problem: '🐰 - 🐱 = ?', answer: [6, 5, 1], description: 'Kelinci dikurangi Kucing' },
    { problem: '🐘 - 🐵 = ?', answer: [2, 1, 1], description: 'Gajah dikurangi Monyet' },
    { problem: '🐶 - 🐵 = ?', answer: [4, 1, 3], description: 'Anjing dikurangi Monyet' },
    { problem: '🐰 - 🐵 = ?', answer: [6, 1, 5], description: 'Kelinci dikurangi Monyet' },
    { problem: '🐢 - 🐵 = ?', answer: [3, 1, 2], description: 'Kura-kura dikurangi Monyet' },
    { problem: '🐘 - 🐶 = ?', answer: [2, 4, -2], description: 'Gajah dikurangi Anjing', isValid: false },
    
    // Soal 41-50 (Hasil 2,3,1,2,4,5,6,7,8,9)
    { problem: '🐳 - 🐘 = ?', answer: [7, 2, 5], description: 'Paus dikurangi Gajah (ulangan)' },
    { problem: '🦁 - 🐶 = ?', answer: [8, 4, 4], description: 'Singa dikurangi Anjing (ulangan)' },
    { problem: '🐱 - 🐢 = ?', answer: [5, 3, 2], description: 'Kucing dikurangi Kura-kura (ulangan)' },
    { problem: '🐼 - 🐰 = ?', answer: [9, 6, 3], description: 'Panda dikurangi Kelinci (ulangan)' },
    { problem: '🐦 - 🐱 = ?', answer: [10, 5, 5], description: 'Burung dikurangi Kucing (ulangan)' },
    { problem: '🐳 - 🐢 = ?', answer: [7, 3, 4], description: 'Paus dikurangi Kura-kura (ulangan)' },
    { problem: '🦁 - 🐱 = ?', answer: [8, 5, 3], description: 'Singa dikurangi Kucing (ulangan)' },
    { problem: '🐼 - 🐘 = ?', answer: [9, 2, 7], description: 'Panda dikurangi Gajah (ulangan)' },
    { problem: '🐦 - 🐰 = ?', answer: [10, 6, 4], description: 'Burung dikurangi Kelinci (ulangan)' },
    { problem: '🐳 - 🐶 = ?', answer: [7, 4, 3], description: 'Paus dikurangi Anjing (ulangan)' }
  ];

  // Filter soal yang valid (hasil positif 1-10) - HAPUS SOAL MINUS
  const validQuestions = allQuestions.filter(q => {
    const result = q.answer[2];
    return result >= 1 && result <= 10;
  });

  // Acak dan ambil 10 soal
  const shuffleArray = (array) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  const getRandomQuestions = () => {
    const shuffled = shuffleArray(validQuestions);
    return shuffled.slice(0, 10);
  };
  
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  
  const handleStartGame = () => {
    if (!isGuest && !playerName.trim()) {
      alert('Masukkan nama kamu atau pilih mode Guest');
      return;
    }
    
    const randomQuestions = getRandomQuestions();
    setGameQuestions(randomQuestions);
    setCurrentQuestion(randomQuestions[0]);
    setCurrentQuestionIndex(0);
    setGameState('playing');
    setScore(0);
    setStartTime(Date.now());
    setElapsedTime(0);
    generateQuestion(0, randomQuestions);
  };
  
  const generateQuestion = (index, questions = gameQuestions) => {
    const question = questions[index];
    if (!question) return;
    
    setCurrentQuestion(question);
    
    const allOptions = [];
    for (let i = 1; i <= 10; i++) {
      allOptions.push({ type: 'number', value: i, id: `num-${i}` });
    }
    setAnswerOptions(allOptions);
    setDroppedElements([]);
    setShowFeedback(null);
    setIsProcessing(false);
  };
  
  const handleDragStart = (e, element) => {
    if (isProcessing) return;
    e.dataTransfer.setData('text/plain', JSON.stringify(element));
    e.target.style.opacity = '0.5';
  };
  
  const handleDragEnd = (e) => {
    e.target.style.opacity = '1';
  };
  
  const handleDragOver = (e) => {
    e.preventDefault();
    if (dropAreaRef.current) {
      dropAreaRef.current.style.backgroundColor = colors.lightBlue;
    }
  };
  
  const handleDragLeave = (e) => {
    if (dropAreaRef.current) {
      dropAreaRef.current.style.backgroundColor = colors.background;
    }
  };
  
  const handleDrop = (e) => {
    e.preventDefault();
    if (isProcessing) return;
    if (dropAreaRef.current) {
      dropAreaRef.current.style.backgroundColor = colors.background;
    }
    
    const elementData = JSON.parse(e.dataTransfer.getData('text/plain'));
    setDroppedElements([{
      ...elementData,
      id: `${elementData.id}-${Date.now()}`
    }]);
  };
  
  const removeDroppedElement = () => {
    if (!isProcessing) {
      setDroppedElements([]);
    }
  };
  
  const checkAnswer = () => {
    if (isProcessing) return;
    
    if (droppedElements.length === 0) {
      setFeedbackMessage('🔊 Seret angka ke kotak jawaban!');
      setShowFeedback('incorrect');
      playSound('salah');
      setTimeout(() => setShowFeedback(null), 1500);
      return;
    }
    
    setIsProcessing(true);
    const userAnswer = droppedElements[0].value;
    const correctAnswer = currentQuestion.answer[2];
    
    if (userAnswer === correctAnswer) {
      const animalEmojis = currentQuestion.problem.split(' ');
      const animal1 = animalEmojis[0];
      const animal2 = animalEmojis[2];
      const val1 = animalValues[animal1]?.value;
      const val2 = animalValues[animal2]?.value;
      
      setFeedbackMessage(`✅ Benar! ${val1} - ${val2} = ${userAnswer} +10 Poin 🎉`);
      setShowFeedback('correct');
      playSound('benar');
      
      const newScore = score + 10;
      setScore(newScore);
      
      setTimeout(() => {
        const nextIndex = currentQuestionIndex + 1;
        if (nextIndex < gameQuestions.length) {
          setCurrentQuestionIndex(nextIndex);
          generateQuestion(nextIndex);
        } else {
          finishGame(newScore);
        }
        setIsProcessing(false);
      }, 1500);
    } else {
      setFeedbackMessage(`❌ Salah! Jawaban: ${currentQuestion.answer[0]} - ${currentQuestion.answer[1]} = ${correctAnswer}`);
      setShowFeedback('incorrect');
      playSound('salah');
      
      setTimeout(() => {
        const nextIndex = currentQuestionIndex + 1;
        if (nextIndex < gameQuestions.length) {
          setCurrentQuestionIndex(nextIndex);
          generateQuestion(nextIndex);
        } else {
          finishGame(score);
        }
        setIsProcessing(false);
      }, 1500);
    }
  };
  
  const resetAnswer = () => {
    if (!isProcessing) {
      setDroppedElements([]);
    }
  };
  
  const finishGame = (finalScore) => {
    playSound('berhasil');
    setGameState('result');
    
    const newHistoryItem = {
      id: Date.now(),
      date: new Date().toLocaleString('id-ID'),
      name: isGuest ? 'Guest' : playerName,
      score: finalScore,
      correct: Math.floor(finalScore / 10),
      total: gameQuestions.length,
      time: elapsedTime
    };
    
    const newHistory = [newHistoryItem, ...gameHistory.slice(0, 9)];
    setGameHistory(newHistory);
    localStorage.setItem('mathGameHistory', JSON.stringify(newHistory));
  };
  
  const resetGame = () => {
    setGameState('welcome');
    setScore(0);
    setCurrentQuestionIndex(0);
    setPlayerName('');
    setIsGuest(false);
    setShowTutorial(true);
    setElapsedTime(0);
    setGameQuestions([]);
  };
  
  const goToWelcome = () => {
    setGameState('welcome');
    setPlayerName('');
    setIsGuest(false);
  };
  
  const skipTutorial = () => {
    setShowTutorial(false);
  };
  
  const toggleFullscreen = () => {
    if (!showFullscreen) {
      if (gameContainerRef.current?.requestFullscreen) {
        gameContainerRef.current.requestFullscreen();
      } else if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen();
      }
      setShowFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
      setShowFullscreen(false);
    }
  };
  
  const getFeedbackStyle = () => {
    if (showFeedback === 'correct') {
      return { backgroundColor: '#d4edda', color: '#155724', borderColor: '#c3e6cb', animation: 'bounce 0.5s' };
    } else if (showFeedback === 'incorrect') {
      return { backgroundColor: '#f8d7da', color: '#721c24', borderColor: '#f5c6cb', animation: 'shake 0.5s' };
    }
    return {};
  };
  
  const styleSheet = `
    @keyframes bounce {
      0%, 20%, 60%, 100% { transform: translateY(0); }
      40% { transform: translateY(-10px); }
      80% { transform: translateY(-5px); }
    }
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
      20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
    @keyframes pulse {
      0% { transform: scale(1); }
      50% { transform: scale(1.05); }
      100% { transform: scale(1); }
    }
    .drag-item { transition: transform 0.2s, opacity 0.2s; cursor: grab; user-select: none; }
    .drag-item:active { cursor: grabbing; }
    .drag-item:hover { transform: scale(1.1); }
    .pulse { animation: pulse 2s infinite; }
    .btn-start { cursor: pointer !important; transition: all 0.3s ease !important; }
    .btn-start:hover { opacity: 0.9 !important; transform: scale(1.02) !important; }
    .test-sound-btn {
      position: fixed; bottom: 20px; left: 20px; background-color: ${colors.primary};
      color: white; padding: 10px 15px; border-radius: 20px; font-size: 14px;
      z-index: 1000; border: none; cursor: pointer; box-shadow: 0 2px 10px rgba(0,0,0,0.2);
      transition: all 0.3s ease;
    }
    .test-sound-btn:hover {
      transform: scale(1.05);
    }
    
    /* FULLSCREEN CSS */
    :fullscreen {
      overflow-y: auto !important;
      background-color: ${colors.background} !important;
    }
    :-webkit-full-screen {
      overflow-y: auto !important;
      background-color: ${colors.background} !important;
    }
    :-moz-full-screen {
      overflow-y: auto !important;
      background-color: ${colors.background} !important;
    }
    
    :fullscreen .progress-header {
      position: sticky !important;
      top: 0 !important;
      background: white !important;
      z-index: 10 !important;
    }
    
    @media (max-width: 768px) {
      .text-7xl { font-size: 3rem !important; }
      .text-6xl { font-size: 2.5rem !important; }
      .text-5xl { font-size: 2rem !important; }
      .drag-item { font-size: 1.8rem !important; padding: 0.5rem !important; min-width: 60px !important; }
    }
  `;

  const progress = ((currentQuestionIndex + 1) / gameQuestions.length) * 100;

  // WELCOME SCREEN
  if (gameState === 'welcome') {
    return (
      <div ref={gameContainerRef} className="min-h-screen bg-gradient-to-br from-[#f8fafc] to-[#dbeafe] flex items-center justify-center p-4 md:p-6 font-sans">
        <style>{styleSheet}</style>
        <audio ref={audioRefs.benar} src="/audio/sound-benar.mp3" preload="auto" />
        <audio ref={audioRefs.salah} src="/audio/sound-salah.mp3" preload="auto" />
        <audio ref={audioRefs.berhasil} src="/audio/sound-berhasil.mp3" preload="auto" />
        <audio ref={audioRefs.gagal} src="/audio/sound-gagal.mp3" preload="auto" />
        
        
        <div className="w-full max-w-4xl">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#e5e7eb]">
            <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] p-8 text-white text-center relative">
              <div className="absolute top-4 right-4 opacity-20 text-7xl">🐨</div>
              <div className="inline-flex p-4 bg-white/20 rounded-full mb-4 backdrop-blur-sm"><span className="text-5xl">🐨✨</span></div>
              <h1 className="text-3xl md:text-4xl font-extrabold">TEBAK ANGKA HEWAN</h1>
              <p className="text-lg opacity-90">Belajar Pengurangan Jadi Seru!</p>
              <p className="text-sm mt-1 opacity-80">🎲 50 soal positif - 10 soal acak setiap permainan!</p>
            </div>

            <div className="p-6 md:p-8">
              <div className="space-y-6">
                {showTutorial && (
                  <div className="bg-[#cbdde9] rounded-2xl p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold text-[#355485]">📖 Cara Bermain</h3>
                      <button onClick={skipTutorial} className="text-xs bg-[#4f90c6] text-white px-3 py-1 rounded-full">Sembunyikan</button>
                    </div>
                    <div className="flex flex-col items-center gap-4">
                      <div className="bg-white rounded-2xl p-6 shadow-md w-full max-w-md">
                        <div className="text-center">
                          <div className="text-6xl font-bold p-4 rounded-lg mx-auto inline-block bg-[#f9fafb] border-2 border-dashed border-[#4f90c6]">5</div>
                          <div className="text-3xl my-2">↓</div>
                          <div className="text-5xl font-bold p-4 rounded-lg mx-auto inline-block bg-[#4f90c6] text-white">🐱 = 5</div>
                        </div>
                        <div className="text-center text-2xl text-[#355485] my-3">↓</div>
                        <div className="flex items-center justify-center gap-3 flex-wrap">
                          <span className="text-6xl">🐳</span>
                          <span className="text-3xl">-</span>
                          <span className="text-6xl">🐘</span>
                          <span className="text-3xl">=</span>
                          <div className="text-4xl font-bold p-4 rounded-lg bg-[#f9fafb] border-2 border-dashed border-[#4f90c6] min-w-[80px] text-center text-[#9ca3af]">?</div>
                        </div>
                        <p className="text-center mt-3 text-[#6b7280] text-sm">✨ Seret angka ke kotak ? ✨</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="bg-white rounded-2xl border border-[#e5e7eb] p-6 shadow-sm">
                  <h2 className="text-xl font-bold text-[#355485] mb-4 text-center">🎮 Masukkan Namamu</h2>
                  <input type="text" value={playerName} onChange={(e) => setPlayerName(e.target.value)} placeholder="Nama kamu..." disabled={isGuest} className="w-full px-5 py-4 rounded-xl border-2 border-[#e5e7eb] focus:border-[#4f90c6] focus:outline-none text-lg mb-4" />
                  <div className="flex items-center gap-3 p-3 bg-[#f9fafb] rounded-xl border mb-6">
                    <input type="checkbox" id="guest" checked={isGuest} onChange={(e) => { setIsGuest(e.target.checked); if (e.target.checked) setPlayerName(''); }} className="w-5 h-5" />
                    <label htmlFor="guest" className="text-sm text-[#6b7280]">Main sebagai Guest</label>
                  </div>
                  <button onClick={handleStartGame} className="w-full bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white text-lg font-bold py-4 rounded-xl shadow-md hover:scale-[1.02] transition-all">🚀 Mulai Bermain</button>
                  <button onClick={toggleFullscreen} className="w-full mt-3 border-2 border-[#4f90c6] text-[#4f90c6] py-3 rounded-xl hover:bg-[#f0f7ff] transition-all">⛶ {showFullscreen ? 'Keluar Full Screen' : 'Full Screen'}</button>
                </div>

                <div className="bg-[#f9fafb] rounded-2xl border p-5">
                  <h3 className="font-bold text-center text-[#355485] text-lg mb-4">📊 Nilai Setiap Hewan</h3>
                  <div className="grid grid-cols-5 gap-3">
                    {Object.entries(animalValues).map(([emoji, data]) => (
                      <div key={emoji} className="text-center p-3 rounded-xl bg-white shadow-sm border border-[#e5e7eb]">
                        <div className="text-4xl mb-1">{emoji}</div>
                        <div className="text-xs font-semibold text-[#355485]">{data.name}</div>
                        <div className="text-xl font-bold text-[#4f90c6]">{data.value}</div>
                      </div>
                    ))}
                  </div>
                  <p className="text-center text-sm mt-3 text-[#355485]">🎲 Total 50 soal positif - Setiap permainan 10 soal acak!</p>
                </div>

                <div className="bg-white rounded-2xl border p-5">
                  <h2 className="text-lg font-bold text-[#355485] mb-3">📊 Riwayat Skor</h2>
                  <div className="max-h-[250px] overflow-y-auto space-y-3">
                    {gameHistory.length === 0 && <p className="text-sm text-gray-400 text-center py-10">Belum ada riwayat</p>}
                    {gameHistory.map((item) => (
                      <div key={item.id} className="bg-[#f9fafb] rounded-xl p-3 border hover:shadow transition-all">
                        <div className="flex justify-between items-start mb-1">
                          <div><p className="font-semibold text-[#355485] text-sm">{item.name}</p><p className="text-[10px] text-gray-400">{item.date}</p></div>
                          <span className="text-xs bg-[#355485] text-white px-2 py-1 rounded">{item.score}</span>
                        </div>
                        <div className="text-xs text-gray-500 flex justify-between"><span>⏱ {formatTime(item.time)}</span><span>🎯 {item.correct}/{item.total}</span></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // RESULT SCREEN
  if (gameState === 'result') {
    const correctCount = Math.floor(score / 10);
    const accuracy = gameQuestions.length > 0 ? Math.round((correctCount / gameQuestions.length) * 100) : 0;
    
    return (
      <div ref={gameContainerRef} className="min-h-screen bg-gradient-to-br from-[#f9fafb] to-[#cbdde9] flex items-center justify-center p-4 md:p-6 font-sans">
        <style>{styleSheet}</style>
        <audio ref={audioRefs.benar} src="/audio/sound-benar.mp3" preload="auto" />
        <audio ref={audioRefs.salah} src="/audio/sound-salah.mp3" preload="auto" />
        <audio ref={audioRefs.berhasil} src="/audio/sound-berhasil.mp3" preload="auto" />
        <audio ref={audioRefs.gagal} src="/audio/sound-gagal.mp3" preload="auto" />
        
        <div className="w-full max-w-2xl">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#e5e7eb]">
            <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] py-10 px-6 text-white text-center">
              <div className="inline-flex p-4 bg-white/20 rounded-full mb-4 backdrop-blur-sm"><span className="text-5xl">🏆🎉</span></div>
              <h2 className="text-3xl md:text-4xl font-extrabold">SELAMAT!</h2>
              <p className="mt-2 text-lg opacity-90">{isGuest ? 'Guest' : playerName}</p>
            </div>
            <div className="p-6 md:p-8">
              <div className="grid grid-cols-4 gap-4 mb-8">
                <div className="bg-gradient-to-br from-[#355485]/5 to-[#4f90c6]/5 rounded-2xl p-4 text-center border shadow-sm"><p className="text-3xl font-bold text-[#355485]">{score}</p><p className="text-xs text-[#6b7280]">Total Skor</p></div>
                <div className="bg-gradient-to-br from-[#355485]/5 to-[#4f90c6]/5 rounded-2xl p-4 text-center border shadow-sm"><p className="text-3xl font-bold text-[#4f90c6]">{formatTime(elapsedTime)}</p><p className="text-xs text-[#6b7280]">Waktu</p></div>
                <div className="bg-gradient-to-br from-[#355485]/5 to-[#4f90c6]/5 rounded-2xl p-4 text-center border shadow-sm"><p className="text-3xl font-bold text-[#355485]">{correctCount}/{gameQuestions.length}</p><p className="text-xs text-[#6b7280]">Benar</p></div>
                <div className="bg-gradient-to-br from-[#355485]/5 to-[#4f90c6]/5 rounded-2xl p-4 text-center border shadow-sm"><p className="text-3xl font-bold text-[#4f90c6]">{accuracy}%</p><p className="text-xs text-[#6b7280]">Akurasi</p></div>
              </div>
              <div className="space-y-3">
                <button onClick={resetGame} className="w-full bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white text-lg md:text-xl font-bold py-4 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all">🔄 Main Lagi (Soal Baru)</button>
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={goToWelcome} className="bg-white border-2 border-[#4f90c6] text-[#4f90c6] py-3 rounded-xl font-semibold hover:bg-[#f9fafb] transition-all">🏠 Menu</button>
                  <button className="bg-gradient-to-r from-[#4f90c6] to-[#90b6d5] text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all">🖨️ Cetak</button>
                </div>
                <button onClick={toggleFullscreen} className="w-full bg-[#f3f4f6] text-[#6b7280] py-3 rounded-xl font-medium hover:bg-[#e5e7eb] transition-all">⛶ {showFullscreen ? 'Keluar Full Screen' : 'Full Screen'}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // PLAYING SCREEN
  const question = currentQuestion;
  if (!question) return null;

  return (
    <div ref={gameContainerRef} className="min-h-screen bg-gradient-to-br from-[#f9fafb] to-[#cbdde9] p-4 md:p-6 font-sans" style={{ overflowY: 'auto' }}>
      <style>{styleSheet}</style>
      <audio ref={audioRefs.benar} src="/audio/sound-benar.mp3" preload="auto" />
      <audio ref={audioRefs.salah} src="/audio/sound-salah.mp3" preload="auto" />
      <audio ref={audioRefs.berhasil} src="/audio/sound-berhasil.mp3" preload="auto" />
      <audio ref={audioRefs.gagal} src="/audio/sound-gagal.mp3" preload="auto" />
      
      
      <div className="w-full max-w-5xl mx-auto">
        {/* Progress Bar */}
        <div className="bg-white rounded-2xl p-4 md:p-5 shadow-xl border mb-5 progress-header">
          <div className="flex justify-between items-center mb-3 flex-wrap gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white px-4 py-2 rounded-xl font-bold text-base md:text-lg">Soal {currentQuestionIndex + 1}/{gameQuestions.length}</div>
              <div className="text-[#4f90c6] font-bold text-lg md:text-xl flex items-center gap-1"><span className="text-xl md:text-2xl">⭐</span><span>{score}</span></div>
            </div>
            <div className="flex items-center gap-2 bg-[#f9fafb] px-3 py-1 rounded-xl border">
              <span className="text-xl md:text-2xl text-[#4f90c6]">⏱️</span>
              <span className="font-mono text-xl md:text-2xl font-bold text-[#355485]">{formatTime(elapsedTime)}</span>
            </div>
          </div>
          <div className="w-full bg-[#e5e7eb] rounded-full h-2 md:h-3 overflow-hidden">
            <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] h-full rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Main Game Area */}
        <div className="bg-white rounded-2xl md:rounded-3xl shadow-xl overflow-hidden border">
          <div className="bg-gradient-to-br from-[#cbdde9] to-[#90b6d5] bg-opacity-30 p-3 md:p-5 border-b">
            <div className="text-center">
              <h3 className="font-bold text-[#355485] mb-2 text-sm md:text-lg">📋 Nilai Setiap Hewan</h3>
              <div className="flex flex-wrap justify-center gap-1 md:gap-2">
                {Object.entries(animalValues).map(([emoji, data]) => (
                  <div key={emoji} className="bg-white rounded-lg md:rounded-xl px-2 md:px-3 py-1 text-center shadow border">
                    <div className="text-xl md:text-2xl">{emoji}</div>
                    <div className="text-xs font-bold text-[#355485]">{data.name}</div>
                    <div className="text-sm md:text-lg font-bold text-[#4f90c6]">{data.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 md:p-6">
            <div className="text-center mb-4 md:mb-6">
              <h3 className="font-bold text-[#355485] text-lg md:text-xl mb-1">Soal {currentQuestionIndex + 1}</h3>
              <p className="text-[#6b7280] text-base md:text-lg">{question.description}</p>
            </div>

            <div className="flex justify-center items-center mb-6 md:mb-8">
              <div className="flex items-center flex-wrap justify-center gap-1 md:gap-2">
                <div className="text-center"><div className="text-5xl md:text-7xl float">{question.problem?.split(' ')[0] || '🐱'}</div></div>
                <div className="text-4xl md:text-6xl text-[#355485]">-</div>
                <div className="text-center"><div className="text-5xl md:text-7xl float">{question.problem?.split(' ')[2] || '🐘'}</div></div>
                <div className="text-4xl md:text-6xl text-[#355485]">=</div>
                <div 
                  ref={dropAreaRef}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={removeDroppedElement}
                  className={`text-3xl md:text-5xl font-bold p-4 md:p-6 rounded-xl border-4 border-dashed flex items-center justify-center transition-all cursor-pointer ${droppedElements.length > 0 ? 'bg-[#90b6d5] border-[#355485]' : 'bg-[#f9fafb] border-[#90b6d5]'} min-w-[90px] md:min-w-[120px] min-h-[90px] md:min-h-[120px] ${isProcessing ? 'opacity-50' : ''}`}
                >
                  {droppedElements.length > 0 ? (
                    <div className="text-3xl md:text-5xl font-bold p-2 md:p-4 rounded-lg bg-[#355485] text-white">{droppedElements[0].value}</div>
                  ) : (
                    <span className="text-[#9ca3af] text-3xl md:text-5xl">?</span>
                  )}
                </div>
              </div>
            </div>

            {showFeedback && (
              <div className="p-3 md:p-4 rounded-lg mb-4 md:mb-6 text-center font-bold text-lg md:text-xl border-2" style={getFeedbackStyle()}>
                <div className="flex items-center justify-center gap-2 flex-wrap">
                  <span>{feedbackMessage}</span>
                  {showFeedback === 'correct' && <span className="text-xl md:text-2xl animate-pulse">🔊🎉</span>}
                  {showFeedback === 'incorrect' && <span className="text-xl md:text-2xl animate-pulse">🔊😊</span>}
                </div>
              </div>
            )}

            <div className="mt-6 md:mt-8">
              <h4 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-center text-[#355485]">🔢 Pilih Angka Jawaban:</h4>
              <div className="flex flex-wrap justify-center gap-2 md:gap-4">
                {answerOptions.map((element) => (
                  <div
                    key={element.id}
                    draggable={!isProcessing}
                    onDragStart={(e) => handleDragStart(e, element)}
                    onDragEnd={handleDragEnd}
                    className={`text-2xl md:text-4xl font-bold p-3 md:p-5 rounded-lg drag-item ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
                    style={{ backgroundColor: colors.lightBlue, color: colors.primary, minWidth: '60px', textAlign: 'center', boxShadow: `0 4px 0 ${colors.accent}` }}
                  >
                    {element.value}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center gap-3 md:gap-4 mt-6 md:mt-8">
              <button onClick={checkAnswer} disabled={isProcessing} className={`py-2 md:py-3 px-6 md:px-10 rounded-lg font-bold text-base md:text-xl btn-start ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`} style={{ backgroundColor: colors.primary, color: colors.white, border: 'none' }}>🔊 Cek Jawaban</button>
              <button onClick={resetAnswer} disabled={isProcessing} className={`py-2 md:py-3 px-6 md:px-10 rounded-lg font-bold text-base md:text-xl btn-start ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`} style={{ backgroundColor: colors.mutedGray, color: colors.white, border: 'none' }}>🔄 Reset</button>
            </div>
          </div>

          {/* FOOTER - TOMBOL FULLSCREEN DAN KELUAR */}
          <div className="bg-[#f9fafb] p-3 border-t border-[#e5e7eb] flex gap-2">
            <button onClick={toggleFullscreen} className="flex-1 bg-white border border-[#4f90c6] text-[#4f90c6] py-2 rounded-lg hover:bg-[#f9fafb] transition-all font-semibold active:scale-95 flex items-center justify-center gap-2 text-sm md:text-base">
              <span>⛶</span> {showFullscreen ? 'Keluar Fullscreen' : 'Fullscreen'}
            </button>
            <button onClick={resetGame} className="flex-1 bg-[#e5e7eb] text-[#6b7280] py-2 rounded-lg hover:bg-[#cbdde9] transition-all font-semibold active:scale-95 flex items-center justify-center gap-2 text-sm md:text-base">
              <span>🏠</span> Keluar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}