// The robot cats' meow: a real cat recording (from SampleFocus), given a
// robotic, ring-modulated voice and saved as a small MP3. It's fetched the
// first time the cats appear, so visitors who never see them download nothing.

const MEOW_URL = "/sounds/robot-meow.mp3"

let context: AudioContext | null = null
let meow: Promise<AudioBuffer | null> | null = null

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

function loadMeow(ctx: AudioContext) {
  meow ??= fetch(MEOW_URL)
    .then((response) => {
      if (!response.ok) throw new Error(`meow: ${response.status}`)
      return response.arrayBuffer()
    })
    .then((data) => ctx.decodeAudioData(data))
    .catch(() => {
      meow = null // allow a retry next time
      return null
    })
  return meow
}

// Plays the meow. `pitch` above 1 plays it faster and higher, for a smaller,
// more confused cat. Does nothing if the browser hasn't allowed sound yet.
export async function playRobotMeow(pitch = 1) {
  const ctx = audioContext()
  if (!ctx) return
  // A click that just allowed sound may still be resuming the audio. Wait a
  // moment for it, but no longer: without a click, resuming never finishes.
  if (ctx.state === "suspended") {
    await Promise.race([ctx.resume().catch(() => {}), new Promise((resolve) => setTimeout(resolve, 300))])
  }
  if (ctx.state !== "running") return
  const buffer = await loadMeow(ctx)
  if (!buffer) return
  const source = ctx.createBufferSource()
  source.buffer = buffer
  source.playbackRate.value = pitch
  const volume = ctx.createGain()
  volume.gain.value = 0.6
  source.connect(volume).connect(ctx.destination)
  source.start()
}
