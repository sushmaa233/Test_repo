function capitalizeWords(str: string): string {
    let split:string[] = str.split(" ")
    let final:string[] = []
    for (let splits of split) {
      final.push(splits.slice(0,1).toUpperCase()+splits.slice(1).toLowerCase())
      
    }
    return final.join(" ")
    
}
console.log(capitalizeWords("switch case"))