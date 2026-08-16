import { PlayerStats, ProjectileEntity } from "../models/Entities";

export class PredictiveNexus {
  private thresholdPct: number;

  constructor(thresholdPct = 0.35) { 
    this.thresholdPct = thresholdPct;
  }

  public calculateNetDamage(dmg: number, stats: PlayerStats, armorPiercing: boolean): number {
    if (stats.invulnerable) return 0;
    if (armorPiercing || stats.armorBroken) return dmg;

    const effectiveDef = stats.armored ? stats.def * 1.5 : stats.def;
    const minDmg = Math.floor(dmg * 0.1);
    const mitigated = dmg - effectiveDef;

    return Math.max(minDmg, mitigated);
  }

  public evaluateLethality(stats: PlayerStats, threats: ProjectileEntity[]): boolean {
    let projectedHp = stats.hp;
    const cutoffHp = stats.maxHp * this.thresholdPct;

    for (const threat of threats) {
      const netDmg = this.calculateNetDamage(threat.damage, stats, threat.armorPiercing);
      projectedHp -= netDmg;

      if (projectedHp <= cutoffHp) {
        return true;
      }
    }
    return false;
  }
}
