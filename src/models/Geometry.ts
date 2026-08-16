export interface Vector2 {
  x: number;
  y: number;
}

export class Vector2Ops {
  static add(a: Vector2, b: Vector2): Vector2 { return { x: a.x + b.x, y: a.y + b.y }; }
  static sub(a: Vector2, b: Vector2): Vector2 { return { x: a.x - b.x, y: a.y - b.y }; }
  static mul(a: Vector2, s: number): Vector2 { return { x: a.x * s, y: a.y * s }; }
  static dot(a: Vector2, b: Vector2): number { return a.x * b.x + a.y * b.y; }
  static lengthSq(a: Vector2): number { return a.x * a.x + a.y * a.y; }
  static length(a: Vector2): number { return Math.sqrt(this.lengthSq(a)); }
  static normalize(a: Vector2): Vector2 { 
    const len = this.length(a);
    return len > 0.00001 ? { x: a.x / len, y: a.y / len } : { x: 0, y: 0 };
  }
  static distance(a: Vector2, b: Vector2): number {
    return this.length(this.sub(a, b));
  }
}
