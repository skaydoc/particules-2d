import Particle from './particle.js';
import Vector from '../utils/vector.js';
import { randint } from '../utils/vector.js';
import Generator from './generator.js';


/**
 * Class representing a ParticleManager
 * 
 * Manage all particles
 */
export default class ParticleManager {
  /** @type{*} all - all particles */
  all = [];
  // generator = null; // remplacé par generatorList
  /** @type{Generator[]} generatorList - list of particle generators */
  generatorList = [];


  /** 
   * Creates a ParticleManager 
   * 
   * All particles are created
   * 
   * @param{int} n - the total number (the max) of particles
  */
  constructor(n) {
    this.all = Array.from(new Array(n), () => new Particle());
  }

  /**
   * Add a generator to the list
   * @param {Generator} generator - the generator to add
   */
  add(generator) {
    this.generatorList.push(generator);
  }

  /**
   * update all particles at each time step (at each image)
   * @param {*} engine - the engine
   * @param {*} ctx - the canvas context
   * @param {float} deltaTime - the time step between two frames
   */
  update(engine, ctx, deltaTime) {
    // mise à jour de nbBirth pour chaque générateur
    for (const gen of this.generatorList) {
      gen.nbBirth += gen.birthRate;
    }
    // sélection des générateurs qui doivent produire au moins une naissance
    let activeGenerators = this.generatorList.filter(gen => gen.nbBirth >= 1);

    // parcours de toutes les particules
    for (const p of this.all) {
      if (p.isAlive) {
        // calcul de la force
        p.computeForce(engine);
        // mouvement de la particule
        p.motion(deltaTime);
        p.life -= 1;
        if (p.life <= 0) {
          p.isAlive = false;
        }
      } else {
        // naissance si un générateur est disponible
        if (activeGenerators.length > 0) {
          const g = activeGenerators[0];
          g.initParticle(p);
          p.isAlive = true;
          g.nbBirth -= 1;
          // mettre à jour la liste des générateurs actifs
          activeGenerators = activeGenerators.filter(gen => gen.nbBirth >= 1);
        }
      }
    }
  }

  /**
   *   draw all particles (should be called at each image)
   * 
   * @param {*} ctx - the canvas context
   */
  draw(ctx) {
    for (const p of this.all) {
      if (p.isAlive) {
        p.draw(ctx);
      }
    }
  }
}
