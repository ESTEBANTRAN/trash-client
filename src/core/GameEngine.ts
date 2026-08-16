import { PlayerStats, ProjectileEntity, EnemyEntity } from "../models/Entities";
import { Vector2 } from "../models/Geometry";

export class GameEngine {
  private playerPos: Vector2 = { x: 0, y: 0 };
  private playerVel: Vector2 = { x: 0, y: 0 };
  private playerStats: PlayerStats = {
    hp: 800,
    maxHp: 800,
    def: 30,
    armored: false,
    armorBroken: false,
    invulnerable: false
  };
  private bullets: Map<number, ProjectileEntity> = new Map();
  private enemies: Map<number, EnemyEntity> = new Map();

  public getPlayerPosition(): Vector2 { return { ...this.playerPos }; }
  public setPlayerPosition(pos: Vector2): void { this.playerPos = { ...pos }; }

  public getPlayerVelocity(): Vector2 { return { ...this.playerVel }; }
  public setPlayerVelocity(vel: Vector2): void { this.playerVel = { ...vel }; }

  public getPlayerStats(): PlayerStats { return { ...this.playerStats }; }
  public updatePlayerStats(stats: Partial<PlayerStats>): void {
    this.playerStats = { ...this.playerStats, ...stats };
  }

  public addBullet(bullet: ProjectileEntity): void {
    this.bullets.set(bullet.id, bullet);
  }

  public removeBullet(id: number): void {
    this.bullets.delete(id);
  }

  public getBullets(): ProjectileEntity[] {
    return Array.from(this.bullets.values());
  }

  public addEnemy(enemy: EnemyEntity): void {
    this.enemies.set(enemy.id, enemy);
  }

  public removeEnemy(id: number): void {
    this.enemies.delete(id);
  }

  public getEnemy(id: number): EnemyEntity | undefined {
    return this.enemies.get(id);
  }
}
