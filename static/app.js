import { draw } from "./renderer.js";

const worker = new Worker("static/worker.js");

let interval = "1m";
let startIndex = 0;

// Viewport size based on screen.
function getSize() {
    return Math.floor(window.innerWidth / 10);
}

// fetch only needed window
async function fetchWindow(start) {

    const size = getSize();

    const res = await fetch(
        `/window?start=${start}&size=${size}&interval=${interval}`
    );

    const data = await res.json();

    worker.postMessage({ type: "DATA", payload: data });
    worker.postMessage({ type: "RESIZE", payload: size });
}

// render
worker.onmessage = function(e) {
    draw(e.data);
};

// expose
window.setTF = (tf) => {
    interval = tf;
    fetchWindow(0);
};

// PAN drag
const canvas = document.getElementById("chart");

let dragging = false;
let lastX = 0;

canvas.addEventListener("mousedown", (e) => {
    dragging = true;
    lastX = e.clientX;
});

canvas.addEventListener("mouseup", () => {
    dragging = false;
});

canvas.addEventListener("mousemove", (e) => {
    if (!dragging) return;

    const dx = e.clientX - lastX;
    lastX = e.clientX;

    const shift = Math.round(-dx * 0.2); // Adjust sensitivity

    fetchWindow(startIndex + shift);
    startIndex += shift;
});

// resize
window.addEventListener("resize", () => {
    fetchWindow(startIndex);
});

// initial load
fetchWindow(0);