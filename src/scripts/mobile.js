export default class Mobile {
    constructor(x, y, deltaX = 0, deltaY = 0) {
        this.x = x;
        this.y = y;
        this.deltaX = deltaX;
        this.deltaY = deltaY;
        this.image = null;
        this.src = null;
    }

    #createImage() {
        const img = new Image();
	    img.src = this.src;
	    return img;
    }

    draw(context) {
        if (!this.image && this.src) {
            this.image = this.#createImage();
        }
        if (this.image.complete){
            context.drawImage(this.image, this.x, this.y);
        }
    }


    move(canvas) {
        if (!this.image || !this.image.complete) {
            return
        }
        this.x += this.deltaX;
        this.y += this.deltaY;
    }


}
