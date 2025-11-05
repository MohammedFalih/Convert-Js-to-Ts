const num1 = document.getElementById("num1") as HTMLInputElement;
const num2 = document.getElementById("num2") as HTMLInputElement;
const res = document.getElementById("result") as  HTMLInputElement;

document.getElementById("add")?.addEventListener('click', () => PerformOperation("add"));
document.getElementById("sub")?.addEventListener('click', () => PerformOperation("sub"));
document.getElementById("mul")?.addEventListener('click', () => PerformOperation("mul"));
document.getElementById("div")?.addEventListener('click', () => PerformOperation("div"));

function PerformOperation(operation: string) {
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