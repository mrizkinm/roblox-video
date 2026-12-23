import {mkdirSync, writeFileSync} from 'node:fs';

const directory = new URL('../public/audio/', import.meta.url);
const sampleRate = 22050;
const tau = Math.PI * 2;
mkdirSync(directory, {recursive: true});

function writeWave(name, seconds, sample) {
  const frames = Math.round(seconds * sampleRate);
  const data = Buffer.alloc(44 + frames * 2);
  data.write('RIFF', 0);
  data.writeUInt32LE(data.length - 8, 4);
  data.write('WAVEfmt ', 8);
  data.writeUInt32LE(16, 16);
  data.writeUInt16LE(1, 20);
  data.writeUInt16LE(1, 22);
  data.writeUInt32LE(sampleRate, 24);
  data.writeUInt32LE(sampleRate * 2, 28);
  data.writeUInt16LE(2, 32);
  data.writeUInt16LE(16, 34);
  data.write('data', 36);
  data.writeUInt32LE(frames * 2, 40);
  for (let i = 0; i < frames; i++) {
    const value = Math.max(-1, Math.min(1, sample(i / sampleRate)));
    data.writeInt16LE(Math.round(value * 32767), 44 + i * 2);
  }
  writeFileSync(new URL(name + '.wav', directory), data);
}

const envelope = (time, length, attack = 0.008) =>
  Math.max(0, Math.min(1, time / attack, (length - time) / 0.045));
const hz = (note) => 440 * 2 ** ((note - 69) / 12);

function pluck(time, frequency, length) {
  const phase = tau * frequency * time;
  return envelope(time, length) * Math.exp(-5 * time) *
    (Math.sin(phase) + 0.22 * Math.sin(phase * 2) + 0.1 * Math.sin(phase * 3));
}

const melody = [64, 67, 71, 67, 62, 66, 69, 66, 60, 64, 67, 64, 62, 66, 71, 69];
const bass = [40, 38, 36, 38];
writeWave('midnight-loop', 8, (time) => {
  const beat = Math.floor(time * 2);
  const measure = Math.floor(time / 2);
  return 0.32 * pluck(time - beat * 0.5, hz(melody[beat]), 0.5) +
    0.44 * pluck(time - measure * 2, hz(bass[measure]), 1.95);
});

writeWave('chime', 0.85, (time) => (
  0.46 * pluck(time, hz(84), 0.85) + 0.35 * pluck(time - 0.13, hz(91), 0.7)
));

writeWave('bounce', 0.32, (time) => (
  0.7 * envelope(time, 0.32) * Math.exp(-7 * time) * Math.sin(tau * (260 * time + 340 * time * time))
));

writeWave('whistle', 0.48, (time) => (
  0.49 * envelope(time, 0.48, 0.045) * Math.exp(-1.8 * time) *
  (Math.sin(tau * (695 * time + 180 * time * time)) + 0.32 * Math.sin(tau * 910 * time))
));
