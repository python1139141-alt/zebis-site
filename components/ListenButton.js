"use client";

import { useEffect, useRef, useState } from "react";

const LANGUAGES = [
  { code: "en-US", label: "English" },
  { code: "ur-PK", label: "Urdu" },
  { code: "hi-IN", label: "Hindi" },
  { code: "ar-SA", label: "Arabic" },
];

// Reads the article aloud with the browser's built-in speech synthesis.
// No audio files and no server: the voice comes from the visitor's device.
export default function ListenButton({ title, paragraphs }) {
  const [supported, setSupported] = useState(true);
  const [status, setStatus] = useState("idle"); // idle | playing | paused
  const [lang, setLang] = useState("en-US");
  const [rate, setRate] = useState(1);
  const [voiceNote, setVoiceNote] = useState("");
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
    const exact = voices.find((v) => v.lang === code);
    const prefix = voices.find((v) => v.lang && v.lang.startsWith(code.slice(0, 2)));
    return exact || prefix || null;
  }

  function speakNext() {
    const queue = queueRef.current;
    if (indexRef.current >= queue.length) {
      setStatus("idle");
      indexRef.current = 0;
      return;
    }
    const utterance = new SpeechSynthesisUtterance(queue[indexRef.current]);
    utterance.lang = langRef.current;
    utterance.rate = rateRef.current;
    const voice = pickVoice(langRef.current);
    if (voice) utterance.voice = voice;
    utterance.onend = () => {
      indexRef.current += 1;
      speakNext();
    };
    utterance.onerror = () => {
      indexRef.current += 1;
      speakNext();
    };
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
    // Short chunks avoid the cut-off some browsers apply to long utterances.
    queueRef.current = text.match(/[^.!?]+[.!?]+|\S[^.!?]*$/g) || [text];
    indexRef.current = 0;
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

  return (
    <div className="listen-box">
      <p className="listen-title">Listen to this article</p>
      <div className="listen-controls">
        {status !== "playing" ? (
          <button type="button" className="btn btn-primary" onClick={play}>
            {status === "paused" ? "Resume" : "▶ Listen"}
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={pause}>
            Pause
          </button>
        )}
        <button
          type="button"
          className="btn"
          onClick={stop}
          disabled={status === "idle"}
        >
          Stop
        </button>
        <label>
          Voice language
          <select value={lang} onChange={(e) => setLang(e.target.value)}>
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Speed
          <select
            value={rate}
            onChange={(e) => setRate(parseFloat(e.target.value))}
          >
            <option value={0.75}>0.75×</option>
            <option value={1}>1×</option>
            <option value={1.25}>1.25×</option>
            <option value={1.5}>1.5×</option>
          </select>
        </label>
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
