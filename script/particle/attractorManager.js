import Attractor from './attractor.js';

/**
 * Class representing an AttractorManager
 */
export default class AttractorManager {
    /** @type{Attractor[]} all - list of attractors */
    all = [];

    /**
     * Add an attractor
     * @param {Attractor} attractor 
     */
    add(attractor) {
        this.all.push(attractor);
    }

    /**
     * Keep update method in case
     */
    update(deltaTime) {
        // no-op currently
    }

    /**
     * Draw all attractors
     * @param {*} ctx 
     */
    draw(ctx) {
        for (const attractor of this.all) {
            attractor.draw(ctx);
        }
    }
}
