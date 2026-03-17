import Basket from "./basket.js";
export default class Game {

   #canvas;
   // à compléter
   constructor(canvas) {
      this.#canvas = canvas;
      // à compléter
      this.context = canvas.getContext('2d');
      this.basket = new Basket(canvas.width / 2, canvas.height / 2, 0, 0, false);
      this.eggs = [];
      this.rockets = [];
      this.score = 0;
   }

   /** donne accès au canvas correspondant à la zone de jeu */
   get canvas() {
      return this.#canvas;
   }
   
   animate() {
      this.basket.draw(this.context);
      this.eggs.forEach(egg => {
         egg.move(this.canvas);
         egg.draw(this.context);
      });
      this.rockets.forEach(rocket => {
         rocket.move(this.canvas);
         rocket.draw(this.context);
      });

   }
}


