import { Vector2, Vector2Ops } from "../models/Geometry";
import { ProjectileEntity } from "../models/Entities";

export class SlidingAutoDodge {
  private readonly PLAYER_RADIUS = 0.28;

  public processContacts(
    playerPos: Vector2,
    playerVel: Vector2,
    bullets: ProjectileEntity[]
  ): { nextPos: Vector2; nextVel: Vector2; suppressedIds: Set<number> } {
    let currPos = { ...playerPos };
    let currVel = { ...playerVel };
    const suppressedIds = new Set<number>();

    for (const b of bullets) {
      const minDistance = this.PLAYER_RADIUS + b.radius;
      const diff = Vector2Ops.sub(currPos, b.pos);
      const distSq = Vector2Ops.lengthSq(diff);

      if (distSq < minDistance * minDistance && distSq > 0.000001) {
        const dist = Math.sqrt(distSq);
        const norm = { x: diff.x / dist, y: diff.y / dist };

        // 1. Corrección posicional de penetración
        const penetration = minDistance - dist;
        currPos = Vector2Ops.add(currPos, Vector2Ops.mul(norm, penetration));

        // 2. Deslizamiento tangencial: eliminar componente de velocidad hacia el proyectil
        const dot = Vector2Ops.dot(currVel, norm);
        if (dot < 0) {
          currVel = Vector2Ops.sub(currVel, Vector2Ops.mul(norm, dot));
        }

        suppressedIds.add(b.id);
      }
    }

    return { nextPos: currPos, nextVel: currVel, suppressedIds };
  }
}
