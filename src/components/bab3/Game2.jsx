import React, { useState, useEffect, useRef, useCallback } from 'react';

export default function Game2() {
  // Game States
  const [gameState, setGameState] = useState('welcome');
  const [playerName, setPlayerName] = useState('');
  const [isGuest, setIsGuest] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [showCorrectAnswer, setShowCorrectAnswer] = useState(false);
  const [flyingItems, setFlyingItems] = useState([]);
  const [history, setHistory] = useState([]);
  const [startTime, setStartTime] = useState(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [gameQuestions, setGameQuestions] = useState([]);

  const timerRef = useRef(null);
  const gameContainerRef = useRef(null);
  const itemsContainerRef = useRef(null);

  // Audio refs
  const audioRefs = {
    benar: useRef(null),
    salah: useRef(null),
    berhasil: useRef(null),
    gagal: useRef(null)
  };

  // ==================== BANK SOAL PENGURANGAN 0-10 (50+ SOAL) ====================
  const masterQuestions = [
    // Pengurangan dengan hasil 0-5
    { id: 1, num1: 1, num2: 1, correctAnswer: 0, theme: 'fruit', item: '🍎', name: 'apel', story: "**1** **apel** di piring. Dimakan **1** **apel**. Berapa sisa **apel**?" },
    { id: 2, num1: 2, num2: 1, correctAnswer: 1, theme: 'fruit', item: '🍌', name: 'pisang', story: "**2** **pisang** di meja. Dimakan **1** **pisang**. Berapa sisa **pisang**?" },
    { id: 3, num1: 3, num2: 2, correctAnswer: 1, theme: 'fruit', item: '🍇', name: 'anggur', story: "**3** **anggur** di keranjang. Dimakan **2** **anggur**. Berapa sisa **anggur**?" },
    { id: 4, num1: 4, num2: 2, correctAnswer: 2, theme: 'fruit', item: '🍓', name: 'stroberi', story: "**4** **stroberi** di piring. Dimakan **2** **stroberi**. Berapa sisa **stroberi**?" },
    { id: 5, num1: 5, num2: 3, correctAnswer: 2, theme: 'fruit', item: '🍊', name: 'jeruk', story: "**5** **jeruk** di toples. Dimakan **3** **jeruk**. Berapa sisa **jeruk**?" },
    { id: 6, num1: 3, num2: 1, correctAnswer: 2, theme: 'fruit', item: '🍉', name: 'semangka', story: "**3** **semangka** di kebun. Dipetik **1** **semangka**. Berapa sisa **semangka**?" },
    { id: 7, num1: 4, num2: 3, correctAnswer: 1, theme: 'fruit', item: '🥭', name: 'mangga', story: "**4** **mangga** di keranjang. Diberikan **3** **mangga**. Berapa sisa **mangga**?" },
    { id: 8, num1: 5, num2: 2, correctAnswer: 3, theme: 'fruit', item: '🍐', name: 'pir', story: "**5** **pir** di meja. Dimakan **2** **pir**. Berapa sisa **pir**?" },
    { id: 9, num1: 6, num2: 3, correctAnswer: 3, theme: 'fruit', item: '🍒', name: 'ceri', story: "**6** **ceri** di toples. Dimakan **3** **ceri**. Berapa sisa **ceri**?" },
    { id: 10, num1: 7, num2: 4, correctAnswer: 3, theme: 'fruit', item: '🍑', name: 'persik', story: "**7** **persik** di keranjang. Dijual **4** **persik**. Berapa sisa **persik**?" },
    
    // Hewan
    { id: 11, num1: 2, num2: 1, correctAnswer: 1, theme: 'animal', item: '🐱', name: 'kucing', story: "**2** **kucing** di rumah. **1** **kucing** pergi. Berapa sisa **kucing**?" },
    { id: 12, num1: 3, num2: 1, correctAnswer: 2, theme: 'animal', item: '🐶', name: 'anjing', story: "**3** **anjing** di taman. **1** **anjing** pulang. Berapa sisa **anjing** di taman?" },
    { id: 13, num1: 4, num2: 2, correctAnswer: 2, theme: 'animal', item: '🐰', name: 'kelinci', story: "**4** **kelinci** di kandang. **2** **kelinci** lompat keluar. Berapa sisa **kelinci**?" },
    { id: 14, num1: 5, num2: 3, correctAnswer: 2, theme: 'animal', item: '🐦', name: 'burung', story: "**5** **burung** di pohon. **3** **burung** terbang. Berapa sisa **burung**?" },
    { id: 15, num1: 6, num2: 4, correctAnswer: 2, theme: 'animal', item: '🐟', name: 'ikan', story: "**6** **ikan** di akuarium. **4** **ikan** dipindah. Berapa sisa **ikan**?" },
    { id: 16, num1: 7, num2: 5, correctAnswer: 2, theme: 'animal', item: '🐸', name: 'katak', story: "**7** **katak** di kolam. **5** **katak** melompat. Berapa sisa **katak**?" },
    { id: 17, num1: 8, num2: 6, correctAnswer: 2, theme: 'animal', item: '🐵', name: 'monyet', story: "**8** **monyet** di kebun. **6** **monyet** memanjat. Berapa sisa **monyet**?" },
    { id: 18, num1: 9, num2: 7, correctAnswer: 2, theme: 'animal', item: '🐼', name: 'panda', story: "**9** **panda** di kebun binatang. **7** **panda** tidur. Berapa sisa **panda**?" },
    { id: 19, num1: 10, num2: 8, correctAnswer: 2, theme: 'animal', item: '🐨', name: 'koala', story: "**10** **koala** di pohon. **8** **koala** turun. Berapa sisa **koala** di pohon?" },
    { id: 20, num1: 8, num2: 4, correctAnswer: 4, theme: 'animal', item: '🦁', name: 'singa', story: "**8** **singa** di padang. **4** **singa** berjemur. Berapa sisa **singa**?" },
    
    // Mainan dan benda
    { id: 21, num1: 3, num2: 2, correctAnswer: 1, theme: 'toy', item: '🧸', name: 'boneka', story: "**3** **boneka** di lemari. **2** **boneka** dimainkan. Berapa sisa **boneka**?" },
    { id: 22, num1: 4, num2: 3, correctAnswer: 1, theme: 'toy', item: '🚗', name: 'mobil', story: "**4** **mobil** mainan di rak. **3** **mobil** diambil. Berapa sisa **mobil**?" },
    { id: 23, num1: 5, num2: 4, correctAnswer: 1, theme: 'toy', item: '🤖', name: 'robot', story: "**5** **robot** di kotak. **4** **robot** rusak. Berapa sisa **robot** yang bagus?" },
    { id: 24, num1: 6, num2: 5, correctAnswer: 1, theme: 'toy', item: '🎈', name: 'balon', story: "**6** **balon** di pesta. **5** **balon** meletus. Berapa sisa **balon**?" },
    { id: 25, num1: 7, num2: 6, correctAnswer: 1, theme: 'toy', item: '🪁', name: 'layangan', story: "**7** **layangan** di toko. **6** **layangan** terjual. Berapa sisa **layangan**?" },
    { id: 26, num1: 8, num2: 7, correctAnswer: 1, theme: 'toy', item: '🎮', name: 'game', story: "**8** **game** di console. **7** **game** selesai. Berapa sisa **game** yang belum dimainkan?" },
    { id: 27, num1: 9, num2: 8, correctAnswer: 1, theme: 'toy', item: '📚', name: 'buku', story: "**9** **buku** di perpustakaan. **8** **buku** dipinjam. Berapa sisa **buku**?" },
    { id: 28, num1: 10, num2: 9, correctAnswer: 1, theme: 'toy', item: '✏️', name: 'pensil', story: "**10** **pensil** di tempat pensil. **9** **pensil** dipakai. Berapa sisa **pensil**?" },
    
    // Pengurangan dengan hasil lebih besar
    { id: 29, num1: 5, num2: 1, correctAnswer: 4, theme: 'fruit', item: '🍎', name: 'apel', story: "**5** **apel** di keranjang. Dimakan **1** **apel**. Berapa sisa **apel**?" },
    { id: 30, num1: 6, num2: 2, correctAnswer: 4, theme: 'fruit', item: '🍌', name: 'pisang', story: "**6** **pisang** di meja. Dimakan **2** **pisang**. Berapa sisa **pisang**?" },
    { id: 31, num1: 7, num2: 3, correctAnswer: 4, theme: 'fruit', item: '🍇', name: 'anggur', story: "**7** **anggur** di piring. Dimakan **3** **anggur**. Berapa sisa **anggur**?" },
    { id: 32, num1: 8, num2: 4, correctAnswer: 4, theme: 'fruit', item: '🍓', name: 'stroberi', story: "**8** **stroberi** di toples. Dimakan **4** **stroberi**. Berapa sisa **stroberi**?" },
    { id: 33, num1: 9, num2: 5, correctAnswer: 4, theme: 'fruit', item: '🍊', name: 'jeruk', story: "**9** **jeruk** di keranjang. Dimakan **5** **jeruk**. Berapa sisa **jeruk**?" },
    { id: 34, num1: 10, num2: 6, correctAnswer: 4, theme: 'fruit', item: '🍉', name: 'semangka', story: "**10** **semangka** di kebun. Dipetik **6** **semangka**. Berapa sisa **semangka**?" },
    { id: 35, num1: 6, num2: 1, correctAnswer: 5, theme: 'animal', item: '🐱', name: 'kucing', story: "**6** **kucing** di rumah. **1** **kucing** pergi. Berapa sisa **kucing**?" },
    { id: 36, num1: 7, num2: 2, correctAnswer: 5, theme: 'animal', item: '🐶', name: 'anjing', story: "**7** **anjing** di taman. **2** **anjing** pulang. Berapa sisa **anjing**?" },
    { id: 37, num1: 8, num2: 3, correctAnswer: 5, theme: 'animal', item: '🐰', name: 'kelinci', story: "**8** **kelinci** di kandang. **3** **kelinci** lompat keluar. Berapa sisa **kelinci**?" },
    { id: 38, num1: 9, num2: 4, correctAnswer: 5, theme: 'animal', item: '🐦', name: 'burung', story: "**9** **burung** di pohon. **4** **burung** terbang. Berapa sisa **burung**?" },
    { id: 39, num1: 10, num2: 5, correctAnswer: 5, theme: 'animal', item: '🐟', name: 'ikan', story: "**10** **ikan** di akuarium. **5** **ikan** dipindah. Berapa sisa **ikan**?" },
    { id: 40, num1: 5, num2: 0, correctAnswer: 5, theme: 'fruit', item: '🍎', name: 'apel', story: "**5** **apel** di piring. Tidak ada yang dimakan **0**. Berapa sisa **apel**?" },
    { id: 41, num1: 7, num2: 0, correctAnswer: 7, theme: 'animal', item: '🐱', name: 'kucing', story: "**7** **kucing** di rumah. Tidak ada yang pergi **0**. Berapa sisa **kucing**?" },
    { id: 42, num1: 10, num2: 0, correctAnswer: 10, theme: 'fruit', item: '🍌', name: 'pisang', story: "**10** **pisang** di meja. Tidak ada yang dimakan **0**. Berapa sisa **pisang**?" },
    { id: 43, num1: 4, num2: 4, correctAnswer: 0, theme: 'animal', item: '🐶', name: 'anjing', story: "**4** **anjing** di taman. **4** **anjing** pulang semua. Berapa sisa **anjing**?" },
    { id: 44, num1: 6, num2: 6, correctAnswer: 0, theme: 'fruit', item: '🍓', name: 'stroberi', story: "**6** **stroberi** di piring. **6** **stroberi** dimakan habis. Berapa sisa **stroberi**?" },
    { id: 45, num1: 3, num2: 3, correctAnswer: 0, theme: 'toy', item: '🧸', name: 'boneka', story: "**3** **boneka** di lemari. **3** **boneka** diambil semua. Berapa sisa **boneka**?" },
    { id: 46, num1: 9, num2: 9, correctAnswer: 0, theme: 'animal', item: '🐰', name: 'kelinci', story: "**9** **kelinci** di kandang. **9** **kelinci** lompat keluar semua. Berapa sisa **kelinci**?" },
    { id: 47, num1: 2, num2: 2, correctAnswer: 0, theme: 'fruit', item: '🍊', name: 'jeruk', story: "**2** **jeruk** di toples. **2** **jeruk** dimakan. Berapa sisa **jeruk**?" },
    { id: 48, num1: 8, num2: 1, correctAnswer: 7, theme: 'toy', item: '🎈', name: 'balon', story: "**8** **balon** di pesta. **1** **balon** meletus. Berapa sisa **balon**?" },
    { id: 49, num1: 10, num2: 2, correctAnswer: 8, theme: 'toy', item: '📚', name: 'buku', story: "**10** **buku** di perpustakaan. **2** **buku** dipinjam. Berapa sisa **buku**?" },
    { id: 50, num1: 10, num2: 4, correctAnswer: 6, theme: 'fruit', item: '🍇', name: 'anggur', story: "**10** **anggur** di keranjang. Dimakan **4** **anggur**. Berapa sisa **anggur**?" }
  ];

  // Shuffle array
  const shuffleArray = (array) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  // Ambil 10 soal random dari masterQuestions
  const initializeGameQuestions = () => {
    const shuffled = shuffleArray(masterQuestions);
    const selectedQuestions = shuffled.slice(0, 10);
    setGameQuestions(selectedQuestions);
  };

  // Format cerita dengan highlight warna
  const formatStory = (story) => {
    // Ganti **angka** dengan span merah
    let formatted = story.replace(/\*\*(\d+)\*\*/g, (match, num) => {
      return `<span class="highlight-number" style="background-color: #FF6B6B; color: white; padding: 2px 10px; border-radius: 30px; display: inline-block; margin: 0 2px; font-weight: bold;">${num}</span>`;
    });
    // Ganti **kata benda** dengan span kuning
    formatted = formatted.replace(/\*\*(apel|pisang|anggur|stroberi|jeruk|semangka|mangga|pir|ceri|persik|kucing|anjing|kelinci|burung|ikan|katak|monyet|panda|koala|singa|boneka|mobil|robot|balon|layangan|game|buku|pensil)\*\*/g, (match, obj) => {
      const emoji = {
        apel: '🍎', pisang: '🍌', anggur: '🍇', stroberi: '🍓', jeruk: '🍊',
        semangka: '🍉', mangga: '🥭', pir: '🍐', ceri: '🍒', persik: '🍑',
        kucing: '🐱', anjing: '🐶', kelinci: '🐰', burung: '🐦', ikan: '🐟',
        katak: '🐸', monyet: '🐵', panda: '🐼', koala: '🐨', singa: '🦁',
        boneka: '🧸', mobil: '🚗', robot: '🤖', balon: '🎈', layangan: '🪁',
        game: '🎮', buku: '📚', pensil: '✏️'
      };
      return `<span class="highlight-object" style="background-color: #FFD166; color: #355485; padding: 2px 10px; border-radius: 20px; display: inline-block; margin: 0 2px; font-weight: bold; border-bottom: 2px solid #FF9F43;">${emoji[obj] || ''} ${obj}</span>`;
    });
    return formatted;
  };

  // Generate pilihan jawaban
  const generateAnswers = (correctAnswer) => {
    const answers = [correctAnswer];
    while (answers.length < 4) {
      let wrongAnswer;
      do {
        wrongAnswer = Math.floor(Math.random() * 11);
      } while (answers.includes(wrongAnswer) || wrongAnswer < 0);
      answers.push(wrongAnswer);
    }
    return answers.sort(() => Math.random() - 0.5);
  };

  const [answers, setAnswers] = useState([]);

  // Play sound
  const playSound = (type) => {
    const audio = audioRefs[type].current;
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  };

  // Fullscreen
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

  // Load history
  useEffect(() => {
    const saved = localStorage.getItem('storyGameHistory');
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  // Reset question
  const resetCurrentQuestion = () => {
    setSelectedAnswer(null);
    setIsCorrect(null);
    setShowCorrectAnswer(false);
    setIsProcessing(false);
    setFlyingItems([]);
  };

  // Animasi item terbang
  const animateFlyingItems = (numToSubtract, emoji) => {
    const container = itemsContainerRef.current;
    if (!container) return;
    
    const containerRect = container.getBoundingClientRect();
    const items = [];
    
    const allItems = container.querySelectorAll('.story-item');
    const itemsToFly = Array.from(allItems).slice(0, numToSubtract);
    
    itemsToFly.forEach((item, index) => {
      const rect = item.getBoundingClientRect();
      const relativeX = rect.left - containerRect.left + rect.width / 2;
      const relativeY = rect.top - containerRect.top + rect.height / 2;
      
      items.push({
        id: Date.now() + index,
        emoji: emoji,
        startX: relativeX,
        startY: relativeY,
        endX: (Math.random() - 0.5) * 150,
        endY: -120 + Math.random() * -30,
        rotation: (Math.random() - 0.5) * 360,
      });
    });
    
    setFlyingItems(items);
    setTimeout(() => setFlyingItems([]), 800);
  };

  // Handle answer
  const handleAnswerSelect = (answer) => {
    if (selectedAnswer !== null || isProcessing) return;

    setIsProcessing(true);
    setSelectedAnswer(answer);

    const question = gameQuestions[currentQuestion];
    const isAnswerCorrect = answer === question.correctAnswer;
    setIsCorrect(isAnswerCorrect);

    setTimeout(() => setShowCorrectAnswer(true), 500);

    if (isAnswerCorrect) {
      setScore(prev => prev + 10);
      playSound('benar');
      animateFlyingItems(question.num2, question.item);
    } else {
      playSound('salah');
    }

    setTimeout(() => {
      if (currentQuestion + 1 < gameQuestions.length) {
        setCurrentQuestion(currentQuestion + 1);
        resetCurrentQuestion();
      } else {
        finishGame();
      }
    }, 2000);
  };

  // Format waktu
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Hitung rating
  const getSpeedRating = (totalTime, totalQuestions, correctCount) => {
    const avgTimePerQuestion = totalTime / totalQuestions;
    if (avgTimePerQuestion <= 8 && correctCount >= 4) return { text: "Kamu Sangat Cepat! 🚀", stars: 5, class: "text-green-600" };
    if (avgTimePerQuestion <= 15 && correctCount >= 3) return { text: "Kamu Cepat! ⚡", stars: 4, class: "text-blue-600" };
    if (avgTimePerQuestion <= 22 && correctCount >= 3) return { text: "Kamu Cukup Cepat! 🏃", stars: 3, class: "text-yellow-600" };
    if (avgTimePerQuestion <= 30) return { text: "Kamu Normal! 🐢", stars: 2, class: "text-orange-600" };
    return { text: "Kamu Perlu Latihan Lagi! 💪", stars: 1, class: "text-red-600" };
  };

  // Finish game
  const finishGame = () => {
    playSound('berhasil');
    const finalScore = score;

    const newHistoryItem = {
      id: Date.now(),
      date: new Date().toLocaleString('id-ID'),
      playerName: isGuest ? 'Guest' : playerName,
      score: finalScore,
      time: elapsedTime,
      correct: finalScore / 10,
      total: gameQuestions.length,
    };

    const newHistory = [newHistoryItem, ...history.slice(0, 9)];
    localStorage.setItem('storyGameHistory', JSON.stringify(newHistory));
    setHistory(newHistory);
    setGameState('result');
  };

  // Start game
  const handleStartGame = () => {
    if (!isGuest && !playerName.trim()) {
      alert('Silakan masukkan nama atau pilih mode Guest');
      return;
    }
    
    const shuffled = shuffleArray(masterQuestions);
    const selectedQuestions = shuffled.slice(0, 10);
    setGameQuestions(selectedQuestions);
    
    const newAnswers = selectedQuestions.map(q => generateAnswers(q.correctAnswer));
    setAnswers(newAnswers);
    
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setShowCorrectAnswer(false);
    setFlyingItems([]);
    setGameState('playing');
    setStartTime(Date.now());
    setElapsedTime(0);
  };

  // Reset game
  const resetGame = () => {
    const shuffled = shuffleArray(masterQuestions);
    const selectedQuestions = shuffled.slice(0, 10);
    setGameQuestions(selectedQuestions);
    
    const newAnswers = selectedQuestions.map(q => generateAnswers(q.correctAnswer));
    setAnswers(newAnswers);
    
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setShowCorrectAnswer(false);
    setFlyingItems([]);
    setGameState('playing');
    setStartTime(Date.now());
    setElapsedTime(0);
  };

  const goToWelcome = () => {
    setGameState('welcome');
    setPlayerName('');
    setIsGuest(false);
  };

  const deleteHistoryItem = (id) => {
    const newHistory = history.filter(item => item.id !== id);
    setHistory(newHistory);
    localStorage.setItem('storyGameHistory', JSON.stringify(newHistory));
  };

  const clearAllHistory = () => {
    if (window.confirm('Yakin ingin menghapus semua riwayat?')) {
      setHistory([]);
      localStorage.removeItem('storyGameHistory');
    }
  };

  const printResult = () => {
    const correctCount = score / 10;
    const speedRating = getSpeedRating(elapsedTime, gameQuestions.length, correctCount);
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
          @media print { body { background: white; } }
        </style>
      </head>
      <body>
        <div class="certificate">
          <div class="icon">📖</div>
          <h1>SERTIFIKAT</h1>
          <div class="subtitle">Game Cerita Pengurangan 0-10</div>
          <div class="recipient">Diberikan kepada</div>
          <div class="name">${isGuest ? 'Guest' : playerName}</div>
          <div class="score-label">TOTAL SKOR</div>
          <div class="score">${score}/100</div>
          <div class="stars">${'⭐'.repeat(speedRating.stars)}</div>
          <div class="rating">${speedRating.text}</div>
          <div class="details">
            Waktu pengerjaan: <span>${formatTime(elapsedTime)}</span><br/>
            Jawaban benar: <span>${correctCount}/${gameQuestions.length}</span><br/>
            Akurasi: <span>${Math.round((correctCount / gameQuestions.length) * 100)}%</span>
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

  const printHistoryItem = (item) => {
    const speedRating = getSpeedRating(item.time, item.total, item.correct);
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
          @media print { body { background: white; } }
        </style>
      </head>
      <body>
        <div class="certificate">
          <div class="icon">📖</div>
          <h1>SERTIFIKAT</h1>
          <div class="subtitle">Game Cerita Pengurangan 0-10</div>
          <div class="recipient">Diberikan kepada</div>
          <div class="name">${item.playerName}</div>
          <div class="score-label">TOTAL SKOR</div>
          <div class="score">${item.score}/100</div>
          <div class="stars">${'⭐'.repeat(speedRating.stars)}</div>
          <div class="rating">${speedRating.text}</div>
          <div class="details">
            Waktu pengerjaan: <span>${formatTime(item.time)}</span><br/>
            Jawaban benar: <span>${item.correct}/${item.total}</span><br/>
            Akurasi: <span>${Math.round((item.correct / item.total) * 100)}%</span>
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

  // Animasi CSS
  const styleSheet = `
    @keyframes flyAway {
      0% { transform: translate(0, 0) scale(1) rotate(0deg); opacity: 1; }
      20% { transform: translate(0, -15px) scale(1.05) rotate(8deg); opacity: 0.9; }
      100% { transform: translate(var(--endX, 80px), var(--endY, -100px)) scale(0.3) rotate(var(--endRotate, 360deg)); opacity: 0; }
    }
    @keyframes fadeOut {
      from { opacity: 1; transform: scale(1); }
      to { opacity: 0; transform: scale(0.5); }
    }
    @keyframes slideDown {
      from { opacity: 0; transform: translateY(-20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-fly { animation: flyAway 0.7s cubic-bezier(0.4, 0, 0.2, 1) forwards; }
    .animate-fade-out { animation: fadeOut 0.4s ease-out forwards; }
    .animate-slide-down { animation: slideDown 0.3s ease-out; }
  `;

  const currentQuestionData = gameQuestions[currentQuestion];
  const progress = gameQuestions.length > 0 ? ((currentQuestion + 1) / gameQuestions.length) * 100 : 0;

  // ==================== WELCOME SCREEN ====================
  if (gameState === 'welcome') {
    return (
      <div
        ref={gameContainerRef}
        className="min-h-screen bg-gradient-to-br from-[#f8fafc] to-[#dbeafe] flex items-center justify-center p-4 md:p-6 font-sans"
      >
        <style>{styleSheet}</style>
        <audio ref={audioRefs.benar} src="/audio/sound-benar.mp3" preload="auto" />
        <audio ref={audioRefs.salah} src="/audio/sound-salah.mp3" preload="auto" />
        <audio ref={audioRefs.berhasil} src="/audio/sound-berhasil.mp3" preload="auto" />
        <audio ref={audioRefs.gagal} src="/audio/sound-gagal.mp3" preload="auto" />

        <div className="w-full max-w-6xl">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#e5e7eb]">
            <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] p-8 text-white text-center relative">
              <div className="absolute top-4 right-4 opacity-20 text-7xl">📖</div>
              <div className="inline-flex p-4 bg-white/20 rounded-full mb-4 backdrop-blur-sm">
                <span className="text-5xl">📖</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold">GAME CERITA PENGURANGAN</h1>
              <p className="text-lg opacity-90">Belajar Pengurangan 0-10 dengan Cerita Seru!</p>
              <p className="text-sm mt-2 opacity-80">Untuk siswa kelas 1 SD</p>
            </div>

            <div className="p-5 md:p-8 grid md:grid-cols-[1.2fr_1fr] gap-6">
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
                  className="w-full border-2 border-[#4f90c6] text-[#4f90c6] py-3 rounded-xl hover:bg-[#f0f7ff] transition-all"
                >
                  ⛶ {isFullscreen ? 'Keluar Full Screen' : 'Full Screen'}
                </button>
              </div>

              <div className="bg-[#f9fafb] rounded-2xl border p-4 flex flex-col max-h-[400px]">
                <div className="flex justify-between items-center mb-3">
                  <h2 className="text-lg font-bold text-[#355485]">📊 Riwayat</h2>
                  {history.length > 0 && (
                    <button onClick={clearAllHistory} className="text-xs px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600">
                      Hapus Semua
                    </button>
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
                        <span>🎯 {item.correct}/{item.total}</span>
                      </div>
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

  // ==================== RESULT SCREEN ====================
  if (gameState === 'result') {
    const correctCount = score / 10;
    const speedRating = getSpeedRating(elapsedTime, gameQuestions.length, correctCount);
    const accuracy = Math.round((correctCount / gameQuestions.length) * 100);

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
            </div>

            <div className="p-6 md:p-8">
              <div className="text-center mb-8">
                <div className="inline-block bg-gradient-to-r from-[#cbdde9] to-[#90b6d5] px-6 py-4 rounded-2xl shadow-inner">
                  <p className={`text-xl md:text-2xl font-bold ${speedRating.class}`}>{speedRating.text}</p>
                  <div className="text-3xl mt-2 tracking-wider">{'⭐'.repeat(speedRating.stars)}</div>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 mb-8">
                <div className="bg-gradient-to-br from-[#355485]/5 to-[#4f90c6]/5 rounded-2xl p-4 text-center border border-[#e5e7eb] shadow-sm">
                  <p className="text-3xl md:text-4xl font-bold text-[#355485]">{score}</p>
                  <p className="text-xs md:text-sm text-[#6b7280] mt-1 uppercase tracking-wide">Total Skor</p>
                </div>
                <div className="bg-gradient-to-br from-[#355485]/5 to-[#4f90c6]/5 rounded-2xl p-4 text-center border border-[#e5e7eb] shadow-sm">
                  <p className="text-2xl md:text-3xl font-bold text-[#4f90c6]">{formatTime(elapsedTime)}</p>
                  <p className="text-xs md:text-sm text-[#6b7280] mt-1 uppercase tracking-wide">Waktu</p>
                </div>
                <div className="bg-gradient-to-br from-[#355485]/5 to-[#4f90c6]/5 rounded-2xl p-4 text-center border border-[#e5e7eb] shadow-sm">
                  <p className="text-2xl md:text-3xl font-bold text-[#355485]">{correctCount}/{gameQuestions.length}</p>
                  <p className="text-xs md:text-sm text-[#6b7280] mt-1 uppercase tracking-wide">Benar</p>
                </div>
                <div className="bg-gradient-to-br from-[#355485]/5 to-[#4f90c6]/5 rounded-2xl p-4 text-center border border-[#e5e7eb] shadow-sm">
                  <p className="text-2xl md:text-3xl font-bold text-[#4f90c6]">{accuracy}%</p>
                  <p className="text-xs md:text-sm text-[#6b7280] mt-1 uppercase tracking-wide">Akurasi</p>
                </div>
              </div>

              <div className="space-y-3">
                <button onClick={resetGame} className="w-full bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white text-lg md:text-xl font-bold py-4 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2">
                  🔄 Main Lagi (Soal Baru)
                </button>
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={goToWelcome} className="bg-white border-2 border-[#4f90c6] text-[#4f90c6] py-3 rounded-xl font-semibold hover:bg-[#f9fafb] active:scale-95 transition-all flex items-center justify-center gap-2">
                    🏠 Menu
                  </button>
                  <button onClick={printResult} className="bg-gradient-to-r from-[#4f90c6] to-[#90b6d5] text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2">
                    🖨️ Cetak
                  </button>
                </div>
                <button onClick={toggleFullscreen} className="w-full bg-[#f3f4f6] text-[#6b7280] py-3 rounded-xl font-medium hover:bg-[#e5e7eb] active:scale-95 transition-all flex items-center justify-center gap-2">
                  ⛶ {isFullscreen ? 'Keluar Full Screen' : 'Full Screen'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== PLAYING SCREEN ====================
  if (!currentQuestionData || answers.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#f9fafb] to-[#cbdde9] flex items-center justify-center">
        <div className="text-[#355485] text-xl">Memuat soal...</div>
      </div>
    );
  }

  const currentAnswers = answers[currentQuestion] || [];
  const formattedStory = formatStory(currentQuestionData.story);

  return (
    <div ref={gameContainerRef} className="min-h-screen bg-gradient-to-br from-[#f9fafb] to-[#cbdde9] p-4 font-sans overflow-auto">
      <style>{styleSheet}</style>

      <audio ref={audioRefs.benar} src="/audio/sound-benar.mp3" preload="auto" />
      <audio ref={audioRefs.salah} src="/audio/sound-salah.mp3" preload="auto" />
      <audio ref={audioRefs.berhasil} src="/audio/sound-berhasil.mp3" preload="auto" />
      <audio ref={audioRefs.gagal} src="/audio/sound-gagal.mp3" preload="auto" />

      <div className="w-full max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl p-4 shadow-xl border border-[#e5e7eb] mb-4">
          <div className="flex justify-between items-center mb-3 flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white px-3 py-1 rounded-lg font-bold text-sm">
                Soal {currentQuestion + 1}/{gameQuestions.length}
              </div>
              <div className="text-[#4f90c6] font-bold flex items-center gap-1">
                <span className="text-lg">⭐</span>
                <span>{score}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-[#f9fafb] px-3 py-1 rounded-lg border border-[#e5e7eb]">
              <span className="text-lg text-[#4f90c6]">⏱️</span>
              <span className="font-mono text-lg font-bold text-[#355485]">{formatTime(elapsedTime)}</span>
            </div>
          </div>
          <div className="w-full bg-[#e5e7eb] rounded-full h-2 overflow-hidden">
            <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] h-full rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-[#e5e7eb]">
          <div className="bg-gradient-to-br from-[#cbdde9] to-[#90b6d5] bg-opacity-30 p-4 border-b border-[#e5e7eb]">
            <div className="text-center">
              <div className="inline-block bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white px-3 py-1 rounded-full font-bold mb-2 shadow-md text-xs">
                Pengurangan sampai 10
              </div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="text-6xl">{currentQuestionData.item}</div>
              </div>
            </div>
          </div>

          <div className="p-4">
            {/* Animasi terbang */}
            {flyingItems.map((item) => (
              <div
                key={item.id}
                className="fixed text-4xl pointer-events-none z-50 animate-fly"
                style={{
                  left: item.startX,
                  top: item.startY,
                  '--endX': `${item.endX}px`,
                  '--endY': `${item.endY}px`,
                  '--endRotate': `${item.rotation}deg`,
                }}
              >
                {item.emoji}
                <div className="absolute -top-1 -right-1 text-red-500 text-xs">✕</div>
              </div>
            ))}

            <div className="text-center">
              {/* Soal cerita dengan highlight warna */}
              <div className="mb-4 p-4 rounded-xl" style={{ backgroundColor: '#f0f7ff', border: '2px solid #cbdde9' }}>
                <div className="text-base md:text-lg font-medium leading-relaxed" style={{ color: '#2a436c' }}
                     dangerouslySetInnerHTML={{ __html: formattedStory }} />
              </div>

              {/* Semua item visual */}
              <div ref={itemsContainerRef} className="flex flex-wrap justify-center gap-3 mb-4">
                {Array.from({ length: currentQuestionData.num1 }).map((_, index) => {
                  const isSubtracted = selectedAnswer !== null && isCorrect === true && index < currentQuestionData.num2;
                  
                  return (
                    <div
                      key={index}
                      className={`story-item relative text-4xl transition-all duration-300 ${
                        isSubtracted ? 'animate-fade-out pointer-events-none' : ''
                      }`}
                    >
                      {currentQuestionData.item}
                      {selectedAnswer !== null && isCorrect === true && index < currentQuestionData.num2 && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-xl text-red-500 font-bold">✕</div>
                        </div>
                      )}
                      {selectedAnswer !== null && isCorrect === true && index >= currentQuestionData.num2 && (
                        <div className="absolute -top-1 -right-1 text-green-500 text-sm">✓</div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Persamaan matematika */}
              <div className="text-2xl font-bold my-3 p-2 rounded-lg bg-gradient-to-r from-blue-50 to-blue-100 inline-block">
                <span style={{ color: '#355485' }}>{currentQuestionData.num1}</span>
                <span className="mx-2" style={{ color: '#ef4444' }}>−</span>
                <span style={{ color: '#355485' }}>{currentQuestionData.num2}</span>
                <span className="mx-2" style={{ color: '#4f90c6' }}>=</span>
                <span 
                  className={`px-3 py-0.5 rounded-lg transition-all duration-300 text-xl font-bold ${
                    showCorrectAnswer ? 'bg-green-500 text-white' : ''
                  }`}
                  style={{ backgroundColor: showCorrectAnswer ? undefined : '#cbdde9', color: '#2a436c' }}
                >
                  {showCorrectAnswer ? currentQuestionData.correctAnswer : '?'}
                </span>
              </div>
            </div>

            {/* Feedback */}
            {isCorrect !== null && (
              <div
                className={`text-lg font-bold mb-4 p-3 rounded-lg text-center animate-slide-down`}
                style={{
                  backgroundColor: isCorrect ? 'rgba(220, 252, 231, 0.9)' : 'rgba(254, 226, 226, 0.9)',
                  color: isCorrect ? '#16a34a' : '#dc2626',
                  border: `2px solid ${isCorrect ? '#86efac' : '#fca5a5'}`,
                }}
              >
                <div className="flex items-center justify-center gap-2 flex-wrap">
                  <span className="text-xl">{isCorrect ? '🎉' : '😢'}</span>
                  <div className="text-center">
                    {isCorrect ? (
                      <>
                        <div className="font-bold">BENAR!</div>
                        <div className="text-sm">+10 poin • Total: {score + 10}</div>
                      </>
                    ) : (
                      <>
                        <div className="font-bold">SALAH!</div>
                        <div className="text-sm">Jawaban: {currentQuestionData.correctAnswer}</div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Pilihan jawaban */}
            <div className="grid grid-cols-2 gap-3">
              {currentAnswers.map((answer, index) => {
                const letters = ['A', 'B', 'C', 'D'];
                const isCorrectAnswer = answer === currentQuestionData.correctAnswer;
                const isSelected = selectedAnswer === answer;

                let bgColor = '#f9fafb';
                let textColor = '#2a436c';
                let borderColor = '#cbdde9';
                let letterBgColor = '#4f90c6';

                if (selectedAnswer !== null) {
                  if (isSelected) {
                    if (isCorrectAnswer) {
                      bgColor = '#dcfce7';
                      textColor = '#16a34a';
                      borderColor = '#86efac';
                      letterBgColor = '#16a34a';
                    } else {
                      bgColor = '#fee2e2';
                      textColor = '#dc2626';
                      borderColor = '#fca5a5';
                      letterBgColor = '#dc2626';
                    }
                  } else if (isCorrectAnswer && showCorrectAnswer) {
                    bgColor = '#dcfce7';
                    textColor = '#16a34a';
                    borderColor = '#86efac';
                    letterBgColor = '#16a34a';
                  }
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(answer)}
                    disabled={selectedAnswer !== null}
                    className="py-3 rounded-lg text-base font-bold transition-all duration-300 hover:scale-105 hover:shadow-md disabled:scale-100"
                    style={{
                      backgroundColor: bgColor,
                      color: textColor,
                      border: `2px solid ${borderColor}`,
                    }}
                  >
                    <div className="flex items-center justify-center gap-3">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
                        style={{ backgroundColor: letterBgColor, color: '#ffffff' }}
                      >
                        {letters[index]}
                      </div>
                      <div className="text-xl font-bold">{answer}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Hint */}
            <div className="mt-4 text-center">
              <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs" style={{ backgroundColor: '#f0f7ff', color: '#4f90c6' }}>
                <span className="text-sm">💡</span>
                <span>Hitung dengan cermat ya!</span>
              </div>
            </div>
          </div>

          <div className="bg-[#f9fafb] p-3 border-t border-[#e5e7eb] flex gap-2">
            <button onClick={toggleFullscreen} className="flex-1 bg-white border border-[#4f90c6] text-[#4f90c6] py-2 rounded-lg hover:bg-[#f9fafb] transition-all font-semibold active:scale-95 flex items-center justify-center gap-1 text-sm">
              <span>⛶</span> {isFullscreen ? 'Keluar' : 'Fullscreen'}
            </button>
            <button onClick={goToWelcome} className="px-4 bg-[#e5e7eb] text-[#6b7280] py-2 rounded-lg hover:bg-[#cbdde9] transition-all font-semibold active:scale-95 flex items-center gap-1 text-sm">
              <span>🏠</span> Keluar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}