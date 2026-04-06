//Palindrome Check  [7 Marks]
function isPalindrome(str) {
    var rev = [];
    for (var i = str.length - 1; i >= 0; i--) {
        rev.push(str.charAt(i));
    }
    var reverse = rev.join("");
    if (str === reverse)
        return true;
    else
        return false;
}
console.log(isPalindrome("madam"));
