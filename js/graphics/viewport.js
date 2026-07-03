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

        const usableWidth = this.width - 2 * this.margin;
        const usableHeight = this.height - 2 * this.margin;

        const scaleX = usableWidth / (maxX - minX);
        const scaleY = usableHeight / (maxY - minY);

        // Choose the smaller scale so everything fits
        this.scale = Math.min(scaleX, scaleY);

        // Center horizontally
        const drawingWidth = (maxX - minX) * this.scale;
        this.originX = (this.width - drawingWidth) / 2 - minX * this.scale;

        // Center vertically
        const drawingHeight = (maxY - minY) * this.scale;
        this.originY = (this.height + drawingHeight) / 2 + minY * this.scale;

    }

    toCanvasX(x) {

        return this.originX + x * this.scale;

    }

    toCanvasY(y) {

        return this.originY - y * this.scale;

    }

}