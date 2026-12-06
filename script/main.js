import Engine from "./engine/engine.js";
import InteractEngine from "./engine/interactEngine.js";

/**
 * Main Program
 * 
 * creates and starts the engine
*/
const main = () => {
  let ctx = document.getElementById("canvas").getContext("2d");

  let engine = new Engine(ctx);
  let interactEngine = new InteractEngine(engine); // interactEngine calls specific methods of Engine (cf interactEngine.js) when mouse/keyboard events occur

  // Event Listeners for UI
  const inputK = document.getElementById("input_k");
  const inputC = document.getElementById("input_c");
  const btnScene1 = document.getElementById("btn_scene1");
  const btnScene2 = document.getElementById("btn_scene2");
  // event listeners for UI elements (inputs, buttons)
  if (inputK) inputK.addEventListener("input", (e) => { engine.attractionK = parseFloat(e.target.value); });
  if (inputC) inputC.addEventListener("input", (e) => { engine.frictionC = parseFloat(e.target.value); });
  if (btnScene1) btnScene1.addEventListener("click", () => { engine.loadScene1(); });
  if (btnScene2) btnScene2.addEventListener("click", () => { engine.loadScene2(); });

  engine.start(); // run the engine (initialization then simulation main loop)
}


window.addEventListener("load", main);
