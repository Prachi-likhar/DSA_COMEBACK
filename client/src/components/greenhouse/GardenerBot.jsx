import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mic, MicOff, Send, Volume2, VolumeX, X, ArrowRight, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { answerGardenerQuestion } from '../../utils/gardenerBrain.js';
import WateringGardenerSvg from './WateringGardenerSvg.jsx';

function GardenerAvatar({ className = 'w-11 h-11' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {/* Crisp botanical backdrop */}
      <circle cx="32" cy="32" r="30" fill="#234D33" stroke="#E9B872" strokeWidth="2" />
      {/* Straw sun hat */}
      <ellipse cx="32" cy="24" rx="21" ry="5.2" fill="#F0C67F" />
      <path d="M18 23.5C18 13.8 24.5 10 32 10C39.5 10 46 13.8 46 23.5H18Z" fill="#D49B2A" />
      <rect x="18" y="19.2" width="28" height="3.6" rx="1" fill="#B84A24" />
      {/* Stitched band highlight */}
      <path d="M20 21H44" stroke="#F0C67F" strokeWidth="0.9" strokeDasharray="2 2.5" />
      {/* Twin sprout pinned on hat */}
      <path d="M41 15.5C45 12.5 47 9.5 46 6.5C42.5 7.5 39.5 10.5 41 15.5Z" fill="#7CC28B" />
      <path d="M41 15.5C38.5 13 37.5 10.2 38.5 8.5C40.5 9.5 41.5 12 41 15.5Z" fill="#9BD8A7" />
      {/* Warm smiling face */}
      <circle cx="32" cy="34.5" r="10.8" fill="#F7D8BC" />
      {/* Rosy cheeks */}
      <ellipse cx="25.5" cy="36.8" rx="2.1" ry="1.2" fill="#E99A82" opacity="0.7" />
      <ellipse cx="38.5" cy="36.8" rx="2.1" ry="1.2" fill="#E99A82" opacity="0.7" />
      {/* Eyes */}
      <circle cx="28.3" cy="33" r="1.5" fill="#231A12" />
      <circle cx="35.7" cy="33" r="1.5" fill="#231A12" />
      <circle cx="28.8" cy="32.5" r="0.45" fill="#FFFFFF" />
      <circle cx="36.2" cy="32.5" r="0.45" fill="#FFFFFF" />
      {/* Smile */}
      <path d="M28 38.2C30.2 40.6 33.8 40.6 36 38.2" stroke="#9D3D1C" strokeWidth="1.7" strokeLinecap="round" />
      {/* Terracotta shirt & sage gardening apron */}
      <path d="M14 56C15.5 45.8 22.5 43.8 32 43.8C41.5 43.8 48.5 45.8 50 56H14Z" fill="#B84A24" />
      <path d="M23.5 45.5H40.5V56H23.5V45.5Z" fill="#3E7C4D" />
      <path d="M27.5 49.5H36.5V53.5H27.5V49.5Z" rx="1" fill="#2D5A3D" />
      {/* Tiny leaf tucked into pocket */}
      <path d="M32 49.5C34.2 47.8 35.8 46.8 35 45C33.2 45.4 31.8 47 32 49.5Z" fill="#E9B872" />
    </svg>
  );
}

function WaveBars({ active }) {
  if (!active) return null;
  return (
    <span className="inline-flex items-center gap-[2px] h-3" aria-hidden="true">
      <span className="w-[3px] h-2 rounded-full bg-[#E9B872] animate-pulse" />
      <span className="w-[3px] h-3 rounded-full bg-[#E9B872] animate-pulse" style={{ animationDelay: '120ms' }} />
      <span className="w-[3px] h-1.5 rounded-full bg-[#E9B872] animate-pulse" style={{ animationDelay: '240ms' }} />
    </span>
  );
}

const QUICK_PROMPTS = [
  'Stack vs Queue',
  'Two Sum approach',
  'BFS vs DFS',
  'Merge sort complexity',
  'Explain DP',
  'Google & Microsoft prep',
];

