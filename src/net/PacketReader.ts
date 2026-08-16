export class PacketReader {
  private offset = 0;

  constructor(private buffer: Buffer) {}

  public readInt32(): number {
    const val = this.buffer.readInt32BE(this.offset);
    this.offset += 4;
    return val;
  }

  public readUInt8(): number {
    const val = this.buffer.readUInt8(this.offset);
    this.offset += 1;
    return val;
  }

  public readFloat(): number {
    const val = this.buffer.readFloatBE(this.offset);
    this.offset += 4;
    return val;
  }

  public readBoolean(): boolean {
    return this.readUInt8() !== 0;
  }

  public readString(): string {
    const len = this.buffer.readInt16BE(this.offset);
    this.offset += 2;
    const str = this.buffer.toString("utf8", this.offset, this.offset + len);
    this.offset += len;
    return str;
  }

  public getRemainingBytes(): Buffer {
    return this.buffer.subarray(this.offset);
  }

  public getOffset(): number {
    return this.offset;
  }
}
