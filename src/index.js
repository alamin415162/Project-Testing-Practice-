function capitalize(string){
    const arr = [...string]
    arr[0] = arr[0].toUpperCase()
    
    return arr.join('')
}

function reverseString(string){

    const arr = [...string]
    
    return arr.reverse().join('')
}

const calculator = {
    add(num1,num2) {
        return num1 + num2
    },
    substract(num1,num2){
        return num1 - num2
    },
    mutiply(num1,num2){
        return num1 * num2
    },
    divide(num1,num2){
        return num1 / num2
    }
}

export {capitalize, reverseString, calculator}