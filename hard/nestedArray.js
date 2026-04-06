//Flatten a Nested Array  [5 Marks]
function flattenArray(arr) {
    var res = [];
    for (var _i = 0, arr_1 = arr; _i < arr_1.length; _i++) {
        var num = arr_1[_i];
        if (Array.isArray(num)) {
            res.push.apply(res, num);
        }
        else {
            res.push(num);
        }
    }
    return res;
}
console.log(flattenArray([1, [2, 3], 4]));
