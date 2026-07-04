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
document.getElementById("sigmaX");
const sigmaYInput = document.getElementById("sigmaY");
document.getElementById("sigmaY");
const tauXYInput = document.getElementById("tauXY");
document.getElementById("tauXY");

const planeAngleInput = document.getElementById("planeAngle");
document.getElementById("planeAngle");
const planeAngleDisplay = document.getElementById("planeAngleDisplay");
document.getElementById("planeAngleDisplay");
const showMaxShear = 
document.getElementById("showMaxShear");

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

    // Always include the origin (0,0) in the visible area
    const padding = Math.max(data.radius * 0.25, 20);

    const minX = data.center - data.radius - padding;
    const maxX = data.center + data.radius + padding;

    const minY = -data.radius - padding;
    const maxY = data.radius + padding;

    viewport.update(minX, maxX, minY, maxY);

}

// --------------------------------------------
// Draw Background
// --------------------------------------------

function drawBackground() {

    ctx.fillStyle = "white";
    ctx.fillRect(0,0,WIDTH,HEIGHT);

}

function getGridSpacing(range) {

    const roughStep = range / 8;

    const magnitude = Math.pow(
        10,
        Math.floor(Math.log10(roughStep))
    );

    const residual = roughStep / magnitude;

    let niceStep;

    if (residual < 1.5)
        niceStep = 1;

    else if (residual < 3)
        niceStep = 2;

    else if (residual < 7)
        niceStep = 5;

    else
        niceStep = 10;

    return niceStep * magnitude;

}
// --------------------------------------------
// Draw Grid
// --------------------------------------------

