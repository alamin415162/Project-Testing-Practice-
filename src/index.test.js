import { capitalize , reverseString, calculator} from "./index.js";

// testing a single word string
it("capitalization faild", () =>{
    expect(capitalize("hello")).toBe("Hello")
})
// testing a mutiple word string
it("capitalization test case 2", () =>{
    expect(capitalize("javascript is chill")).toBe("Javascript is chill")
})

// testing string reversing(one string)

it("reversing string test case 1" ,() =>{
    expect(reverseString("javascript")).toBe("tpircsavaj")
})
// esting string reversing(multiple string)
it("reverse String test case 2", () =>{
    expect(reverseString("i am happy")).toBe("yppah ma i")
})

// adding operation

it("calculator test case 1", () =>{
    expect(calculator.add(5,6)).toBe(11)
})

// substracting operation

it("calculator test case 2", () =>{
    expect(calculator.substract(1, 3)).toBe(-2)
})

//mutiply operation

it("calculator test case 2", () =>{
    expect(calculator.mutiply(4,5)).toBe(20)
})

// divide operation

it("calculator test case 2", () =>{
    expect(calculator.divide(4,2)).toBe(2)
})