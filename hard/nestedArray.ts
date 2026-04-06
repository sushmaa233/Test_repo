//Flatten a Nested Array  [5 Marks]
function flattenArray(arr: any[]): number[] {
    let res : number[] = [] 
    for (let num of arr) {
        if (Array.isArray(num)) {
            res.push(...num)
        } else {
        res.push(num)
        }
    }
    return res
}
console.log(flattenArray([1, [2, 3], 4]))  
