import { useGameStore } from './store/gameStore';
import { StartScreen } from './components/StartScreen';
import { BattleScreen } from './components/BattleScreen';
import { ResultScreen } from './components/ResultScreen';

function App() {
  const screen = useGameStore((state) => state.screen);

  return (
    <div className="min-h-screen bg-gray-900">
      {screen === 'start' && <StartScreen />}
      {screen === 'battle' && <BattleScreen />}
      {screen === 'result' && <ResultScreen />}
    </div>
  );
}

export default App;
