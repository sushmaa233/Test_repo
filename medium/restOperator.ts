
//Sum Using Rest Parameters  [7 Marks]
function sumAll(...nums: number[]): number {
    let total = 0;

    for (let i = 0; i < nums.length; i++) {
        total += nums[i];
    }

    return total;
}
console.log(sumAll(1, 2, 3, 4)); 
console.log(sumAll(5, 10));    