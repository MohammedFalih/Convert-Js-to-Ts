"use strict";
var _a, _b, _c, _d;
const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const res = document.getElementById("result");
(_a = document.getElementById("add")) === null || _a === void 0 ? void 0 : _a.addEventListener('click', () => PerformOperation("add"));
(_b = document.getElementById("sub")) === null || _b === void 0 ? void 0 : _b.addEventListener('click', () => PerformOperation("sub"));
(_c = document.getElementById("mul")) === null || _c === void 0 ? void 0 : _c.addEventListener('click', () => PerformOperation("mul"));
(_d = document.getElementById("div")) === null || _d === void 0 ? void 0 : _d.addEventListener('click', () => PerformOperation("div"));
function PerformOperation(operation) {
    switch (operation) {
        case "add":
            res.value = (parseFloat(num1.value) + parseFloat(num2.value)).toString();
            break;
        case "sub":
            res.value = (parseFloat(num1.value) - parseFloat(num2.value)).toString();
            break;
        case "mul":
            res.value = (parseFloat(num1.value) * parseFloat(num2.value)).toString();
            break;
        case "div":
            res.value = (parseFloat(num1.value) / parseFloat(num2.value)).toString();
            break;
        default:
            break;
    }
}
//      CALCULATING THE VALUES 
// document.getElementById("add")!.addEventListener("click", function() {
//     res.value = (parseFloat(num1.value) + parseFloat(num2.value)).toString();
// });
// document.getElementById("sub")!.addEventListener("click", function() {
//     res.value = (parseFloat(num1.value) - parseFloat(num2.value)).toString();
// });
// document.getElementById("mul")!.addEventListener("click", function() {
//     res.value = (parseFloat(num1.value) * parseFloat(num2.value)).toString();
// });
// document.getElementById("div")!.addEventListener("click", function() {
//     res.value = (parseFloat(num1.value) / parseFloat(num2.value)).toString();
// });
