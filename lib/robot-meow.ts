// A short, surprised, slightly robotic "mew?!" for the robot-cat easter egg,
// synthesized with the Web Audio API so there's no sound file to download.

let context: AudioContext | null = null

function audioContext() {
  if (typeof window === "undefined") return null
  const Ctor =
    window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctor) return null
  context ??= new Ctor()
  return context
}

// Browsers only allow sound once the visitor has clicked, tapped or typed on the
// page. Call this from one of those events so a later meow is allowed to play.
export function unlockAudio() {
  const ctx = audioContext()
  if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {})
}

// Builds one meow on any audio context, starting at time `start`.
// `pitch` scales it: above 1 sounds smaller and more confused.
export function synthesizeMeow(ctx: BaseAudioContext, destination: AudioNode, start: number, pitch = 1) {
  const end = start + 0.5

  // The voice: a sawtooth that rises in surprise ("mew?") and falls away ("ow").
  const voice = ctx.createOscillator()
  voice.type = "sawtooth"
  voice.frequency.setValueAtTime(420 * pitch, start)
  voice.frequency.exponentialRampToValueAtTime(950 * pitch, start + 0.12)
  voice.frequency.exponentialRampToValueAtTime(1150 * pitch, start + 0.22)
  voice.frequency.exponentialRampToValueAtTime(700 * pitch, start + 0.45)

  // A moving band-pass filter shapes the vowel, from "ee" to "ow".
  const vowel = ctx.createBiquadFilter()
  vowel.type = "bandpass"
  vowel.Q.value = 6
  vowel.frequency.setValueAtTime(700, start)
  vowel.frequency.exponentialRampToValueAtTime(2200, start + 0.15)
  vowel.frequency.exponentialRampToValueAtTime(900, start + 0.45)

  // A fast flutter in volume is what makes it sound mechanical.
  const flutter = ctx.createOscillator()
  flutter.frequency.value = 38
  const flutterDepth = ctx.createGain()
  flutterDepth.gain.value = 0.35
  const tremolo = ctx.createGain()
  tremolo.gain.value = 0.65
  flutter.connect(flutterDepth).connect(tremolo.gain)

  // Kept quiet, with a quick fade in and out.
  const volume = ctx.createGain()
  volume.gain.setValueAtTime(0.0001, start)
  volume.gain.exponentialRampToValueAtTime(0.5, start + 0.03)
  volume.gain.setValueAtTime(0.5, start + 0.32)
  volume.gain.exponentialRampToValueAtTime(0.0001, end)

  voice.connect(vowel).connect(tremolo).connect(volume).connect(destination)
  voice.start(start)
  flutter.start(start)
  voice.stop(end)
  flutter.stop(end)
}

// Plays a meow now. Does nothing if the browser hasn't allowed sound yet.
export function playRobotMeow(pitch = 1) {
  const ctx = audioContext()
  if (!ctx || ctx.state !== "running") return
  synthesizeMeow(ctx, ctx.destination, ctx.currentTime, pitch)
}
