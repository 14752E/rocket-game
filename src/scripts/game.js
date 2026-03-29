import Basket from "./basket.js";
import KeyManager from "./keyManager.js";
import Egg from "./egg.js";

export default class Game {

   #canvas;
   constructor(canvas) {
      this.#canvas = canvas;
      this.context = canvas.getContext('2d');
      this.basket = new Basket(canvas.width / 2, canvas.height / 2);
      this.eggs = [];
      this.rockets = [];
      this.score = 0;
      this.animation = null;
      this.keyManager = new KeyManager();
      this.eggInterval = null;
   }

   /** donne accès au canvas correspondant à la zone de jeu */
   get canvas() {
      return this.#canvas;
   }
   
   animate() {
      this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.basket.handleMoveKeys(this.keyManager);
      this.basket.move(this.#canvas);
      
      this.eggs.forEach(egg => {
         egg.move(this.#canvas);
      });
      this.rockets.forEach(rocket => {
         rocket.move(this.#canvas);
      });

      this.changeScore();

      this.basket.draw(this.context);
      this.eggs.forEach(egg => {
         egg.draw(this.context);
      });
      this.rockets.forEach(rocket => {
         rocket.draw(this.context);
      });
      this.animation = window.requestAnimationFrame(()=>this.animate());
   }

   startAndStop() {
      if(this.animation) {
         window.cancelAnimationFrame(this.animation);
         this.animation = null;
         this.removeEggInterval();
      } else {
         this.animation = window.requestAnimationFrame(()=>this.animate());
         this.setEggInterval();
      }
   }

   keyDownActionHandler(event) {
      switch (event.key) {
         case "ArrowLeft":
         case "Left":
            this.keyManager.leftPressed();
            break;
         case "ArrowRight":
         case "Right":
            this.keyManager.rightPressed();
            break;
         case "ArrowUp":
         case "Up":
            this.keyManager.upPressed();
            break;
         case "ArrowDown":
         case "Down":
            this.keyManager.downPressed();
            break;
         default: 
            return;
      }
      event.preventDefault();
   }

   keyUpActionHandler(event) {
      switch (event.key) {
         case "ArrowLeft":
         case "Left":
            this.keyManager.leftReleased();
            break;
         case "ArrowRight":
         case "Right":
            this.keyManager.rightReleased();
            break;
         case "ArrowDown":
         case "Down":
            this.keyManager.downReleased();
            break;
         case "ArrowUp":
         case "Up":
            this.keyManager.upReleased();
            break;
         default: return;
      }
      event.preventDefault();
}
   
   alea(n) {
      return Math.floor(Math.random()*n);
   } 
   
   addEgg() {
      this.eggs.push(new Egg(this.alea(this.canvas.width), 0));
   }

   setEggInterval() {
      this.eggInterval = setInterval(()=> {
          if (Math.random()<0.75) this.addEgg();
      }, 1000);
   }

   removeEggInterval() {
      if (this.eggInterval) {
         clearInterval(this.eggInterval);
         this.eggInterval=null;
      }
   }

   changeScore() {
      let removeEgg = [];
      this.eggs.forEach((egg, index) => {
         if (egg.collisionWith(this.basket)) {
            this.score = (this.score + 100);
            document.getElementById("score").textContent = this.score;
            removeEgg.push(egg);
         };
      });
      this.eggs = this.eggs.filter(egg => !removeEgg.includes(egg));
   }
}

