// ───────────────────────────────────────────────────────────────────────────
// 3. STRINGS: working with text
// ───────────────────────────────────────────────────────────────────────────
//
// New to these? Read section 3 of CONCEPTS.md first; it lists the string
// methods (toUpperCase, slice, split, join, includes, ...) you'll want here.

// Capitalize the first letter of the word, leaving the rest as-is.
//   capitalize('hello')  ->  'Hello'
//   capitalize('world')  ->  'World'
const str1 = 'hello';
export function capitalize(str1) {
  if (!str1) return str1;
  return str1.charAt(0).toUpperCase() + str1.slice(1);
}

console.log(str1 + ' -> ' + capitalize(str1));

// Reverse the ORDER of the words (not the letters within them).
//   reverseWords('hello world')         ->  'world hello'
//   reverseWords('the quick brown fox') ->  'fox brown quick the'
const str2 = 'hello world anya';
export function reverseWords(str2) {
  return str2.split(' ').reverse().join(' ');
}

console.log(str2 + ' -> ' + reverseWords(str2));

// Count the vowels (a, e, i, o, u) in the string. Case should not matter.
//   countVowels('hello')  ->  2
//   countVowels('xyz')    ->  0
//   countVowels('AEIOU')  ->  5
const str3 = 'anoucshka';
export function countVowels(str3) {
  const matches = str3.match(/[aeiou]/gi);
  return matches ? matches.length : 0;
}

console.log(str3 + ' -> ' + countVowels(str3));

