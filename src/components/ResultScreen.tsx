import { useGameStore } from '../store/gameStore';

export const ResultScreen = () => {
  const { winner, startGame, resetGame } = useGameStore();
  
  const isPlayer1Winner = winner === 'player1';

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900">
      <div className="text-center">
        <div className={`mb-8 inline-block p-8 rounded-2xl ${isPlayer1Winner ? 'bg-cyan-500/20' : 'bg-magenta-500/20'}`}>
          <div className="text-8xl mb-4 animate-bounce">
            {isPlayer1Winner ? '🤖' : '🦾'}
          </div>
          <h1 
            className={`text-5xl font-bold mb-4 ${isPlayer1Winner ? 'text-cyan-400' : 'text-magenta-400'}`}
            style={{ fontFamily: '"Press Start 2P", monospace' }}
          >
            {isPlayer1Winner ? 'PLAYER 1' : 'PLAYER 2'}
          </h1>
          <p 
            className="text-2xl text-yellow-400"
            style={{ fontFamily: '"Press Start 2P", monospace', fontSize: '16px' }}
          >
            VICTORY!
          </p>
        </div>

        <div className="flex gap-4 justify-center">
          <button
            onClick={startGame}
            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-lg 
                       hover:from-cyan-400 hover:to-blue-400 transform hover:scale-105 transition-all duration-200
                       shadow-lg shadow-cyan-500/50"
            style={{ fontFamily: '"Press Start 2P", monospace', fontSize: '12px' }}
          >
            REMATCH
          </button>
          
          <button
            onClick={resetGame}
            className="px-8 py-4 bg-gray-700 text-white font-bold rounded-lg 
                       hover:bg-gray-600 transform hover:scale-105 transition-all duration-200"
            style={{ fontFamily: '"Press Start 2P", monospace', fontSize: '12px' }}
          >
            MAIN MENU
          </button>
        </div>

        <div className="mt-8 p-6 bg-gray-800/50 rounded-lg max-w-md mx-auto">
          <p className="text-gray-400 text-sm" style={{ fontFamily: '"Press Start 2P", monospace', fontSize: '10px' }}>
            Want a rematch? Click REMATCH to battle again!
          </p>
        </div>
      </div>
    </div>
  );
};
