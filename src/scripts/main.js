
// importation de la classe Game.js
import Basket from './basket.js';
import Game from './game.js';


// mise en place de l'action des clics sur les boutons + les gestionnaires du clavier pour contrôler Greedy
const init = () => {
   const canvas = document.getElementById("playfield");
   const game = new Game(canvas);
   document.getElementById("stopAndStartGame").addEventListener("click", () => game.startAndStop());
   
}

init();

