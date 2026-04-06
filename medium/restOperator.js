//Sum Using Rest Parameters  [7 Marks]
function sumAll() {
    var nums = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        nums[_i] = arguments[_i];
    }
    var total = 0;
    for (var i = 0; i < nums.length; i++) {
        total += nums[i];
    }
    return total;
}
console.log(sumAll(1, 2, 3, 4));
console.log(sumAll(5, 10));
