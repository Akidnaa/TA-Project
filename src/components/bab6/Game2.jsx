import React, { useState, useEffect, useRef, useCallback } from 'react';

const Game2 = () => {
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

  // ==================== BANK SOAL (50 PENJUMLAHAN + 50 PENGURANGAN) ====================
  
  // 50 SOAL PENJUMLAHAN
  const bankSoalPenjumlahan = [
    { x: 5, y: 6, jawaban: 11, objek: "apel", cerita: "Di keranjang ada **5** **apel**. Ayah membeli **6** **apel** lagi." },
    { x: 6, y: 5, jawaban: 11, objek: "jeruk", cerita: "Rina memiliki **6** **jeruk**. Ibu memberinya **5** **jeruk** lagi." },
    { x: 7, y: 4, jawaban: 11, objek: "mangga", cerita: "Di toko buah ada **7** **mangga**. Datang **4** **mangga** baru." },
    { x: 4, y: 7, jawaban: 11, objek: "pisang", cerita: "Kakak punya **4** **pisang**. Adik memberi **7** **pisang**." },
    { x: 5, y: 7, jawaban: 12, objek: "anggur", cerita: "Di piring ada **5** **anggur**. Ditambah **7** **anggur** lagi." },
    { x: 6, y: 6, jawaban: 12, objek: "stroberi", cerita: "Budi memetik **6** **stroberi**. Lalu memetik **6** **stroberi** lagi." },
    { x: 7, y: 5, jawaban: 12, objek: "semangka", cerita: "Di kebun ada **7** **semangka**. Ditanam **5** **semangka** baru." },
    { x: 8, y: 4, jawaban: 12, objek: "pepaya", cerita: "Di gudang ada **8** **pepaya**. Dikirim **4** **pepaya** lagi." },
    { x: 4, y: 8, jawaban: 12, objek: "jambu", cerita: "Siti mempunyai **4** **jambu**. Diberi **8** **jambu** oleh nenek." },
    { x: 5, y: 8, jawaban: 13, objek: "durian", cerita: "Di pasar ada **5** **durian**. Pedagang menambah **8** **durian**." },
    { x: 6, y: 7, jawaban: 13, objek: "rambutan", cerita: "Roni punya **6** **rambutan**. Teman memberi **7** **rambutan**." },
    { x: 7, y: 6, jawaban: 13, objek: "kelengkeng", cerita: "Di toko ada **7** **kelengkeng**. Ditambah **6** **kelengkeng**." },
    { x: 8, y: 5, jawaban: 13, objek: "salak", cerita: "Ani memiliki **8** **salak**. Ibu memberinya **5** **salak** lagi." },
    { x: 9, y: 4, jawaban: 13, objek: "nanas", cerita: "Di keranjang ada **9** **nanas**. Datang **4** **nanas** baru." },
    { x: 4, y: 9, jawaban: 13, objek: "apel", cerita: "Di toko ada **4** **apel**. Dikirim **9** **apel** lagi." },
    { x: 5, y: 9, jawaban: 14, objek: "jeruk", cerita: "Rina mempunyai **5** **jeruk**. Ibu memberi **9** **jeruk** lagi." },
    { x: 6, y: 8, jawaban: 14, objek: "mangga", cerita: "Di toko ada **6** **mangga**. Datang **8** **mangga** baru." },
    { x: 7, y: 7, jawaban: 14, objek: "pisang", cerita: "Kakak punya **7** **pisang**. Adik memberi **7** **pisang**." },
    { x: 8, y: 6, jawaban: 14, objek: "anggur", cerita: "Di piring ada **8** **anggur**. Ditambah **6** **anggur** lagi." },
    { x: 9, y: 5, jawaban: 14, objek: "stroberi", cerita: "Budi memetik **9** **stroberi**. Lalu memetik **5** **stroberi** lagi." },
    { x: 5, y: 10, jawaban: 15, objek: "semangka", cerita: "Di kebun ada **5** **semangka**. Ditanam **10** **semangka** baru." },
    { x: 6, y: 9, jawaban: 15, objek: "pepaya", cerita: "Di gudang ada **6** **pepaya**. Dikirim **9** **pepaya** lagi." },
    { x: 7, y: 8, jawaban: 15, objek: "jambu", cerita: "Siti mempunyai **7** **jambu**. Diberi **8** **jambu** oleh nenek." },
    { x: 8, y: 7, jawaban: 15, objek: "durian", cerita: "Di pasar ada **8** **durian**. Pedagang menambah **7** **durian**." },
    { x: 9, y: 6, jawaban: 15, objek: "rambutan", cerita: "Roni punya **9** **rambutan**. Teman memberi **6** **rambutan**." },
    { x: 10, y: 5, jawaban: 15, objek: "kelengkeng", cerita: "Di toko ada **10** **kelengkeng**. Ditambah **5** **kelengkeng**." },
    { x: 6, y: 10, jawaban: 16, objek: "salak", cerita: "Ani memiliki **6** **salak**. Ibu memberinya **10** **salak** lagi." },
    { x: 7, y: 9, jawaban: 16, objek: "nanas", cerita: "Di keranjang ada **7** **nanas**. Datang **9** **nanas** baru." },
    { x: 8, y: 8, jawaban: 16, objek: "apel", cerita: "Di toko ada **8** **apel**. Dikirim **8** **apel** lagi." },
    { x: 9, y: 7, jawaban: 16, objek: "jeruk", cerita: "Rina mempunyai **9** **jeruk**. Ibu memberi **7** **jeruk** lagi." },
    { x: 10, y: 6, jawaban: 16, objek: "mangga", cerita: "Di toko ada **10** **mangga**. Datang **6** **mangga** baru." },
    { x: 7, y: 10, jawaban: 17, objek: "pisang", cerita: "Kakak punya **7** **pisang**. Adik memberi **10** **pisang**." },
    { x: 8, y: 9, jawaban: 17, objek: "anggur", cerita: "Di piring ada **8** **anggur**. Ditambah **9** **anggur** lagi." },
    { x: 9, y: 8, jawaban: 17, objek: "stroberi", cerita: "Budi memetik **9** **stroberi**. Lalu memetik **8** **stroberi** lagi." },
    { x: 10, y: 7, jawaban: 17, objek: "semangka", cerita: "Di kebun ada **10** **semangka**. Ditanam **7** **semangka** baru." },
    { x: 8, y: 10, jawaban: 18, objek: "pepaya", cerita: "Di gudang ada **8** **pepaya**. Dikirim **10** **pepaya** lagi." },
    { x: 9, y: 9, jawaban: 18, objek: "jambu", cerita: "Siti mempunyai **9** **jambu**. Diberi **9** **jambu** oleh nenek." },
    { x: 10, y: 8, jawaban: 18, objek: "durian", cerita: "Di pasar ada **10** **durian**. Pedagang menambah **8** **durian**." },
    { x: 9, y: 10, jawaban: 19, objek: "rambutan", cerita: "Roni punya **9** **rambutan**. Teman memberi **10** **rambutan**." },
    { x: 10, y: 9, jawaban: 19, objek: "kelengkeng", cerita: "Di toko ada **10** **kelengkeng**. Ditambah **9** **kelengkeng**." },
    { x: 10, y: 10, jawaban: 20, objek: "salak", cerita: "Ani memiliki **10** **salak**. Ibu memberinya **10** **salak** lagi." },
    { x: 11, y: 6, jawaban: 17, objek: "nanas", cerita: "Di keranjang ada **11** **nanas**. Datang **6** **nanas** baru." },
    { x: 12, y: 5, jawaban: 17, objek: "apel", cerita: "Di toko ada **12** **apel**. Dikirim **5** **apel** lagi." },
    { x: 11, y: 7, jawaban: 18, objek: "jeruk", cerita: "Rina mempunyai **11** **jeruk**. Ibu memberi **7** **jeruk** lagi." },
    { x: 12, y: 6, jawaban: 18, objek: "mangga", cerita: "Di toko ada **12** **mangga**. Datang **6** **mangga** baru." },
    { x: 13, y: 5, jawaban: 18, objek: "pisang", cerita: "Kakak punya **13** **pisang**. Adik memberi **5** **pisang**." },
    { x: 11, y: 8, jawaban: 19, objek: "anggur", cerita: "Di piring ada **11** **anggur**. Ditambah **8** **anggur** lagi." },
    { x: 12, y: 7, jawaban: 19, objek: "stroberi", cerita: "Budi memetik **12** **stroberi**. Lalu memetik **7** **stroberi** lagi." },
    { x: 13, y: 6, jawaban: 19, objek: "semangka", cerita: "Di kebun ada **13** **semangka**. Ditanam **6** **semangka** baru." },
    { x: 14, y: 5, jawaban: 19, objek: "pepaya", cerita: "Di gudang ada **14** **pepaya**. Dikirim **5** **pepaya** lagi." },
    { x: 11, y: 9, jawaban: 20, objek: "jambu", cerita: "Siti mempunyai **11** **jambu**. Diberi **9** **jambu** oleh nenek." },
    { x: 12, y: 8, jawaban: 20, objek: "durian", cerita: "Di pasar ada **12** **durian**. Pedagang menambah **8** **durian**." },
    { x: 13, y: 7, jawaban: 20, objek: "rambutan", cerita: "Roni punya **13** **rambutan**. Teman memberi **7** **rambutan**." },
    { x: 14, y: 6, jawaban: 20, objek: "kelengkeng", cerita: "Di toko ada **14** **kelengkeng**. Ditambah **6** **kelengkeng**." },
    { x: 15, y: 5, jawaban: 20, objek: "salak", cerita: "Ani memiliki **15** **salak**. Ibu memberinya **5** **salak** lagi." }
  ];

  // 50 SOAL PENGURANGAN
  const bankSoalPengurangan = [
    { x: 11, y: 6, jawaban: 5, objek: "apel", cerita: "Di keranjang ada **11** **apel**. **6** **apel** dimakan." },
    { x: 12, y: 7, jawaban: 5, objek: "jeruk", cerita: "Rina punya **12** **jeruk**. **7** **jeruk** diberikan ke teman." },
    { x: 13, y: 8, jawaban: 5, objek: "mangga", cerita: "Di toko ada **13** **mangga**. **8** **mangga** terjual." },
    { x: 14, y: 9, jawaban: 5, objek: "pisang", cerita: "Kakak punya **14** **pisang**. **9** **pisang** dimakan adik." },
    { x: 15, y: 10, jawaban: 5, objek: "anggur", cerita: "Di piring ada **15** **anggur**. **10** **anggur** dimakan." },
    { x: 11, y: 5, jawaban: 6, objek: "stroberi", cerita: "Budi memetik **11** **stroberi**. **5** **stroberi** busuk." },
    { x: 12, y: 6, jawaban: 6, objek: "semangka", cerita: "Di kebun ada **12** **semangka**. **6** **semangka** dipanen." },
    { x: 13, y: 7, jawaban: 6, objek: "pepaya", cerita: "Di gudang ada **13** **pepaya**. **7** **pepaya** dibagikan." },
    { x: 14, y: 8, jawaban: 6, objek: "jambu", cerita: "Siti mempunyai **14** **jambu**. **8** **jambu** dijual." },
    { x: 15, y: 9, jawaban: 6, objek: "durian", cerita: "Di pasar ada **15** **durian**. **9** **durian** laku." },
    { x: 16, y: 10, jawaban: 6, objek: "rambutan", cerita: "Roni punya **16** **rambutan**. **10** **rambutan** diberikan." },
    { x: 11, y: 4, jawaban: 7, objek: "kelengkeng", cerita: "Di toko ada **11** **kelengkeng**. **4** **kelengkeng** terjual." },
    { x: 12, y: 5, jawaban: 7, objek: "salak", cerita: "Ani memiliki **12** **salak**. **5** **salak** dimakan." },
    { x: 13, y: 6, jawaban: 7, objek: "nanas", cerita: "Di keranjang ada **13** **nanas**. **6** **nanas** dibagikan." },
    { x: 14, y: 7, jawaban: 7, objek: "apel", cerita: "Di toko ada **14** **apel**. **7** **apel** busuk." },
    { x: 15, y: 8, jawaban: 7, objek: "jeruk", cerita: "Rina punya **15** **jeruk**. **8** **jeruk** diberikan." },
    { x: 16, y: 9, jawaban: 7, objek: "mangga", cerita: "Di toko ada **16** **mangga**. **9** **mangga** terjual." },
    { x: 17, y: 10, jawaban: 7, objek: "pisang", cerita: "Kakak punya **17** **pisang**. **10** **pisang** dimakan." },
    { x: 16, y: 8, jawaban: 8, objek: "anggur", cerita: "Di piring ada **16** **anggur**. **8** **anggur** dimakan." },
    { x: 17, y: 9, jawaban: 8, objek: "stroberi", cerita: "Budi memetik **17** **stroberi**. **9** **stroberi** busuk." },
    { x: 18, y: 10, jawaban: 8, objek: "semangka", cerita: "Di kebun ada **18** **semangka**. **10** **semangka** dipanen." },
    { x: 15, y: 7, jawaban: 8, objek: "pepaya", cerita: "Di gudang ada **15** **pepaya**. **7** **pepaya** dibagikan." },
    { x: 14, y: 6, jawaban: 8, objek: "jambu", cerita: "Siti mempunyai **14** **jambu**. **6** **jambu** dijual." },
    { x: 13, y: 5, jawaban: 8, objek: "durian", cerita: "Di pasar ada **13** **durian**. **5** **durian** laku." },
    { x: 12, y: 4, jawaban: 8, objek: "rambutan", cerita: "Roni punya **12** **rambutan**. **4** **rambutan** diberikan." },
    { x: 17, y: 8, jawaban: 9, objek: "kelengkeng", cerita: "Di toko ada **17** **kelengkeng**. **8** **kelengkeng** terjual." },
    { x: 18, y: 9, jawaban: 9, objek: "salak", cerita: "Ani memiliki **18** **salak**. **9** **salak** dimakan." },
    { x: 19, y: 10, jawaban: 9, objek: "nanas", cerita: "Di keranjang ada **19** **nanas**. **10** **nanas** dibagikan." },
    { x: 16, y: 7, jawaban: 9, objek: "apel", cerita: "Di toko ada **16** **apel**. **7** **apel** busuk." },
    { x: 15, y: 6, jawaban: 9, objek: "jeruk", cerita: "Rina punya **15** **jeruk**. **6** **jeruk** diberikan." },
    { x: 14, y: 5, jawaban: 9, objek: "mangga", cerita: "Di toko ada **14** **mangga**. **5** **mangga** terjual." },
    { x: 18, y: 8, jawaban: 10, objek: "pisang", cerita: "Kakak punya **18** **pisang**. **8** **pisang** dimakan adik." },
    { x: 19, y: 9, jawaban: 10, objek: "anggur", cerita: "Di piring ada **19** **anggur**. **9** **anggur** dimakan." },
    { x: 20, y: 10, jawaban: 10, objek: "stroberi", cerita: "Budi memetik **20** **stroberi**. **10** **stroberi** busuk." },
    { x: 17, y: 7, jawaban: 10, objek: "semangka", cerita: "Di kebun ada **17** **semangka**. **7** **semangka** dipanen." },
    { x: 16, y: 6, jawaban: 10, objek: "pepaya", cerita: "Di gudang ada **16** **pepaya**. **6** **pepaya** dibagikan." },
    { x: 20, y: 9, jawaban: 11, objek: "jambu", cerita: "Siti mempunyai **20** **jambu**. **9** **jambu** dijual." },
    { x: 19, y: 8, jawaban: 11, objek: "durian", cerita: "Di pasar ada **19** **durian**. **8** **durian** laku." },
    { x: 18, y: 7, jawaban: 11, objek: "rambutan", cerita: "Roni punya **18** **rambutan**. **7** **rambutan** diberikan." },
    { x: 17, y: 6, jawaban: 11, objek: "kelengkeng", cerita: "Di toko ada **17** **kelengkeng**. **6** **kelengkeng** terjual." },
    { x: 16, y: 5, jawaban: 11, objek: "salak", cerita: "Ani memiliki **16** **salak**. **5** **salak** dimakan." },
    { x: 20, y: 8, jawaban: 12, objek: "nanas", cerita: "Di keranjang ada **20** **nanas**. **8** **nanas** dibagikan." },
    { x: 19, y: 7, jawaban: 12, objek: "apel", cerita: "Di toko ada **19** **apel**. **7** **apel** busuk." },
    { x: 18, y: 6, jawaban: 12, objek: "jeruk", cerita: "Rina punya **18** **jeruk**. **6** **jeruk** diberikan." },
    { x: 17, y: 5, jawaban: 12, objek: "mangga", cerita: "Di toko ada **17** **mangga**. **5** **mangga** terjual." },
    { x: 20, y: 7, jawaban: 13, objek: "pisang", cerita: "Kakak punya **20** **pisang**. **7** **pisang** dimakan adik." },
    { x: 19, y: 6, jawaban: 13, objek: "anggur", cerita: "Di piring ada **19** **anggur**. **6** **anggur** dimakan." },
    { x: 18, y: 5, jawaban: 13, objek: "stroberi", cerita: "Budi memetik **18** **stroberi**. **5** **stroberi** busuk." },
    { x: 20, y: 6, jawaban: 14, objek: "semangka", cerita: "Di kebun ada **20** **semangka**. **6** **semangka** dipanen." },
    { x: 19, y: 5, jawaban: 14, objek: "pepaya", cerita: "Di gudang ada **19** **pepaya**. **5** **pepaya** dibagikan." },
    { x: 20, y: 5, jawaban: 15, objek: "jambu", cerita: "Siti mempunyai **20** **jambu**. **5** **jambu** dijual." }
  ];

  // Fungsi ambil soal acak dari bank soal
  const ambilSoalAcak = (mode, count = 10) => {
    const bankSoal = mode === 'penjumlahan' ? bankSoalPenjumlahan : bankSoalPengurangan;
    
    // Acak urutan bank soal
    const shuffledBank = [...bankSoal];
    for (let i = shuffledBank.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledBank[i], shuffledBank[j]] = [shuffledBank[j], shuffledBank[i]];
    }
    
    // Ambil 'count' soal pertama dari hasil acak
    const selectedSoal = shuffledBank.slice(0, count);
    
    // Konversi ke format soal yang sesuai
    return selectedSoal.map(soal => {
      const answer = soal.jawaban;
      
      // Buat pilihan ganda
      const pilihan = [
        { id: 'A', text: `${answer + 2}`, benar: false },
        { id: 'B', text: `${answer}`, benar: true },
        { id: 'C', text: `${answer + 1}`, benar: false },
        { id: 'D', text: `${answer - 1 > 0 ? answer - 1 : answer + 3}`, benar: false }
      ].sort(() => Math.random() - 0.5);
      
      return {
        id: Date.now() + Math.random() + soal.x + soal.y,
        title: mode === 'penjumlahan' ? "Penjumlahan" : "Pengurangan",
        emoji: mode === 'penjumlahan' ? "➕" : "➖",
        pertanyaan: soal.cerita,
        hint: `${mode === 'penjumlahan' ? 'Jumlahkan' : 'Kurangi'} ${soal.x} ${mode === 'penjumlahan' ? '+' : '-'} ${soal.y} = ?`,
        data: { x: soal.x, y: soal.y, object: soal.objek, action: "", operation: mode === 'penjumlahan' ? '+' : '-' },
        pilihan: pilihan,
        jawaban: pilihan.find(p => p.benar === true).id
      };
    });
  };

  // Fungsi untuk format teks dengan highlight
  const formatQuestionText = (text, x, y, object, action) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        const content = part.slice(2, -2);
        
        if (content === `{x}` || content === x?.toString()) {
          return (
            <span key={index} className="font-bold px-2 rounded inline-block mx-1" style={{ backgroundColor: '#FF6B6B', color: '#FFFFFF', padding: '2px 8px' }}>
              {x}
            </span>
          );
        }
        
        if (content === `{y}` || content === y?.toString()) {
          return (
            <span key={index} className="font-bold px-2 rounded inline-block mx-1" style={{ backgroundColor: '#4ECDC4', color: '#FFFFFF', padding: '2px 8px' }}>
              {y}
            </span>
          );
        }
        
        if (content === `{object}` || content === object) {
          return (
            <span key={index} className="font-bold italic px-2 rounded inline-block mx-1" style={{ backgroundColor: '#FFD166', color: '#355485', padding: '2px 8px', borderBottom: '2px solid #FF9F43' }}>
              {object}
            </span>
          );
        }
        
        return content;
      }
      return part;
    });
  };

  const playSound = (type) => {
    const audio = audioRefs[type].current;
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(e => console.log('Audio play failed:', e));
    }
  };

  // ========== PERBAIKAN FULLSCREEN ==========
  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        // Masuk fullscreen - target ke container utama
        const container = gameContainerRef.current;
        if (container) {
          await container.requestFullscreen();
          setIsFullscreen(true);
          // Izinkan scroll setelah fullscreen
          document.body.style.overflow = 'auto';
        }
      } else {
        // Keluar fullscreen
        await document.exitFullscreen();
        setIsFullscreen(false);
        // Reset scroll
        document.body.style.overflow = 'auto';
      }
    } catch (err) {
      console.error('Fullscreen error:', err);
      // Jika gagal, coba alternate method
      try {
        if (document.fullscreenElement) {
          await document.exitFullscreen();
          setIsFullscreen(false);
          document.body.style.overflow = 'auto';
        }
      } catch (e) {
        console.error('Exit fullscreen error:', e);
      }
    }
  }, []);

  // Listen fullscreen change event
  useEffect(() => {
    const handleFullscreenChange = () => {
      const isFS = !!document.fullscreenElement;
      setIsFullscreen(isFS);
      // Pastikan scroll tetap bisa
      document.body.style.overflow = 'auto';
      if (gameContainerRef.current) {
        gameContainerRef.current.style.overflow = 'auto';
      }
    };
    
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.body.style.overflow = 'auto';
    };
  }, []);

  // Load history dari localStorage
  useEffect(() => {
    const saved = localStorage.getItem('mathGameHistory');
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

  // Ambil 10 soal acak dari total bank soal (50 penjumlahan atau 50 pengurangan)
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

  const progress = shuffledQuestions.length > 0 ? ((currentQuestion + 1) / shuffledQuestions.length) * 100 : 0;
  const currentSoal = shuffledQuestions[currentQuestion];

  // Halaman Welcome - tambahkan style scroll
  if (gameState === 'welcome') {
    return (
      <>
        <audio ref={audioRefs.benar} src="/audio/sound-benar.mp3" preload="auto" />
        <audio ref={audioRefs.salah} src="/audio/sound-salah.mp3" preload="auto" />
        <audio ref={audioRefs.berhasil} src="/audio/sound-berhasil.mp3" preload="auto" />
        <audio ref={audioRefs.gagal} src="/audio/sound-gagal.mp3" preload="auto" />

        <div ref={gameContainerRef} className="min-h-screen bg-gradient-to-br from-[#f8fafc] to-[#dbeafe] flex items-center justify-center p-4 md:p-6 font-sans overflow-auto">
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
                {/* LEFT - PLAYER */}
                <div className="space-y-6">
                  {/* Pilih Mode Game */}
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
                    🚀 {gameMode ? `Mulai ${gameMode === 'penjumlahan' ? 'Penjumlahan' : 'Pengurangan'} ` : 'Pilih Mode Dulu'}
                  </button>

                  <button
                    onClick={toggleFullscreen}
                    className="w-full border-2 border-[#4f90c6] text-[#4f90c6] py-3 rounded-xl hover:bg-[#f0f7ff] transition-all"
                  >
                    ⛶ {isFullscreen ? 'Keluar Full Screen' : 'Full Screen'}
                  </button>
                </div>

                {/* RIGHT - HISTORY */}
                <div className="bg-[#f9fafb] rounded-2xl border p-4 flex flex-col max-h-[400px] overflow-auto">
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

  // Halaman Result - tambahkan style scroll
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

        <div ref={gameContainerRef} className="min-h-screen bg-gradient-to-br from-[#f9fafb] to-[#cbdde9] flex items-center justify-center p-4 md:p-6 font-sans overflow-auto">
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
                  <button onClick={toggleFullscreen} className="w-full bg-[#f3f4f6] text-[#6b7280] py-3 rounded-xl font-medium hover:bg-[#e5e7eb] active:scale-95 transition-all flex items-center justify-center gap-2">
                    ⛶ {isFullscreen ? 'Keluar Full Screen' : 'Full Screen'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Halaman Playing - tambahkan style scroll dan perbaikan fullscreen
  if (gameState === 'playing' && currentSoal) {
    const selectedAnswer = selectedAnswers[currentSoal.id];
    
    // Format teks untuk soal cerita
    let formattedQuestion = currentSoal.pertanyaan;
    formattedQuestion = formattedQuestion.replace(/\*\*(\d+)\*\*/g, (match, num) => {
      return `<span class="font-bold px-2 rounded inline-block mx-1" style="background-color: #FF6B6B; color: #FFFFFF; padding: 2px 8px">${num}</span>`;
    });
    formattedQuestion = formattedQuestion.replace(/\*\*(apel|jeruk|mangga|pisang|anggur|stroberi|semangka|pepaya|jambu|durian|rambutan|kelengkeng|salak|nanas|buku|pensil|penghapus|penggaris|spidol|krayon|cat air|bola|boneka)\*\*/g, (match, obj) => {
      return `<span class="font-bold italic px-2 rounded inline-block mx-1" style="background-color: #FFD166; color: #355485; padding: 2px 8px; border-bottom: 2px solid #FF9F43">${obj}</span>`;
    });

    // Visualisasi benda
    const getEmoji = () => {
      const emojis = {
        "apel": "🍎", "jeruk": "🍊", "mangga": "🥭", "pisang": "🍌", "anggur": "🍇",
        "stroberi": "🍓", "semangka": "🍉", "pepaya": "🍈", "jambu": "🍐", "durian": "🌰",
        "rambutan": "🍈", "kelengkeng": "🫐", "salak": "🐍", "nanas": "🍍", "buku": "📚",
        "pensil": "✏️", "penghapus": "🧽", "penggaris": "📏", "spidol": "🖍️", "krayon": "🖍️",
        "cat air": "🎨", "bola": "⚽", "boneka": "🧸"
      };
      return emojis[currentSoal.data.object] || "🔢";
    };

    const emoji = getEmoji();
    const totalItems = currentSoal.data.operation === '+' ? currentSoal.data.x + currentSoal.data.y : currentSoal.data.x;
    const removedItems = currentSoal.data.operation === '-' ? currentSoal.data.y : 0;

    return (
      <>
        <audio ref={audioRefs.benar} src="/audio/sound-benar.mp3" preload="auto" />
        <audio ref={audioRefs.salah} src="/audio/sound-salah.mp3" preload="auto" />
        <audio ref={audioRefs.berhasil} src="/audio/sound-berhasil.mp3" preload="auto" />
        <audio ref={audioRefs.gagal} src="/audio/sound-gagal.mp3" preload="auto" />

        <div ref={gameContainerRef} className="min-h-screen bg-gradient-to-br from-[#f9fafb] to-[#cbdde9] p-6 font-sans overflow-auto">
          <div className="w-full max-w-7xl mx-auto">
            {/* Header Progress */}
            <div className="bg-white rounded-2xl p-5 shadow-xl border border-[#e5e7eb] mb-6">
              <div className="flex justify-between items-center mb-4 flex-wrap gap-3">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white px-5 py-2 rounded-xl font-bold text-lg shadow-md">
                    {gameMode === 'penjumlahan' ? 'Penjumlahan' : 'Pengurangan'}
                  </div>
                  <div className="text-[#4f90c6] font-bold text-lg flex items-center gap-1">
                    <span className="text-2xl">{gameMode === 'penjumlahan' ? '➕' : '➖'}</span>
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

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column - Visualisasi */}
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-[#e5e7eb]">
                <div className="bg-gradient-to-r from-[#cbdde9] to-[#90b6d5] p-5">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center shadow-md">
                      <span className="text-3xl">{gameMode === 'penjumlahan' ? '➕' : '➖'}</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#355485]">Visualisasi Soal</h3>
                      <p className="text-sm text-[#6b7280]">Lihat gambar untuk membantu menghitung</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 max-h-[500px] overflow-y-auto">
                  <div className="flex flex-wrap justify-center gap-3 mb-6">
                    {Array.from({ length: totalItems }).map((_, i) => {
                      let bgColor = '#4f90c6';
                      let status = '';
                      
                      if (currentSoal.data.operation === '+') {
                        bgColor = i < currentSoal.data.x ? '#FF6B6B' : '#4ECDC4';
                        status = i < currentSoal.data.x ? 'awal' : 'tambah';
                      } else {
                        const isRemoved = i < removedItems;
                        bgColor = isRemoved ? '#FF6B6B' : '#4ECDC4';
                        status = isRemoved ? 'diambil' : 'tersisa';
                      }
                      
                      return (
                        <div key={i} className={`flex flex-col items-center transition-all duration-500 ${currentSoal.data.operation === '-' && i < removedItems ? 'opacity-40 scale-75' : 'opacity-100'}`}>
                          <div className="w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center text-3xl shadow-md" style={{ backgroundColor: bgColor }}>
                            {emoji}
                          </div>
                          <div className="text-xs font-bold mt-1 px-2 py-0.5 rounded-full" style={{ backgroundColor: bgColor === '#FF6B6B' ? '#FFE5E5' : '#E5F7F5', color: bgColor === '#FF6B6B' ? '#FF6B6B' : '#4ECDC4' }}>
                            {status}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Kalkulator Visual TANPA Jawaban */}
                  <div className="mt-4 p-4 rounded-lg bg-[#f0f7ff]">
                    <div className="text-center font-bold mb-2 text-[#355485]">🧮 Cara Menghitung:</div>
                    <div className="flex items-center justify-center gap-2 text-xl flex-wrap">
                      <div className="px-4 py-2 rounded-lg" style={{ backgroundColor: '#FF6B6B', color: 'white' }}>{currentSoal.data.x}</div>
                      <div className="px-2 text-[#355485] text-2xl font-bold">{currentSoal.data.operation === '+' ? '+' : '−'}</div>
                      <div className="px-4 py-2 rounded-lg" style={{ backgroundColor: '#4ECDC4', color: 'white' }}>{currentSoal.data.y}</div>
                      <div className="px-2 text-[#355485] text-2xl font-bold">=</div>
                      <div className="px-4 py-2 rounded-lg bg-[#FFD166] text-[#355485] font-bold" style={{ border: '2px solid #FF9F43', minWidth: '60px', textAlign: 'center' }}>
                        <span className="text-2xl">❓</span>
                      </div>
                    </div>
                    <p className="text-xs text-center text-gray-500 mt-3 bg-yellow-50 p-2 rounded-lg">
                      ✏️ Hitung sendiri, jangan lihat jawaban! Gunakan jari atau coretan.
                    </p>
                  </div>

                  {/* Hint Button */}
                  <button
                    onClick={() => setShowHint(!showHint)}
                    className="w-full mt-6 py-2 bg-gradient-to-r from-[#cbdde9] to-[#90b6d5] hover:from-[#90b6d5] hover:to-[#4f90c6] text-[#355485] font-bold rounded-xl transition-all"
                  >
                    💡 {showHint ? 'Sembunyikan Petunjuk' : 'Tampilkan Petunjuk'}
                  </button>

                  {showHint && !showFeedback && (
                    <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-xl">
                      <p className="text-sm text-[#6b7280]">💡 {currentSoal.hint}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column - Questions & Answers */}
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-[#e5e7eb]">
                <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] p-5">
                  <h3 className="text-white font-bold text-lg flex items-center gap-2">
                    <span>❓</span> Pertanyaan
                  </h3>
                </div>

                <div className="p-6 max-h-[500px] overflow-y-auto">
                  <div className="p-4 bg-[#f9fafb] rounded-xl border border-[#e5e7eb] mb-6">
                    <div className="text-lg font-semibold text-[#355485] leading-relaxed"
                         dangerouslySetInnerHTML={{ __html: formattedQuestion }} />
                  </div>

                  <div className="space-y-3">
                    {currentSoal.pilihan.map((option) => {
                      const isSelected = selectedAnswer === option.id;
                      const isCorrectAnswer = option.id === currentSoal.jawaban;
                      return (
                        <button
                          key={option.id}
                          onClick={() => handleAnswer(option.id)}
                          disabled={showFeedback}
                          className={`
                            w-full p-4 rounded-xl text-left transition-all duration-300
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
                          <div className="flex items-center gap-4">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold
                              ${isSelected && !showFeedback ? 'bg-white text-[#355485]' :
                                isSelected && showFeedback ? (isCorrectAnswer ? 'bg-green-500 text-white' : 'bg-red-500 text-white') :
                                  showFeedback && isCorrectAnswer && !isSelected ? 'bg-green-500 text-white' :
                                    'bg-[#cbdde9] text-[#355485]'}`}>
                              {option.id}
                            </div>
                            <div className="flex-1 font-medium text-lg">{option.text}</div>
                            {isSelected && showFeedback && (
                              <span className="text-2xl">{isCorrectAnswer ? '✅' : '❌'}</span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {showFeedback && (
                    <div className={`mt-6 p-4 rounded-xl text-center ${selectedAnswer === currentSoal.jawaban ? 'bg-green-50 border border-green-300' : 'bg-red-50 border border-red-300'}`}>
                      <p className={`font-bold ${selectedAnswer === currentSoal.jawaban ? 'text-green-700' : 'text-red-700'}`}>
                        {selectedAnswer === currentSoal.jawaban ? '✅ BENAR! +20 Poin' : '❌ SALAH! -10 Poin'}
                      </p>
                      {selectedAnswer !== currentSoal.jawaban && (
                        <p className="text-sm text-[#6b7280] mt-1">
                          Jawaban benar: {currentSoal.pilihan.find(p => p.id === currentSoal.jawaban)?.text}
                        </p>
                      )}
                      <p className="text-xs text-[#9ca3af] mt-2">Soal berikutnya akan dimulai...</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Controls Footer */}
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
      </>
    );
  }

  // Loading state
  return (
    <div ref={gameContainerRef} className="min-h-screen bg-gradient-to-br from-[#f9fafb] to-[#cbdde9] flex items-center justify-center overflow-auto">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-[#cbdde9] border-t-[#355485] rounded-full animate-spin mx-auto mb-4" />
        <p className="text-[#6b7280]">Memuat game...</p>
      </div>
    </div>
  );
};

export default Game2;