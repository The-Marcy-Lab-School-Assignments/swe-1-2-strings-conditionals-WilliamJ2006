const {
  measureRain,
  happyBirthdayPet,
  funTypes,
  rounder,
  formatName,
  extractDomain,
  startsWithVowel,
  rotate,
} = require('./from-scratch');

// Test your functions here!
console.log(measureRain(6));
console.log(happyBirthdayPet('dog', 20));
console.log(funTypes("hello"));           // "That's just some text."
console.log(funTypes(42));                // "That's a good number."
console.log(funTypes(true));              // "To bool, or not to bool?"
console.log(funTypes(undefined));         // "Nothing, but I didn't set that."
console.log(funTypes(null));              // "Nothing, and I did set that."
console.log(funTypes([1, 2, 3]));         // "I order you to be indexed."
console.log(funTypes({ name: "JS" }));    // "Anybody got the key?"
console.log(funTypes(NaN));               // "Well, now you're just showing off."
console.log(rounder(15.23, 'honest'));
console.log(formatName('wILLIAM', 'jIANG'));
console.log(extractDomain('William.jiang1101@gmail.com'));
console.log(startsWithVowel('Elephant'));
console.log(rotate('Hello', 1));
console.log(rotate('zebra', 51));
