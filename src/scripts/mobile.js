export default class Mobile {
    static MOBILE_WIDTH = 50;
    constructor(x, y, deltaX = 0, deltaY = 0, source) {
        this.x = x;
        this.y = y;
        this.deltaX = deltaX;
        this.deltaY = deltaY;
        this.source = source;
        this.image = this.#createImage();
    }

    #createImage() {
        const img = new Image();
	    img.width = Mobile.MOBILE_WIDTH;
	    img.src = this.source;
	    return img;
    }

    draw(context) {
        context.drawImage(this.image, this.x, this.y);
    }


    move(canvas) {
        let newX = this.x + this.deltaX;
        let newY = this.y + this.deltaY;

        if ((newX < 0) || ((newX + Mobile.MOBILE_WIDTH) > canvas.width)){
            this.deltaX = -this.deltaX;
        } 
        if ((newY < 0) || ((newY + Mobile.MOBILE_WIDTH) > canvas.height)) {
            this.deltaY = -this.deltaY;
        }
        this.x += this.deltaX;
        this.y += this.deltaY;
    }


}
