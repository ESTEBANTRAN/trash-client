import { Vector2 } from "../models/Geometry";

export class PredictiveAutoAim {
  public calculateInterceptionAngle(
    playerPos: Vector2,
    targetPos: Vector2,
    targetVel: Vector2,
    bulletSpeed: number
  ): number | null {
    const rx = targetPos.x - playerPos.x;
    const ry = targetPos.y - playerPos.y;

    const a = targetVel.x * targetVel.x + targetVel.y * targetVel.y - bulletSpeed * bulletSpeed;
    const b = 2 * (rx * targetVel.x + ry * targetVel.y);
    const c = rx * rx + ry * ry;

    if (Math.abs(a) < 0.0001) {
      const t = -c / b;
      return t > 0 ? Math.atan2(ry + targetVel.y * t, rx + targetVel.x * t) : Math.atan2(ry, rx);
    }

    const disc = b * b - 4 * a * c;
    if (disc < 0) return null;

    const sqrtDisc = Math.sqrt(disc);
    const t1 = (-b - sqrtDisc) / (2 * a);
    const t2 = (-b + sqrtDisc) / (2 * a);

    let t = -1;
    if (t1 > 0 && t2 > 0) t = Math.min(t1, t2);
    else if (t1 > 0) t = t1;
    else if (t2 > 0) t = t2;

    if (t <= 0) return null;

    return Math.atan2(ry + targetVel.y * t, rx + targetVel.x * t);
  }
}
