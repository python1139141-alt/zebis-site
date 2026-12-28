// Speech session controller for the article listen player.
//
// Why this exists (bug fix): speechSynthesis.cancel() makes the browser
// fire onend/onerror on the cancelled utterance. The old player chained
// the next sentence straight from onend, so pressing Stop cancelled the
// current sentence, the cancel fired onend, and the player spoke the next
// sentence — a second voice from behind. The same thing happened on page
// change: unmount cancelled, onend fired, and speech kept going on the
// next page because the closure outlived the component.
//
// Fix: every play session gets a generation token. Stop, dispose
// (unmount / leaving the article), language change and a new play all
// bump the generation. Utterance callbacks only chain the next chunk if
// their generation is still current, the session is still playing, and
// the utterance is still the current one. Late callbacks and late async
// preparation results (translation) are ignored after a stop.
//
// Pure and injectable (synth + utterance factory passed in) so it can be
// unit-tested in Node with a mock speechSynthesis: tests/speech-session.test.mjs

export function createSpeechSession({ synth, makeUtterance, onProgress, onFinish } = {}) {
  let generation = 0;
  let state = "idle"; // idle | preparing | playing | paused
  let queue = [];
  let index = 0;
  let current = null; // utterance currently speaking
  let pendingAdvance = false; // utterance ended while paused; advance on resume
  let disposed = false;
  let lang = "en-US";
  let rate = 1;
  let pickVoice = null;

  function cancelSynth() {
    if (!synth) return;
    // Chrome quirk: cancel() while paused may not clear the queue.
    // Resume first so the cancel actually empties it.
    try {
      if (synth.paused) synth.resume();
    } catch {
      /* ignore */
    }
    try {
      synth.cancel();
    } catch {
      /* ignore */
    }
  }

  function speakCurrent(gen) {
    if (gen !== generation || state !== "playing") return;
    if (index >= queue.length) {
      current = null;
      state = "idle";
      if (onProgress) onProgress(queue.length, queue.length);
      if (onFinish) onFinish();
      return;
    }
    const utterance = makeUtterance(queue[index]);
    utterance.lang = lang;
    utterance.rate = rate;
    if (pickVoice) {
      const voice = pickVoice(lang);
      if (voice) utterance.voice = voice;
    }
    current = utterance;
    let settled = false;
    const advance = (event) => {
      if (settled) return; // onend + onerror must not double-advance
      settled = true;
      // Stale session (stopped / unmounted / language changed / new play):
      // this callback is the cancel echo — never speak again.
      if (gen !== generation || current !== utterance) return;
      const error = event && event.error;
      if (error === "canceled" || error === "cancelled" || error === "interrupted") {
        // Cancelled from outside our control: stop cleanly, do not chain.
        generation += 1;
        state = "idle";
        queue = [];
        index = 0;
        current = null;
        if (onFinish) onFinish();
        return;
      }
      if (state === "paused") {
        // Ended while paused (some browsers): advance when resumed.
        pendingAdvance = true;
        return;
      }
      if (state !== "playing") return;
      index += 1;
      if (onProgress) onProgress(index, queue.length);
      speakCurrent(gen);
    };
    utterance.onend = advance;
    utterance.onerror = advance;
    synth.speak(utterance);
  }

  return {
    getState: () => state,
    isCurrent: (token) => !disposed && token === generation,

    // Start async preparation (e.g. translation). Returns a token; only
    // start() with this exact token may begin speech. Any stop/dispose/
    // new begin() in between invalidates it.
    begin() {
      if (disposed) return -1;
      generation += 1;
      state = "preparing";
      queue = [];
      index = 0;
      current = null;
      pendingAdvance = false;
      cancelSynth();
      return generation;
    },

    // Begin speaking chunks. With a token, only if preparation is still
    // current (not stopped while translating). Without a token, starts a
    // fresh session immediately.
    start(chunks, options = {}, token) {
      if (disposed) return false;
      if (token !== undefined && token !== generation) return false;
      if (token === undefined) generation += 1;
      const gen = generation;
      lang = options.lang || lang;
      rate = options.rate || rate;
      pickVoice = options.pickVoice || null;
      queue = Array.isArray(chunks) ? chunks.filter(Boolean) : [];
      index = 0;
      current = null;
      pendingAdvance = false;
      state = "playing";
      cancelSynth(); // clear anything left; its callbacks are now stale
      if (onProgress) onProgress(0, queue.length);
      speakCurrent(gen);
      return true;
    },

    pause() {
      if (state !== "playing") return false;
      state = "paused";
      if (synth) synth.pause();
      return true;
    },

    resume() {
      if (state !== "paused") return false;
      state = "playing";
      if (pendingAdvance) {
        pendingAdvance = false;
        index += 1;
        if (onProgress) onProgress(index, queue.length);
        speakCurrent(generation);
      } else if (synth) {
        synth.resume();
      }
      return true;
    },

    setRate(next) {
      rate = next;
    },

    // Full stop: invalidate every pending callback and async result,
    // clear the queue, cancel the browser queue. Nothing speaks after.
    stop() {
      generation += 1;
      state = "idle";
      queue = [];
      index = 0;
      current = null;
      pendingAdvance = false;
      cancelSynth();
    },

    // Component unmounted (leaving the article page): same as stop,
    // and this session can never speak again.
    dispose() {
      disposed = true;
      this.stop();
    },
  };
}
