function objectToArray(obj) {
const result = Object.entries(obj);
return result
};

console.log(objectToArray({a:10, b: 20}))


// Shunday function yozing, 
// u object qabul qilsin va arrayni object arrayga otkazib arrayni qaytarsin. 
// MASALAN: objectToArray({a: 10, b: 20}) return [["a", 10], ["b", 20]].
