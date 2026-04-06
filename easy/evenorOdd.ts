//Check Even or Odd  [5 Marks]
export function isEvenOrOdd(n: number): string {
    if (n % 2 === 0) {
        return "Even"
    } else {
        return "Odd"
    }
}
console.log(isEvenOrOdd(4))

