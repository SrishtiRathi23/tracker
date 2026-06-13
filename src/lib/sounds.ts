"use client";

type SoundKind = "tap" | "success" | "delete";

const soundMap: Record<SoundKind, { frequency: number; duration: number; type: OscillatorType; gain: number }> = {
  tap: { frequency: 420, duration: 0.06, type: "sine", gain: 0.025 },
  success: { frequency: 620, duration: 0.12, type: "triangle", gain: 0.035 },
  delete: { frequency: 210, duration: 0.1, type: "sawtooth", gain: 0.02 }
};

let audioContext: AudioContext | null = null;

function getAudioContext() {
  if (typeof window === "undefined") {
    return null;
  }

  const Context = window.AudioContext ?? (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

  if (!Context) {
    return null;
  }

  if (!audioContext) {
    audioContext = new Context();
  }

  return audioContext;
}

export async function playUiSound(kind: SoundKind, enabled: boolean) {
  if (!enabled) {
    return;
  }

  const context = getAudioContext();

  if (!context) {
    return;
  }

  if (context.state === "suspended") {
    await context.resume();
  }

  const config = soundMap[kind];
  const oscillator = context.createOscillator();
  const gainNode = context.createGain();
  const startAt = context.currentTime;

  oscillator.type = config.type;
  oscillator.frequency.setValueAtTime(config.frequency, startAt);
  gainNode.gain.setValueAtTime(config.gain, startAt);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, startAt + config.duration);

  oscillator.connect(gainNode);
  gainNode.connect(context.destination);

  oscillator.start(startAt);
  oscillator.stop(startAt + config.duration);
}
