export interface InputState {
  moveX: number;
  moveY: number;
  aimAngle: number;
  aimX: number;
  aimY: number;
  isShooting: boolean;
  dashRequested: boolean;
  ultRequested: boolean;
  pauseRequested: boolean;
}

export class InputManager {
  private keys: Record<string, boolean> = {};
  public mouseX: number = 0;
  public mouseY: number = 0;
  public isMouseDown: boolean = false;
  
  // Touch / Virtual Joystick
  public touchMoveX: number = 0;
  public touchMoveY: number = 0;
  public touchAimAngle: number | null = null;
  public touchShooting: boolean = false;
  public touchDash: boolean = false;
  public touchUlt: boolean = false;

  private onPauseCallback: (() => void) | null = null;

  constructor() {
    this.setupListeners();
  }

  public setPauseCallback(cb: () => void) {
    this.onPauseCallback = cb;
  }

  private setupListeners() {
    window.addEventListener('keydown', (e) => {
      this.keys[e.code] = true;
      if (e.code === 'Space') {
        e.preventDefault();
      }
      if (e.code === 'Escape') {
        if (this.onPauseCallback) this.onPauseCallback();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
    });

    window.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
    });

    window.addEventListener('mousedown', (e) => {
      if (e.button === 0) {
        this.isMouseDown = true;
      }
    });

    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) {
        this.isMouseDown = false;
      }
    });
  }

  public getInput(playerScreenX: number, playerScreenY: number, autoFire: boolean = true): InputState {
    let moveX = 0;
    let moveY = 0;

    // Keyboard controls (WASD / Arrows)
    if (this.keys['KeyW'] || this.keys['ArrowUp']) moveY -= 1;
    if (this.keys['KeyS'] || this.keys['ArrowDown']) moveY += 1;
    if (this.keys['KeyA'] || this.keys['ArrowLeft']) moveX -= 1;
    if (this.keys['KeyD'] || this.keys['ArrowRight']) moveX += 1;

    // Blend in touch virtual joystick if active
    if (Math.abs(this.touchMoveX) > 0.05 || Math.abs(this.touchMoveY) > 0.05) {
      moveX = this.touchMoveX;
      moveY = this.touchMoveY;
    }

    // Normalize diagonal movement
    const len = Math.hypot(moveX, moveY);
    if (len > 1) {
      moveX /= len;
      moveY /= len;
    }

    // Aim angle calculation
    let aimAngle = Math.atan2(this.mouseY - playerScreenY, this.mouseX - playerScreenX);
    if (this.touchAimAngle !== null) {
      aimAngle = this.touchAimAngle;
    }

    const dash = this.keys['Space'] || this.keys['ShiftLeft'] || this.keys['ShiftRight'] || this.touchDash;
    const ult = this.keys['KeyE'] || this.keys['KeyQ'] || this.touchUlt;

    // Reset single-frame triggers for touch
    this.touchDash = false;
    this.touchUlt = false;

    return {
      moveX,
      moveY,
      aimAngle,
      aimX: this.mouseX,
      aimY: this.mouseY,
      isShooting: autoFire || this.isMouseDown || this.touchShooting,
      dashRequested: dash,
      ultRequested: ult,
      pauseRequested: false,
    };
  }

  public reset() {
    this.keys = {};
    this.isMouseDown = false;
    this.touchMoveX = 0;
    this.touchMoveY = 0;
    this.touchAimAngle = null;
    this.touchShooting = false;
    this.touchDash = false;
    this.touchUlt = false;
  }
}

export const inputManager = new InputManager();
