console.log("Viewport Loaded");
class Viewport {

    constructor(width, height) {

        this.width = width;
        this.height = height;

        this.margin = 80;

        this.scale = 1;

        this.originX = 0;
        this.originY = height / 2;

    }

    update(minX, maxX, minY, maxY) {

    // Prevent zero width
    if (minX === maxX) {
        minX -= 10;
        maxX += 10;
    }

    // Prevent zero height
    if (minY === maxY) {
        minY -= 10;
        maxY += 10;
    }

    const usableWidth = this.width - 2 * this.margin;
    const usableHeight = this.height - 2 * this.margin;

    const scaleX = usableWidth / (maxX - minX);
    const scaleY = usableHeight / (maxY - minY);

    this.scale = Math.min(scaleX, scaleY);

    const centerX = (minX + maxX) / 2;
    const leftMargin = 350;

    this.originX =
    this.width / 2 - centerX * this.scale;

    const centerY = (minY + maxY) / 2;
    this.originY =
    this.height / 2 + centerY * this.scale;

}

    toCanvasX(x) {

        return this.originX + x * this.scale;

    }

    toCanvasY(y) {

        return this.originY - y * this.scale;

    }

}