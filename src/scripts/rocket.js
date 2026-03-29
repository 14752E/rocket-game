import rocketSrc from './assets/images/rocket.png';
import Mobile from "./mobile";
export default class Rocket extends Mobile {
    constructor(x, y) {
        super(x, y, 6, 0);
        this.src = rocketSrc;
    }

    move(canvas) {
        if (!this.image || !this.image.complete) {
            return
        }
        this.x += this.deltaX;
    }
}