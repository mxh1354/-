## 1. Architecture Design
```mermaid
flowchart LR
    A[Frontend] --> B[Game Engine]
    B --> C[Canvas Renderer]
    B --> D[Input Handler]
    B --> E[Game State Manager]
    E --> F[Mech Controller]
    E --> G[Collision Detector]
    E --> H[Combat System]
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + Vite
- Styling: TailwindCSS@3
- Game Rendering: HTML5 Canvas API
- State Management: Zustand

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Start screen with game title |
| /battle | Main battle arena |

## 4. Component Structure
```
src/
├── components/
│   ├── GameCanvas.tsx      # Main game canvas
│   ├── StartScreen.tsx     # Start menu
│   ├── BattleScreen.tsx    # Battle arena UI
│   ├── HealthBar.tsx       # HP display
│   └── ResultScreen.tsx    # Game over screen
├── hooks/
│   └── useGameLoop.ts      # Game loop hook
├── game/
│   ├── Mech.ts             # Mech class
│   ├── Combat.ts           # Combat logic
│   ├── Renderer.ts         # Canvas rendering
│   └── Input.ts            # Input handling
├── store/
│   └── gameStore.ts        # Game state
└── App.tsx
```

## 5. Data Model

### 5.1 Mech State
```typescript
interface MechState {
  id: 'player1' | 'player2';
  x: number;
  y: number;
  health: number;
  maxHealth: number;
  isAttacking: boolean;
  isDefending: boolean;
  isMoving: boolean;
  direction: 'left' | 'right';
  attackCooldown: number;
  defenseCooldown: number;
}
```

### 5.2 Game State
```typescript
interface GameState {
  screen: 'start' | 'battle' | 'result';
  winner: 'player1' | 'player2' | null;
  player1: MechState;
  player2: MechState;
  turn: 'player1' | 'player2';
}
```

## 6. Combat Mechanics
- **Attack**: Deals 15-25 damage, 2 second cooldown
- **Defend**: Reduces incoming damage by 50%, 3 second cooldown
- **Move**: Horizontal movement, cannot move past opponent
- **Win Condition**: Reduce opponent's HP to 0

## 7. Controls
| Action | Player 1 | Player 2 |
|--------|----------|----------|
| Move Left | A | ← |
| Move Right | D | → |
| Attack | W | ↑ |
| Defend | S | ↓ |
