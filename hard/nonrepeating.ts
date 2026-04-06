//First Non-Repeating Character  [5 Marks]
function firstUnique(str: string): string {
    if (str.length === 0) return " ";

    const freq = new Array(256).fill(0); // ASCII size

    // Count frequency
    for (let i = 0; i < str.length; i++) {
        freq[str.charCodeAt(i)]++;
    }

    // Find first unique
    for (let i = 0; i < str.length; i++) {
        if (freq[str.charCodeAt(i)] === 1) {
            return str[i];
        }
    }

    return " ";
}

console.log(firstUnique("aabbc")); // c
console.log(firstUnique("abcd"));  // a
