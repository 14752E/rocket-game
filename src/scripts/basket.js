import Mobile from "./mobile.js";
import basketImgSrc from "./assets/images/basket.png";

export default class Basket extends Mobile {
    constructor(x, y) {
        super(x, y, 0,0);
        this.src = basketImgSrc;
        this.moving = false;
    }

    moveUp(canvas) {
        this.moving = true;
        this.deltaY = -10;
    }

    moveDown(canvas) {
        this.moving = true;
        this.deltaY = 10;
    }

    moveLeft(canvas) {
        this.moving = true;
        this.deltaX = -10;
    }
    
    moveRight(canvas) {
        this.moving = true;
        this.deltaX = 10;
    }

    stopMoving(canvas) {
        this.moving = false;
        this.deltaX = 0;
        this.deltaY = 0;
    }

    move(canvas) {
        if (!this.image || !this.image.complete) {
            return
        }
        let newX = (this.x + this.deltaX);
        let newY = (this.y + this.deltaY);

        if ((newX >= 0) && (newX +this.image.width) <= canvas.width) {
            this.x = newX;
        }
        if ((newY >= 0) && (newY +this.image.height) <= canvas.height) {
            this.y = newY;
        }
    }

    handleMoveKeys(keyManager) {
        this.stopMoving();

        if (keyManager.left) {
            this.moveLeft();
        }
        if (keyManager.right) {
            this.moveRight();
        }
        if (keyManager.up) {
            this.moveUp();
        }
        if (keyManager.down) {
            this.moveDown();
        }
    }
    
}