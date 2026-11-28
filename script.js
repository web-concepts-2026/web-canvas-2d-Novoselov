const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d", { willReadFrequently: true });
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const drawHistory = [];

const sizeInput = document.getElementById("sizeInput");
const colorInput = document.getElementById("colorInput");

let isDrawing = false;
let tool = "draw";
let lastX = 0;
let lastY = 0;

document.getElementById("drawBtn").addEventListener("click", () => {
  tool = "draw";
});
document.getElementById("eraseBtn").addEventListener("click", () => {
  tool = "erase";
});
document.getElementById("stampBtn").addEventListener("click", () => {
  tool = "stamp";
});

document.getElementById("clearBtn").addEventListener("click", () => {
  drawHistory.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});

document.getElementById("undoBtn").addEventListener("click", () => {
  if (drawHistory.length > 0) {
    ctx.putImageData(drawHistory.pop(), 0, 0);
  }
});

canvas.addEventListener("mousedown", (event) => {
  isDrawing = true;
  drawHistory.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
  lastX = event.offsetX;
  lastY = event.offsetY;

  if (tool === "stamp") {
    ctx.font = `${sizeInput.value*4}px sans-serif`;
    ctx.fillStyle = colorInput.value;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.globalCompositeOperation = "source-over";
    ctx.fillText("★", lastX, lastY);
  }
});

canvas.addEventListener("mousemove", (event) => {
  if (isDrawing === false || tool === "stamp") {
    return;
  }

  ctx.beginPath();
  ctx.moveTo(lastX, lastY);
  ctx.lineTo(event.offsetX, event.offsetY);

  ctx.lineWidth = sizeInput.value;
  ctx.strokeStyle = colorInput.value;

  ctx.lineCap = "round";

  if (tool === "draw") {
    ctx.globalCompositeOperation = "source-over";
  }
  if (tool === "erase") {
    ctx.globalCompositeOperation = "destination-out";
  }
  ctx.stroke();

  lastX = event.offsetX;
  lastY = event.offsetY;
});

document.addEventListener("mouseup", () => {
  isDrawing = false;
});
