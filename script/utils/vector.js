

// @return an int between the ints a and b (included)
export const randint = (a, b) => Math.floor(Math.random() * (b - a + 1) + a);


/**
 * Class representing mutable 2D Vector 
 */
export default class Vector {
  /** @type{float} x - x-axis coordinate */
  x = 0;
  /** @type{float} y - y-axis coordinate */
  y = 0;


  /**
   * Creates a 2D Vector
   * @param {float} x - x-axis coordinate
   * @param {float} y - y-axis coordinate
   */
  constructor(x, y) {
    this.x = x; this.y = y;
  }

  /**
   * Set this to the value of p (copy p to this)
   * @param {Vector} p 
   * @returns {Vector} this (allows chained operation)
   */
  set(p) {
    this.x = p.x;
    this.y = p.y;
    return this; // allows chain operation
  }

  /**
   * Returns a copy of this
   * @returns {Vector} copy of this
   */
  clone() {
    return new Vector(this.x, this.y);
  }

  /**
   * Set x,y coordinates
   * @param {float} x - y-coordinate
   * @param {float} y - x-coordinate
   * @returns {Vector} this (allows chained operation)
   */
  setXY(x, y) {
    this.x = x;
    this.y = y;
    return this; // allows chain
  }

  /**
   * Add u to this (mutates this; corresponds to the operation this+=u)
   * @param {Vector} u 
   * @returns {Vector} this (allows chained operation)
   */
  add(u) {
    this.x += u.x;
    this.y += u.y;
    return this; // allows chain
  }

  /**
   * Returns the new Vector that is p1+p2
   * @param {Vector} p1 - first vector
   * @param {Vector} p2 - second vector
   * @returns {Vector} this (allows chained operation)

   */
  static add(p1, p2) {
    return new Vector(p1.x + p2.x, p1.y + p2.y);
  }

  /**
   * Returns the new Vector that is p1-p2
   * @param {Vector} p1 - first vector
   * @param {Vector} p2 - second vector
   * @returns {Vector} a new Vector
   */
  static sub(p1, p2) {
    return new Vector(p1.x - p2.x, p1.y - p2.y);
  }

  /**
   * Returns the dot product of u and v
   * @param {Vector} u
   * @param {Vector} v
   * @returns {float} dot product
   */
  static dot(u, v) {
    return u.x * v.x + u.y * v.y;
  }

  /**
   * Returns the new Vector k*u (scalar multiplication)
   * @param {float} k - scalar
   * @param {Vector} u - vector
   * @returns {Vector} a new Vector
   */
  static mul(k, u) {
    return new Vector(k * u.x, k * u.y);
  }

  /**
   * Returns distance between this and p
   * @param {Vector} p
   * @returns {float} distance
   */
  distance(p) {
    return Math.sqrt((this.x - p.x) ** 2 + (this.y - p.y) ** 2);
  }

  /**
   * Returns a string representation of this
   * @returns a string representation of this
   */
  toString() {
    return "(" + this.x + "," + this.y + ")";
  }


  setRandBox(c, s) {
    this.x = randint(c.x - s.x / 2, c.x + s.x / 2);
    this.y = randint(c.y - s.y / 2, c.y + s.y / 2);
    return this;
  }


}
