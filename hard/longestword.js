//Longest Word in a Sentence  [5 Marks]
function longestWord(sentence) {
    if (sentence === " ")
        return "";
    var words = sentence.split(" ");
    var longest = "";
    for (var _i = 0, words_1 = words; _i < words_1.length; _i++) {
        var word = words_1[_i];
        if (word.length > longest.length) {
            longest = word;
        }
    }
    return longest;
}
console.log(longestWord("I love TypeScript"));
console.log(longestWord(" "));
