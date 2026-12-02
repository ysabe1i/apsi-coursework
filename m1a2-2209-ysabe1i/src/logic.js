// ───────────────────────────────────────────────────────────────────────────
// 4. LOGIC: conditionals and loops
// ───────────────────────────────────────────────────────────────────────────
//
// New to these? Read section 4 of CONCEPTS.md first (if/else, for loops, and
// building an array as you go). Modulo `%` tells you "is divisible by".

// Return 'negative', 'zero', or 'positive' depending on the number.
//   classify(-3) -> 'negative'
//   classify(0)  -> 'zero'
//   classify(8)  -> 'positive'
const a = -3;
const b = 0;
const c = 8;
export function classify(n) {
    if (n < 0) {
      return 'negative';
    } else if ( n == 0) {
      return 'zero';
    } else {
      return 'positive';
    }
}

console.log(a + ' -> ' + classify(a));
console.log(b + ' -> ' + classify(b));
console.log(c + ' -> ' + classify(c));

// Return an ARRAY for the numbers 1..n (inclusive), following FizzBuzz rules:
//   • divisible by both 3 and 5 -> 'FizzBuzz'
//   • divisible by 3            -> 'Fizz'
//   • divisible by 5            -> 'Buzz'
//   • otherwise                 -> the number itself (a number, not a string)
//   fizzbuzz(5)  ->  [1, 2, 'Fizz', 4, 'Buzz']
export function fizzbuzz(n) {
  const result = [];
  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      result.push('FizzBuzz');
    } else if (i % 3 === 0) {
      result.push('Fizz');
    } else if (i % 5 === 0) {
      result.push('Buzz');
    } else {
      result.push(i);
    }
  }
  return result;
}

console.log('fizzbuzz(5) = ' + fizzbuzz(5));

const e = 1;
const f = 10;
export function sumRange(e, f) {
  let sum = 0;
  for (let i = e; i <= f; i++) {
    sum += i;
  }
  return sum;
}

console.log('sumRange(1, 10) = ' + sumRange(1, 5));

// Logical operators return a VALUE, not just true/false. This is how React
// renders conditionally: {cond && <Thing/>}. Return `cond` AND-ed with `value`:
// the value when cond is truthy, and cond itself (false) when it isn't.
//   showIf(true, 'Saved')  ->  'Saved'
//   showIf(false, 'Saved') ->  false
const cond1 = true;
const cond2 = false;
const value = 'Saved';
export function showIf(cond, value) {
  return cond && value;
}

console.log('showIf(true, "Saved") = ' + showIf(cond1, value));
console.log('showIf(false, "Saved") = ' + showIf(cond2, value));

// The `||` fallback: React writes {name || 'Guest'} to supply a default when a
// value is empty. Return `name` when it's truthy, otherwise 'Guest'. Use ||.
//   orDefault('Ana')  ->  'Ana'
//   orDefault('')     ->  'Guest'
const name1 = 'Ana';
const name2 = '';
const name3 = null;
const name4 = undefined;
const name5 = 0;
const name6 = false;
const name7 = 'John';
const name8 = 'Doe';
export function orDefault(name) {
  return name || 'Guest';
}

console.log('orDefault("Ana") = ' + orDefault(name1));
console.log('orDefault("") = ' + orDefault(name2));
console.log('orDefault(null) = ' + orDefault(name3));
console.log('orDefault(undefined) = ' + orDefault(name4));
console.log('orDefault(0) = ' + orDefault(name5));
console.log('orDefault(false) = ' + orDefault(name6));
console.log('orDefault("John") = ' + orDefault(name7));
console.log('orDefault("Doe") = ' + orDefault(name8));