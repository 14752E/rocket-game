import Mobile from "./mobile.js";
import basketImgSrc from "./assets/images/basket.png";
export default class Basket extends Mobile {
    static BASKET_WIDTH = 48;
    constructor(x, y, deltaX = 0, deltaY = 0, moving) {
        super(x, y, deltaX, deltaY);
        this.moving = false;
        this.src = basketImgSrc;
    }
    moveUp(canvas) {
        if (this.y < canvas.height - this.image.height) {
            this.y  = this.y + this.deltaY;
        } 
    }

    moveDown(canvas) {
        if(this.y > 0) {
            this.y  = this.y - this.deltaY;
        }
    }

    moveLeft(canvas) {
        if(this.x > 0) {
            this.x  = this.x - this.deltaX;
        }
    }
    
    moveRight(canvas) {
        if (this.x < canvas.width - this.image.width) {
            this.x  = this.x + this.deltaX;
        }
    }
    
}