import * as net from "net";
import { PacketId, RawPacket } from "./PacketTypes";

export class RotMGProxy {
  private server: net.Server;
  public onClientPacketFilter?: (packet: RawPacket) => boolean;
  public onServerPacketReceive?: (packet: RawPacket) => void;

  constructor(private localPort = 2050, private remoteHost = "127.0.0.1", private remotePort = 2050) {
    this.server = net.createServer((socket) => this.handleClient(socket));
  }

  public listen(): Promise<void> {
    return new Promise((resolve) => {
      this.server.listen(this.localPort, "127.0.0.1", () => resolve());
    });
  }

  public close(): Promise<void> {
    return new Promise((resolve) => {
      this.server.close(() => resolve());
    });
  }

  private handleClient(clientSocket: net.Socket): void {
    const remoteSocket = new net.Socket();
    remoteSocket.connect(this.remotePort, this.remoteHost);

    let clientBuf = Buffer.alloc(0);
    let remoteBuf = Buffer.alloc(0);

    clientSocket.on("data", (chunk) => {
      clientBuf = Buffer.concat([clientBuf, chunk]);
      clientBuf = this.extractPackets(clientBuf, (pkt) => {
        let forward = true;
        if (this.onClientPacketFilter) {
          forward = this.onClientPacketFilter(pkt);
        }
        if (forward && !remoteSocket.destroyed) {
          remoteSocket.write(pkt.payload);
        }
      });
    });

    remoteSocket.on("data", (chunk) => {
      remoteBuf = Buffer.concat([remoteBuf, chunk]);
      remoteBuf = this.extractPackets(remoteBuf, (pkt) => {
        if (this.onServerPacketReceive) {
          this.onServerPacketReceive(pkt);
        }
        if (!clientSocket.destroyed) {
          clientSocket.write(pkt.payload);
        }
      });
    });

    clientSocket.on("close", () => remoteSocket.end());
    remoteSocket.on("close", () => clientSocket.end());
  }

  public extractPackets(buf: Buffer, onPacket: (pkt: RawPacket) => void): Buffer {
    while (buf.length >= 5) {
      const len = buf.readInt32BE(0);
      if (buf.length < len) break;

      const id = buf.readUInt8(4) as PacketId;
      const payload = buf.subarray(0, len);
      onPacket({ id, length: len, payload });
      buf = buf.subarray(len);
    }
    return buf;
  }
}
