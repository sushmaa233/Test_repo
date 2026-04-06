// 2.  Reverse a String  [5 Marks]
function reverseString(str) {
    var rev = [];
    for (var i = str.length - 1; i >= 0; i--) {
        rev.push(str.charAt(i));
    }
    return rev.join("");
}
console.log(reverseString("playwright"));
