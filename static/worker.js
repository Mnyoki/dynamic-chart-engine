let data = [];
let start = 0;
let size = 300;

onmessage = function(e) {

    const msg = e.data;

    if (msg.type === "DATA") {
        data = msg.payload;
        start = 0;
    }

    if (msg.type === "RESIZE") {
        size = msg.payload;
    }

    if (msg.type === "PAN") {
        start += msg.payload;
        start = Math.max(0, Math.min(data.length - size, start));
    }

    const view = data.slice(start, start + size);

    this.postMessage(view);

};