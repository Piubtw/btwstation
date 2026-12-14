import { useCallback, useEffect, useRef, useState } from 'react'

export default function useMusic() {
  const audioRef = useRef(null)
  const canvasRef = useRef(null)
  const [isSoundOn, setIsSoundOn] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    let audioContext
    let analyser
    let levels
    let source
    let frame

    const clearVisualizer = () => {
      if (frame) cancelAnimationFrame(frame)
      frame = undefined
      const canvas = canvasRef.current
      const context = canvas?.getContext('2d')
      context?.clearRect(0, 0, canvas.width, canvas.height)
    }

    const drawVisualizer = () => {
      const canvas = canvasRef.current
      const context = canvas?.getContext('2d')
      if (!context) {
        frame = requestAnimationFrame(drawVisualizer)
        return
      }
      if (!analyser || audio.paused || audio.ended) {
        clearVisualizer()
        return
      }

      analyser.getByteFrequencyData(levels)
      context.clearRect(0, 0, canvas.width, canvas.height)

      const bars = 28
      const gap = 3
      const width = (canvas.width - gap * (bars - 1)) / bars
      for (let index = 0; index < bars; index += 1) {
        const level = levels[Math.floor(index * levels.length / bars)] / 255
        const height = 2 + level * (canvas.height - 4)
        context.fillStyle = 'rgba(255, 255, 255, 0.78)'
        context.fillRect(index * (width + gap), (canvas.height - height) / 2, width, height)
      }

      frame = requestAnimationFrame(drawVisualizer)
    }

    const startVisualizer = () => {
      if (!frame && analyser && !audio.paused) frame = requestAnimationFrame(drawVisualizer)
    }

    const prepareAudioGraph = (autoplayCheck = false) => {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext
      if (!audioContext && AudioContextClass) {
        const candidate = new AudioContextClass()
        if (autoplayCheck && candidate.state !== 'running') {
          candidate.close().catch(() => {})
          return
        }
        audioContext = candidate
        analyser = audioContext.createAnalyser()
        analyser.fftSize = 128
        levels = new Uint8Array(analyser.frequencyBinCount)
        analyser.smoothingTimeConstant = 0.82
        source = audioContext.createMediaElementSource(audio)
        source.connect(analyser)
        analyser.connect(audioContext.destination)
      }

      if (audioContext?.state === 'suspended') audioContext.resume().catch(() => {})
      startVisualizer()
    }

    const checkAutoplayVisualizer = () => {
      if (audioContext) startVisualizer()
      else prepareAudioGraph(true)
    }

    const updateAudioState = () => {
      setIsSoundOn(!audio.paused && !audio.muted && !audio.ended)
      if (audio.paused || audio.ended) clearVisualizer()
      else startVisualizer()
    }

    const startAudio = (event) => {
      prepareAudioGraph()
      if (event.target.closest?.('.audio-toggle') || audio.muted || !audio.paused) return
      audio.play().catch(() => setIsSoundOn(false))
    }

    audio.addEventListener('play', updateAudioState)
    audio.addEventListener('playing', checkAutoplayVisualizer)
    audio.addEventListener('pause', updateAudioState)
    audio.addEventListener('volumechange', updateAudioState)
    audio.addEventListener('ended', updateAudioState)
    audio.addEventListener('error', updateAudioState)
    document.addEventListener('click', startAudio)
    document.addEventListener('keydown', startAudio)

    audio.play().catch(() => setIsSoundOn(false))

    return () => {
      document.removeEventListener('click', startAudio)
      document.removeEventListener('keydown', startAudio)
      audio.removeEventListener('play', updateAudioState)
      audio.removeEventListener('playing', checkAutoplayVisualizer)
      audio.removeEventListener('pause', updateAudioState)
      audio.removeEventListener('volumechange', updateAudioState)
      audio.removeEventListener('ended', updateAudioState)
      audio.removeEventListener('error', updateAudioState)
      audio.pause()
      clearVisualizer()
      source?.disconnect()
      audioContext?.close().catch(() => {})
    }
  }, [])

  const toggleAudio = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return

    if (!audio.muted && !audio.paused) {
      audio.muted = true
      return
    }

    audio.muted = false
    audio.play().catch(() => setIsSoundOn(false))
  }, [])

  return { audioRef, canvasRef, isSoundOn, toggleAudio }
}
