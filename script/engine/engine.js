import ParticleManager from '../particle/particleManager.js';
import Generator from '../particle/generator.js';
import Vector from '../utils/vector.js';
import SelectableManager from './SelectableManager.js';
import ObstacleManager from '../obstacle/obstacleManager.js';
import Circle from '../obstacle/circle.js';
import Segment from '../obstacle/segment.js';
import AttractorManager from '../particle/attractorManager.js';
import Attractor from '../particle/attractor.js';

/** 
 * Class representing the particle engine  
 * 
*/
export default class Engine {

  /** @type{*} canvas context */
  ctx = null;
  /** @type{float} time step between 2 images for simulation; 0.016 seconds corresponds to "real-time" for the simulation if there is 60 images per second */
  deltaTime = 0.016;
  /** @type{ParticleManager} the manager that contains all particles */
  particleManager = null;

  /** @type{boolean} true if mouse was clicked */
  isMouseSelect = false;
  /** @type{boolean} true if right mouse was clicked */
  isRightMousePressed = false;
  /** @type{boolean} true if mouse moved while clicked */
  isMouseMove = false;
  /** @type{boolean} true if mouse button was released */
  isMouseDeselect = false;
  /** @type{Vector} current mouse position */
  mouse = new Vector(0, 0);
  /** @type{Vector} old mouse position */
  oldMouse = new Vector(0, 0);
  /** @type{SelectableManager} manager for interactive objects */
  selectableManager = new SelectableManager();

  /**
   * Creates an engine
   * @param {*} ctx - the drawing context
   */
  constructor(ctx) {
    this.ctx = ctx;
    this.deltaTime = 0.016;
    this.particleManager = new ParticleManager(1000);
    this.obstacleManager = new ObstacleManager();
    this.attractorManager = new AttractorManager();
    this.attractionK = 50000;
    this.frictionC = 0.1;
  }

  /**
   * entry point of the engine : initialize the engine then start the main loop
   */
  start() {
    this.initialize(); // on charge la scène avant de démarrer la boucle pour éviter d'avoir une scène vide au début
    this.loop(); // démarrer la boucle principale
  }



  /**
   *   proceed all initializations (generators, obstacles, ...). Should be called once (from method start and before loop())
   */
  initialize() {
    this.loadScene1();
  }

  clearScene() {
    this.particleManager.all.forEach(p => p.isAlive = false);
    this.particleManager.generatorList = [];
    this.attractorManager.all = [];
    this.obstacleManager.all = [];
    this.selectableManager = new SelectableManager();
  }

  loadScene1() {
    this.clearScene();
    const gen1 = new Generator(new Vector(100, 100), new Vector(50, 70), 1.7);
    const gen2 = new Generator(new Vector(200, 200), new Vector(100, 150), 0.8);
    const gen3 = new Generator(new Vector(450, 120), new Vector(80, 80), 1.1);

    // vitesses initiales différentes selon les générateurs
    gen1.setVelocityRange(new Vector(-20, -90), new Vector(20, -30)); // vers le haut
    gen2.setVelocityRange(new Vector(40, -10), new Vector(120, 10)); // vers la droite
    gen3.setVelocityRange(new Vector(-80, -80), new Vector(80, 80)); // aléatoire

    this.particleManager.add(gen1);
    this.particleManager.add(gen2);
    this.particleManager.add(gen3);
    this.selectableManager.add(gen1);
    this.selectableManager.add(gen2);
    this.selectableManager.add(gen3);

    // Attracteurs
    const att1 = new Attractor(new Vector(150, 300), 80000); // attracteur (bleu)
    const rep1 = new Attractor(new Vector(400, 300), -50000); // répulseur (vert)
    this.attractorManager.add(att1);
    this.attractorManager.add(rep1);
    this.selectableManager.add(att1);
    this.selectableManager.add(rep1);

    // Obstacles
    const obs1 = new Circle(new Vector(200, 120), 80);
    const obs2 = new Circle(new Vector(350, 180), 15);
    const obs3 = new Segment(new Vector(80, 350), new Vector(250, 450));
    const obs4 = new Segment(new Vector(200, 400), new Vector(500, 150));
    this.obstacleManager.add(obs1);
    this.obstacleManager.add(obs2);
    this.obstacleManager.add(obs3);
    this.obstacleManager.add(obs4);
    this.selectableManager.add(obs1);
    this.selectableManager.add(obs2);
    this.selectableManager.add(obs3);
    this.selectableManager.add(obs4);
  }

