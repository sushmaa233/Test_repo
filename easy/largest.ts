// 4.  Largest Number in Array  [5 Marks]
function findLargest(nums: number[]): number {
    let max = nums[0];
    for (let num of nums)
       if (num > max)
        max = num
    return max;
}
console.log(findLargest([10,5,25]))
