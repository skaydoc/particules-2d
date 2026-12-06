import Vector from '../utils/vector.js';

/**
 * Class representing a particle
 */
export default class Particle {
  /** @type{Vector} - particle position (p_new / p(t)) */
  position = new Vector();
  velocity = new Vector(10, 20);
  oldPosition = new Vector();
  oldVelocity = new Vector();
  /** @type{Vector} - force appliquée sur la particule à l'instant t */
  force = new Vector();
  /** @type{float} - masse de la particule */
  mass = 1.0;


  /**
   * Creates a particle
   */
  constructor() {
    this.position = new Vector(0, 0);
    this.velocity = new Vector(10, 20);
    this.oldPosition = new Vector(0, 0);
    this.oldVelocity = new Vector(10, 20);
    this.color = { r: 0, g: 0, b: 0 };
    this.isAlive = false;
    this.life = 0;
    this.mass = 1.0;
    this.force = new Vector(0, 0);
  }

  /**
   * Calcule les forces appliquées à cette particule (gravité, souris, friction, attracteurs)
   * @param {*} engine - le moteur de simulation (qui possède frictionC, attractionK, etc.)
   */
  computeForce(engine) {
    // 1. Gravité
    this.force.setXY(0, 98.1); // exemple dynamique

    // 2. Friction
    if (engine && engine.frictionC !== undefined) {
      this.force.add(Vector.mul(-engine.frictionC, this.velocity));
    }

    // 3. Attraction Souris
    if (engine && engine.isRightMousePressed) {
      let d = this.position.distance(engine.mouse); // distance entre la particule et la souris
      d = Math.max(d, 0.5);
      const coeff = engine.attractionK / (d * d);
      const direction = Vector.sub(engine.mouse, this.position); // direction de la force d'attraction (de la particule vers la souris)
      this.force.add(Vector.mul(coeff, direction)); // F = k * direction / d^2
    }

    // 4. Attracteurs
    if (engine && engine.attractorManager) {
      for (const attractor of engine.attractorManager.all) {
        let d = this.position.distance(attractor.position);
        d = Math.max(d, 0.5);
        const coeff = attractor.k / (d * d);
        const direction = Vector.sub(attractor.position, this.position);
        this.force.add(Vector.mul(coeff, direction));
      }
    }
  }

  /**
   * Met à jour la position avec Euler explicite : p = p_old + v * dt.
   * Sauvegarde oldPosition et oldVelocity avant la mise à jour.
   * @param {float} deltaTime - pas de temps entre deux images
   */
  motion(deltaTime) {
    // mémoriser les anciennes valeurs
    this.oldPosition.set(this.position);
    this.oldVelocity.set(this.velocity);
    // mise à jour de la vitesse : v_new = v_old + (F / m) * deltaTime
    const acceleration = Vector.mul(1 / this.mass, this.force);
    this.velocity.add(Vector.mul(deltaTime, acceleration));

    // mise à jour de la position : p_new = p_old + v_new * deltaTime
    this.position.add(Vector.mul(deltaTime, this.velocity));
  }

  /**
   * Draw a particle in the canvas context ctx
   * @param {*} ctx - the canvas context
   */
  draw(ctx) {
    const size = 4;
    ctx.fillStyle = `rgb(${this.color.r},${this.color.g},${this.color.b})`;
    ctx.fillRect(this.position.x - size / 2, this.position.y - size / 2, size, size);
  }
}
