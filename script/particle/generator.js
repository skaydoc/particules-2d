import Vector from '../utils/vector.js';
import { randint } from '../utils/vector.js';

/**
 * Class representing a particle Generator
 * 
 * A generator defines a zone (center + size) in which particles are initialized
 */
export default class Generator {
    /** @type{Vector} center - center of the generation zone */
    center = new Vector(0, 0);
    /** @type{Vector} size - dimensions of the generation zone */
    size = new Vector(0, 0);
    /** @type{float} birthRate - number of births per frame */
    birthRate = 0;
    /** @type{float} nbBirth - remaining births to produce for the current frame */
    nbBirth = 0;
    /** @type{int} minLife - minimum life duration in frames */
    minLife = 50;
    /** @type{int} maxLife - maximum life duration in frames */
    maxLife = 200;
    /** @type{Vector} vMin - minimum initial velocity for newborn particles */
    vMin = new Vector(-10, -10);
    /** @type{Vector} vMax - maximum initial velocity for newborn particles */
    vMax = new Vector(10, 10);

    /**
     * Creates a Generator
     * @param {Vector} center - center of the generation zone
     * @param {Vector} size - dimensions of the generation zone
     * @param {float} birthRate - number of births per frame
     * @param {int} minLife - minimum life duration in frames
     * @param {int} maxLife - maximum life duration in frames
     */
    constructor(center, size, birthRate, minLife = 50, maxLife = 200) {
        this.center = center;
        this.size = size;
        this.birthRate = birthRate;
        this.nbBirth = 0;
        this.minLife = minLife;
        this.maxLife = maxLife;
        this.vMin = new Vector(-10, -10);
        this.vMax = new Vector(10, 10);
    }

    /**
     * Initialize a newborn particle (position, velocity, color, life)
     * @param {Particle} p - the particle to initialize
     */
    initParticle(p) {
        p.position.setRandBox(this.center, this.size);
        p.oldPosition.set(p.position);
        p.velocity.setXY(randint(this.vMin.x, this.vMax.x), randint(this.vMin.y, this.vMax.y));
        p.oldVelocity.set(p.velocity);
        p.color.r = randint(0, 255);
        p.color.g = randint(0, 255);
        p.color.b = randint(0, 255);
        p.life = randint(this.minLife, this.maxLife);
    }

    /**
     * Set the velocity range for newborn particles
     * @param {Vector} vMin - minimum velocity
     * @param {Vector} vMax - maximum velocity
     */
    setVelocityRange(vMin, vMax) {
        this.vMin = vMin.clone();
        this.vMax = vMax.clone();
    }

    /**
     * Returns distance between center and m
     * @param {Vector} m 
     * @returns {float} 
     */
    distance(m) {
        return this.center.distance(m);
    }

    /**
     * Move the generator by vector d
     * @param {Vector} d 
     */
    move(d) {
        this.center.add(d);
    }

    /**
     * Set the color (stub for selectable interface)
     * @param {string} c - the color
     */
    setColor(c) {
        // pas de tracé propre au générateur
    }

    /**
     * Get the color (stub for selectable interface)
     * @returns {string} the color
     */
    getColor() {
        return 'black';
    }
}
