
import {
    add,
    subtract,
    division,
    multiplication
} from "../utils/calculatore.js";

describe("Calculator testing", () => {

    test("should add two numbers", () => {
        expect(add(10, 20)).toBe(30);
    });

    test("should subtract two numbers", () => {
        expect(subtract(20, 10)).toBe(10);
    });

    test("should multiply two numbers", () => {
        expect(multiplication(20, 10)).toBe(200);
    });

    test("should divide two numbers", () => {
        expect(division(20, 10)).toBe(2);
    });

});
