//First Non-Repeating Character  [5 Marks]
function firstUnique(str) {
    if (str.length === 0)
        return " ";
    var freq = new Array(26).fill(0); // ASCII size
    // Count frequency
    for (var i = 0; i < str.length; i++) {
        freq[str.charCodeAt(i)]++;
    }
    // Find first unique
    for (var i = 0; i < str.length; i++) {
        if (freq[str.charCodeAt(i)] === 1) {
            return str[i];
        }
    }
    return " ";
}
console.log(firstUnique("aabbc")); // c
console.log(firstUnique("abcd")); // a
