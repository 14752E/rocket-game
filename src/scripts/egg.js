import Mobile from "./mobile";
import blueEgg from "./assets/images/blue-egg.png";
import greenEgg from "./assets/images/green-egg.png";
import yellowEgg from "./assets/images/yellow-egg.png";
export default class Egg extends Mobile {
    constructor(x, y) {
        super(x, y, 0, 4);
        const rand = Math.floor(Math.random() * 3);
        if (rand === 0) {
            this.src = blueEgg;
        } else if (rand === 1) {
            this.src = greenEgg;
        } else {
            this.src = yellowEgg;
        }
    }

    move(canvas) {
        if (!this.image || !this.image.complete) {
            return
        }

        this.y += this.deltaY;
    }
}