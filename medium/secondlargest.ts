//second largest number
function secondLargest(nums: number[]): number {
    if (nums.length < 2) {
        console.log("Array must have at least 2 numbers");
    }

    let largest = -Infinity;
    let second = -Infinity;

    for (let i = 0; i < nums.length; i++) {
        if (nums[i] > largest) {
            second = largest; 
            largest = nums[i]; 
        } else if (nums[i] > second && nums[i] < largest) {
            second = nums[i]; 
        }
    }

    if (second === -Infinity) {
        console.log("No second largest number found");
    }

    return second;
}
console.log(secondLargest([10, 20, 5])); 
console.log(secondLargest([4, 4, 5, 5, 6])); 
