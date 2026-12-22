import { useCallback, useEffect, useRef } from 'react'
import { synthesizeSpeech } from './firebase'

// 같은 대사로 여러 문제를 내므로 합성 결과를 재사용해 TTS 호출을 줄인다.
const audioUrls = new Map()

const loadAudioUrl = (text) => {
  if (!audioUrls.has(text)) {
    const request = synthesizeSpeech({
      text,
      languageCode: 'ja-JP',
      voiceName: 'ja-JP-Neural2-B'
    }).then(result => {
      const bytes = Uint8Array.from(atob(result.data.audioContent), c => c.charCodeAt(0))
      return URL.createObjectURL(new Blob([bytes], { type: 'audio/mp3' }))
    })
    request.catch(() => audioUrls.delete(text)) // 실패하면 다음에 다시 시도
    audioUrls.set(text, request)
  }
  return audioUrls.get(text)
}

// TTS 실패 시 브라우저 내장 음성 사용 (안드로이드 웹뷰는 미지원이라 소리 없음)
const speakWithBrowser = (text) => {
  if (!('speechSynthesis' in window)) return
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'ja-JP'
  utterance.rate = 0.85
  const voice = window.speechSynthesis.getVoices().find(v => v.lang.startsWith('ja'))
  if (voice) utterance.voice = voice
  window.speechSynthesis.speak(utterance)
}

export const useSpeech = () => {
  const audioRef = useRef(null)
  const requestRef = useRef(0) // 늦게 도착한 이전 요청이 재생되지 않도록 구분

  const stop = useCallback(() => {
    requestRef.current += 1
    audioRef.current?.pause()
    audioRef.current = null
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()
  }, [])

  const speak = useCallback(async (text) => {
    stop()
    const request = requestRef.current
    try {
      const url = await loadAudioUrl(text)
      if (request !== requestRef.current) return
      const audio = new Audio(url)
      audioRef.current = audio
      await audio.play()
    } catch (error) {
      if (request !== requestRef.current) return // 재생 중 정지한 경우 포함
      console.error('발음 재생 오류:', error)
      speakWithBrowser(text)
    }
  }, [stop])

  const preload = useCallback((text) => {
    loadAudioUrl(text).catch(error => console.error('발음 미리 로드 오류:', error))
  }, [])

  useEffect(() => stop, [stop])

  return { speak, stop, preload }
}
