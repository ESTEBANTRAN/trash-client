import { ProcessWatcher } from "./ProcessWatcher";
import { RotMGProxy } from "../net/Proxy";
import { PacketId, RawPacket } from "../net/PacketTypes";
import { SlidingAutoDodge } from "../modules/SlidingAutoDodge";
import { PredictiveNexus } from "../modules/PredictiveNexus";
import { PredictiveAutoAim } from "../modules/PredictiveAutoAim";
import { PlayerStats, ProjectileEntity, EnemyEntity } from "../models/Entities";
import { Vector2 } from "../models/Geometry";

export class TrashClientCore {
  private watcher: ProcessWatcher;
  private proxy: RotMGProxy;
  private dodge = new SlidingAutoDodge();
  private nexus = new PredictiveNexus(0.35);
  private aim = new PredictiveAutoAim();

  private activeSuppressedShots = new Set<number>();
  private playerStats: PlayerStats = {
    hp: 800,
    maxHp: 800,
    def: 30,
    armored: false,
    armorBroken: false,
    invulnerable: false
  };

  constructor() {
    this.proxy = new RotMGProxy();
    this.watcher = new ProcessWatcher(async (pid) => {
      console.log(`[trashClient] Proceso detectado: ${pid}. Iniciando Proxy.`);
      await this.proxy.listen();
      this.bindNetworkFilters();
    });
  }

  public init(): void {
    this.watcher.start();
  }

  public stop(): void {
    this.watcher.stop();
  }

  private bindNetworkFilters(): void {
    this.proxy.onClientPacketFilter = (pkt: RawPacket): boolean => {
      if (pkt.id === PacketId.PLAYER_HIT) {
        // Formato estándar: [Len: 4][ID: 1][BulletId: 4][ObjectId: 4]
        if (pkt.payload.length >= 9) {
          const bulletId = pkt.payload.readInt32BE(5);
          if (this.activeSuppressedShots.has(bulletId)) {
            return false; // Cancela transmisión de colisión
          }
        }
      }
      return true;
    };
  }

  public updateTick(
    pos: Vector2,
    vel: Vector2,
    bullets: ProjectileEntity[],
    target?: EnemyEntity
  ) {
    // 1. Deslizamiento
    const dodgeResult = this.dodge.processContacts(pos, vel, bullets);
    this.activeSuppressedShots = dodgeResult.suppressedIds;

    // 2. Verificación de daño no absorbido para AutoNexus
    const unhandledBullets = bullets.filter((b) => !dodgeResult.suppressedIds.has(b.id));
    const mustNexus = this.nexus.evaluateLethality(this.playerStats, unhandledBullets);

    // 3. Cálculo de ángulo predictivo
    let aimAngle: number | null = null;
    if (target) {
      aimAngle = this.aim.calculateInterceptionAngle(dodgeResult.nextPos, target.pos, target.velocity, 15.0);
    }

    return {
      escapedPosition: dodgeResult.nextPos,
      adjustedVelocity: dodgeResult.nextVel,
      triggerNexus: mustNexus,
      aimAngle
    };
  }
}
