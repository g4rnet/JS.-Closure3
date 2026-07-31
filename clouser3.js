"use strict";

function createFilter(callback) {
  const filterArray = (array) => {
    return array.filter(callback);
  };

  return filterArray;
}

const arrNumb = [2, 5, 6, 9, 10, 13, 14, 17, 18, 21, 22];

const getEvenNumbers = createFilter((el) => el % 2 === 0);
console.log(getEvenNumbers(arrNumb));

const getGreateTenNumbers = createFilter((el) => el > 10);
console.log(getGreateTenNumbers(arrNumb));
