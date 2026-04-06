function capitalizeWords(str) {
    var split = str.split(" ");
    var final = [];
    for (var _i = 0, split_1 = split; _i < split_1.length; _i++) {
        var splits = split_1[_i];
        final.push(splits.slice(0, 1).toUpperCase() + splits.slice(1).toLowerCase());
    }
    return final.join(" ");
}
console.log(capitalizeWords("switch case"));
