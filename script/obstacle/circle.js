import Vector from '../utils/vector.js';

/**
 * Class representing a Circle obstacle
 * 
 * A circle is defined by its center and its radius
 */
export default class Circle {
    /** @type{Vector} center - center of the circle */
    center = new Vector(0, 0);
    /** @type{float} radius - radius of the circle */
    radius = 0;
    /** @type{string} color - stroke color of the circle */
    color = 'red';

    /**
     * Creates a Circle
     * @param {Vector} center - center of the circle (copied by composition)
     * @param {float} radius - radius of the circle
     */
    constructor(center, radius) {
        this.center = center.clone(); // composition : on copie le vecteur
        this.radius = radius;
    }

    /**
     * Draw the circle on the canvas
     * @param {*} ctx - the canvas context
     */
    draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.center.x, this.center.y, this.radius, 0, 2 * Math.PI);
        ctx.strokeStyle = this.color;
        ctx.stroke();
    }

    /**
     * Returns the distance from point m to the contour of the circle
     * Distance = |distance(m, center) - radius|
     * (negative if m is inside the circle, but we use abs for selection)
     * @param {Vector} m 
     * @returns {float}
     */
    distance(m) {
        return Math.abs(this.center.distance(m) - this.radius);
    }

    /**
     * Move the circle by vector d
     * @param {Vector} d 
     */
    move(d) {
        this.center.add(d);
    }

    /**
     * Set the stroke color
     * @param {string} c - the color
     */
    setColor(c) {
        this.color = c;
    }

    //
    detect(p_old, p_new) {
        const d1 = p_old.distance(this.center);
        const d2 = p_new.distance(this.center);
        const isOldInside = d1 <= this.radius;
        const isNewInside = d2 <= this.radius;
        // Collision occurs if one point is inside and the other is outside
        if (isOldInside !== isNewInside) {
            // Collision occurs roughly at the middle
            const point = new Vector((p_old.x + p_new.x) / 2, (p_old.y + p_new.y) / 2);
            
            const normal = Vector.sub(point, this.center);
            const mag = Math.sqrt(Vector.dot(normal, normal));
            if (mag > 0) {
                normal.x /= mag;
                normal.y /= mag;
            }
            return { isCollide: true, point, normal };
        }
        return { isCollide: false };
    }

    /**
     * Get the stroke color
     * @returns {string} the color
     */
    getColor() {
        return this.color;
    }
}
