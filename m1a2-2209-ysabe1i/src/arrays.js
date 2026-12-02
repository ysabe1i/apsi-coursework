// ───────────────────────────────────────────────────────────────────────────
// 5. ARRAYS: THE most important section for React
// ───────────────────────────────────────────────────────────────────────────
//
// In React you render lists by calling .map() on an array, and you derive data
// with .filter() and .reduce(). Invest the time to really understand these.
//
// New to these? Read section 5 of CONCEPTS.md first; it walks through map,
// filter, reduce, and find, and what each one returns.

// Return a NEW array with every number doubled.
//   double([1, 2, 3])  ->  [2, 4, 6]
//
// Note "a NEW array": these methods leave the original alone. React state
// works the same way: build a new array, don't change the old one in place.
const nums1 = [1, 2, 3];

export function double(nums1) {
  return nums1.map(n => n * 2);
}

const result1 = double(nums1)
console.log(result1)
console.log(nums1)

// Return a NEW array containing only the even numbers.
//   evens([1, 2, 3, 4])  ->  [2, 4]
const nums2 = [1, 2, 3, 4];
export function evens(nums2) {
  return nums2.filter(n => n % 2 === 0);
}

const result2 = evens(nums2)
console.log(result2)
console.log(nums2)

// Return the sum of all the numbers. An empty array sums to 0.
//   total([1, 2, 3])  ->  6
//   total([])         ->  0
const nums3 = [1, 2, 3];
export function total(nums3) {
  return nums3.reduce((sum, n) => sum + n, 0);
}

const result3 = total(nums3)
console.log(result3)
console.log(nums3)

// Return the FIRST element for which `predicate(element)` is true,
// or undefined if nothing matches.
//   firstMatch([1, 2, 3, 4], n => n > 2)  ->  3
const nums4 = [1, 2, 3, 4];
export function firstMatch(arr, predicate) {
  return arr.find(predicate);
}

const result4 = firstMatch(nums4, n => n > 2);
console.log(result4);
console.log(nums4);

// Given an array of person objects, return an array of just their names.
//   names([{ name: 'Ana' }, { name: 'Ben' }])  ->  ['Ana', 'Ben']
export function names(people) {
  return people.map(person => person.name);
}

const people1 = [{ name: 'Ana' }, { name: 'Ben' }];
const result5 = names(people1);
console.log(result5);
console.log(people1);


// Return a NEW array with `item` added to the end. Do NOT change the original.
// In React you add to array state by spreading into a new array ([...arr, item]),
// never with arr.push().
//   addItem([1, 2], 3)  ->  [1, 2, 3]
export function addItem(arr, item) {
  return [...arr, item];
}

const nums5 = [1, 2];
const result6 = addItem(nums5, 3);
console.log(result6);
console.log(nums5);

// Return a NEW array with the element at `index` removed. Original unchanged.
// In React you remove from array state by filtering, not with splice().
//   removeAt(['a', 'b', 'c'], 1)  ->  ['a', 'c']
export function removeAt(arr, index) {
  return arr.filter((_, i) => i !== index);
}

const letters1 = ['a', 'b', 'c'];
const result7 = removeAt(letters1, 1);
console.log(result7);
console.log(letters1);