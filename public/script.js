const socket = io();
const canvas = document.getElementById('board');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let drawing = false;

const colors = ['black', 'red', 'blue', 'green', 'yellow', 'colorful'];
let color = 'black';


//Dom manipulation
document.getElementById('palette').innerHTML = colors.map(c =>{
    if(c==='colorful') {
        return `<div class="color" style="background: linear-gradient(90deg, red, orange, yellow, green, blue, indigo, violet);" data-color="${c}" height="50px" width="50px"></div>`;
    }
    return `<div class="color" style="background:${c}" data-color="${c}" height="50px" width="50px"></div>`;
}).join('') + document.getElementById('palette').innerHTML;


document.querySelectorAll('.color').forEach(div => {
    div.addEventListener('click', () => {
        color = div.getAttribute('data-color');
    });
});

document.getElementById('clear').addEventListener('click', () => {
    socket.emit('clear');
});


//Canvas event listeners
canvas.addEventListener('mousedown', (e) => {
    drawing = true;
    socket.emit('reset-coord', { beg_x: e.clientX, beg_y: e.clientY });
});

canvas.addEventListener('mouseup', () => {
    drawing = false;
    ctx.beginPath();
});

canvas.addEventListener('mouseout', () => drawing = false);

canvas.addEventListener('mousemove', draw);



//User defined functions
function draw(e) {
    if (!drawing) return;
    const x = e.clientX;
    const y = e.clientY;

    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    // ctx.strokeStyle = colors[Math.floor(Math.random() * colors.length)];
    if(color === 'colorful') {
        ctx.strokeStyle = `hsl(${Math.random() * 360}, 100%, 50%)`;
    }
    ctx.strokeStyle = color;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);

    socket.emit('draw', { x, y, color });
}

function downloadCanvas() {
    const link = document.createElement('a');
    link.download = 'drawing.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
}

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
}


//Socket methods
socket.on('draw', (data) => {
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = data.color;
    ctx.lineTo(data.x, data.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(data.x, data.y);
});

socket.on('reset-coord', (data) => {
    ctx.moveTo(data.beg_x, data.beg_y);
})

socket.on('clear', () => {
    clearCanvas();
});
