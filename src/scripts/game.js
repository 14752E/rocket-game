import Basket from "./basket.js";

export default class Game {

   #canvas;
   
   constructor(canvas) {
      this.#canvas = canvas;
      // à compléter
      this.context = canvas.getContext('2d');
      this.basket = new Basket(canvas.width / 2, canvas.height / 2, false);
      this.eggs = [];
      this.rockets = [];
      this.score = 0;
      this.animation = null;
   }

   /** donne accès au canvas correspondant à la zone de jeu */
   get canvas() {
      return this.#canvas;
   }
   
   animate() {
      this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.basket.move(this.#canvas);
      this.basket.draw(this.context);
      this.eggs.forEach(egg => {
         egg.move(this.#canvas);
         egg.draw(this.context);
      });
      this.rockets.forEach(rocket => {
         rocket.move(this.#canvas);
         rocket.draw(this.context);
      });
      this.animation = window.requestAnimationFrame(()=>this.animate());
   }

   startAndStop() {
      if(this.animation) {
         window.cancelAnimationFrame(this.animation);
         this.animation = null;
      } else {
         this.animation = window.requestAnimationFrame(()=>this.animate());/*this.animate.bind(this)*/
      }
   }
   
   alea(n) {
      return Math.floor(Math.random()*n);
   } 
   
   addEgg() {
      this.eggs.push(new Egg(this.alea(this.canvas.width), this.alea(this.canvas.height)));
   }
}

