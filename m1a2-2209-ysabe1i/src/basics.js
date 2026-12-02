// ───────────────────────────────────────────────────────────────────────────
// 1. BASICS: variables, types, template literals, ternary, default parameters
// ───────────────────────────────────────────────────────────────────────────
//
// New to these? Read section 1 of CONCEPTS.md first.
//
// Implement each function so its tests pass. The examples show the expected
// input → output. Figuring out *how* is the exercise; look the concept up.

// Return a greeting in the form "Hello, NAME!".
//   greet('Juan')  ->  'Hello, Juan!'
const name = 'Juan';
export function greet(name) {
  return `Hello, ${name}!`;
}

console.log(name + ' -> ' + greet(name));

// Return the area of a rectangle (width × height). If `height` is not passed in
// at all, treat the shape as a square and use `width` for both sides.
//   area(3, 4)  ->  12
//   area(5)     ->  25
export function area(width, height = width) {
  return width * height;
}

console.log('area(3, 4) = ' + area(3, 4));
console.log('area(5) = ' + area(5));
console.log('area(5, 5) = ' + area(5, 5));

// Return the string 'even' or 'odd' for the given whole number.
//   parityLabel(4)  ->  'even'
//   parityLabel(7)  ->  'odd'
export function parityLabel(n) {
  return n % 2 === 0 ? 'even' : 'odd';
}

console.log('parityLabel(4) = ' + parityLabel(4));
console.log('parityLabel(7) = ' + parityLabel(7));


// Return the type of the value, as a string.
//   describeType(42)    ->  'number'
//   describeType('hi')  ->  'string'
//   describeType(true)  ->  'boolean'
export function describeType(value) {
  return typeof value;
}

console.log('describeType(42) = ' + describeType(42));
console.log('describeType("hi") = ' + describeType('hi'));
console.log('describeType(true) = ' + describeType(true));
