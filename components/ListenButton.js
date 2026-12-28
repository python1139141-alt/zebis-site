"use client";

import { useEffect, useRef, useState } from "react";
import { LANGS, translateTexts, useLang } from "../lib/i18n";
import { createSpeechSession } from "../lib/speechSession.mjs";

const VOICE = { en: "en-US", fr: "fr-FR", es: "es-ES", ar: "ar-SA" };
const SPEEDS = [0.75, 1, 1.25, 1.5];
const BARS = [38, 62, 45, 80, 55, 95, 70, 48, 88, 60, 100, 52, 76, 42, 90, 64, 50, 84, 58, 72, 44, 96, 66, 40];
const MINI_BARS = [45, 80, 55, 95, 65, 100, 50, 75];

// Pretty audio player card + sticky mini player. One shared speech state:
// both players control the same reading, never double speech. Reads the
// article aloud with the browser's built-in speech synthesis — no audio
// files, voice from visitor's device. Used only on article pages, so the
// sticky mini player appears only there, when the main player is scrolled
// out of view, so play stays reachable through the whole article.
export default function ListenButton({ title, paragraphs }) {
  const [supported, setSupported] = useState(true);
  const [status, setStatus] = useState("idle"); // idle | playing | paused
  const [busy, setBusy] = useState(false); // translating before speech starts
  // Start assuming the main player is off screen so the sticky mini
  // player is available immediately on mobile (where the main player
  // sits below the hero); the effect below corrects this on mount.
  const [mainVisible, setMainVisible] = useState(false);
  const { lang: siteLang, t } = useLang();
  const lang = VOICE[siteLang] || "en-US";
  const [rate, setRate] = useState(1);
  const [voiceNote, setVoiceNote] = useState("");
  const [progress, setProgress] = useState(0); // sentences done
  const [total, setTotal] = useState(0);
  const mainRef = useRef(null);
  const sessionRef = useRef(null);

  // One speech session for both players (main + sticky). The session
  // guards every utterance callback with a generation token, so the
  // onend that cancel() fires can never chain another sentence after
  // Stop, language change, or leaving this article page.
  function getSession() {
    if (!sessionRef.current) {
      sessionRef.current = createSpeechSession({
        synth: window.speechSynthesis,
        makeUtterance: (text) => new SpeechSynthesisUtterance(text),
        onProgress: (done, all) => {
          setProgress(done);
          setTotal(all);
        },
        onFinish: () => setStatus("idle"),
      });
    }
    return sessionRef.current;
  }

  function resetPlayer() {
    setStatus("idle");
    setBusy(false);
    setProgress(0);
    setTotal(0);
    setVoiceNote("");
  }

  // Language switch: full stop (invalidates pending callbacks and any
  // in-flight translation), reset cleanly.
  useEffect(() => {
    if (sessionRef.current) sessionRef.current.stop();
    resetPlayer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [siteLang]);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setSupported(false);
      return;
    }
    // Leaving the page entirely (close tab, back to another site):
    // stop speech so it never continues outside this article.
    const onPageHide = () => {
      if (sessionRef.current) sessionRef.current.stop();
      resetPlayer();
    };
    window.addEventListener("pagehide", onPageHide);
    return () => {
      window.removeEventListener("pagehide", onPageHide);
      // Unmount = client navigation to another page. Dispose cancels
      // speech AND invalidates callbacks, so the cancel echo cannot
      // start the next sentence on the next page.
      if (sessionRef.current) sessionRef.current.dispose();
      sessionRef.current = null;
    };
  }, []);

  // Sticky mini player shows only when the main player is off screen.
  useEffect(() => {
    const el = mainRef.current;
    if (!el) return;
    // Compute visibility immediately on mount (same 15%-visible rule as
    // the observer) so the sticky player appears promptly when the main
    // player starts below the fold, and hides at once when it does not.
    const rect = el.getBoundingClientRect();
    const visibleHeight =
      Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
    setMainVisible(rect.height > 0 && visibleHeight / rect.height >= 0.15);
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setMainVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [supported]);

  function pickVoice(code) {
    const voices = window.speechSynthesis.getVoices();
    return (
      voices.find((v) => v.lang === code) ||
      voices.find((v) => v.lang && v.lang.startsWith(code.slice(0, 2))) ||
      null
    );
  }

  async function play() {
    if (!supported) return;
    const session = getSession();
    if (session.getState() === "paused") {
      if (session.resume()) setStatus("playing");
      return;
    }
    if (session.getState() === "playing" || session.getState() === "preparing") return;
    // Token for this preparation: if the user stops, changes language,
    // or leaves the page while translation runs, the token goes stale
    // and the late result below must not start speech.
    const token = session.begin();
    setBusy(true);
    try {
      // Read the article in the selected site language (auto-translated
      // text if available, English fallback if translation is unavailable).
      const parts = await translateTexts([title, ...paragraphs], siteLang);
      if (!session.isCurrent(token)) return;
      const text = parts.join(" ");
      const chunks = text.match(/[^.!?]+[.!?]+|\S[^.!?]*$/g) || [text];
      const voice = pickVoice(lang);
      setVoiceNote(voice ? `${t("usingVoice")} ${voice.name}.` : t("noVoice"));
      setStatus("playing");
      session.start(chunks, { lang, rate, pickVoice }, token);
    } finally {
      if (session.isCurrent(token)) setBusy(false);
    }
  }

  function pause() {
    if (getSession().pause()) setStatus("paused");
  }

  function toggle() {
    const state = sessionRef.current ? sessionRef.current.getState() : "idle";
    if (state === "playing") pause();
    else play();
  }

  function stop() {
    // Full stop from either player: queue cleared, callbacks
    // invalidated, browser speech cancelled. No voice after this.
    if (sessionRef.current) sessionRef.current.stop();
    resetPlayer();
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
  const voiceName = (LANGS.find((l) => l.code === siteLang) || LANGS[0]).name;
  const playLabel = status === "paused" ? t("resumeAudio") : t("playAudio");

  const playIcon = (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
  );
  const pauseIcon = (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
  );

  return (
    <>
      <div
        ref={mainRef}
        className={`listen-box${status === "playing" ? " is-playing" : ""}`}
      >
        <p className="listen-title">{t("listenTitle")}</p>
        <p className={`listen-state${status === "playing" ? " playing" : ""}`} role="status" aria-live="polite">
          <span className="dot" aria-hidden="true" />
          {stateLabel}
        </p>

        <div className="listen-main">
          <button
            type="button"
            className="play-btn"
            onClick={toggle}
            disabled={busy}
            aria-label={status === "playing" ? t("pauseAudio") : playLabel}
          >
            {status === "playing" ? pauseIcon : playIcon}
          </button>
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
          <div className="listen-field">
            <span className="listen-field-label" id="listen-voice-label">
              {t("voiceLanguage")}
            </span>
            <span className="listen-lang" aria-labelledby="listen-voice-label">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="listen-globe">
                <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm7.9 6h-3a15.6 15.6 0 0 0-1.3-3.6A8 8 0 0 1 19.9 8zM12 4.1c.9 1 1.9 2.3 2.5 3.9h-5C10.1 6.4 11.1 5.1 12 4.1zM4.1 8a8 8 0 0 1 4.3-3.6A15.6 15.6 0 0 0 7.1 8h-3zM4.1 16h3c.2 1.3.7 2.5 1.3 3.6A8 8 0 0 1 4.1 16zm7.9 3.9c-.9-1-1.9-2.3-2.5-3.9h5c-.6 1.6-1.6 2.9-2.5 3.9zm3.6-7.9H8.4a14.5 14.5 0 0 1 0-4h7.2a14.5 14.5 0 0 1 0 4zm.8 7.6c.6-1.1 1.1-2.3 1.3-3.6h3a8 8 0 0 1-4.3 3.6z" />
              </svg>
              {voiceName}
            </span>
          </div>

          <div className="listen-field">
            <span className="listen-field-label" id="listen-speed-label">
              {t("speed")}
            </span>
            <div className="speed-group" role="group" aria-labelledby="listen-speed-label">
              {SPEEDS.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`speed-btn${rate === s ? " selected" : ""}`}
                  aria-pressed={rate === s}
                  onClick={() => { setRate(s); if (sessionRef.current) sessionRef.current.setRate(s); }}
                >
                  {s}×
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="btn stop-btn"
            onClick={stop}
            disabled={status === "idle" && !busy}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="stop-icon">
              <path d="M6 6h12v12H6z" />
            </svg>
            {t("stop")}
          </button>
        </div>

        <p className="listen-note">{t("listenNote")}</p>
        {voiceNote ? <p className="listen-note">{voiceNote}</p> : null}
      </div>

      {/* Sticky mini player: stays reachable while scrolling the article.
          Same shared state as the main player above. */}
      <div
        className={`listen-sticky${status === "playing" ? " is-playing" : ""}${mainVisible ? " hidden" : ""}`}
        aria-hidden={mainVisible}
      >
        <button
          type="button"
          className="sticky-play-btn"
          onClick={toggle}
          disabled={busy}
          tabIndex={mainVisible ? -1 : 0}
          aria-label={status === "playing" ? t("pauseAudio") : playLabel}
        >
          {status === "playing" ? pauseIcon : playIcon}
        </button>
        <div className="sticky-wave" aria-hidden="true">
          {MINI_BARS.map((h, i) => (
            <span key={i} style={{ height: `${h}%`, animationDelay: `${(i % 8) * 0.09}s` }} />
          ))}
        </div>
        <div className="sticky-meta">
          <span className="sticky-title">{t("listenTitle")}</span>
          <span className="sticky-state" role="status" aria-live="polite">
            {stateLabel}
            {total ? ` · ${pct}%` : ""}
          </span>
        </div>
        <button
          type="button"
          className="sticky-stop-btn"
          onClick={stop}
          disabled={status === "idle" && !busy}
          tabIndex={mainVisible ? -1 : 0}
          aria-label={t("stop")}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6h12v12H6z" />
          </svg>
        </button>
        <div className="sticky-progress" aria-hidden="true">
          <div className="listen-progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </>
  );
}
