export default class Game {

   #canvas;
   // à compléter
   constructor(canvas) {
      this.#canvas = canvas;
      // à compléter
      this.context = canvas.getContext('2d');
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


