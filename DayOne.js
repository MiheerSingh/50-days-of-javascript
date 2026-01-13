//reduce the array and outputs the array in incrementing order
let num = [1, 2, 3, 4, 5];
let result = num.reduce;
for (i = 0; i < num.length; i++) {
result += num[i];
console.log(result);
}

//reduce the array to the first and last array
let nums = [1, 2, 3, 4, 5];
let results = nums.reduce((acc, current) => acc + current);

console.log(results);

// MAP, FILTER:-
let arr = [10, null, 9, undefined];
let new_arr = [10 + 2, null + 2, 9 + 2, undefined + 2];

for (i = 0; i < arr.length; i++){
    if(typeof arr[i] == typeof 0){
        console.log(arr[i]);
    }
 }

console.log(arr.filter((i) => typeof i == typeof 0));
console.log(arr.map((i) => i + 2));

//myMap, myFilter, myReduce
export function myMap() {
  return true;
}
export function myFilter() {}
export function myReduce() {}

//new_arr
export function myMap(array, callback) {
  let new_array = [];
  for (i = 0; i < array.length; i++) {
    const maped = callback(array[i]);
  }
  const maped = callback();
  return new_array;
}
export function myfilter() {}
export function myReduce() {}