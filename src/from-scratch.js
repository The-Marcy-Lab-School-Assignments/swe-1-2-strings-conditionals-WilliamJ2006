const measureRain = (inchesOfRain) => {
  if (inchesOfRain < 0) {
    return 'invalid';
  }
  else if (inchesOfRain === 0) {
    return 'drought';
  } else if (inchesOfRain < 2) {
    return 'dry';
  } else if (inchesOfRain < 4) {
    return 'average';
  } else if (inchesOfRain < 6) {
    return 'rainy';
  } else
    return 'flood';
};

const happyBirthdayPet = (breed, age) => {
  if (breed === 'snake') {
    return 'Hiss hiss!';
  } else if (breed === 'cat') {
    if (age < 5) {
      return 'Mew mew!';
    } else if (age >= 5) {
      return 'Meow meow!';
    }
  } else if (breed === 'dog') {
    if (age < 5) {
      return 'Arf arf!';
    } else if (age >= 5 && age < 10) {
      return 'Woof woof!';
    } else if (age >= 10) {
      return 'Boof!';
    }
  } else
    return 'Happy birthday!';
};

const funTypes = (jsType) => {
  let type = typeof jsType;
  if (jsType === null) {
    return "Nothing, and I did set that.";
  } else if (Array.isArray(jsType)) {
    return "I order you to be indexed.";
  } else if (Number.isNaN(jsType)) {
    return "Well, now you're just showing off.";
  } else if (type === "string") {
    return "That's just some text.";
  } else if (type === "number") {
    return "That's a good number.";
  } else if (type === "boolean") {
    return "To bool, or not to bool?";
  } else if (type === "undefined") {
    return ("Nothing, but I didn't set that.");
  } else if (type === "object") {
    return "Anybody got the key?";
  }
};

const rounder = (float, roundSetting) => {
  if (roundSetting === 'up') {
    return Math.ceil(float);
  } else if (roundSetting === 'down') {
    return Math.floor(float);
  } else if (roundSetting === 'honest') {
    return Math.round(float);
  }
};

const formatName = (first, last) => {
  // let newFirst = '';
  // let newLast = '';
  // for (let i = 0; i < first.length; i++) {
  //   if (i === 0) {
  //     newFirst += first[i].toUpperCase();
  //   } else {
  //     newFirst += first[i].toLowerCase();
  //   }
  // }
  // for (let j = 0; j < last.length; j++) {
  //   if (j === 0) {
  //     newLast += last[j].toUpperCase();
  //   } else {
  //     newLast += last[j].toLowerCase();
  //   }
  // }
  // return `${newFirst} ${newLast}`;
  return `${first[0].toUpperCase() + first.slice(1, first.length).toLowerCase()} ${last[0].toUpperCase() + last.slice(1, last.length).toLowerCase()}`;
};

const extractDomain = (email) => {
  // let domain = '';
  // for (let i = 0; i < email.length; i++) {
  //   if (email[i] === '@') {
  //     for (let j = i + 1; j < email.length; j++) {
  //       domain += email[j];
  //     }
  //   }
  // }
  return email.slice((email.indexOf('@') + 1));
  // return domain;
};

const startsWithVowel = (str) => {
  let vowels = 'aeiou';
  let lowerCase = str.toLowerCase();
  for (let i = 0; i < vowels.length; i++) {
    if (lowerCase[0] === vowels[i]) {
      return true;
    }
  }
  return false;
};

const rotate = (str, num) => {
  // let arr = str.split('');
  // let newString = '';
  // let joinedString;
  while (num > str.length) {
    num -= str.length;
  }
  // for (let i = arr.length - num; i < arr.length; i++) {
  //   newString += arr[i];
  // }
  // for (let j = 0; j < num; j++) {
  //   arr.pop();
  // }
  // joinedString = arr.join('');
  // newString += joinedString;
  // return newString;
  return str.slice(str.length - num) + str.slice(0, str.length - num);
};

module.exports = {
  measureRain,
  happyBirthdayPet,
  funTypes,
  rounder,
  formatName,
  extractDomain,
  startsWithVowel,
  rotate,
};
