import { useState } from 'react';

import GamePenjumlahan from './GamePenjumlahan';
import GamePilihanGanda from './GamePilihanGanda';
import HitungJumlahnya from './HitungJumlahnya';

const gameComponents = [
  {
    id: 'game1',
    title: 'Penjumlahan Acak',
    subMateri: 'Penjumlahan',
    description: 'Menjawab soal penjumlahan secara acak untuk melatih kecepatan berhitung.',
    icon: '➕',
    color: 'from-[#4f90c6] to-[#355485]',
    component: <GamePenjumlahan />,
  },
  {
    id: 'game2',
    title: 'Pilihan Ganda',
    subMateri: 'Penjumlahan',
    description: 'Pilih jawaban yang benar dari beberapa pilihan yang tersedia.',
    icon: '🎯',
    color: 'from-[#355485] to-[#4f90c6]',
    component: <GamePilihanGanda />,
  },
  {
    id: 'game3',
    title: 'Hitung Jumlahnya',
    subMateri: 'Penjumlahan',
    description: 'Mengetik hasil penjumlahan untuk melatih kemampuan kalkulasi.',
    icon: '🔢',
    color: 'from-[#4f90c6] to-[#355485]',
    component: <HitungJumlahnya />,
  },
];

export default function GameTab() {
  const [activeGame, setActiveGame] = useState('game1');

  const current = gameComponents.find(g => g.id === activeGame);
  const currentIdx = gameComponents.findIndex(g => g.id === activeGame);

  return (
    <div className="mt-8 space-y-12">
      {/* Game Selection */}
      <div>
        <h2 className="text-3xl font-bold text-[#355485] mb-6 flex items-center gap-3">
          <span>🕹️</span> Pilih Permainan
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {gameComponents.map((game) => (
            <button
              key={game.id}
              onClick={() => setActiveGame(game.id)}
              className={`text-left p-6 rounded-2xl border-2 transition-all duration-300
                border-[#4f90c6] bg-gradient-to-br from-[#f0f7ff] to-white hover:shadow-xl hover:border-[#355485]
                ${activeGame === game.id ? 'ring-2 ring-[#4f90c6]' : ''}
              `}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${game.color} flex items-center justify-center text-white text-xl`}>
                  {game.icon}
                </div>
                <div>
                  <h3 className="font-bold text-[#355485]">{game.title}</h3>
                  <div className="text-sm text-[#6b7280]">{game.subMateri}</div>
                </div>
              </div>
              <p className="text-[#6b7280] text-sm mb-4">{game.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-[#f9fafb] text-[#355485]">
                  ✅ Tersedia
                </span>
                <span className="text-xs text-[#4f90c6] font-semibold">
                  {activeGame === game.id ? '✓ Aktif' : '↪ Klik untuk main'}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Active Game */}
      <div>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-[#355485] flex items-center gap-3">
            <span>🎮</span> {current?.title}
          </h2>
          <div className="flex items-center gap-4">
            <div className="text-sm text-[#6b7280] bg-[#f9fafb] px-4 py-2 rounded-full">
              Sub Materi: {current?.subMateri}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => currentIdx > 0 && setActiveGame(gameComponents[currentIdx - 1].id)}
                disabled={currentIdx === 0}
                className="p-2 rounded-lg bg-[#f9fafb] hover:bg-[#e5e7eb] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >←</button>
              <button
                onClick={() => currentIdx < gameComponents.length - 1 && setActiveGame(gameComponents[currentIdx + 1].id)}
                disabled={currentIdx === gameComponents.length - 1}
                className="p-2 rounded-lg bg-[#f9fafb] hover:bg-[#e5e7eb] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >→</button>
            </div>
          </div>
        </div>

        <div className="animate-fade-in">
          {current?.component}
        </div>

        <div className="mt-8 bg-gradient-to-r from-[#f0f7ff] to-[#e3f2fd] rounded-2xl p-6">
          <h3 className="font-bold text-[#355485] text-lg mb-3 flex items-center gap-2">
            <span>📝</span> Tentang Game Ini
          </h3>
          <p className="text-[#6b7280]">{current?.description}</p>
        </div>
      </div>
    </div>
  );
}