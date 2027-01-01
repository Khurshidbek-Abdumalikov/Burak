function hasProperty(obj, key) {
  return Object.keys(obj).includes(key);
}

console.log(hasProperty({ name: "BMW", model: "M3" }, "model")); 
console.log(hasProperty({ name: "BMW", model: "M3" }, "year"));  