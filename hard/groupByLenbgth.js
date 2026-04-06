function groupByLength(words) {
    var result = {};
    for (var _i = 0, words_1 = words; _i < words_1.length; _i++) {
        var word = words_1[_i];
        var len = word.length;
        if (!result[len]) {
            result[len] = [];
        }
        result[len].push(word);
    }
    return result;
}
console.log(groupByLength(["hi", "cat", "dog", "go"]));
