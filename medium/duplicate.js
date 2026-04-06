function removeDuplicates(arr) {
    var set = new Set();
    for (var _i = 0, arr_1 = arr; _i < arr_1.length; _i++) {
        var a = arr_1[_i];
        set.add(a);
    }
    var result = [];
    set.forEach(function (a) {
        result.push(a);
    });
    return result;
}
console.log(removeDuplicates([1, 2, 2, 3, 3]));
