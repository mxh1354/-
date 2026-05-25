import { create } from 'zustand';

export interface MechState {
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
  animationFrame: number;
  isHit: boolean;
}

export interface GameState {
  screen: 'start' | 'battle' | 'result';
  winner: 'player1' | 'player2' | null;
  player1: MechState;
  player2: MechState;
  turn: 'player1' | 'player2';
  turnTimer: number;
  battleLog: string[];
}

interface GameActions {
  startGame: () => void;
  resetGame: () => void;
  moveMech: (playerId: 'player1' | 'player2', direction: 'left' | 'right') => void;
  attack: (playerId: 'player1' | 'player2') => void;
  defend: (playerId: 'player1' | 'player2') => void;
  updateGame: (deltaTime: number) => void;
  setScreen: (screen: 'start' | 'battle' | 'result') => void;
  addLog: (message: string) => void;
}

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 500;
const MECH_WIDTH = 64;
const MECH_HEIGHT = 96;
const INITIAL_HEALTH = 100;
const ATTACK_COOLDOWN = 2000;
const DEFENSE_COOLDOWN = 3000;
const MOVE_SPEED = 5;

const createInitialMech = (id: 'player1' | 'player2'): MechState => ({
  id,
  x: id === 'player1' ? 100 : CANVAS_WIDTH - 100 - MECH_WIDTH,
  y: CANVAS_HEIGHT - MECH_HEIGHT - 20,
  health: INITIAL_HEALTH,
  maxHealth: INITIAL_HEALTH,
  isAttacking: false,
  isDefending: false,
  isMoving: false,
  direction: id === 'player1' ? 'right' : 'left',
  attackCooldown: 0,
  defenseCooldown: 0,
  animationFrame: 0,
  isHit: false,
});

export const useGameStore = create<GameState & GameActions>((set, get) => ({
  screen: 'start',
  winner: null,
  player1: createInitialMech('player1'),
  player2: createInitialMech('player2'),
  turn: 'player1',
  turnTimer: 0,
  battleLog: [],

  startGame: () => {
    set({
      screen: 'battle',
      winner: null,
      player1: createInitialMech('player1'),
      player2: createInitialMech('player2'),
      turn: 'player1',
      turnTimer: 0,
      battleLog: ['战斗开始！玩家1先手'],
    });
  },

  resetGame: () => {
    set({
      screen: 'start',
      winner: null,
      player1: createInitialMech('player1'),
      player2: createInitialMech('player2'),
      turn: 'player1',
      turnTimer: 0,
      battleLog: [],
    });
  },

  addLog: (message) => {
    set((state) => ({
      battleLog: [...state.battleLog.slice(-4), message],
    }));
  },

  moveMech: (playerId, direction) => {
    const state = get();
    const currentPlayer = state[playerId];
    const otherPlayer = state[playerId === 'player1' ? 'player2' : 'player1'];
    
    if (currentPlayer.isAttacking || currentPlayer.isMoving) return;

    let newX = currentPlayer.x;
    const moveAmount = MOVE_SPEED;

    if (direction === 'left') {
      newX = Math.max(0, currentPlayer.x - moveAmount);
    } else {
      newX = Math.min(CANVAS_WIDTH - MECH_WIDTH, currentPlayer.x + moveAmount);
    }

    const minDistance = MECH_WIDTH + 20;
    if (playerId === 'player1') {
      newX = Math.min(newX, otherPlayer.x - minDistance);
    } else {
      newX = Math.max(newX, otherPlayer.x + minDistance);
    }

    set((state) => ({
      [playerId]: {
        ...state[playerId],
        x: newX,
        direction,
        isMoving: true,
      },
    }));

    setTimeout(() => {
      set((state) => ({
        [playerId]: { ...state[playerId], isMoving: false },
      }));
    }, 100);
  },

  attack: (playerId) => {
    const state = get();
    const attacker = state[playerId];
    const defender = state[playerId === 'player1' ? 'player2' : 'player1'];

    if (attacker.attackCooldown > 0 || attacker.isAttacking) return;

    const distance = Math.abs(attacker.x - defender.x);
    const attackRange = MECH_WIDTH + 30;

    if (distance > attackRange) {
      get().addLog(`${playerId === 'player1' ? '玩家1' : '玩家2'}攻击失败，距离太远！`);
      return;
    }

    set((state) => ({
      [playerId]: {
        ...state[playerId],
        isAttacking: true,
        attackCooldown: ATTACK_COOLDOWN,
        animationFrame: 0,
      },
    }));

    setTimeout(() => {
      const damage = defender.isDefending ? Math.floor((15 + Math.random() * 11) * 0.5) : Math.floor(15 + Math.random() * 11);
      const newHealth = Math.max(0, defender.health - damage);

      get().addLog(`${playerId === 'player1' ? '玩家1' : '玩家2'}攻击造成 ${damage} 点伤害！${defender.isDefending ? '(防御减伤)' : ''}`);

      set((state) => ({
        [playerId]: { ...state[playerId], isAttacking: false },
        [playerId === 'player1' ? 'player2' : 'player1']: {
          ...state[playerId === 'player1' ? 'player2' : 'player1'],
          health: newHealth,
          isHit: true,
          isDefending: false,
        },
      }));

      setTimeout(() => {
        set((state) => ({
          [playerId === 'player1' ? 'player2' : 'player1']: {
            ...state[playerId === 'player1' ? 'player2' : 'player1'],
            isHit: false,
          },
        }));
      }, 300);

      if (newHealth <= 0) {
        setTimeout(() => {
          set({
            screen: 'result',
            winner: playerId,
          });
          get().addLog(`${playerId === 'player1' ? '玩家1' : '玩家2'}获胜！`);
        }, 500);
      }
    }, 400);
  },

  defend: (playerId) => {
    const state = get();
    const player = state[playerId];

    if (player.defenseCooldown > 0 || player.isDefending || player.isAttacking) return;

    set((state) => ({
      [playerId]: {
        ...state[playerId],
        isDefending: true,
        defenseCooldown: DEFENSE_COOLDOWN,
      },
    }));

    get().addLog(`${playerId === 'player1' ? '玩家1' : '玩家2'}进入防御姿态！`);

    setTimeout(() => {
      set((state) => ({
        [playerId]: { ...state[playerId], isDefending: false },
      }));
    }, 2000);
  },

  updateGame: (deltaTime) => {
    set((state) => {
      const newPlayer1 = {
        ...state.player1,
        attackCooldown: Math.max(0, state.player1.attackCooldown - deltaTime),
        defenseCooldown: Math.max(0, state.player1.defenseCooldown - deltaTime),
      };
      const newPlayer2 = {
        ...state.player2,
        attackCooldown: Math.max(0, state.player2.attackCooldown - deltaTime),
        defenseCooldown: Math.max(0, state.player2.defenseCooldown - deltaTime),
      };

      return {
        player1: newPlayer1,
        player2: newPlayer2,
      };
    });
  },

  setScreen: (screen) => {
    set({ screen });
  },
}));
