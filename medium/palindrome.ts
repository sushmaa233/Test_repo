//Palindrome Check  [7 Marks]
function isPalindrome(str: string): boolean {
     let rev:string[] = []
    for (let i = str.length-1; i >= 0; i--) {
        rev.push(str.charAt(i))
    }
    let reverse = rev.join("")
    if (str === reverse) 
        return true
    else 
        return false
}
console.log(isPalindrome("madam"))
