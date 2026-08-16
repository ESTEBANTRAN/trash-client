import { PacketId } from "./PacketTypes";

export class PacketWriter {
  private buffer: Buffer;
  private offset = 5; // Reserve 5 bytes for Length (4B) and ID (1B)

  constructor(private packetId: PacketId, initialCapacity = 1024) {
    this.buffer = Buffer.alloc(initialCapacity);
    this.buffer.writeUInt8(packetId, 4);
  }

  private ensureCapacity(bytesNeeded: number): void {
    if (this.offset + bytesNeeded > this.buffer.length) {
      const newBuf = Buffer.alloc(Math.max(this.buffer.length * 2, this.offset + bytesNeeded));
      this.buffer.copy(newBuf, 0, 0, this.offset);
      this.buffer = newBuf;
    }
  }

  public writeInt32(val: number): void {
    this.ensureCapacity(4);
    this.buffer.writeInt32BE(val, this.offset);
    this.offset += 4;
  }

  public writeUInt8(val: number): void {
    this.ensureCapacity(1);
    this.buffer.writeUInt8(val, this.offset);
    this.offset += 1;
  }

  public writeFloat(val: number): void {
    this.ensureCapacity(4);
    this.buffer.writeFloatBE(val, this.offset);
    this.offset += 4;
  }

  public writeBoolean(val: boolean): void {
    this.writeUInt8(val ? 1 : 0);
  }

  public writeString(val: string): void {
    const strBuf = Buffer.from(val, "utf8");
    this.ensureCapacity(2 + strBuf.length);
    this.buffer.writeInt16BE(strBuf.length, this.offset);
    this.offset += 2;
    strBuf.copy(this.buffer, this.offset);
    this.offset += strBuf.length;
  }

  public toPacketBuffer(): Buffer {
    this.buffer.writeInt32BE(this.offset, 0);
    return this.buffer.subarray(0, this.offset);
  }
}
