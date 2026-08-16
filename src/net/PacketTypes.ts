export enum PacketId {
  FAILURE = 0,
  CREATE_SUCCESS = 1,
  UPDATE = 42,
  NEWTICK = 9,
  PLAYER_HIT = 10,
  ENEMY_HIT = 11,
  MOVE = 12,
  ESCAPE_NEXUS = 15
}

export interface RawPacket {
  id: PacketId;
  length: number;
  payload: Buffer;
}
