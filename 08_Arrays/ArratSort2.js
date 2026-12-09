let nums = [10, 1, 21, 2];

// console.log(nums);

// const sorted = nums.sort();
// console.log(sorted);

console.log(nums.sort((a, b) => a - b)); // Ascending

console.log(nums.sort((a, b) => b - a)); // Descending