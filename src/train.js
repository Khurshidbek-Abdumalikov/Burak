function palindromCheck(str) {
  const reversed = str.split("").reverse().join("");
  return str === reversed;
}

console.log(palindromCheck("dad"));
console.log(palindromCheck("son"));