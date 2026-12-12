/**
 * Signature sonore de l'intro, synthétisée en direct (Web Audio API) :
 *  1. souffle montant (bruit filtré)   0,00 s → 0,90 s
 *  2. impact grave à l'atterrissage    0,90 s
 *  3. carillon ascendant (do-mi-sol-do) 1,15 s → 2,8 s
 * Les navigateurs peuvent bloquer le son tant que le visiteur n'a pas interagi avec le site :
 * dans ce cas l'animation se joue en silence (pas de son décalé plus tard).
 */
export function playIntroSound(): void {
  const AC: typeof AudioContext | undefined =
    window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;

  const ctx = new AC();
  if (ctx.state !== 'running') {
    void ctx.close();
    return;
  }
  const master = ctx.createGain();
  master.gain.value = 0.5;
  master.connect(ctx.destination);
  const t0 = ctx.currentTime + 0.05;

  // 1. Souffle : bruit blanc dans un passe-bande qui monte
  const noiseLen = Math.floor(ctx.sampleRate * 1.2);
  const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
  const data = noiseBuf.getChannelData(0);
  for (let i = 0; i < noiseLen; i++) data[i] = Math.random() * 2 - 1;
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuf;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.Q.value = 1.2;
  bp.frequency.setValueAtTime(250, t0);
  bp.frequency.exponentialRampToValueAtTime(3200, t0 + 0.9);
  const ng = ctx.createGain();
  ng.gain.setValueAtTime(0.0001, t0);
  ng.gain.exponentialRampToValueAtTime(0.35, t0 + 0.7);
  ng.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.0);
  noise.connect(bp).connect(ng).connect(master);
  noise.start(t0);
  noise.stop(t0 + 1.1);

  // 2. Impact : sinus grave qui chute en fréquence
  const tHit = t0 + 0.9;
  const boom = ctx.createOscillator();
  boom.type = 'sine';
  boom.frequency.setValueAtTime(120, tHit);
  boom.frequency.exponentialRampToValueAtTime(42, tHit + 0.45);
  const bg = ctx.createGain();
  bg.gain.setValueAtTime(0.0001, tHit);
  bg.gain.exponentialRampToValueAtTime(0.9, tHit + 0.015);
  bg.gain.exponentialRampToValueAtTime(0.0001, tHit + 0.6);
  boom.connect(bg).connect(master);
  boom.start(tHit);
  boom.stop(tHit + 0.65);

  // 3. Carillon : arpège majeur, triangle + octave douce
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((f, i) => {
    const t = t0 + 1.15 + i * 0.11;
    [
      { type: 'triangle' as OscillatorType, freq: f, gain: 0.22 },
      { type: 'sine' as OscillatorType, freq: f * 2, gain: 0.06 },
    ].forEach((v) => {
      const o = ctx.createOscillator();
      o.type = v.type;
      o.frequency.value = v.freq;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(v.gain, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
      o.connect(g).connect(master);
      o.start(t);
      o.stop(t + 1.7);
    });
  });

  window.setTimeout(() => void ctx.close(), 4000);
}
