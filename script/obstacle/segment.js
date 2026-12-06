import Vector from '../utils/vector.js';

/**
 * Class representing a Segment obstacle
 * 
 * A segment is defined by its two endpoints a and b
 */
export default class Segment {
    /** @type{Vector} a - first endpoint of the segment */
    a = new Vector(0, 0);
    /** @type{Vector} b - second endpoint of the segment */
    b = new Vector(0, 0);
    /** @type{string} color - stroke color of the segment */
    color = 'red';
    /** @type{string} zone - zone determined by last distance call ('a', 'b', or 'line') */
    zone = 'line';

    /**
     * Creates a Segment
     * @param {Vector} a - first endpoint (copied by composition)
     * @param {Vector} b - second endpoint (copied by composition)
     */
    constructor(a, b) {
        this.a = a.clone(); // composition : on copie le vecteur
        this.b = b.clone(); // composition : on copie le vecteur
    }

    /**
     * Draw the segment on the canvas
     * @param {*} ctx - the canvas context
     */
    draw(ctx) {
        ctx.beginPath(); // on utilise beginPath pour ne pas avoir de ligne qui relie les segments entre eux
        ctx.moveTo(this.a.x, this.a.y);
        ctx.lineTo(this.b.x, this.b.y);
        ctx.strokeStyle = this.color;
        ctx.stroke();
    }

    /**
     * Returns the distance from point m to the segment
     * Determines the zone ('a', 'b', or 'line') and stores it in this.zone
     * Q16 : segment réduit pour l'affectation de zone (évite le cas zone line proche d'une extrémité)
     * @param {Vector} m 
     * @returns {float}
     */
    distance(m) {
        const ab = Vector.sub(this.b, this.a);
        const ba = Vector.sub(this.a, this.b);

        // on réduit le segment de 15% de chaque côté pour l'affectation de zone, afin d'éviter les cas où la zone line est très proche d'une extrémité
        const shrink = 0.15;
        const a2 = new Vector(this.a.x + shrink * ab.x, this.a.y + shrink * ab.y); // point a réduit
        const b2 = new Vector(this.b.x + shrink * ba.x, this.b.y + shrink * ba.y);
        const a2m = Vector.sub(m, a2); // vecteur de a2 vers m
        const a2b2 = Vector.sub(b2, a2);
        const b2m = Vector.sub(m, b2);
        const b2a2 = Vector.sub(a2, b2);

        // Zone a : a2m et a2b2 de sens opposés (produit scalaire négatif)
        if (Vector.dot(a2m, a2b2) < 0) {
            this.zone = 'a';
            return this.a.distance(m);
        }
        // Zone b : b2m et b2a2 de sens opposés (produit scalaire négatif)
        if (Vector.dot(b2m, b2a2) < 0) {
            this.zone = 'b';
            return this.b.distance(m);
        }
        // Zone line : distance à la droite (ab)
        this.zone = 'line';
        // normale n de ab = (x, y) => (-y, x)
        const n = new Vector(-ab.y, ab.x);
        const am = Vector.sub(m, this.a);
        // distance = |am · n| / ||n||
        return Math.abs(Vector.dot(am, n)) / Math.sqrt(Vector.dot(n, n));
    }

    /**
     * Move the segment according to the zone determined by the last distance call
     * Zone 'a' : move only endpoint a
     * Zone 'b' : move only endpoint b
     * Zone 'line' : move the whole segment
     * @param {Vector} d 
     */
    move(d) {
        switch (this.zone) {
            case 'a': // move only endpoint a
                this.a.add(d);
                break;
            case 'b': // move only endpoint b
                this.b.add(d);
                break;
            case 'line': // move the whole segment
            default:
                this.a.add(d);
                this.b.add(d);
                break;
        }
    }

    /**
     * Set the stroke color
     * @param {string} c - the color
     */
    setColor(c) {
        this.color = c;
    }

    /**
     * Detection collision (placeholder pour Q1)
     */
    detect(p_old, p_new) {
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
