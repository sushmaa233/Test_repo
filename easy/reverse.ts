// 2.  Reverse a String  [5 Marks]
function reverseString(str: string): string {
    let rev:string[] = []
    for (let i = str.length-1; i >= 0; i--) {
        rev.push(str.charAt(i))
    }
    return rev.join("")
}
console.log(reverseString("playwright"))