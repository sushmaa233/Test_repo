function groupByLength(words: string[]): { [key: number]: string[] } {
    const result: { [key: number]: string[] } = {};
 
    for (const word of words) {
        const len = word.length;
 
        if (!result[len]) {
            result[len] = [];
        }
 
        result[len].push(word);
    }
 
    return result;
}
export default groupByLength;
console.log(groupByLength(["hi", "cat", "dog", "go"]));