// function getSquareNumbers(numbers) {
//   const result = numbers.map(n => ({
//     number: n,
//     square: n * n 
// }));
// return result;
// }

// console.log(getSquareNumbers([1, 2, 3]))



//.      2nd way 


function getSquareNumbers(numbers) {
  const result = [];
  for (const num of numbers) {
    const obj = {
      number: num,
      square: num * num,
    };
    result.push(obj);
  }
  return result;
}

console.log(getSquareNumbers([1, 2, 3]));