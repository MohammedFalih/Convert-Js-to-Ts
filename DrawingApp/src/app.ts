// Accessing the element
const canvas = document.querySelector('canvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
const btns = document.querySelectorAll(".option");

let drawing = false;
let prevMouseX: number, prevMouseY: number;
let imgdata: ImageData;
let selectedTool: string = "brush";

// Function for rectangles
const rect = (e: MouseEvent) => {
    ctx.beginPath();
    ctx.strokeRect(e.offsetX, e.offsetY, prevMouseX - e.offsetX, prevMouseY - e.offsetY);
};

// Function for circle
const circle = (e: MouseEvent) => {
    ctx.beginPath();
    let radius = Math.sqrt(Math.pow((prevMouseX - e.offsetX), 2) + Math.pow((prevMouseY - e.offsetY), 2));
    ctx.arc(e.offsetX, e.offsetY, radius, 0, 2 * Math.PI, false);
    ctx.stroke();
};

// Function for triangle
const triangle = (e: MouseEvent) => {
    ctx.beginPath();
    ctx.moveTo(prevMouseX, prevMouseY);
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.lineTo(prevMouseX * 2 - e.offsetX, e.offsetY);
    ctx.closePath();
    ctx.stroke();
};

// Function to draw line
const line = (e: MouseEvent) => {
    ctx.beginPath();
    ctx.moveTo(e.offsetX, e.offsetY);
    ctx.lineTo(prevMouseX, prevMouseY);
    ctx.stroke();
};

const draw = (e: MouseEvent) => {
    if (!drawing) return;
    ctx.lineWidth = 7;
    ctx.putImageData(imgdata, 0, 0);
    if (selectedTool === "brush") {
        ctx.lineTo(e.offsetX, e.offsetY);
        ctx.stroke();
    } else if (selectedTool === "rect") {
        rect(e);
    } else if (selectedTool === "line") {
        line(e);
    } else if (selectedTool === "circle") {
        circle(e);
    } else if (selectedTool === "triangle") {
        triangle(e);
    }
};

// Function to start drawing
const start = (e: MouseEvent) => {
    drawing = true;
    prevMouseX = e.offsetX;
    prevMouseY = e.offsetY;
    ctx.beginPath();
    imgdata = ctx.getImageData(0, 0, canvas.width, canvas.height);
};

btns.forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.options .active')?.classList.remove('active');
        btn.classList.add("active");
        selectedTool = btn.id;
        console.log(selectedTool);
    });
});

canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mousedown', start);
canvas.addEventListener('mouseup', () => drawing = false);

// Setting canvas styles
ctx.canvas.width = canvas.width;
ctx.canvas.height = canvas.height;
canvas.style.background = "aliceblue";


