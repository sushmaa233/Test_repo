function removeDuplicates(arr: number[]): number[] {
    let set = new Set<number>();

    for (let a of arr) {
        set.add(a);
    }

    let result: number[] = [];

    set.forEach((a) => {
        result.push(a);
    });

    return result;
}

console.log(removeDuplicates([1, 2, 2, 3, 3]));