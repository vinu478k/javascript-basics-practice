function flatten(arr) {
    let res = arr.reduce((accumulator, item) => {
        if (Array.isArray(item)) {
            return accumulator.concat(flatten(item))
        }
        else {
            return accumulator.concat(item);
        }
    }, [])
    // console.log(res)
    return res
}

let arr = [1, [2, [3, [4, null]]], undefined, { type: "object", id: 1 }, [], ["string", [[], [undefined]], { nestedObj: true }],
    null, [8, 9]]

console.log(flatten(arr))
