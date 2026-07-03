// ============================================
// Mohr Circle Simulator
// Module 5 - Part 2
// ============================================

// Canvas
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const WIDTH = canvas.width;
const HEIGHT = canvas.height;
const viewport = new Viewport(WIDTH, HEIGHT);

// Stress Values
const sigmaXInput = document.getElementById("sigmaX");
const sigmaYInput = document.getElementById("sigmaY");
const tauXYInput = document.getElementById("tauXY");

let sigmaX = Number(sigmaXInput.value);
let sigmaY = Number(sigmaYInput.value);
let tauXY = Number(tauXYInput.value);
// --------------------------------------------
// Calculate Mohr Circle
// --------------------------------------------


// --------------------------------------------
// Viewport (Auto Scale + Auto Position)
// --------------------------------------------

function updateViewport() {

    const data = MohrMath.calculate(
    sigmaX,
    sigmaY,
    tauXY
);

    const minX = Math.min(data.sigma2, sigmaX, sigmaY);
    const maxX = Math.max(data.sigma1, sigmaX, sigmaY);

    const minY = -data.radius;
    const maxY = data.radius;

    viewport.update(minX, maxX, minY, maxY);

    console.log(viewport);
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

function drawGrid() {

    ctx.strokeStyle = "#e5e7eb";
    ctx.lineWidth = 1;

    const gridSpacing = 20;

    // Leftmost visible stress
    const minStress =
        (0 - viewport.originX) / viewport.scale;

    // Rightmost visible stress
    const maxStress =
        (WIDTH - viewport.originX) / viewport.scale;

    const firstVertical =
        Math.floor(minStress / gridSpacing) * gridSpacing;

    for (
        let stress = firstVertical;
        stress <= maxStress;
        stress += gridSpacing
    ) {

        const x = viewport.toCanvasX(stress);

        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, HEIGHT);
        ctx.stroke();

    }

    const minShear =
    -(HEIGHT - viewport.originY) / viewport.scale;

    const maxShear =
    viewport.originY / viewport.scale;

    const firstHorizontal =
    Math.floor(minShear / gridSpacing) * gridSpacing;

    for (
    let shear = firstHorizontal;
    shear <= maxShear;
    shear += gridSpacing
) {

    const y = viewport.toCanvasY(shear);

    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(WIDTH, y);
    ctx.stroke();

}

}

// --------------------------------------------
// Draw Axes
// --------------------------------------------

function drawAxes() {

    ctx.strokeStyle = "#000";
    ctx.lineWidth = 2;

    // Zero-stress vertical axis
    const x0 = viewport.toCanvasX(0);

    ctx.beginPath();
    ctx.moveTo(x0, 0);
    ctx.lineTo(x0, HEIGHT);
    ctx.stroke();

    // Zero-shear horizontal axis
    const y0 = viewport.toCanvasY(0);

    ctx.beginPath();
    ctx.moveTo(0, y0);
    ctx.lineTo(WIDTH, y0);
    ctx.stroke();

}

// --------------------------------------------
// Draw Circle
// --------------------------------------------

function drawCircle() {

    const data = MohrMath.calculate(
    sigmaX,
    sigmaY,
    tauXY
);

    const cx = viewport.toCanvasX(data.center);
    const cy = viewport.toCanvasY(0);

    const r = data.radius * viewport.scale;

    ctx.strokeStyle = "#2563eb";
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

}

// --------------------------------------------
// Draw Center
// --------------------------------------------

// --------------------------------------------
// Draw Center
// --------------------------------------------

function drawCenter() {

    const data = MohrMath.calculate(
    sigmaX,
    sigmaY,
    tauXY
);

    const x = viewport.toCanvasX(data.center);
    const y = viewport.toCanvasY(0);

    ctx.fillStyle = "red";

    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = "16px Arial";
    ctx.fillText("C", x + 10, y - 10);

}

// --------------------------------------------
// Draw Stress Points
// --------------------------------------------

// --------------------------------------------
// Draw Stress Points
// --------------------------------------------

function drawStressPoints() {

    const xA = viewport.toCanvasX(sigmaX);
    const yA = viewport.toCanvasY(tauXY);

    const xB = viewport.toCanvasX(sigmaY);
    const yB = viewport.toCanvasY(-tauXY);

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

    ctx.fillText("B", xB + 10, yB - 10);

}

// --------------------------------------------
// Draw Radius Lines
// --------------------------------------------

// --------------------------------------------
// Draw Radius Lines
// --------------------------------------------

function drawRadiusLines() {

    const data = MohrMath.calculate(
    sigmaX,
    sigmaY,
    tauXY
);

    const centerX = viewport.toCanvasX(data.center);
    const centerY = viewport.toCanvasY(0);

    const pointAX = viewport.toCanvasX(sigmaX);
    const pointAY = viewport.toCanvasY(tauXY);

    const pointBX = viewport.toCanvasX(sigmaY);
    const pointBY = viewport.toCanvasY(-tauXY);

    ctx.strokeStyle = "#ff9800";
    ctx.lineWidth = 2;

    // Center → A
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(pointAX, pointAY);
    ctx.stroke();

    // Center → B
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(pointBX, pointBY);
    ctx.stroke();

}

// --------------------------------------------
// Draw Principal Stress Points
// --------------------------------------------

// --------------------------------------------
// Draw Principal Stress Points
// --------------------------------------------

function drawPrincipalStressPoints() {

    const data = MohrMath.calculate(
    sigmaX,
    sigmaY,
    tauXY
);

    const sigma1X = viewport.toCanvasX(data.sigma1);
    const sigma2X = viewport.toCanvasX(data.sigma2);

    const y = viewport.toCanvasY(0);

    // σ1
    ctx.fillStyle = "#ef4444";

    ctx.beginPath();
    ctx.arc(sigma1X, y, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = "16px Arial";
    ctx.fillText("σ₁", sigma1X + 10, y - 10);

    // σ2
    ctx.fillStyle = "#2563eb";

    ctx.beginPath();
    ctx.arc(sigma2X, y, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillText("σ₂", sigma2X + 10, y - 10);

}

// --------------------------------------------
// Render
// --------------------------------------------

function render() {

    updateViewport();

    drawBackground();
    drawGrid();
    drawAxes();
    drawCircle();
    drawRadiusLines();
    drawCenter();
    drawStressPoints();
    drawPrincipalStressPoints();

}

sigmaXInput.addEventListener("input", updateValues);
sigmaYInput.addEventListener("input", updateValues);
tauXYInput.addEventListener("input", updateValues);

function updateValues() {

    sigmaX = Number(sigmaXInput.value);
    sigmaY = Number(sigmaYInput.value);
    tauXY = Number(tauXYInput.value);

    render();

}

render();

