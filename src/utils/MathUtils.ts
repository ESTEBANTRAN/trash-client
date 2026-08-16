import { Vector2, Vector2Ops } from "../models/Geometry";

export class MathUtils {
  static clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
  }

  static lerp(a: number, b: number, t: number): number {
    return a + (b - a) * t;
  }

  static normalizeAngle(angle: number): number {
    while (angle > Math.PI) angle -= 2 * Math.PI;
    while (angle < -Math.PI) angle += 2 * Math.PI;
    return angle;
  }

  static solveQuadratic(a: number, b: number, c: number): { t1: number; t2: number } | null {
    if (Math.abs(a) < 0.0001) {
      if (Math.abs(b) < 0.0001) return null;
      const t = -c / b;
      return { t1: t, t2: t };
    }
    const disc = b * b - 4 * a * c;
    if (disc < 0) return null;
    const sqrtDisc = Math.sqrt(disc);
    return {
      t1: (-b - sqrtDisc) / (2 * a),
      t2: (-b + sqrtDisc) / (2 * a)
    };
  }
}
