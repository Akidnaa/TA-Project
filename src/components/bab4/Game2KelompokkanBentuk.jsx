// GroupingGame.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';

const GroupingGame = () => {
    // Game States
    const [gameState, setGameState] = useState('welcome');
    const [playerName, setPlayerName] = useState('');
    const [isGuest, setIsGuest] = useState(false);
    const [score, setScore] = useState(0);
    const [startTime, setStartTime] = useState(null);
    const [elapsedTime, setElapsedTime] = useState(0);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [history, setHistory] = useState([]);
    const [isComplete, setIsComplete] = useState(false);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [wrongItems, setWrongItems] = useState([]);

    const timerRef = useRef(null);
    const gameContainerRef = useRef(null);

    // Audio refs
    const audioRefs = {
        benar: useRef(null),
        salah: useRef(null),
        berhasil: useRef(null),
        gagal: useRef(null)
    };

    // Kategori bentuk
    const categories = [
        {
            id: 'segiempat',
            name: 'Segi Empat',
            icon: '/img/persegi.png',
            color: 'from-[#355485] to-[#4f90c6]',
            border: 'border-[#355485]',
            bg: 'bg-[#cbdde9]',
            text: 'text-[#355485]'
        },
        {
            id: 'segitiga',
            name: 'Segi Tiga',
            icon: '/img/segitiga.png',
            color: 'from-[#4f90c6] to-[#90b6d5]',
            border: 'border-[#4f90c6]',
            bg: 'bg-[#90b6d5]',
            text: 'text-[#4f90c6]'
        },
        {
            id: 'lingkaran',
            name: 'Lingkaran',
            icon: '/img/lingkaran.png',
            color: 'from-[#90b6d5] to-[#cbdde9]',
            border: 'border-[#90b6d5]',
            bg: 'bg-[#cbdde9]',
            text: 'text-[#6b7280]'
        },
    ];

    // Master items data
    const masterItems = [
        { id: 1, name: 'Meja', image: '/img/meja.png', category: 'segiempat' },
        { id: 2, name: 'Jendela', image: '/img/jendela.png', category: 'segiempat' },
        { id: 3, name: 'Buku Cerita', image: '/img/buku.png', category: 'segiempat' },
        { id: 4, name: 'Puzzle Angka', image: '/img/puzzle.png', category: 'segiempat' },
        { id: 5, name: 'Cetakan Es Batu', image: '/img/cetakan.png', category: 'segiempat' },
        { id: 6, name: 'Penggaris', image: '/img/penggaris.png', category: 'segitiga' },
        { id: 7, name: 'Gantungan Baju', image: '/img/gantungan.png', category: 'segitiga' },
        { id: 8, name: 'Ban Mobil', image: '/img/ban.png', category: 'lingkaran' },
        { id: 9, name: 'Piring', image: '/img/piring.png', category: 'lingkaran' },
        { id: 10, name: 'Jam Dinding', image: '/img/jam.png', category: 'lingkaran' },
        { id: 11, name: 'Donat', image: '/img/donat.png', category: 'lingkaran' },
        { id: 12, name: 'Uang Koin', image: '/img/koin.png', category: 'lingkaran' },
    ];

    const [items, setItems] = useState([]);
    const [categoryItems, setCategoryItems] = useState({
        segiempat: [],
        segitiga: [],
        lingkaran: []
    });
    const [dragOverCategory, setDragOverCategory] = useState(null);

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
                console.error('Error attempting to enable fullscreen:', err);
            }
        } else {
            try {
                await document.exitFullscreen();
                setIsFullscreen(false);
            } catch (err) {
                console.error('Error attempting to exit fullscreen:', err);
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

    useEffect(() => {
        const saved = localStorage.getItem('groupingGameHistory');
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

    const shuffleArray = (array) => {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    };

    const initializeGame = () => {
        const shuffled = shuffleArray(masterItems.map(item => ({ ...item, isPlaced: false })));
        setItems(shuffled);
        setCategoryItems({ segiempat: [], segitiga: [], lingkaran: [] });
        setScore(0);
        setIsComplete(false);
        setMessage('');
        setMessageType('');
        setWrongItems([]);
        setIsProcessing(false);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const getSpeedRating = (totalTime, totalItems) => {
        const avgTimePerItem = totalTime / totalItems;
        if (avgTimePerItem <= 5) return { text: "Kamu Sangat Cepat!", stars: 5, class: "text-green-600" };
        if (avgTimePerItem <= 10) return { text: "Kamu Cepat!", stars: 4, class: "text-blue-600" };
        if (avgTimePerItem <= 15) return { text: "Kamu Cukup Cepat!", stars: 3, class: "text-yellow-600" };
        if (avgTimePerItem <= 20) return { text: "Kamu Normal!", stars: 2, class: "text-orange-600" };
        return { text: "Kamu Perlu Latihan Lagi! 💪", stars: 1, class: "text-red-600" };
    };

    const calculateScore = (timeTaken) => {
        let baseScore = masterItems.length * 100;
        const timeBonus = Math.max(0, 500 - (timeTaken * 3));
        const avgTime = timeTaken / masterItems.length;
        let speedMultiplier = 1;
        if (avgTime <= 8) speedMultiplier = 2;
        else if (avgTime <= 15) speedMultiplier = 1.5;
        else if (avgTime <= 25) speedMultiplier = 1.2;
        return Math.floor((baseScore + timeBonus) * speedMultiplier);
    };

    // ========== DRAG & DROP HANDLERS YANG DIPERBAIKI ==========

    // Drag start untuk item dari manapun (items pool atau category)
    const handleDragStart = (e, item, fromCategory = false, sourceCategoryId = null) => {
        if (isProcessing) return;

        const dragData = {
            id: item.id,
            fromCategory: fromCategory,
            sourceCategoryId: sourceCategoryId
        };

        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', JSON.stringify(dragData));
    };

    // Drag over kategori
    const handleDragOver = (e, categoryId) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        setDragOverCategory(categoryId);
    };

    const handleDragLeave = () => {
        setDragOverCategory(null);
    };

    // Drop ke kategori
    const handleDrop = (e, targetCategoryId) => {
        e.preventDefault();
        setDragOverCategory(null);
        if (isProcessing) return;

        const data = e.dataTransfer.getData('text/plain');
        if (!data) return;

        const { id, fromCategory, sourceCategoryId } = JSON.parse(data);

        // Cari item berdasarkan sumbernya
        let itemToMove = null;

        if (fromCategory && sourceCategoryId) {
            // Item berasal dari kategori
            itemToMove = categoryItems[sourceCategoryId]?.find(i => i.id === id);
            if (!itemToMove) return;

            // Cegah drop ke kategori yang sama
            if (sourceCategoryId === targetCategoryId) return;

            // Hapus dari kategori sumber
            setCategoryItems(prev => ({
                ...prev,
                [sourceCategoryId]: prev[sourceCategoryId].filter(i => i.id !== id)
            }));
        } else {
            // Item berasal dari items pool
            itemToMove = items.find(i => i.id === id);
            if (!itemToMove || itemToMove.isPlaced) return;

            // Tandai sebagai sudah ditempatkan
            setItems(prev => prev.map(i =>
                i.id === id ? { ...i, isPlaced: true } : i
            ));
        }

        // Tambah ke kategori target
        setCategoryItems(prev => ({
            ...prev,
            [targetCategoryId]: [...prev[targetCategoryId], { ...itemToMove }]
        }));

        playSound('benar');
    };

    // Drop ke items pool (untuk mengembalikan item dari kategori)
    const handleItemsPoolDrop = (e) => {
        e.preventDefault();
        if (isProcessing) return;

        const data = e.dataTransfer.getData('text/plain');
        if (!data) return;

        const { id, fromCategory, sourceCategoryId } = JSON.parse(data);

        // Hanya proses jika item berasal dari kategori
        if (fromCategory && sourceCategoryId) {
            // Cari item di kategori
            const itemToReturn = categoryItems[sourceCategoryId]?.find(i => i.id === id);
            if (!itemToReturn) return;

            // Hapus dari kategori
            setCategoryItems(prev => ({
                ...prev,
                [sourceCategoryId]: prev[sourceCategoryId].filter(i => i.id !== id)
            }));

            // Kembalikan ke items pool
            setItems(prev => prev.map(i =>
                i.id === id ? { ...i, isPlaced: false } : i
            ));

            playSound('benar');
        }
    };

    const checkAnswers = () => {
        if (isProcessing) return;
        setIsProcessing(true);

        const wrong = [];
        let correctCount = 0;

        Object.entries(categoryItems).forEach(([categoryId, catItems]) => {
            catItems.forEach(item => {
                if (item.category !== categoryId) {
                    wrong.push(item.id);
                } else {
                    correctCount++;
                }
            });
        });

        const totalPlaced = Object.values(categoryItems).reduce((acc, curr) => acc + curr.length, 0);

        if (wrong.length === 0 && totalPlaced === masterItems.length) {
            playSound('berhasil');
            const finalTime = elapsedTime;
            const finalScore = calculateScore(finalTime);
            setScore(finalScore);
            setIsComplete(true);
            setMessage('✅ Selamat! Semua pengelompokan benar!');
            setMessageType('success');

            const speedRating = getSpeedRating(finalTime, masterItems.length);
            const newHistoryItem = {
                id: Date.now(),
                date: new Date().toLocaleString('id-ID'),
                playerName: isGuest ? 'Guest' : playerName,
                score: finalScore,
                time: finalTime,
                speedRating: speedRating.text,
                stars: speedRating.stars,
                speedClass: speedRating.class
            };

            const newHistory = [newHistoryItem, ...history.slice(0, 9)];
            localStorage.setItem('groupingGameHistory', JSON.stringify(newHistory));
            setHistory(newHistory);

            setTimeout(() => {
                setGameState('result');
            }, 2000);
        } else if (wrong.length > 0) {
            playSound('salah');
            setWrongItems(wrong);
            setMessage(`❌ Ada ${wrong.length} benda yang salah tempat! Mengembalikan ke tempat semula...`);
            setMessageType('error');

            setTimeout(() => {
                wrong.forEach(itemId => {
                    // Cari item di kategori mana
                    let foundCategory = null;
                    let foundItem = null;

                    for (const [catId, catItems] of Object.entries(categoryItems)) {
                        const item = catItems.find(i => i.id === itemId);
                        if (item) {
                            foundCategory = catId;
                            foundItem = item;
                            break;
                        }
                    }

                    if (foundCategory && foundItem) {
                        // Hapus dari kategori
                        setCategoryItems(prev => ({
                            ...prev,
                            [foundCategory]: prev[foundCategory].filter(i => i.id !== itemId)
                        }));

                        // Kembalikan ke items pool
                        setItems(prev => prev.map(i =>
                            i.id === itemId ? { ...i, isPlaced: false } : i
                        ));
                    }
                });

                setTimeout(() => {
                    setWrongItems([]);
                    setMessage('');
                    setMessageType('');
                    setIsProcessing(false);
                }, 500);
            }, 1500);
        } else {
            setMessage('❌ Letakkan semua benda terlebih dahulu!');
            setMessageType('error');
            setTimeout(() => {
                setMessage('');
                setMessageType('');
                setIsProcessing(false);
            }, 1500);
        }
    };

    const resetGame = () => {
        setGameState('playing');
        setStartTime(Date.now());
        setElapsedTime(0);
        initializeGame();
    };

    const handleStartGame = () => {
        if (!isGuest && !playerName.trim()) {
            alert('Silakan masukkan nama atau pilih mode Guest');
            return;
        }
        setGameState('playing');
        setStartTime(Date.now());
        initializeGame();
    };

    const deleteHistoryItem = (id) => {
        const newHistory = history.filter(item => item.id !== id);
        setHistory(newHistory);
        localStorage.setItem('groupingGameHistory', JSON.stringify(newHistory));
    };

    const clearAllHistory = () => {
        if (window.confirm('Yakin ingin menghapus semua riwayat?')) {
            setHistory([]);
            localStorage.removeItem('groupingGameHistory');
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
                    <h1>PIAGAM PENGHARGAAN</h1>
                    <div class="subtitle">Kelompokkan Bentuk Benda</div>
                    <div class="recipient">Diberikan kepada</div>
                    <div class="name">${item.playerName}</div>
                    <div class="score-label">TOTAL SKOR</div>
                    <div class="score">${item.score}</div>
                    <div class="stars">${'⭐'.repeat(item.stars)}</div>
                    <div class="rating">${item.speedRating}</div>
                    <div class="details">
                        Waktu pengerjaan: <span>${Math.floor(item.time / 60)}:${(item.time % 60).toString().padStart(2, '0')}</span><br/>
                        Jumlah Benda: <span>12</span>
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
        const speedRating = getSpeedRating(elapsedTime, masterItems.length);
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
                    <h1>PIAGAM PENGHARGAAN</h1>
                    <div class="subtitle">Kelompokkan Bentuk Benda</div>
                    <div class="recipient">Diberikan kepada</div>
                    <div class="name">${isGuest ? 'Guest' : playerName}</div>
                    <div class="score-label">TOTAL SKOR</div>
                    <div class="score">${score}</div>
                    <div class="stars">${'⭐'.repeat(speedRating.stars)}</div>
                    <div class="rating">${speedRating.text}</div>
                    <div class="details">
                        Waktu pengerjaan: <span>${formatTime(elapsedTime)}</span><br/>
                        Jumlah Benda: <span>12</span>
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

    const totalPlaced = Object.values(categoryItems).reduce((acc, curr) => acc + curr.length, 0);
    const progress = (totalPlaced / masterItems.length) * 100;

    // Halaman Welcome
    if (gameState === 'welcome') {
        return (
            <div
                ref={gameContainerRef}
                className="min-h-screen bg-gradient-to-br from-[#f8fafc] to-[#dbeafe] flex items-center justify-center p-4 md:p-6 font-sans"
            >
                <div className="w-full max-w-6xl">
                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#e5e7eb]">
                        <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] p-8 text-white text-center relative">
                            <div className="absolute top-4 right-4 opacity-20 text-7xl">🎯</div>
                            <div className="inline-flex p-4 bg-white/20 rounded-full mb-4 backdrop-blur-sm">
                                <span className="text-5xl">🎯</span>
                            </div>
                            <h1 className="text-3xl md:text-4xl font-extrabold">KELOMPOKKAN BENTUK</h1>
                            <p className="text-lg opacity-90">Dari Benda</p>
                            <p className="text-sm mt-2 opacity-80">Seret benda ke kelompok bentuk yang sesuai</p>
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
                                                <span>🎯 12 Benda</span>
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
        const speedRating = getSpeedRating(elapsedTime, masterItems.length);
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
                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div className="bg-gradient-to-br from-[#355485]/5 to-[#4f90c6]/5 rounded-2xl p-5 text-center border border-[#e5e7eb] shadow-sm">
                                    <p className="text-4xl md:text-5xl font-bold text-[#355485]">{score}</p>
                                    <p className="text-xs md:text-sm text-[#6b7280] mt-1 uppercase tracking-wide">Total Skor</p>
                                </div>
                                <div className="bg-gradient-to-br from-[#355485]/5 to-[#4f90c6]/5 rounded-2xl p-5 text-center border border-[#e5e7eb] shadow-sm">
                                    <p className="text-4xl md:text-5xl font-bold text-[#4f90c6]">{formatTime(elapsedTime)}</p>
                                    <p className="text-xs md:text-sm text-[#6b7280] mt-1 uppercase tracking-wide">Waktu</p>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <button onClick={resetGame} className="w-full bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white text-lg md:text-xl font-bold py-4 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2">🔄 Main Lagi</button>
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
    return (
        <div ref={gameContainerRef} className="min-h-screen bg-gradient-to-br from-[#f9fafb] to-[#cbdde9] flex items-center justify-center p-6 font-sans">
            <audio ref={audioRefs.benar} src="/audio/sound-benar.mp3" preload="auto" />
            <audio ref={audioRefs.salah} src="/audio/sound-salah.mp3" preload="auto" />
            <audio ref={audioRefs.berhasil} src="/audio/sound-berhasil.mp3" preload="auto" />
            <audio ref={audioRefs.gagal} src="/audio/sound-gagal.mp3" preload="auto" />

            <div className="w-full max-w-7xl">
                {/* Header Progress */}
                <div className="bg-white rounded-2xl p-5 shadow-xl border border-[#e5e7eb] mb-6">
                    <div className="flex justify-between items-center mb-4 flex-wrap gap-3">
                        <div className="flex items-center gap-3">
                            <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] text-white px-5 py-2 rounded-xl font-bold text-lg shadow-md">Kelompokkan Bentuk</div>
                        </div>
                        <div className="flex items-center gap-2 bg-[#f9fafb] px-4 py-2 rounded-xl border border-[#e5e7eb]">
                            <span className="text-2xl text-[#4f90c6]">⏱️</span>
                            <span className="font-mono text-2xl font-bold text-[#355485]">{formatTime(elapsedTime)}</span>
                        </div>
                    </div>
                    <div className="w-full bg-[#e5e7eb] rounded-full h-3 overflow-hidden mb-4">
                        <div className="bg-gradient-to-r from-[#355485] to-[#4f90c6] h-full rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
                    </div>
                    <div className="flex justify-between items-center flex-wrap gap-3">
                        <span className="text-[#6b7280] font-medium">{totalPlaced}/{masterItems.length} benda</span>
                        <button onClick={checkAnswers} disabled={isProcessing} className={`px-8 py-3 rounded-xl font-bold text-white text-lg transition-all active:scale-95 shadow-lg ${isProcessing ? 'bg-[#9ca3af] cursor-not-allowed' : 'bg-gradient-to-r from-[#355485] to-[#4f90c6] hover:from-[#2a436c] hover:to-[#355485]'}`}>
                            {isProcessing ? '⏳ Memeriksa...' : '🔍 CEK JAWABAN'}
                        </button>
                    </div>
                </div>

                {/* Message */}
                {message && (
                    <div className={`text-center text-xl font-bold py-4 px-6 rounded-xl mb-6 ${messageType === 'success' ? 'bg-green-100 text-green-700 border-2 border-green-300' : 'bg-red-100 text-red-700 border-2 border-red-300'}`}>
                        {message}
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                    {/* LEFT SIDE - ITEMS POOL */}
                    <div
                        className="bg-white rounded-3xl shadow-xl overflow-hidden border border-[#e5e7eb] h-fit"
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={handleItemsPoolDrop}
                    >
                        <div className="bg-gradient-to-r from-[#cbdde9] to-[#90b6d5] p-5">
                            <h2 className="text-xl font-bold text-[#355485] flex items-center gap-2">
                                <span className="text-2xl">📦</span>
                                Benda yang Tersedia
                                <span className="text-sm font-normal ml-2 text-[#6b7280]">
                                    (Seret ke kategori atau tarik kembali ke sini)
                                </span>
                            </h2>
                        </div>

                        <div className="p-6">
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                {items.filter(item => !item.isPlaced).map(item => (
                                    <div
                                        key={item.id}
                                        draggable={!isProcessing}
                                        onDragStart={(e) => handleDragStart(e, item, false, null)}
                                        className={`bg-[#f9fafb] p-4 rounded-xl text-center cursor-move border-2 border-[#e5e7eb] hover:border-[#4f90c6] hover:shadow-lg transition-all transform hover:scale-105 active:scale-95 ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
                                    >
                                        <div className="w-20 h-20 mx-auto mb-2 bg-white rounded-xl flex items-center justify-center shadow-sm">
                                            <img src={item.image} alt={item.name} className="w-16 h-16 object-contain" draggable={false} />
                                        </div>
                                        <div className="font-semibold text-[#355485] text-sm">{item.name}</div>
                                    </div>
                                ))}
                            </div>

                            {items.filter(item => !item.isPlaced).length === 0 && (
                                <div className="text-center py-12 text-[#6b7280] bg-[#f9fafb] rounded-2xl">
                                    <span className="text-5xl mb-3 block">✨</span>
                                    Semua benda sudah dikelompokkan. Klik "CEK JAWABAN"!
                                </div>
                            )}
                        </div>
                    </div>


                    {/* RIGHT SIDE - CATEGORIES */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                        {categories.map(category => (
                            <div
                                key={category.id}
                                onDragOver={(e) => handleDragOver(e, category.id)}
                                onDragLeave={handleDragLeave}
                                onDrop={(e) => handleDrop(e, category.id)}
                                className={`bg-white rounded-3xl shadow-xl overflow-hidden border-2 ${category.border} ${dragOverCategory === category.id ? 'ring-4 ring-[#4f90c6] scale-[1.02]' : ''} transition-all duration-200`}
                            >
                                <div className={`bg-gradient-to-r ${category.color} p-5 text-white text-center`}>
                                    <h2 className="text-2xl font-bold">{category.name}</h2>
                                    <div className="text-sm mt-1 opacity-90">
                                        {categoryItems[category.id].length} benda
                                    </div>
                                </div>

                                <div className="p-4 min-h-[250px] bg-[#f9fafb]">
                                    <div className="space-y-3">
                                        {categoryItems[category.id].map(item => (
                                            <div
                                                key={item.id}
                                                draggable={!isProcessing}
                                                onDragStart={(e) => handleDragStart(e, item, true, category.id)}
                                                className={`p-3 rounded-xl flex items-center gap-3 bg-white border-2 cursor-move ${wrongItems.includes(item.id) ? 'border-red-400 bg-red-50 animate-pulse' : 'border-[#e5e7eb] hover:border-[#4f90c6]'} transition-all shadow-sm`}
                                            >
                                                <img src={item.image} className="w-10 h-10" />
                                                <span className="font-semibold text-[#355485] flex-1">
                                                    {item.name}
                                                </span>
                                            </div>
                                        ))}

                                        {categoryItems[category.id].length === 0 && (
                                            <div className="h-32 border-2 border-dashed border-[#cbdde9] rounded-2xl flex flex-col items-center justify-center text-[#9ca3af] bg-white">
                                                ⬇️ Seret ke sini
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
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
    );
};

export default GroupingGame;
