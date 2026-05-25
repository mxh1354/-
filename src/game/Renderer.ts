import { MechState } from '../store/gameStore';

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 500;
const MECH_WIDTH = 64;
const MECH_HEIGHT = 96;

export class Renderer {
  private ctx: CanvasRenderingContext2D;
  private pixelSize: number = 2;

  constructor(canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext('2d')!;
    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;
  }

  clear() {
    this.ctx.fillStyle = '#1a1a2e';
    this.ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  }

  drawBackground() {
    this.drawPixelArtBackground();
    this.drawGround();
  }

  private drawPixelArtBackground() {
    const gradient = this.ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
    gradient.addColorStop(0, '#0f0f23');
    gradient.addColorStop(0.5, '#1a1a2e');
    gradient.addColorStop(1, '#16213e');
    this.ctx.fillStyle = gradient;
    this.ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    this.ctx.fillStyle = '#16213e';
    for (let i = 0; i < 8; i++) {
      for (let j = 0; j < 12; j++) {
        const x = j * 70 + (i % 2) * 35;
        const y = i * 50;
        if (Math.random() > 0.7) {
          this.ctx.fillRect(x, y, 4, 4);
        }
      }
    }
  }

  private drawGround() {
    this.ctx.fillStyle = '#2d3436';
    this.ctx.fillRect(0, CANVAS_HEIGHT - 30, CANVAS_WIDTH, 30);

    this.ctx.fillStyle = '#636e72';
    for (let i = 0; i < CANVAS_WIDTH; i += 20) {
      this.ctx.fillRect(i, CANVAS_HEIGHT - 30, 10, 4);
    }

    this.ctx.fillStyle = '#4a4a4a';
    this.ctx.fillRect(0, CANVAS_HEIGHT - 8, CANVAS_WIDTH, 8);
  }

  drawMech(mech: MechState, colorScheme: 'cyan' | 'magenta') {
    const { x, y, isAttacking, isDefending, isMoving, direction, animationFrame, isHit } = mech;
    
    this.ctx.save();
    this.ctx.translate(x + MECH_WIDTH / 2, y + MECH_HEIGHT / 2);
    
    if (direction === 'left') {
      this.ctx.scale(-1, 1);
    }

    if (isHit) {
      this.ctx.globalAlpha = 0.5;
      this.ctx.fillStyle = '#ff0000';
      this.ctx.fillRect(-MECH_WIDTH / 2, -MECH_HEIGHT / 2, MECH_WIDTH, MECH_HEIGHT);
      this.ctx.globalAlpha = 1;
    }

    const colors = colorScheme === 'cyan' 
      ? { primary: '#00ffff', secondary: '#0088aa', dark: '#003344' }
      : { primary: '#ff00ff', secondary: '#aa0088', dark: '#440033' };

    this.ctx.fillStyle = colors.dark;
    this.ctx.fillRect(-24, -48, 48, 96);

    this.ctx.fillStyle = colors.secondary;
    this.ctx.fillRect(-20, -44, 40, 32);

    this.ctx.fillStyle = colors.primary;
    this.ctx.fillRect(-16, -40, 32, 24);

    this.ctx.fillStyle = '#ffffff';
    this.ctx.fillRect(-12, -36, 8, 8);
    this.ctx.fillRect(4, -36, 8, 8);

    this.ctx.fillStyle = '#000000';
    this.ctx.fillRect(-10, -34, 4, 4);
    this.ctx.fillRect(6, -34, 4, 4);

    this.ctx.fillStyle = colors.secondary;
    this.ctx.fillRect(-24, -12, 12, 40);
    this.ctx.fillRect(12, -12, 12, 40);

    this.ctx.fillStyle = colors.primary;
    this.ctx.fillRect(-22, -8, 8, 32);
    this.ctx.fillRect(14, -8, 8, 32);

    const legOffset = isMoving ? Math.sin(animationFrame * 0.3) * 4 : 0;
    
    this.ctx.fillStyle = colors.dark;
    this.ctx.fillRect(-18, 28, 10, 20);
    this.ctx.fillRect(8, 28, 10, 20);

    this.ctx.fillStyle = colors.secondary;
    this.ctx.fillRect(-16, 44 + legOffset, 6, 8);
    this.ctx.fillRect(10, 44 - legOffset, 6, 8);

    if (isAttacking) {
      this.ctx.fillStyle = colors.primary;
      const armOffset = Math.sin(animationFrame * 0.2) * 15;
      this.ctx.fillRect(direction === 'right' ? 24 : -36, -10 + armOffset, 16, 6);
    }

    if (isDefending) {
      this.ctx.strokeStyle = colors.primary;
      this.ctx.lineWidth = 3;
      this.ctx.beginPath();
      this.ctx.arc(0, 0, 35, 0, Math.PI * 2);
      this.ctx.stroke();
      
      this.ctx.fillStyle = `${colors.primary}33`;
      this.ctx.fill();
    }

    this.ctx.restore();
  }

  drawAttackEffect(x: number, y: number, direction: 'left' | 'right') {
    this.ctx.save();
    
    const gradient = this.ctx.createRadialGradient(x, y, 0, x, y, 30);
    gradient.addColorStop(0, '#ffffff');
    gradient.addColorStop(0.5, '#00ffff');
    gradient.addColorStop(1, 'transparent');
    
    this.ctx.fillStyle = gradient;
    this.ctx.beginPath();
    this.ctx.arc(x, y, 30, 0, Math.PI * 2);
    this.ctx.fill();
    
    this.ctx.restore();
  }

  render(player1: MechState, player2: MechState) {
    this.clear();
    this.drawBackground();
    this.drawMech(player1, 'cyan');
    this.drawMech(player2, 'magenta');
  }
}