  loadScene2() {
    this.clearScene();
    // Fontaine de particules
    const gen1 = new Generator(new Vector(300, 450), new Vector(20, 20), 5.0, 100, 300);
    gen1.setVelocityRange(new Vector(-50, -150), new Vector(50, -50));
    this.particleManager.add(gen1);
    this.selectableManager.add(gen1);

    // Deux attracteurs
    const att1 = new Attractor(new Vector(150, 200), 50000);
    const att2 = new Attractor(new Vector(450, 200), 50000);
    this.attractorManager.add(att1);
    this.attractorManager.add(att2);
    this.selectableManager.add(att1);
    this.selectableManager.add(att2);

    // Un obstacle segment en bas
    const obs = new Segment(new Vector(50, 500), new Vector(550, 500));
    this.obstacleManager.add(obs);
    this.selectableManager.add(obs);
  }

  /**
   * update all data at each frame (called from the main loop)
   */
  updateData() {
    // Q15 : on gère la sélection et le déplacement d'objets interactifs avec la souris
    if (this.isMouseDeselect) {
      this.selectableManager.deselect();
      this.isMouseDeselect = false;
    } // si la souris a été cliquée, on sélectionne l'objet le plus proche de la souris
    if (this.isMouseSelect) {
      this.selectableManager.select(this.mouse);
      this.isMouseSelect = false;
    } else if (this.isMouseMove) {
      const d = Vector.sub(this.mouse, this.oldMouse);
      this.selectableManager.move(d);
      this.isMouseMove = false;
    }

    this.particleManager.update(this, this.ctx, this.deltaTime); // mise à jour de toutes les particules (position, forces, etc.)

    this.collision(); // Detection de collision

    this.oldMouse.set(this.mouse);
  }
  // ici on va parcourir toutes les particules et tous les obstacles pour détecter les collisions et les résoudre
  collision() {
    for (const particle of this.particleManager.all) {
      if (!particle.isAlive) continue;
      for (const obstacle of this.obstacleManager.all) {
        this.solveCollision(particle, obstacle);
      }
    }
  }
  // résoudre la collision entre une particule et un obstacle : si une collision est détectée, on remet la particule à sa position précédente
  solveCollision(une_particule, un_obstacle) {
    const res = un_obstacle.detect(une_particule.oldPosition, une_particule.position);
    if (res.isCollide) {
      une_particule.position.set(une_particule.oldPosition);
    }
  }

  /**
   *   draw all data on the canvas (using the context this.ctx) at each frame (called from main loop)
   */
  draw() {

    // Effacer tout le canvas
    this.ctx.fillStyle = 'rgb(240,240,255)';
    this.ctx.fillRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);

    // Tracé des particules
    this.particleManager.draw(this.ctx);

    // Tracé des obstacles
    this.obstacleManager.draw(this.ctx);

    // Tracé des attracteurs
    this.attractorManager.draw(this.ctx);



    //Q5 - tracer un rectangle noir
    //this.ctx.fillStyle = "black";
    //this.ctx.fillRect(20, 10, 150, 100);

  }

  /**
   * main loop = updateData, then draw, then redo for each frame
   */
  loop() {
    this.updateData();
    this.draw();
    window.requestAnimationFrame(this.loop.bind(this));
  }


  /**
   * Called when left mouse button pressed (see InteractEngine)
   * @param {int} x - x in window coordinates relative to the canvas (of this.ctx)
   * @param {int} y - y in window coordinates relative to the canvas (of this.ctx)
   */
  selectMouse(x, y) {
    // console.log("left mouse click :" + x + "," + y);
    this.mouse.setXY(x, y);
    this.isMouseSelect = true;
  }

  /**
   * Called when right mouse button pressed
   */
  selectRightMouse(x, y) {
    this.mouse.setXY(x, y);
    this.isRightMousePressed = true;
  }

  /**
   *  Called when the mouse moves **while** left button is pressed
   * 
   * @param {int} x - x in window coordinates relative to the canvas (of this.ctx)
   * @param {int} y - y in window coordinates relative to the canvas (of this.ctx)
   */
  moveMouse(x, y) {
    // console.log("left mouse move :" + x + "," + y);
    this.mouse.setXY(x, y);
    this.isMouseMove = true;
  }

  /**
   * Called when mouse moves while right button is pressed
   */
  moveRightMouse(x, y) {
    this.mouse.setXY(x, y);
  }

  /**
   * Called when left mouse button is released (see InteractEngine)
   */
  deselectMouse() {
    this.isMouseDeselect = true;
  }

  /**
   * Called when right mouse button is released
   */
  deselectRightMouse() {
    this.isRightMousePressed = false;
  }

  /**
   * time step of the simulation between two images increases (speed up simulation)
   */
  faster() {
    this.deltaTime *= 1.10;
    console.log(`deltaTime = ${this.deltaTime}`);
  }

  /**
   * time step of the simulation between two images decreases (slow down simulation)
   */
  slower() {
    this.deltaTime *= 0.9;
    console.log(`deltaTime = ${this.deltaTime}`);
  }


}
