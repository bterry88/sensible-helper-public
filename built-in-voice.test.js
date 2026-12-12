const test = require('node:test');
const assert = require('node:assert');
const { splitForSpeech } = require('./built-in-voice');

test('speech is made one sentence or list line at a time', () => {
  assert.deepStrictEqual(splitForSpeech('Click Finder. It is the blue face!\n\n1. Click once.\n2. Type google.com'),
    ['Click Finder.', 'It is the blue face!', '1. Click once.', '2. Type google.com']);
  assert.deepStrictEqual(splitForSpeech('Press “I’m ready” below. Then wait.'), ['Press “I’m ready” below.', 'Then wait.']);
  assert.deepStrictEqual(splitForSpeech('   '), []);
});

test('a very long sentence is broken into speakable pieces', () => {
  const long = Array.from({ length: 60 }, (_, i) => 'word' + i).join(', ') + '.';
  const pieces = splitForSpeech(long, 120);
  assert.ok(pieces.length > 1);
  assert.ok(pieces.every((p) => p.length <= 120));
  assert.strictEqual(pieces.join(' ').replace(/\s+/g, ' '), long);
});
