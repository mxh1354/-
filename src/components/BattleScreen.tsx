import { useEffect, useRef, useCallback } from 'react';
import { useGameStore } from '../store/gameStore';
import { Renderer } from '../game/Renderer';
import { HealthBar } from './HealthBar';

export const BattleScreen = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<Renderer | null>(null);
  const lastTimeRef = useRef<number>(0);
  
  const { player1, player2, battleLog, moveMech, attack, defend, updateGame } = useGameStore();

  useEffect(() => {
    if (canvasRef.current && !rendererRef.current) {
      rendererRef.current = new Renderer(canvasRef.current);
    }
  }, []);

  useEffect(() => {
    const gameLoop = (currentTime: number) => {
      if (!lastTimeRef.current) {
        lastTimeRef.current = currentTime;
      }
      
      const deltaTime = currentTime - lastTimeRef.current;
      lastTimeRef.current = currentTime;
      
      updateGame(deltaTime);
      
      if (rendererRef.current) {
        rendererRef.current.render(player1, player2);
      }
      
      requestAnimationFrame(gameLoop);
    };
    
    const animationId = requestAnimationFrame(gameLoop);
    
    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [player1, player2, updateGame]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    switch (e.key.toLowerCase()) {
      case 'a':
        moveMech('player1', 'left');
        break;
      case 'd':
        moveMech('player1', 'right');
        break;
      case 'w':
        attack('player1');
        break;
      case 's':
        defend('player1');
        break;
      case 'arrowleft':
        e.preventDefault();
        moveMech('player2', 'left');
        break;
      case 'arrowright':
        e.preventDefault();
        moveMech('player2', 'right');
        break;
      case 'arrowup':
        e.preventDefault();
        attack('player2');
        break;
      case 'arrowdown':
        e.preventDefault();
        defend('player2');
        break;
    }
  }, [moveMech, attack, defend]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 p-4">
      <div className="w-full max-w-[800px]">
        <div className="mb-4">
          <HealthBar
            health={player1.health}
            maxHealth={player1.maxHealth}
            playerName="P1"
            color="cyan"
            attackCooldown={player1.attackCooldown}
            defenseCooldown={player1.defenseCooldown}
          />
        </div>

        <div className="relative border-4 border-gray-700 rounded-lg overflow-hidden" style={{ boxShadow: '0 0 30px rgba(0, 255, 255, 0.2)' }}>
          <canvas ref={canvasRef} className="block" />
          
          {player1.isDefending && (
            <div className="absolute top-1/2 left-20 -translate-y-1/2 text-cyan-400 text-sm animate-pulse" style={{ fontFamily: '"Press Start 2P", monospace' }}>
              DEFENDING
            </div>
          )}
          
          {player2.isDefending && (
            <div className="absolute top-1/2 right-16 -translate-y-1/2 text-magenta-400 text-sm animate-pulse" style={{ fontFamily: '"Press Start 2P", monospace' }}>
              DEFENDING
            </div>
          )}
        </div>

        <div className="mt-4">
          <HealthBar
            health={player2.health}
            maxHealth={player2.maxHealth}
            playerName="P2"
            color="magenta"
            attackCooldown={player2.attackCooldown}
            defenseCooldown={player2.defenseCooldown}
          />
        </div>

        <div className="mt-4 p-4 bg-gray-800 rounded-lg">
          <div className="text-gray-400 text-xs mb-2" style={{ fontFamily: '"Press Start 2P", monospace' }}>
            BATTLE LOG
          </div>
          <div className="space-y-1 max-h-32 overflow-y-auto">
            {battleLog.map((log, index) => (
              <p 
                key={index} 
                className="text-sm text-gray-300"
                style={{ fontFamily: '"Press Start 2P", monospace', fontSize: '8px' }}
              >
                {log}
              </p>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4">
          <div className="p-3 bg-gray-800 rounded-lg">
            <p className="text-cyan-400 text-xs mb-2" style={{ fontFamily: '"Press Start 2P", monospace' }}>PLAYER 1</p>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2 bg-gray-700 rounded">
                <span className="text-white text-xs">A</span>
                <p className="text-gray-400 text-xs" style={{ fontSize: '8px' }}>LEFT</p>
              </div>
              <div className="p-2 bg-gray-700 rounded">
                <span className="text-white text-xs">W</span>
                <p className="text-gray-400 text-xs" style={{ fontSize: '8px' }}>ATTACK</p>
              </div>
              <div className="p-2 bg-gray-700 rounded">
                <span className="text-white text-xs">D</span>
                <p className="text-gray-400 text-xs" style={{ fontSize: '8px' }}>RIGHT</p>
              </div>
              <div></div>
              <div className="p-2 bg-gray-700 rounded">
                <span className="text-white text-xs">S</span>
                <p className="text-gray-400 text-xs" style={{ fontSize: '8px' }}>DEFEND</p>
              </div>
              <div></div>
            </div>
          </div>
          
          <div className="p-3 bg-gray-800 rounded-lg">
            <p className="text-magenta-400 text-xs mb-2" style={{ fontFamily: '"Press Start 2P", monospace' }}>PLAYER 2</p>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2 bg-gray-700 rounded">
                <span className="text-white text-xs">←</span>
                <p className="text-gray-400 text-xs" style={{ fontSize: '8px' }}>LEFT</p>
              </div>
              <div className="p-2 bg-gray-700 rounded">
                <span className="text-white text-xs">↑</span>
                <p className="text-gray-400 text-xs" style={{ fontSize: '8px' }}>ATTACK</p>
              </div>
              <div className="p-2 bg-gray-700 rounded">
                <span className="text-white text-xs">→</span>
                <p className="text-gray-400 text-xs" style={{ fontSize: '8px' }}>RIGHT</p>
              </div>
              <div></div>
              <div className="p-2 bg-gray-700 rounded">
                <span className="text-white text-xs">↓</span>
                <p className="text-gray-400 text-xs" style={{ fontSize: '8px' }}>DEFEND</p>
              </div>
              <div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
