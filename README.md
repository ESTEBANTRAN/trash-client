# trashClient Core Engine

Custom MitM network proxy engine and predictive analytics client for *Realm of the Mad God* (Exalt) built in TypeScript / Node.js.

## Overview

`trashClient` provides a modular local TCP proxy architecture that intercepts, analyzes, and handles real-time game traffic, featuring:

- **ProcessWatcher**: Non-invasive background process monitor detecting `RotMG Exalt.exe` / `Realm of the Mad God.exe` and binding the local 127.0.0.1:2050 socket.
- **SlidingAutoDodge**: Kinematic tangential sliding and collision suppression engine that resolves projectile penetrations and cancels outgoing `PlayerHit` packets.
- **PredictiveNexus**: Damage estimation algorithm calculating net mitigated damage (accounting for defense, armored, armor-broken, and invulnerability states) before executing escape thresholds.
- **PredictiveAutoAim**: Ballistic quadratic solver calculating interception trajectory angles against moving targets.
- **RotMGProxy**: Bidirectional TCP proxy maintaining packet framing (`[Length: 4B][ID: 1B][Payload]`).

## Project Structure

```
trash-client/
├── package.json
├── tsconfig.json
└── src/
    ├── index.ts
    ├── core/
    │   ├── ProcessWatcher.ts
    │   ├── TrashClientCore.ts
    │   └── GameEngine.ts
    ├── net/
    │   ├── Proxy.ts
    │   ├── PacketReader.ts
    │   ├── PacketWriter.ts
    │   └── PacketTypes.ts
    ├── modules/
    │   ├── SlidingAutoDodge.ts
    │   ├── PredictiveNexus.ts
    │   └── PredictiveAutoAim.ts
    ├── models/
    │   ├── Entities.ts
    │   └── Geometry.ts
    ├── utils/
    │   └── MathUtils.ts
    └── test/
        └── runTests.ts
```

## Getting Started

### Installation & Build

```bash
npm install
npm run build
```

### Running Tests

```bash
npm test
```

### Starting the Client

```bash
npm start
```
