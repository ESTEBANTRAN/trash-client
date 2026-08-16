import { Vector2 } from "./Geometry";

export interface PlayerStats {
  hp: number;
  maxHp: number;
  def: number;
  armored: boolean;
  armorBroken: boolean;
  invulnerable: boolean;
}

export interface ProjectileEntity {
  id: number;
  pos: Vector2;
  velocity: Vector2;
  radius: number;
  damage: number;
  armorPiercing: boolean;
}

export interface EnemyEntity {
  id: number;
  pos: Vector2;
  velocity: Vector2;
}

export interface WorldEntity {
  id: number;
  pos: Vector2;
  name?: string;
}
