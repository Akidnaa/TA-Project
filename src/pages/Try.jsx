import React, { useState, useRef, useCallback, useEffect } from 'react';

export default function WordSearchGame() {
  // Grid 10x10 dengan kata: SAHABAT, JUJUR, SETIA, PEDULI, BANTU, SHOLEH
  const gridSize = 10;

  // Kata-kata yang harus dicari (posisi sudah fixed di grid)
  const [words, setWords] = useState([
    { word: 'SAHABAT', found: false, positions: [] },
    { word: 'JUJUR', found: false, positions: [] },
    { word: 'SETIA', found: false, positions: [] },
    { word: 'PEDULI', found: false, positions: [] },
    { word: 'BANTU', found: false, positions: [] },
    { word: 'SHOLEH', found: false, positions: [] },
  ]);

  // Grid dengan kata-kata yang sudah ditempatkan
  const [grid, setGrid] = useState([
    ['S', 'A', 'H', 'A', 'B', 'A', 'T', 'X', 'M', 'K'],
    ['E', 'X', 'X', 'X', 'X', 'X', 'X', 'X', 'X', 'O'],
    ['T', 'X', 'J', 'U', 'J', 'U', 'R', 'X', 'X', 'P'],
    ['I', 'X', 'X', 'X', 'X', 'X', 'X', 'X', 'X', 'E'],
    ['A', 'X', 'X', 'P', 'E', 'D', 'U', 'L', 'I', 'D'],
    ['X', 'X', 'X', 'X', 'X', 'X', 'X', 'X', 'X', 'U'],
    ['B', 'A', 'N', 'T', 'U', 'X', 'X', 'X', 'X', 'L'],
    ['X', 'X', 'X', 'X', 'X', 'X', 'X', 'X', 'X', 'I'],
    ['S', 'H', 'O', 'L', 'E', 'H', 'X', 'X', 'X', 'X'],
    ['X', 'X', 'X', 'X', 'X', 'X', 'X', 'X', 'X', 'X'],
  ]);

  // State untuk drag selection
  const [isDragging, setIsDragging] = useState(false);
  const [startCell, setStartCell] = useState(null);
  const [currentCell, setCurrentCell] = useState(null);
  const [selectedCells, setSelectedCells] = useState([]);
  const [foundCells, setFoundCells] = useState([]); // Cells yang sudah benar
  const [showError, setShowError] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [foundWord, setFoundWord] = useState('');

  const gridRef = useRef(null);

  // Cek apakah selection membentuk garis lurus
  const getLineCells = (start, end) => {
    if (!start || !end) return [];

    const cells = [];
    const dx = end.col - start.col;
    const dy = end.row - start.row;

    // Cek apakah horizontal, vertical, atau diagonal
    const isHorizontal = dy === 0;
    const isVertical = dx === 0;
    const isDiagonal = Math.abs(dx) === Math.abs(dy);

    if (!isHorizontal && !isVertical && !isDiagonal) return [];

    const steps = Math.max(Math.abs(dx), Math.abs(dy));
    const stepX = dx === 0 ? 0 : dx / Math.abs(dx);
    const stepY = dy === 0 ? 0 : dy / Math.abs(dy);

    for (let i = 0; i <= steps; i++) {
      cells.push({
        row: start.row + (stepY * i),
        col: start.col + (stepX * i)
      });
    }

    return cells;
  };

  // Get cell from touch/mouse event
  const getCellFromEvent = useCallback((e) => {
    if (!gridRef.current) return null;

    const rect = gridRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const cellSize = rect.width / gridSize;
    const col = Math.floor(x / cellSize);
    const row = Math.floor(y / cellSize);

    if (row >= 0 && row < gridSize && col >= 0 && col < gridSize) {
      return { row, col };
    }
    return null;
  }, []);

  // Handle start drag
  const handleStart = useCallback((e) => {
    e.preventDefault();
    const cell = getCellFromEvent(e);
    if (cell) {
      setIsDragging(true);
      setStartCell(cell);
      setCurrentCell(cell);
      setSelectedCells([cell]);
    }
  }, [getCellFromEvent]);

  // Handle move
  const handleMove = useCallback((e) => {
    if (!isDragging || !startCell) return;
    e.preventDefault();

    const cell = getCellFromEvent(e);
    if (cell) {
      setCurrentCell(cell);
      const lineCells = getLineCells(startCell, cell);
      setSelectedCells(lineCells);
    }
  }, [isDragging, startCell, getCellFromEvent]);

  // Handle end drag
  const handleEnd = useCallback(() => {
    if (!isDragging || selectedCells.length === 0) {
      setIsDragging(false);
      setStartCell(null);
      setCurrentCell(null);
      setSelectedCells([]);
      return;
    }

    // Ambil kata dari selected cells
    const selectedWord = selectedCells.map(cell => grid[cell.row][cell.col]).join('');
    const reversedWord = selectedWord.split('').reverse().join('');

    // Cek apakah kata cocok (normal atau reversed)
    let matchedWord = null;
    let isMatch = false;

    const checkWord = (word) => {
      const found = words.find(w =>
        !w.found && (w.word === word || w.word === reversedWord)
      );
      if (found) {
        matchedWord = found.word;
        return true;
      }
      return false;
    };

    isMatch = checkWord(selectedWord) || checkWord(reversedWord);

    if (isMatch && matchedWord) {
      // Benar!
      setFoundCells(prev => [...prev, ...selectedCells]);
      setWords(prev => prev.map(w =>
        w.word === matchedWord ? { ...w, found: true, positions: selectedCells } : w
      ));
      setFoundWord(matchedWord);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 1500);
    } else if (selectedCells.length > 1) {
      // Salah!
      setShowError(true);
      setTimeout(() => setShowError(false), 1500);
    }

    setIsDragging(false);
    setStartCell(null);
    setCurrentCell(null);
    setSelectedCells([]);
  }, [isDragging, selectedCells, grid, words]);

  // Setup event listeners
  useEffect(() => {
    const gridElement = gridRef.current;
    if (!gridElement) return;

    // Touch events
    gridElement.addEventListener('touchstart', handleStart, { passive: false });
    gridElement.addEventListener('touchmove', handleMove, { passive: false });
    gridElement.addEventListener('touchend', handleEnd);

    // Mouse events
    gridElement.addEventListener('mousedown', handleStart);
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleEnd);

    return () => {
      gridElement.removeEventListener('touchstart', handleStart);
      gridElement.removeEventListener('touchmove', handleMove);
      gridElement.removeEventListener('touchend', handleEnd);
      gridElement.removeEventListener('mousedown', handleStart);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleEnd);
    };
  }, [handleStart, handleMove, handleEnd]);

  // Check if cell is selected (current drag)
  const isCellSelected = (row, col) => {
    return selectedCells.some(c => c.row === row && c.col === col);
  };

  // Check if cell is already found (permanent)
  const isCellFound = (row, col) => {
    return foundCells.some(c => c.row === row && c.col === col);
  };

  // Render kata dengan progress
  const renderWordProgress = (wordObj) => {
    if (wordObj.found) {
      return (
        <span className="text-green-600 font-bold line-through decoration-2">
          {wordObj.word}
        </span>
      );
    }

    // Tampilkan hint: 2 huruf depan + ** + huruf terakhir
    const word = wordObj.word;
    if (word.length <= 3) {
      return <span className="text-gray-700">{word[0]}**</span>;
    }
    return (
      <span className="text-gray-700">
        {word[0]}{word[1]}
        <span className="text-gray-400">{'*'.repeat(word.length - 3)}</span>
        {word[word.length - 1]}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-4 select-none">

      {/* Header */}
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-bold text-indigo-800 mb-2">
          <i className="ri-search-line mr-2"></i>
          Cari Teman Baik
        </h1>
        <p className="text-gray-600">Seret untuk mencari kata!</p>
      </div>

      {/* Game Grid */}
      <div
        ref={gridRef}
        className="relative bg-white rounded-2xl shadow-2xl p-4 touch-none cursor-crosshair"
        style={{ touchAction: 'none' }}
      >
        <div
          className="grid gap-1"
          style={{
            gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
            width: 'min(80vw, 500px)',
            height: 'min(80vw, 500px)'
          }}
        >
          {grid.map((row, rowIndex) =>
            row.map((letter, colIndex) => {
              const selected = isCellSelected(rowIndex, colIndex);
              const found = isCellFound(rowIndex, colIndex);

              return (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  className={`
                    flex items-center justify-center text-xl font-bold rounded-lg
                    transition-all duration-150
                    ${found
                      ? 'bg-green-400 text-white scale-95'
                      : selected
                        ? 'bg-yellow-400 text-white scale-110 shadow-lg'
                        : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                    }
                  `}
                  style={{
                    aspectRatio: '1',
                    userSelect: 'none',
                    WebkitUserSelect: 'none'
                  }}
                  data-row={rowIndex}
                  data-col={colIndex}
                >
                  {letter}
                </div>
              );
            })
          )}
        </div>

        {/* Success Popup */}
        {showSuccess && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-2xl animate-pulse">
            <div className="bg-white rounded-xl p-6 shadow-2xl text-center transform scale-110">
              <i className="ri-checkbox-circle-fill text-5xl text-green-500 mb-2"></i>
              <p className="text-xl font-bold text-green-600">
                Mantap! Ketemu: {foundWord}
              </p>
            </div>
          </div>
        )}

        {/* Error Popup */}
        {showError && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-2xl">
            <div className="bg-white rounded-xl p-6 shadow-2xl text-center">
              <i className="ri-close-circle-fill text-5xl text-red-500 mb-2"></i>
              <p className="text-xl font-bold text-red-600">
                Waduh, coba lagi!
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Word List */}
      <div className="mt-8 bg-white rounded-xl shadow-lg p-6 w-full max-w-lg">
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
          <i className="ri-list-check mr-2 text-indigo-600"></i>
          Kata yang Dicari:
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {words.map((wordObj, index) => (
            <div
              key={index}
              className={`
                p-3 rounded-lg border-2 text-center text-lg font-medium
                ${wordObj.found
                  ? 'border-green-400 bg-green-50'
                  : 'border-gray-200 bg-gray-50'
                }
              `}
            >
              {renderWordProgress(wordObj)}
              {wordObj.found && (
                <i className="ri-check-line ml-2 text-green-600"></i>
              )}
            </div>
          ))}
        </div>

        {/* Progress */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex justify-between items-center text-sm text-gray-600">
            <span>Progress:</span>
            <span className="font-bold text-indigo-600">
              {words.filter(w => w.found).length} / {words.length}
            </span>
          </div>
          <div className="mt-2 h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
              style={{ width: `${(words.filter(w => w.found).length / words.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-6 text-center text-gray-500 text-sm">
        <p><i className="ri-drag-move-line mr-1"></i> Seret dari huruf ke huruf untuk membentuk kata</p>
      </div>
    </div>
  );
}