// Node mock test for lib/speechSession.mjs — run: node tests/speech-session.test.mjs
// Simulates the browser behaviour behind Shahbaz's bug: cancel() fires
// onend/onerror on the cancelled utterance (the "second voice"), speech
// continuing after leaving the page, and stop during async translation.
import assert from "node:assert";
import { createSpeechSession } from "../lib/speechSession.mjs";

function makeMockSynth() {
  const synth = {
    spoken: [], // every utterance passed to speak()
    current: null,
    paused: false,
    cancelCalls: 0,
    speak(u) {
      synth.spoken.push(u);
      synth.current = u;
    },
    cancel() {
      synth.cancelCalls += 1;
      const u = synth.current;
      synth.current = null;
      synth.paused = false;
      // Browser echo: cancelling fires onend (some browsers onerror
      // "canceled") on the cancelled utterance. This is what used to
      // chain the next sentence after Stop.
      if (u && u.onend) u.onend({});
    },
    pause() {
      synth.paused = true;
    },
    resume() {
      synth.paused = false;
    },
    // Test helper: current utterance finishes naturally.
    finishCurrent() {
      const u = synth.current;
      synth.current = null;
      if (u && u.onend) u.onend({});
    },
  };
  return synth;
}

const makeUtterance = (text) => ({ text, lang: "", rate: 1, voice: null, onend: null, onerror: null });
const CHUNKS = ["One.", "Two.", "Three."];

function newSession(synth, events = {}) {
  return createSpeechSession({ synth, makeUtterance, ...events });
}

let passed = 0;
async function check(name, fn) {
  await fn();
  passed += 1;
  console.log(`ok - ${name}`);
}

// 1. Normal play chains all chunks, then finishes.
await check("normal play chains all chunks and finishes", () => {
  const synth = makeMockSynth();
  let finished = false;
  const s = newSession(synth, { onFinish: () => (finished = true) });
  assert.equal(s.start(CHUNKS, { lang: "en-US", rate: 1 }), true);
  assert.deepEqual(synth.spoken.map((u) => u.text), ["One."]);
  synth.finishCurrent();
  synth.finishCurrent();
  assert.deepEqual(synth.spoken.map((u) => u.text), CHUNKS);
  synth.finishCurrent();
  assert.equal(finished, true);
  assert.equal(s.getState(), "idle");
});

// 2. THE BUG: stop during a chunk -> cancel fires onend -> no next voice.
await check("stop during chunk: cancel echo speaks nothing more", () => {
  const synth = makeMockSynth();
  const s = newSession(synth);
  s.start(CHUNKS, {});
  synth.finishCurrent(); // now speaking "Two."
  assert.equal(synth.spoken.length, 2);
  s.stop();
  assert.equal(synth.spoken.length, 2, "no utterance after stop");
  assert.equal(s.getState(), "idle");
  // Even a late duplicate callback stays silent.
  synth.spoken[1].onerror({ error: "canceled" });
  synth.spoken[1].onend({});
  assert.equal(synth.spoken.length, 2);
});

// 3. Stop from paused also fully stops (resume+cancel path).
await check("stop while paused: nothing speaks after", () => {
  const synth = makeMockSynth();
  const s = newSession(synth);
  s.start(CHUNKS, {});
  assert.equal(s.pause(), true);
  s.stop();
  assert.equal(synth.spoken.length, 1);
  assert.equal(s.resume(), false);
  assert.equal(synth.spoken.length, 1);
});

// 4. Leaving the article page (unmount dispose): cancel + no chain,
//    and the disposed session can never speak again.
await check("dispose on unmount: voice does not continue on next page", () => {
  const synth = makeMockSynth();
  const s = newSession(synth);
  s.start(CHUNKS, {});
  s.dispose();
  assert.ok(synth.cancelCalls >= 1);
  assert.equal(synth.spoken.length, 1, "no next chunk after leaving page");
  assert.equal(s.start(CHUNKS, {}), false);
  assert.equal(s.begin(), -1);
  assert.equal(synth.spoken.length, 1);
});

// 5. Stop while translation/preparation is in flight: late result
//    must not start speech.
await check("stop during async prep: late translation starts no speech", async () => {
  const synth = makeMockSynth();
  const s = newSession(synth);
  const token = s.begin();
  const prep = new Promise((r) => setTimeout(() => r(CHUNKS), 10));
  s.stop(); // user pressed stop / changed language while translating
  const chunks = await prep;
  assert.equal(s.isCurrent(token), false);
  assert.equal(s.start(chunks, {}, token), false);
  assert.equal(synth.spoken.length, 0);
});

// 6. Pause/resume keeps the same chain, no double speech.
await check("pause and resume continue the same chain once", () => {
  const synth = makeMockSynth();
  const s = newSession(synth);
  s.start(CHUNKS, {});
  assert.equal(s.pause(), true);
  assert.equal(synth.paused, true);
  assert.equal(s.resume(), true);
  assert.equal(synth.paused, false);
  synth.finishCurrent();
  assert.deepEqual(synth.spoken.map((u) => u.text), ["One.", "Two."]);
});

// 7. Rapid play/stop/play: only the newest session speaks its chain.
await check("rapid play-stop-play: only newest session chains", () => {
  const synth = makeMockSynth();
  const s = newSession(synth);
  s.start(CHUNKS, {});
  s.stop();
  s.start(["Alpha.", "Beta."], {});
  // Stale first-session utterance callback must not interfere.
  synth.spoken[0].onend({});
  synth.finishCurrent();
  assert.deepEqual(synth.spoken.map((u) => u.text), ["One.", "Alpha.", "Beta."]);
});

// 8. External cancel error does not chain.
await check("onerror canceled does not chain next chunk", () => {
  const synth = makeMockSynth();
  const s = newSession(synth);
  s.start(CHUNKS, {});
  synth.current.onerror({ error: "canceled" });
  assert.equal(synth.spoken.length, 1);
  assert.equal(s.getState(), "idle");
});

// 9. onend + onerror double-fire advances only once.
await check("double callback advances only once", () => {
  const synth = makeMockSynth();
  const s = newSession(synth);
  s.start(CHUNKS, {});
  const first = synth.current;
  first.onend({});
  first.onerror({});
  assert.deepEqual(synth.spoken.map((u) => u.text), ["One.", "Two."]);
});

console.log(`\nAll ${passed} speech-session checks passed.`);
