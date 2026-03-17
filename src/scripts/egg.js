export default class Egg extends Mobile {
    constructor(x, y, deltaX = 0, deltaY = 0) {
        super(x, y);
        this.deltaX = 0;
        this.deltaY = 4;
        const rand = randomInt(0, 2);
        if (rand === 0) {
            this.src = './assets/images/blue-egg.png';
        } else if (rand === 1) {
            this.src = './assets/images/green-egg.png';
        } else {
            this.src = './assets/images/yellow-egg.png';
        }
    }
}