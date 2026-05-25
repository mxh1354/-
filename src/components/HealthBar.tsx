interface HealthBarProps {
  health: number;
  maxHealth: number;
  playerName: string;
  color: 'cyan' | 'magenta';
  attackCooldown: number;
  defenseCooldown: number;
}

export const HealthBar = ({ health, maxHealth, playerName, color, attackCooldown, defenseCooldown }: HealthBarProps) => {
  const healthPercent = (health / maxHealth) * 100;
  
  const colorClasses = color === 'cyan' 
    ? {
        bar: 'bg-gradient-to-r from-cyan-500 to-blue-500',
        text: 'text-cyan-400',
        border: 'border-cyan-500',
        cooldown: 'bg-cyan-400',
      }
    : {
        bar: 'bg-gradient-to-r from-magenta-500 to-pink-500',
        text: 'text-magenta-400',
        border: 'border-magenta-500',
        cooldown: 'bg-magenta-400',
      };

  return (
    <div className="flex items-center gap-4 px-4 py-2">
      <div className={`w-16 text-center ${colorClasses.text}`} style={{ fontFamily: '"Press Start 2P", monospace', fontSize: '10px' }}>
        {playerName}
      </div>
      
      <div className={`flex-1 h-6 bg-gray-800 rounded border-2 ${colorClasses.border} overflow-hidden`}>
        <div 
          className={`h-full ${colorClasses.bar} transition-all duration-300 ease-out`}
          style={{ width: `${healthPercent}%` }}
        >
          <div className="h-full w-full flex items-center justify-end pr-2">
            <span className="text-black text-xs font-bold" style={{ fontFamily: '"Press Start 2P", monospace', fontSize: '8px' }}>
              {health}
            </span>
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        <div className="flex flex-col items-center">
          <div className="w-4 h-4 border border-yellow-400 rounded flex items-center justify-center">
            <span className="text-yellow-400 text-xs">⚔️</span>
          </div>
          {attackCooldown > 0 && (
            <div className="w-4 h-1 bg-gray-700 rounded overflow-hidden">
              <div 
                className="h-full bg-yellow-400"
                style={{ width: `${(attackCooldown / 2000) * 100}%` }}
              ></div>
            </div>
          )}
        </div>
        
        <div className="flex flex-col items-center">
          <div className="w-4 h-4 border border-green-400 rounded flex items-center justify-center">
            <span className="text-green-400 text-xs">🛡️</span>
          </div>
          {defenseCooldown > 0 && (
            <div className="w-4 h-1 bg-gray-700 rounded overflow-hidden">
              <div 
                className="h-full bg-green-400"
                style={{ width: `${(defenseCooldown / 3000) * 100}%` }}
              ></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
