/**
 * Class representing an ObstacleManager
 * 
 * Manage all obstacles (circles and segments)
 */
export default class ObstacleManager {
    /** @type{Array} all - list of all obstacles */
    all = [];

    /**
     * Add an obstacle to the list
     * @param {Circle|Segment} obstacle - the obstacle to add
     */
    add(obstacle) {
        this.all.push(obstacle);
    }

    /**
     * Draw all obstacles on the canvas
     * @param {*} ctx - the canvas context
     */
    draw(ctx) {
        for (const obs of this.all) {
            obs.draw(ctx);
        }
    }
}
