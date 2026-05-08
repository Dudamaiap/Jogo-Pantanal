export class SoundManager {

  private static audioContext:
    AudioContext | null = null;

  private static getContext() {

    if (!this.audioContext) {

      this.audioContext =
        new window.AudioContext();

    }

    return this.audioContext;
  }

  static playAnimalSound(
    type: string
  ) {

    const ctx = this.getContext();

    const osc =
      ctx.createOscillator();

    const gain =
      ctx.createGain();

    osc.connect(gain);

    gain.connect(ctx.destination);

    const now = ctx.currentTime;

    switch (type) {

      // ONÇA
      case 'roar':

        osc.type = 'sawtooth';

        osc.frequency.setValueAtTime(
          120,
          now
        );

        osc.frequency.exponentialRampToValueAtTime(
          40,
          now + 0.7
        );

        gain.gain.setValueAtTime(
          0.08,
          now
        );

        gain.gain.exponentialRampToValueAtTime(
          0.001,
          now + 0.7
        );

        osc.start(now);

        osc.stop(now + 0.7);

        break;

      // AVES
      case 'chirp':

        osc.type = 'sine';

        osc.frequency.setValueAtTime(
          1000,
          now
        );

        osc.frequency.exponentialRampToValueAtTime(
          2500,
          now + 0.15
        );

        gain.gain.setValueAtTime(
          0.05,
          now
        );

        gain.gain.exponentialRampToValueAtTime(
          0.001,
          now + 0.2
        );

        osc.start(now);

        osc.stop(now + 0.2);

        break;

      default:

        osc.type = 'triangle';

        osc.frequency.setValueAtTime(
          500,
          now
        );

        gain.gain.setValueAtTime(
          0.05,
          now
        );

        gain.gain.exponentialRampToValueAtTime(
          0.001,
          now + 0.2
        );

        osc.start(now);

        osc.stop(now + 0.2);
    }
  }

  static playSuccess() {

    const ctx = this.getContext();

    const osc =
      ctx.createOscillator();

    const gain =
      ctx.createGain();

    osc.connect(gain);

    gain.connect(ctx.destination);

    const now = ctx.currentTime;

    osc.type = 'sine';

    osc.frequency.setValueAtTime(
      600,
      now
    );

    osc.frequency.exponentialRampToValueAtTime(
      1200,
      now + 0.2
    );

    gain.gain.setValueAtTime(
      0.05,
      now
    );

    gain.gain.exponentialRampToValueAtTime(
      0.001,
      now + 0.3
    );

    osc.start(now);

    osc.stop(now + 0.3);
  }

  static playError() {

    const ctx = this.getContext();

    const osc =
      ctx.createOscillator();

    const gain =
      ctx.createGain();

    osc.connect(gain);

    gain.connect(ctx.destination);

    const now = ctx.currentTime;

    osc.type = 'square';

    osc.frequency.setValueAtTime(
      300,
      now
    );

    osc.frequency.exponentialRampToValueAtTime(
      120,
      now + 0.2
    );

    gain.gain.setValueAtTime(
      0.04,
      now
    );

    gain.gain.exponentialRampToValueAtTime(
      0.001,
      now + 0.2
    );

    osc.start(now);

    osc.stop(now + 0.2);
  }
}