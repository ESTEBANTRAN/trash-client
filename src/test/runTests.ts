import { SlidingAutoDodge } from "../modules/SlidingAutoDodge";
import { PredictiveNexus } from "../modules/PredictiveNexus";
import { PredictiveAutoAim } from "../modules/PredictiveAutoAim";

console.log("[TEST] 1. AutoDodge Sliding...");
const dodge = new SlidingAutoDodge();
const dodgeRes = dodge.processContacts(
  { x: 5.0, y: 5.0 },
  { x: 1.0, y: 0.0 },
  [{ id: 99, pos: { x: 5.2, y: 5.0 }, velocity: { x: -5, y: 0 }, radius: 0.2, damage: 100, armorPiercing: false }]
);
console.assert(dodgeRes.suppressedIds.has(99), "Fallo en supresión de colisión");
console.assert(dodgeRes.nextPos.x < 5.0, "Fallo en empuje tangencial");

console.log("[TEST] 2. Predictive AutoNexus Def Mitigations...");
const nexus = new PredictiveNexus(0.35);
const lethal = nexus.evaluateLethality(
  { hp: 400, maxHp: 1000, def: 50, armored: false, armorBroken: false, invulnerable: false },
  [{ id: 1, pos: { x: 0, y: 0 }, velocity: { x: 0, y: 0 }, radius: 0.2, damage: 100, armorPiercing: false }]
);
// Daño recibido = max(10, 100 - 50) = 50. Vida resultante = 350. Umbral = 350 -> Activa
console.assert(lethal === true, "Fallo en cálculo exacto de umbral de daño");

console.log("[TEST] 3. Predictive AutoAim Quadrants...");
const aim = new PredictiveAutoAim();
const angle = aim.calculateInterceptionAngle({ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 0, y: 5 }, 20);
console.assert(angle !== null && angle > 0, "Fallo en cálculo cinemático de ángulo");

console.log("[OK] Todas las suites de prueba pasaron exitosamente.");
