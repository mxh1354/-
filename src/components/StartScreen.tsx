import { useGameStore } from '../store/gameStore';

export const StartScreen = () => {
  const startGame = useGameStore((state) => state.startGame);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="text-6xl font-bold text-cyan-400 mb-4 tracking-wider" style={{ fontFamily: '"Press Start 2P", monospace' }}>
            MECH
          </h1>
          <h2 className="text-3xl font-bold text-magenta-400 tracking-widest" style={{ fontFamily: '"Press Start 2P", monospace' }}>
            ARENA
          </h2>
        </div>

        <div className="w-48 h-48 mb-8 relative">
          <div className="absolute inset-0 bg-cyan-500/20 rounded-lg animate-pulse"></div>
          <svg viewBox="0 0 100 120" className="w-full h-full">
            <rect x="20" y="10" width="60" height="100" fill="#1a1a2e" stroke="#00ffff" strokeWidth="2" />
            <rect x="30" y="20" width="40" height="35" fill="#00ffff" />
            <rect x="35" y="28" width="12" height="12" fill="#ffffff" />
            <rect x="53" y="28" width="12" height="12" fill="#ffffff" />
            <rect x="37" y="30" width="8" height="8" fill="#000000" />
            <rect x="55" y="30" width="8" height="8" fill="#000000" />
            <rect x="22" y="55" width="12" height="35" fill="#0088aa" />
            <rect x="66" y="55" width="12" height="35" fill="#0088aa" />
            <rect x="25" y="60" width="6" height="25" fill="#00ffff" />
            <rect x="69" y="60" width="6" height="25" fill="#00ffff" />
            <rect x="28" y="90" width="10" height="18" fill="#003344" />
            <rect x="62" y="90" width="10" height="18" fill="#003344" />
            <rect x="30" y="105" width="6" height="8" fill="#0088aa" />
            <rect x="64" y="105" width="6" height="8" fill="#0088aa" />
          </svg>
        </div>

        <button
          onClick={startGame}
          className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold text-xl rounded-lg 
                     hover:from-cyan-400 hover:to-blue-400 transform hover:scale-105 transition-all duration-200
                     shadow-lg shadow-cyan-500/50"
          style={{ fontFamily: '"Press Start 2P", monospace', fontSize: '12px' }}
        >
          START BATTLE
        </button>

        <div className="mt-12 p-6 bg-gray-800/50 rounded-lg max-w-md mx-auto">
          <h3 className="text-cyan-400 mb-4 text-sm" style={{ fontFamily: '"Press Start 2P", monospace' }}>
            CONTROLS
          </h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="text-left">
              <p className="text-gray-400">Player 1 (Cyan)</p>
              <div className="space-y-2 mt-2">
                <p><span className="text-white">A/D</span> - Move</p>
                <p><span className="text-white">W</span> - Attack</p>
                <p><span className="text-white">S</span> - Defend</p>
              </div>
            </div>
            <div className="text-left">
              <p className="text-gray-400">Player 2 (Magenta)</p>
              <div className="space-y-2 mt-2">
                <p><span className="text-white">←/→</span> - Move</p>
                <p><span className="text-white">↑</span> - Attack</p>
                <p><span className="text-white">↓</span> - Defend</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
