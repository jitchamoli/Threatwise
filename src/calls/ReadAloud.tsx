import { useEffect, useRef, useState } from 'react';

export function ReadAloud({ text }: { text: string }) {
  const currentSpeech = useRef<SpeechSynthesisUtterance | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => () => {
    if (currentSpeech.current) {
      currentSpeech.current = null;
      window.speechSynthesis.cancel();
    }
  }, []);

  if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) return null;

  function toggleSpeech() {
    if (currentSpeech.current) {
      currentSpeech.current = null;
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = 'en';
    function finish(failed: boolean) {
      if (currentSpeech.current !== speech) return;
      currentSpeech.current = null;
      setSpeaking(false);
      setUnavailable(failed);
    }

    speech.onend = () => finish(false);
    speech.onerror = () => finish(true);
    currentSpeech.current = speech;
    setUnavailable(false);
    setSpeaking(true);
    window.speechSynthesis.speak(speech);
  }

  return <div className="call-audio">
    <button type="button" className="call-secondary" onClick={toggleSpeech}>
      {speaking ? 'Stop audio' : 'Read aloud'}
    </button>
    {unavailable && <p role="status">Audio is unavailable in this browser. You can read the transcript below.</p>}
  </div>;
}
