// ============================================
// Mohr Circle Simulator
// Module 5 - Part 2
// ============================================

// Canvas
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const WIDTH = canvas.width;
const HEIGHT = canvas.height;

// Stress Values
let sigmaX = 100;
let sigmaY = 40;
let tauXY = 30;

// --------------------------------------------
// Calculate Mohr Circle
// --------------------------------------------

function calculateMohrCircle() {

    const center = (sigmaX + sigmaY) / 2;

    const radius = Math.sqrt(
        Math.pow((sigmaX - sigmaY) / 2, 2) +
        Math.pow(tauXY, 2)
    );

    return {
        center,
        radius,
        sigma1: center + radius,
        sigma2: center - radius
    };

}

// --------------------------------------------
// Draw Background
// --------------------------------------------

function drawBackground() {

    ctx.fillStyle = "white";
    ctx.fillRect(0,0,WIDTH,HEIGHT);

}

// --------------------------------------------
// Draw Grid
// --------------------------------------------

function drawGrid(){

    ctx.strokeStyle="#e5e7eb";
    ctx.lineWidth=1;

    const spacing=25;

    for(let x=0;x<=WIDTH;x+=spacing){

        ctx.beginPath();
        ctx.moveTo(x,0);
        ctx.lineTo(x,HEIGHT);
        ctx.stroke();

    }

    for(let y=0;y<=HEIGHT;y+=spacing){

        ctx.beginPath();
        ctx.moveTo(0,y);
        ctx.lineTo(WIDTH,y);
        ctx.stroke();

    }

}

// --------------------------------------------
// Draw Axes
// --------------------------------------------

function drawAxes(){

    ctx.strokeStyle="black";
    ctx.lineWidth=2;

    ctx.beginPath();
    ctx.moveTo(50,HEIGHT/2);
    ctx.lineTo(WIDTH-50,HEIGHT/2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(80,40);
    ctx.lineTo(80,HEIGHT-40);
    ctx.stroke();

}

// --------------------------------------------
// Draw Circle
// --------------------------------------------

function drawCircle(){

    const data = calculateMohrCircle();

    const scale = 4;

    const cx = 80 + data.center * scale;

    const cy = HEIGHT/2;

    const r = data.radius * scale;

    ctx.strokeStyle="#2563eb";
    ctx.lineWidth=3;

    ctx.beginPath();
    ctx.arc(cx,cy,r,0,Math.PI*2);
    ctx.stroke();

}

// --------------------------------------------
// Draw Center
// --------------------------------------------

function drawCenter(){

    const data = calculateMohrCircle();

    const scale = 4;

    const x = 80 + data.center*scale;

    const y = HEIGHT/2;

    ctx.fillStyle="red";

    ctx.beginPath();
    ctx.arc(x,y,5,0,Math.PI*2);
    ctx.fill();

    ctx.font="16px Arial";
    ctx.fillText("C",x+10,y-10);

}

// --------------------------------------------
// Draw Stress Points
// --------------------------------------------

function drawStressPoints(){

    const scale = 4;

    const xA = 80 + sigmaX * scale;
    const yA = HEIGHT/2 - tauXY * scale;

    const xB = 80 + sigmaY * scale;
    const yB = HEIGHT/2 + tauXY * scale;

    // Point A
    ctx.fillStyle = "#16a34a";

    ctx.beginPath();
    ctx.arc(xA, yA, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = "16px Arial";
    ctx.fillText("A", xA + 10, yA - 10);

    // Point B
    ctx.fillStyle = "#9333ea";

    ctx.beginPath();
    ctx.arc(xB, yB, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = "16px Arial";
    ctx.fillText("B", xB + 10, yB - 10);

}

// --------------------------------------------
// Render
// --------------------------------------------

function render(){

    drawBackground();

    drawGrid();

    drawAxes();

    drawCircle();

    drawCenter();

     drawStressPoints();

}

render();