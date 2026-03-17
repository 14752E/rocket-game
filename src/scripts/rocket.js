export default class Rocket extends Mobile {
    constructor(x, y, deltaX = 0, deltaY = 0) {
        super(x, y, deltaY);
        this.deltaX = 6;
        this.src = './assets/images/rocket.png';
    }
}