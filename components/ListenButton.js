"use client";

import { useEffect, useRef, useState } from "react";

const LANGUAGES = [
  { code: "en-US", label: "English" },
  { code: "ur-PK", label: "Urdu" },
  { code: "hi-IN", label: "Hindi" },
  { code: "ar-SA", label: "Arabic" },
];
const BARS = [38, 62, 45, 80, 55, 95, 70, 48, 88, 60, 100, 52, 76, 42, 90, 64, 50, 84, 58, 72, 44, 96, 66, 40];

// Pretty audio player card. Reads the article aloud with the browser's
// built-in speech synthesis — no audio files, voice from visitor's device.
export default function ListenButton({ title, paragraphs }) {
  const [supported, setSupported] = useState(true);
  const [status, setStatus] = useState("idle"); // idle | playing | paused
  const [lang, setLang] = useState("en-US");
  const [rate, setRate] = useState(1);
  const [voiceNote, setVoiceNote] = useState("");
  const [progress, setProgress] = useState(0); // sentences done
  const [total, setTotal] = useState(0);
  const queueRef = useRef([]);
  const indexRef = useRef(0);
  const langRef = useRef(lang);
  const rateRef = useRef(rate);
  langRef.current = lang;
  rateRef.current = rate;

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setSupported(false);
    }
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  function pickVoice(code) {
    const voices = window.speechSynthesis.getVoices();
    return (
      voices.find((v) => v.lang === code) ||
      voices.find((v) => v.lang && v.lang.startsWith(code.slice(0, 2))) ||
      null
    );
  }

  function speakNext() {
    const queue = queueRef.current;
    if (indexRef.current >= queue.length) {
      setStatus("idle");
      setProgress(queue.length);
      indexRef.current = 0;
      return;
    }
    const utterance = new SpeechSynthesisUtterance(queue[indexRef.current]);
    utterance.lang = langRef.current;
    utterance.rate = rateRef.current;
    const voice = pickVoice(langRef.current);
    if (voice) utterance.voice = voice;
    const advance = () => {
      indexRef.current += 1;
      setProgress(indexRef.current);
      speakNext();
    };
    utterance.onend = advance;
    utterance.onerror = advance;
    window.speechSynthesis.speak(utterance);
  }

  function play() {
    if (!supported) return;
    if (status === "paused") {
      window.speechSynthesis.resume();
      setStatus("playing");
      return;
    }
    window.speechSynthesis.cancel();
    const text = [title, ...paragraphs].join(" ");
    queueRef.current = text.match(/[^.!?]+[.!?]+|\S[^.!?]*$/g) || [text];
    indexRef.current = 0;
    setTotal(queueRef.current.length);
    setProgress(0);
    const voice = pickVoice(lang);
    setVoiceNote(
      voice
        ? `Using your device voice: ${voice.name}.`
        : "No matching voice was found on this device, so the default voice will be used."
    );
    setStatus("playing");
    speakNext();
  }

  function pause() {
    window.speechSynthesis.pause();
    setStatus("paused");
  }

  function stop() {
    window.speechSynthesis.cancel();
    indexRef.current = 0;
    setProgress(0);
    setStatus("idle");
  }

  if (!supported) {
    return (
      <div className="listen-box">
        <p className="listen-title">Listen to this article</p>
        <p className="listen-note">
          Audio playback is not available in this browser. Please try a recent
          version of Chrome, Edge, Safari or Firefox.
        </p>
      </div>
    );
  }

  const pct = total ? Math.round((progress / total) * 100) : 0;
  const stateLabel =
    status === "playing" ? "Playing…" : status === "paused" ? "Paused" : "Ready to play";

  return (
    <div className={`listen-box${status === "playing" ? " is-playing" : ""}`}>
      <p className="listen-title">Listen to this article</p>
      <p className={`listen-state${status === "playing" ? " playing" : ""}`} role="status" aria-live="polite">
        <span className="dot" aria-hidden="true" />
        {stateLabel}
      </p>
      <div className="listen-main">
        {status !== "playing" ? (
          <button type="button" className="play-btn" onClick={play}
            aria-label={status === "paused" ? "Resume listening" : "Play article audio"}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
          </button>
        ) : (
          <button type="button" className="play-btn" onClick={pause} aria-label="Pause article audio">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
          </button>
        )}
        <div className="waveform" aria-hidden="true">
          {BARS.map((h, i) => (
            <span key={i} style={{ height: `${h}%`, animationDelay: `${(i % 8) * 0.09}s` }} />
          ))}
        </div>
      </div>
      <div className="listen-progress" aria-hidden="true">
        <div className="listen-progress-fill" style={{ width: `${pct}%` }} />
      </div>
      <p className="listen-progress-label">
        {total ? `${pct}% listened` : "Press play — the article will be read aloud"}
      </p>
      <div className="listen-controls">
        <label>
          Voice language
          <select value={lang} onChange={(e) => setLang(e.target.value)}>
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>{l.label}</option>
            ))}
          </select>
        </label>
        <label>
          Speed
          <select value={rate} onChange={(e) => setRate(parseFloat(e.target.value))}>
            <option value={0.75}>0.75×</option>
            <option value={1}>1×</option>
            <option value={1.25}>1.25×</option>
            <option value={1.5}>1.5×</option>
          </select>
        </label>
        <button type="button" className="btn stop-btn" onClick={stop} disabled={status === "idle"}>
          Stop
        </button>
      </div>
      <p className="listen-note">
        The voice comes from your own device or browser, so quality and the
        languages available depend on your device. Selecting a language
        changes the voice used; it does not translate the article text, which
        is dummy content in this prototype.
      </p>
      {voiceNote ? <p className="listen-note">{voiceNote}</p> : null}
    </div>
  );
}
