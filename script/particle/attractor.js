import Vector from '../utils/vector.js';

/**
 * Class representing an Attractor
 * 
 * An attractor defines a point that attracts or repels particles
 */
export default class Attractor {
    /** @type{Vector} position - position of the attractor */
    position = new Vector(0, 0);
    /** @type{float} k - attraction factor (positive = attract, negative = repel) */
    k = 1000;

    /**
     * Creates an Attractor
     * @param {Vector} position - position
     * @param {float} k - attraction factor
     */
    constructor(position, k = 1000) {
        this.position = position.clone();
        this.k = k;
    }

    /**
     * Returns distance between position and m
     * @param {Vector} m 
     * @returns {float} 
     */
    distance(m) {
        return this.position.distance(m);
    }

    /**
     * Move the attractor by vector d
     * @param {Vector} d 
     */
    move(d) {
        this.position.add(d);
    }

    /**
     * Set the color (stub for selectable interface)
     * @param {string} c - the color
     */
    setColor(c) {
        // stub
    }

    /**
     * Get the color (stub for selectable interface)
     * @returns {string} the color
     */
    getColor() {
        return 'blue';
    }

    /**
     * Draw the attractor as a square
     * @param {*} ctx 
     */
    draw(ctx) {
        const size = 10;
        ctx.fillStyle = this.k > 0 ? "blue" : "green"; // blue if attractor, green if repulsor
        ctx.fillRect(this.position.x - size / 2, this.position.y - size / 2, size, size);
    }
}
