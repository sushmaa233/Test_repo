// 4.  Largest Number in Array  [5 Marks]
function findLargest(nums) {
    var max = nums[0];
    for (var _i = 0, nums_1 = nums; _i < nums_1.length; _i++) {
        var num = nums_1[_i];
        if (num > max)
            max = num;
    }
    return max;
}
console.log(findLargest([10, 5, 25]));
