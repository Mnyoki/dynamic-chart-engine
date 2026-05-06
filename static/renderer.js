const canvas = document.getElementById("chart");
const ctx = canvas.getContext("2d");

let width, height;

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight - 50;
}

window.addEventListener("resize", resize);
resize();

export function draw(data) {
    ctx.clearRect(0, 0, width, height);

    if (!data.length) return;

    const max = Math.max(...data.map(d => +d.High));
    const min = Math.min(...data.map(d => +d.Low));

    const scale = height / (max - min);

    // Grid + y-axis
    ctx.strokeStyle = "#1e293b";
    ctx.fillStyle = "#94a3b8";
    ctx.font = "10px sans-serif";

    const steps = 5;

    for (let i = 0; i <= steps; i++) {
        const y = (height / steps) * i;
        const price = max - (max - min) * (i / steps);

        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();

        ctx.fillText(price.toFixed(2), 5, y - 5);
    }

    // calculate width per candle
    const candleWidth = width / data.length;

    // Candlesticks
    data.forEach((d, i) => {
        const x = i * candleWidth;

        const open = (d.Open - min) * scale;
        const close = (d.Close - min) * scale;
        const high = (d.High - min) * scale;
        const low = (d.Low - min) * scale;

        const color = d.Close >= d.Open ? "#22c55e" : "#ef4444";

        // Wick
        ctx.strokeStyle = color;
        ctx.beginPath();
        ctx.moveTo(x + candleWidth / 2, height - high);
        ctx.lineTo(x + candleWidth / 2, height - low);
        ctx.stroke();

        // Body
        ctx.fillStyle = color;
        ctx.fillRect(
            x, 
            height - Math.max(open, close),
            candleWidth * 0.8, 
            Math.abs(open - close)
        );
    });

    // X-axis
    ctx.strokeStyle = "#475569";
    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(width, height);
    ctx.stroke();
}
