import { hip2unicode, ucs2unicode, unicode2ucs } from './convert.js';

const $ = id => document.getElementById(id);
const inEl = $('in'), outEl = $('out'), saidEl = $('said'), sizeEl = $('size');
const inLabel = $('inlabel'), outLabel = $('outlabel');

const MODES = {
  hip:  { fn: hip2unicode, from: 'HIP',     to: 'Unicode', file: 'unicode.txt',
          sample: "<О>='ч~е на'шъ, и='же <е>=си` на нб~сjь'хъ" },
  ucs:  { fn: ucs2unicode, from: 'UCS',     to: 'Unicode', file: 'unicode.txt',
          sample: 'Џ§е нaшъ, и$же є#си2 на нб&сёхъ' },
  back: { fn: unicode2ucs, from: 'Unicode', to: 'UCS',     file: 'ucs.txt',
          sample: 'Ѻ҆́ч҃е на́шъ, и҆́же є҆сѝ на нб҃сѣ́хъ' },
};
let mode = 'hip';

function render() {
  const m = MODES[mode];
  outEl.textContent = m.fn(inEl.value);
}

function setMode(next) {
  const prev = MODES[mode], m = MODES[next];
  // Carry the text across: the old output becomes the new input when the
  // directions chain (HIP/UCS -> Unicode -> UCS), otherwise keep or reseed it.
  if (inEl.value === prev.sample || inEl.value.trim() === '') inEl.value = m.sample;
  else if (prev.to === m.from) inEl.value = outEl.textContent;
  mode = next;
  inLabel.textContent = `Text in ${m.from}`;
  outLabel.textContent = `Text in ${m.to}`;
  inEl.classList.toggle('legacy', m.from !== 'Unicode');
  outEl.classList.toggle('legacy', m.to !== 'Unicode');
  for (const b of document.querySelectorAll('.seg button')) {
    b.setAttribute('aria-pressed', String(b.dataset.mode === next));
  }
  render();
}

function say(msg) {
  saidEl.textContent = msg;
  saidEl.classList.add('on');
  clearTimeout(say.t);
  say.t = setTimeout(() => saidEl.classList.remove('on'), 1600);
}

for (const b of document.querySelectorAll('.seg button')) {
  b.addEventListener('click', () => setMode(b.dataset.mode));
}
inEl.addEventListener('input', render);

sizeEl.addEventListener('input', () => {
  const px = sizeEl.value + 'px';
  inEl.style.setProperty('--textsize', px);
  outEl.style.setProperty('--textsize', px);
});
sizeEl.dispatchEvent(new Event('input'));

$('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(outEl.textContent);
    say('Copied');
  } catch {
    say('Clipboard blocked — select and copy manually');
  }
});

$('save').addEventListener('click', () => {
  const blob = new Blob([outEl.textContent], { type: 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = MODES[mode].file;
  a.click();
  URL.revokeObjectURL(a.href);
  say('Downloaded');
});

// #ucs or #back in the URL opens that conversion directly.
const start = location.hash.slice(1);
inEl.value = MODES[mode].sample;
if (start in MODES && start !== mode) setMode(start); else render();