function drawGrid() {

    ctx.strokeStyle = "#e5e7eb";
    ctx.lineWidth = 1;

    const visibleStressRange =
WIDTH / viewport.scale;

const visibleShearRange =
HEIGHT / viewport.scale;

const stressSpacing =
getGridSpacing(visibleStressRange);

const shearSpacing =
getGridSpacing(visibleShearRange);

    // Leftmost visible stress
    const minStress =
        (0 - viewport.originX) / viewport.scale;

    // Rightmost visible stress
    const maxStress =
        (WIDTH - viewport.originX) / viewport.scale;

    const firstVertical =
    Math.floor(minStress / stressSpacing) * stressSpacing;

    for (
        let stress = firstVertical;
        stress <= maxStress;
        stress += stressSpacing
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
    Math.floor(minShear / shearSpacing) * shearSpacing;

    for (
    let shear = firstHorizontal;
    shear <= maxShear;
    shear += shearSpacing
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

function drawAxisLabels() {

    ctx.fillStyle = "#444";
    ctx.font = "13px Arial";

    const visibleStressRange =
        WIDTH / viewport.scale;

    const visibleShearRange =
        HEIGHT / viewport.scale;

    const stressSpacing =
        getGridSpacing(visibleStressRange);

    const shearSpacing =
        getGridSpacing(visibleShearRange);

    //---------------------------------
    // Stress Axis Numbers
    //---------------------------------

    const minStress =
        (0 - viewport.originX) / viewport.scale;

    const maxStress =
        (WIDTH - viewport.originX) / viewport.scale;

    const firstStress =
        Math.floor(minStress / stressSpacing)
        * stressSpacing;

    const axisY =
        viewport.toCanvasY(0);

    for (

        let stress = firstStress;

        stress <= maxStress;

        stress += stressSpacing

    ) {

        const x =
            viewport.toCanvasX(stress);

        ctx.fillText(

            stress.toFixed(0),

            x - 10,

            axisY + 18

        );

    }

    //---------------------------------
    // Shear Axis Numbers
    //---------------------------------

    const minShear =
        -(HEIGHT - viewport.originY)
        / viewport.scale;

    const maxShear =
        viewport.originY
        / viewport.scale;

    const firstShear =
        Math.floor(minShear / shearSpacing)
        * shearSpacing;

    const axisX =
        viewport.toCanvasX(0);

    for (

        let shear = firstShear;

        shear <= maxShear;

        shear += shearSpacing

    ) {

        const y =
            viewport.toCanvasY(shear);

        ctx.fillText(

            shear.toFixed(0),

            axisX + 8,

            y + 4

        );

    }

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

    // Hydrostatic stress (circle collapses to a point)
    if (data.radius < 1e-8) {

        ctx.fillStyle = "#2563eb";

        ctx.beginPath();
        ctx.arc(cx, cy, 5, 0, Math.PI * 2);
        ctx.fill();

        return;
    }

    // Normal Mohr circle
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

function drawArrow(x1, y1, x2, y2){

    const head = 8;

    const angle = Math.atan2(y2-y1, x2-x1);

    ctx.beginPath();
    ctx.moveTo(x1,y1);
    ctx.lineTo(x2,y2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x2,y2);

    ctx.lineTo(
        x2-head*Math.cos(angle-Math.PI/6),
        y2-head*Math.sin(angle-Math.PI/6)
    );

    ctx.lineTo(
        x2-head*Math.cos(angle+Math.PI/6),
        y2-head*Math.sin(angle+Math.PI/6)
    );

    ctx.closePath();
    ctx.fillStyle="black";
    ctx.fill();

}

function drawNormalArrow(x, y, dx, dy, stress){

    // Don't draw if the stress is zero
    if (Math.abs(stress) < 1e-6)
        return;

    const length = 30;

    if(stress > 0){

        drawArrow(
            x,
            y,
            x + dx*length,
            y + dy*length
        );

    }
    else{

        drawArrow(
            x + dx*length,
            y + dy*length,
            x,
            y
        );

    }

}

function drawStressElement(){

    const theta =
        Number(planeAngleInput.value) * Math.PI/180;

    const cx = 170;
    const cy = 150;

    const size = 100;

    ctx.save();

    ctx.translate(cx,cy);
    ctx.rotate(theta);

    // Draw square
    ctx.strokeRect(
        -size/2,
        -size/2,
        size,
        size
    );

    // Normal stresses
    drawNormalArrow(size/2,0,1,0,sigmaX);
    drawNormalArrow(-size/2,0,-1,0,sigmaX);

    drawNormalArrow(0,-size/2,0,-1,sigmaY);
    drawNormalArrow(0,size/2,0,1,sigmaY);

    // Shear stresses
    drawShearArrows(size);

    ctx.restore();

}

function drawShearArrows(size){

    if (Math.abs(tauXY) < 1e-6)
    return;

    const l = 25;
    const offset = 12;

    if(tauXY >= 0){

     // Right
drawArrow(size/2+offset,0,size/2+offset,-l);

// Top
drawArrow(0,-size/2-offset,l,-size/2-offset);

// Left
drawArrow(-size/2-offset,0,-size/2-offset,l);

// Bottom
drawArrow(0,size/2+offset,-l,size/2+offset);

    }
    else{

        drawArrow(size/2+offset,-l,size/2+offset,0);

        drawArrow(l,-size/2-offset,0,-size/2-offset);

        drawArrow(-size/2-offset,l,-size/2-offset,0);

        drawArrow(-l,size/2+offset,0,size/2+offset);
    }

ctx.font = "16px Arial";
ctx.fillStyle = "black";

ctx.fillText("σx", size/2+35,5);
ctx.fillText("σx", -size/2-55,5);

ctx.fillText("σy",-10,-size/2-40);
ctx.fillText("σy",-10,size/2+45);

const labelOffset = 18;

// Right face
ctx.fillText("τxy", size/2 + 40, -35);

// Left face
ctx.fillText("τxy", -size/2 - 65, 35);

// Top face
ctx.fillText("τxy", 25, -size/2 - 30);

// Bottom face
ctx.fillText("τxy", -45, size/2 + 40);

}

function drawMaximumShearRadius() {

    if (!showMaxShear.checked)
        return;

    const data = MohrMath.calculate(
        sigmaX,
        sigmaY,
        tauXY
    );

    const centerX =
        viewport.toCanvasX(data.center);

    const centerY =
        viewport.toCanvasY(0);

    const topX = centerX;

    const topY =
        viewport.toCanvasY(data.radius);

    const bottomX = centerX;

    const bottomY =
        viewport.toCanvasY(-data.radius);

    ctx.strokeStyle = "#10b981";
    ctx.lineWidth = 2;

    // Top Radius
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(topX, topY);
    ctx.stroke();

    // Bottom Radius
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(bottomX, bottomY);
    ctx.stroke();

    // Top Point
    ctx.fillStyle = "#10b981";

    ctx.beginPath();
    ctx.arc(topX, topY, 5, 0, Math.PI * 2);
    ctx.fill();

    // Bottom Point
    ctx.beginPath();
    ctx.arc(bottomX, bottomY, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = "15px Arial";

    ctx.fillText(
        "τmax",
        topX + 10,
        topY - 10
    );

    ctx.fillText(
        "-τmax",
        bottomX + 10,
        bottomY + 20
    );

}

function updateResults() {

    const principal =
        EngineeringCalculations.principalStresses(
            sigmaX,
            sigmaY,
            tauXY
        );

    const angle =
        EngineeringCalculations.principalAngle(
            sigmaX,
            sigmaY,
            tauXY
        );

    const shear =
        EngineeringCalculations.maxShear(
            sigmaX,
            sigmaY,
            tauXY
        );

       const theta =
Number(planeAngleInput.value);

planeAngleDisplay.textContent =
theta + "°";

const plane =
EngineeringCalculations.stressAtAngle(

    sigmaX,

    sigmaY,

    tauXY,

    theta

);

document.getElementById("sigmaPlaneValue").textContent =
plane.sigma.toFixed(2);

document.getElementById("tauPlaneValue").textContent =
plane.tau.toFixed(2);

document.getElementById("doubleThetaValue").textContent =
(2 * theta).toFixed(1) + "°";

    document.getElementById("sigma1Value").textContent =
        principal.sigma1.toFixed(2);

    document.getElementById("sigma2Value").textContent =
        principal.sigma2.toFixed(2);

    document.getElementById("tauMaxValue").textContent =
        shear.tauMax.toFixed(2);

    document.getElementById("thetaValue").textContent =
    angle.thetaDeg.toFixed(2) + "°";

    document.getElementById("theta2Value").textContent =
    angle.theta2Deg.toFixed(2) + "°";

}

function updateEquationPanel(){

    const theta =
    Number(planeAngleInput.value);

    const plane =
    EngineeringCalculations.stressAtAngle(

        sigmaX,
        sigmaY,
        tauXY,
        theta

    );

    const theta2 = 2 * theta;

    const equation =

`σ' = (σx + σy)/2 + ((σx - σy)/2) cos(2θ) + τxy sin(2θ)

σ' = (${sigmaX} + ${sigmaY})/2 + ((${sigmaX} - ${sigmaY})/2) cos(${theta2}°) + (${tauXY}) sin(${theta2}°)

σ' = ${plane.sigma.toFixed(2)}

--------------------------------------------------

τ' = -((σx - σy)/2) sin(2θ) + τxy cos(2θ)

τ' = -((${sigmaX} - ${sigmaY})/2) sin(${theta2}°) + (${tauXY}) cos(${theta2}°)

τ' = ${plane.tau.toFixed(2)}

--------------------------------------------------

θ = ${theta.toFixed(2)}°

2θ = ${theta2.toFixed(2)}°
`;

    document.getElementById("equationText").textContent =
    equation;

}

function drawStressAtAngle(){

    const theta =
    Number(
    planeAngleInput.value
    );

    const plane =
    EngineeringCalculations.stressAtAngle(

        sigmaX,

        sigmaY,

        tauXY,

        theta

    );

    const x =
    viewport.toCanvasX(
        plane.sigma
    );

    const y =
    viewport.toCanvasY(
        plane.tau
    );

    ctx.fillStyle =
    "#f59e0b";

    ctx.beginPath();

    ctx.arc(
        x,
        y,
        6,
        0,
        Math.PI*2
    );

    ctx.fill();

    ctx.font =
    "16px Arial";

    ctx.fillText(
        "P",
        x+10,
        y-10
    );

}

function drawTransformationRadius(){

    const theta =
    Number(
    planeAngleInput.value
    );

    const plane =
    EngineeringCalculations.stressAtAngle(

        sigmaX,

        sigmaY,

        tauXY,

        theta

    );

    const data =
    MohrMath.calculate(

        sigmaX,

        sigmaY,

        tauXY

    );

    ctx.strokeStyle =
    "#f59e0b";

    ctx.lineWidth = 2;

    ctx.beginPath();

    ctx.moveTo(

        viewport.toCanvasX(data.center),

        viewport.toCanvasY(0)

    );

    ctx.lineTo(

        viewport.toCanvasX(plane.sigma),

        viewport.toCanvasY(plane.tau)

    );

    ctx.stroke();

}
// --------------------------------------------
// Render
// --------------------------------------------

function render() {

    updateViewport();

    drawBackground();
    drawGrid();
    drawAxes();
    drawAxisLabels();
    drawStressElement();
    drawCircle();
    drawRadiusLines();
    drawCenter();
    drawStressPoints();
    drawPrincipalStressPoints();
    drawMaximumShearRadius();
    drawTransformationRadius();
    drawStressAtAngle();
    updateResults();
    updateEquationPanel();

}

sigmaXInput.addEventListener("input", updateValues);
sigmaYInput.addEventListener("input", updateValues);
tauXYInput.addEventListener("input", updateValues);
planeAngleInput.addEventListener(
    "input",
    updateValues
);
showMaxShear.addEventListener(
    "change",
    render
);

function updateValues() {

    sigmaX = Number(sigmaXInput.value);
    sigmaY = Number(sigmaYInput.value);
    tauXY = Number(tauXYInput.value);

    render();

}

render();