export default function GardenerBot() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [input, setInput] = useState('');
  const [micError, setMicError] = useState('');
  const [speechSupported, setSpeechSupported] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: `Welcome back, ${user?.name || 'gardener'}! I am Sage, your voice DSA guide. Tap the mic to speak a question or pick a quick topic below.`,
      action: null,
    },
  ]);

  const recognitionRef = useRef(null);
  const silenceTimerRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    setSpeechSupported(Boolean(SR));
    return () => {
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
    };
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const speak = (text) => {
    if (!voiceEnabled || typeof window === 'undefined' || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 1.02;
      utter.pitch = 1.02;
      utter.onstart = () => setSpeaking(true);
      utter.onend = () => setSpeaking(false);
      utter.onerror = () => setSpeaking(false);
      window.speechSynthesis.speak(utter);
    } catch {
      setSpeaking(false);
    }
  };

  const ask = (rawText) => {
    const q = String(rawText || '').trim();
    if (!q) return;
    const reply = answerGardenerQuestion(q, user?.name);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: q },
      { role: 'bot', text: reply.text, action: reply.action },
    ]);
    setInput('');
    speak(reply.text);
  };

  const toggleListening = () => {
    setMicError('');
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      setMicError(
        'Firefox does not support built-in voice recognition. Open http://localhost:5173 in Chrome or Edge for instant voice chat — or type any question below!'
      );
      return;
    }

    if (listening && recognitionRef.current) {
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore stop errors
      }
      setListening(false);
      return;
    }

    try {
      window.speechSynthesis?.cancel();
      setSpeaking(false);

      const rec = new SR();
      rec.lang = navigator.language && navigator.language.startsWith('en')
        ? navigator.language
        : 'en-US';
      rec.continuous = false;
      rec.interimResults = true;
      rec.maxAlternatives = 1;

      let finalTranscript = '';
      let latestTranscript = '';
      let hadError = false;
      let submitted = false;

      const submitOnce = () => {
        if (submitted || hadError) return;
        const spoken = (finalTranscript || latestTranscript).trim();
        if (spoken) {
          submitted = true;
          if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
          ask(spoken);
        }
      };

      rec.onstart = () => {
        setListening(true);
        setMicError('');
      };
      rec.onend = () => {
        if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
        setListening(false);
        submitOnce();
      };
      rec.onerror = (event) => {
        hadError = true;
        if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
        setListening(false);
        const code = event?.error;
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          setMicError('Microphone blocked. Click the lock icon in your address bar and allow Microphone access.');
        } else if (code === 'no-speech') {
          setMicError('Did not hear anything — tap the mic and speak right away.');
        } else if (code === 'audio-capture') {
          setMicError('No microphone detected on this device.');
        } else if (code === 'network') {
          setMicError('Speech service needs an active internet connection.');
        } else {
          setMicError(`Voice error (${code || 'unknown'}). Please try again or type below.`);
        }
      };
      rec.onresult = (event) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const text = event.results[i][0]?.transcript || '';
          if (event.results[i].isFinal) {
            finalTranscript += text + ' ';
          } else {
            interim += text;
          }
        }
        latestTranscript = (finalTranscript + interim).trim();
        setInput(latestTranscript);

        // Auto-stop and reply quickly after a brief 1.3s pause in speech
        if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
        if (finalTranscript.trim()) {
          silenceTimerRef.current = setTimeout(() => {
            try {
              rec.stop();
            } catch {
              submitOnce();
            }
          }, 300);
        } else if (latestTranscript) {
          silenceTimerRef.current = setTimeout(() => {
            try {
              rec.stop();
            } catch {
              submitOnce();
            }
          }, 1300);
        }
      };

      recognitionRef.current = rec;
      rec.start();
    } catch (err) {
      setListening(false);
      setMicError(err?.message || 'Could not start microphone. Please allow mic permission and retry.');
    }
  };

  return (
    <>
      {/* ONLY the watering gardener character floating cleanly on screen */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Sage the Gardener voice helper"
          title="Ask Sage"
          className="pointer-events-auto fixed bottom-20 left-2 sm:left-4 z-40 bg-transparent border-0 p-0 cursor-pointer hover:scale-105 active:scale-95 transition-transform focus:outline-none focus-visible:ring-2 rounded-2xl print:hidden drop-shadow-[0_6px_12px_rgba(35,26,18,0.22)]"
        >
          <WateringGardenerSvg className="w-24 h-24 sm:w-28 sm:h-28" />
        </button>
      )}

      {/* Enhanced Botanical Chat Panel */}
      {open && (
        <div
          role="dialog"
          aria-label="Sage the Gardener voice chatbot"
          className="fixed bottom-20 left-4 right-4 sm:right-auto sm:w-[376px] z-50 rounded-3xl bg-[#FFFDF9] border-2 border-[#234D33] shadow-[0_18px_48px_rgba(35,26,18,0.28)] overflow-hidden flex flex-col max-h-[540px] animate-pop-in font-nunito print:hidden"
        >
          {/* Header with subtle leaf watermark */}
          <div className="relative overflow-hidden bg-[#234D33] text-[#F9F6EE] px-4 py-3.5 flex items-center justify-between gap-2 border-b-2 border-[#E9B872]/50">
            <div className="relative flex items-center gap-3">
              <GardenerAvatar className="w-11 h-11 shrink-0" />
              <div className="leading-tight space-y-0.5">
                <div className="text-sm font-extrabold flex items-center gap-2">
                  Sage the Gardener
                  <WaveBars active={listening || speaking} />
                </div>
                <div className="text-[10px] font-bold text-[#E9B872] flex items-center gap-1.5 uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7CC28B]" />
                  {listening ? 'Listening...' : speaking ? 'Speaking...' : 'Online · Voice Ready'}
                </div>
              </div>
            </div>
            <div className="relative flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  if (voiceEnabled) {
                    window.speechSynthesis?.cancel();
                    setSpeaking(false);
                  }
                  setVoiceEnabled((v) => !v);
                }}
                aria-label={voiceEnabled ? 'Mute voice replies' : 'Unmute voice replies'}
                title={voiceEnabled ? 'Voice on' : 'Voice muted'}
                className="p-2 rounded-xl hover:bg-[#326846] text-[#F9F6EE] transition-colors"
              >
                {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 opacity-70" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  window.speechSynthesis?.cancel();
                  setSpeaking(false);
                  setOpen(false);
                }}
                aria-label="Close Gardener helper"
                className="p-2 rounded-xl hover:bg-[#326846] text-[#F9F6EE] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F7EFE2]">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex items-end gap-2 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.role === 'bot' && <GardenerAvatar className="w-7 h-7 shrink-0 mb-0.5" />}
                <div
                  className={`max-w-[82%] px-3.5 py-2.5 text-[12.5px] font-semibold leading-relaxed space-y-2 shadow-sm ${
                    m.role === 'user'
                      ? 'rounded-2xl rounded-br-sm bg-[#B84A24] text-white'
                      : 'rounded-2xl rounded-bl-sm bg-[#FFFDF9] text-[#231A12] border border-[#E0CCB2]'
                  }`}
                >
                  <p>{m.text}</p>
                  {m.action && (
                    <button
                      type="button"
                      onClick={() => {
                        navigate(m.action.to);
                        setOpen(false);
                      }}
                      className="inline-flex items-center gap-1 rounded-full bg-[#ECF4EE] hover:bg-[#DFECE2] border border-[#BDD6C1] px-2.5 py-1 text-[11px] font-extrabold text-[#234D33] transition-colors"
                    >
                      {m.action.label}
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Quick prompts */}
          <div className="px-3 py-2 bg-[#FFFDF9] border-t border-[#E6D5BE] flex gap-1.5 overflow-x-auto">
            {QUICK_PROMPTS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => ask(p)}
                className="shrink-0 text-[10.5px] font-extrabold px-3 py-1 rounded-full bg-[#F2E5D3] hover:bg-[#E7D4BA] text-[#231A12] border border-[#DAC1A2] transition-colors"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Mic status / error hint */}
          {micError && (
            <div className="px-3.5 py-2 bg-[#FAF1ED] border-t border-[#E8C6B8] text-[11px] font-bold text-[#A83B1F]">
              {micError}
            </div>
          )}

          {/* Voice + Text Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setMicError('');
              ask(input);
            }}
            className="p-3 bg-[#FFFDF9] border-t border-[#E6D5BE] flex items-center gap-2"
          >
            <button
              type="button"
              onClick={toggleListening}
              aria-label={listening ? 'Stop listening' : 'Speak your question'}
              title={speechSupported ? 'Speak your question' : 'Voice requires Chrome/Edge/Safari'}
              className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all ${
                listening
                  ? 'bg-[#B84A24] text-white ring-4 ring-[#B84A24]/25 animate-pulse'
                  : 'bg-[#ECF4EE] text-[#234D33] border border-[#BDD6C1] hover:bg-[#DFECE2]'
              }`}
            >
              {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={speechSupported ? 'Ask or tap mic...' : 'Ask Sage about any topic...'}
              className="flex-1 min-w-0 rounded-full border border-[#DAC1A2] bg-[#F7EFE2] px-4 py-2.5 text-xs font-semibold text-[#231A12] placeholder:text-[#7D6652] focus:outline-none focus:ring-2 focus:ring-[#234D33]"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send message"
              className="w-10 h-10 rounded-full bg-[#234D33] hover:bg-[#1B3D28] text-white flex items-center justify-center shrink-0 shadow-sm disabled:opacity-40 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
