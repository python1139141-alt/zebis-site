"use client";

import { useEffect, useRef, useState } from "react";
import { LANGS, translateTexts, useLang } from "../lib/i18n";

const VOICE = { en: "en-US", fr: "fr-FR", es: "es-ES", ar: "ar-SA" };
const BARS = [38, 62, 45, 80, 55, 95, 70, 48, 88, 60, 100, 52, 76, 42, 90, 64, 50, 84, 58, 72, 44, 96, 66, 40];

// Pretty audio player card. Reads the article aloud with the browser's
// built-in speech synthesis — no audio files, voice from visitor's device.
export default function ListenButton({ title, paragraphs }) {
  const [supported, setSupported] = useState(true);
  const [status, setStatus] = useState("idle"); // idle | playing | paused
  const { lang: siteLang, t } = useLang();
  const lang = VOICE[siteLang] || "en-US";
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
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setStatus("idle");
    setProgress(0);
    setTotal(0);
  }, [siteLang]);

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

  async function play() {
    if (!supported) return;
    if (status === "paused") {
      window.speechSynthesis.resume();
      setStatus("playing");
      return;
    }
    window.speechSynthesis.cancel();
    // Read the article in the selected site language (auto-translated
    // text if available, English fallback if translation is unavailable).
    const parts = await translateTexts([title, ...paragraphs], siteLang);
    const text = parts.join(" ");
    queueRef.current = text.match(/[^.!?]+[.!?]+|\S[^.!?]*$/g) || [text];
    indexRef.current = 0;
    setTotal(queueRef.current.length);
    setProgress(0);
    const voice = pickVoice(lang);
    setVoiceNote(
      voice
        ? `${t("usingVoice")} ${voice.name}.`
        : t("noVoice")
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
        <p className="listen-title">{t("listenTitle")}</p>
        <p className="listen-note">{t("audioUnavailable")}</p>
      </div>
    );
  }

  const pct = total ? Math.round((progress / total) * 100) : 0;
  const stateLabel =
    status === "playing" ? t("playing") : status === "paused" ? t("paused") : t("ready");

  return (
    <div className={`listen-box${status === "playing" ? " is-playing" : ""}`}>
      <p className="listen-title">{t("listenTitle")}</p>
      <p className={`listen-state${status === "playing" ? " playing" : ""}`} role="status" aria-live="polite">
        <span className="dot" aria-hidden="true" />
        {stateLabel}
      </p>
      <div className="listen-main">
        {status !== "playing" ? (
          <button type="button" className="play-btn" onClick={play}
            aria-label={status === "paused" ? t("resumeAudio") : t("playAudio")}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
          </button>
        ) : (
          <button type="button" className="play-btn" onClick={pause} aria-label={t("pauseAudio")}>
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
        {total ? `${pct}% ${t("listened")}` : t("pressPlay")}
      </p>
      <div className="listen-controls">
        <span className="listen-lang">
          {t("voiceLanguage")}: {(LANGS.find((l) => l.code === siteLang) || LANGS[0]).name}
        </span>
        <label>
          {t("speed")}
          <select value={rate} onChange={(e) => setRate(parseFloat(e.target.value))}>
            <option value={0.75}>0.75×</option>
            <option value={1}>1×</option>
            <option value={1.25}>1.25×</option>
            <option value={1.5}>1.5×</option>
          </select>
        </label>
        <button type="button" className="btn stop-btn" onClick={stop} disabled={status === "idle"}>
          {t("stop")}
        </button>
      </div>
      <p className="listen-note">{t("listenNote")}</p>
      {voiceNote ? <p className="listen-note">{voiceNote}</p> : null}
    </div>
  );
}
