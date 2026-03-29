import Basket from "./basket.js";
import KeyManager from "./keyManager.js";
import Egg from "./egg.js";
import Rocket from "./rocket.js";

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
      this.health = 3;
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

      this.manageCollisions();

      this.basket.draw(this.context);

      this.eggs.forEach(egg => {
         egg.draw(this.context);
      });
      this.rockets.forEach(rocket => {
         rocket.draw(this.context);
      });
      if (this.health <= 0) {
         this.gameOver();
         return;
      }
      this.animation = window.requestAnimationFrame(()=>this.animate());
   }

   startAndStop() {
      if(this.animation) {
         window.cancelAnimationFrame(this.animation);
         this.animation = null;
         this.removeEggInterval();
         this.removeRocketInterval
      } else {
         this.animation = window.requestAnimationFrame(()=>this.animate());
         this.setEggInterval();
         this.setRocketInterval();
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
         default: 
            return;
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

   addRocket() {
      this.rockets.push(new Rocket(0,this.alea(this.canvas.height)));
   }

   setRocketInterval() {
      this.rocketInterval = setInterval(()=> {
          if (Math.random()<0.5) this.addRocket();
      }, 1000);
   }

   removeRocketInterval() {
      if (this.rocketInterval) {
         clearInterval(this.rocketInterval);
         this.rocketInterval=null;
      }
   }

   manageCollisions() {
      let removeEgg = [];
      this.eggs.forEach((egg, index) => {
         if (egg.collisionWith(this.basket)) {
            this.score = (this.score + 100);
            document.getElementById("score").textContent = this.score;
            removeEgg.push(egg);
         };
         this.rockets.forEach((rocket) => {
            if (egg.collisionWith(rocket)) {
               removeEgg.push(egg);
            }
         });
         if (egg.y > this.canvas.height) {
            removeEgg.push(egg);
         }
      });
      this.rockets.forEach((rocket, index) => {
         if (rocket.collisionWith(this.basket)) {
            this.health = (this.health - 1);
            if(this.health===2) {
               document.getElementById("life-1").style.visibility = "hidden";
            }
            if(this.health===1) {
               document.getElementById("life-2").style.visibility = "hidden";
            }
            if(this.health===0) {
               document.getElementById("life-3").style.visibility = "hidden";
            }
            this.score = (this.score - 500);
            document.getElementById("score").textContent = this.score;
            removeEgg.push(rocket);
         }
         if (rocket.x > this.canvas.width) {
            removeEgg.push(rocket);
         }
      });

      this.eggs = this.eggs.filter(egg => !removeEgg.includes(egg));
      this.rockets = this.rockets.filter(rocket => !removeEgg.includes(rocket));
   }

   gameOver() {
      this.startAndStop();
      alert("Game Over, no more health left");
   }

}

