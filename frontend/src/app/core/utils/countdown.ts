import { Signal, signal } from '@angular/core';

/** A seconds countdown exposed as a signal; calls `onFinished` when it reaches zero. */
export class Countdown {
  private readonly _remaining = signal(0);
  private timer: ReturnType<typeof setInterval> | undefined;

  readonly remaining: Signal<number> = this._remaining.asReadonly();

  start(seconds: number, onFinished: () => void): void {
    this.stop();
    this._remaining.set(seconds);
    this.timer = setInterval(() => {
      this._remaining.update((n) => n - 1);
      if (this._remaining() <= 0) {
        this.stop();
        onFinished();
      }
    }, 1000);
  }

  stop(): void {
    clearInterval(this.timer);
    this.timer = undefined;
  }
}
