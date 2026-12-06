import mongoose from 'mongoose';
import { Beds, Room, RoomSchema, RoomTypes } from '../models/room.model.js';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({
  path: path.resolve(import.meta.dirname, '../../.env'),
});

type RoomGroup = {
  floor: number;
  roomType: RoomTypes;
  count: number;
  capacity: number;
  beds: Beds;
};

// Room layout from docs/project-definition.md. Rooms are numbered per floor
// starting at <floor>01, in the order the groups are listed.
const ROOM_GROUPS: RoomGroup[] = [
  {
    floor: 1,
    roomType: RoomTypes.SINGLE,
    count: 10,
    capacity: 1,
    beds: { single: 1, double: 0 },
  },
  {
    floor: 1,
    roomType: RoomTypes.TRIPLE,
    count: 10,
    capacity: 3,
    beds: { single: 3, double: 0 },
  },
  {
    floor: 2,
    roomType: RoomTypes.SINGLE,
    count: 10,
    capacity: 1,
    beds: { single: 1, double: 0 },
  },
  {
    floor: 2,
    roomType: RoomTypes.TWIN,
    count: 10,
    capacity: 2,
    beds: { single: 2, double: 0 },
  },
  {
    floor: 3,
    roomType: RoomTypes.DOUBLE,
    count: 10,
    capacity: 2,
    beds: { single: 0, double: 1 },
  },
  {
    floor: 3,
    roomType: RoomTypes.TRIPLE,
    count: 10,
    capacity: 3,
    beds: { single: 1, double: 1 },
  },
  {
    floor: 4,
    roomType: RoomTypes.DOUBLE,
    count: 10,
    capacity: 2,
    beds: { single: 0, double: 1 },
  },
  {
    floor: 4,
    roomType: RoomTypes.QUAD,
    count: 6,
    capacity: 4,
    beds: { single: 2, double: 1 },
  },
  {
    floor: 4,
    roomType: RoomTypes.KING_SUITE,
    count: 1,
    capacity: 2,
    beds: { single: 0, double: 1 },
  },
];

function buildRooms(): Omit<Room, 'status'>[] {
  const nextNumberByFloor = new Map<number, number>();
  const rooms: Omit<Room, 'status'>[] = [];

  for (const group of ROOM_GROUPS) {
    for (let i = 0; i < group.count; i++) {
      const index = (nextNumberByFloor.get(group.floor) ?? 0) + 1;
      nextNumberByFloor.set(group.floor, index);

      rooms.push({
        roomNumber: `${group.floor}${String(index).padStart(2, '0')}`,
        floor: group.floor,
        roomType: group.roomType,
        capacity: group.capacity,
        beds: group.beds,
        hasBalcony: group.floor >= 3,
        hasMinibar: group.roomType !== RoomTypes.SINGLE,
        hasAirConditioning: true,
        hasTv: true,
        hasHairDryer: true,
        hasWifi: true,
      });
    }
  }

  return rooms;
}

async function seed() {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    throw Error('MONGO_URI environment variable is not set');
  }

  await mongoose.connect(mongoUri);
  try {
    const roomModel = mongoose.model(Room.name, RoomSchema);
    await roomModel.syncIndexes();
    const rooms = buildRooms();

    // Upsert by room number so the seeder can be re-run safely; the current
    // status of existing rooms is left untouched.
    const result = await roomModel.bulkWrite(
      rooms.map((room) => ({
        updateOne: {
          filter: { roomNumber: room.roomNumber },
          update: { $set: room },
          upsert: true,
        },
      })),
    );

    console.log(
      `Rooms seeded: ${result.upsertedCount} inserted, ${result.modifiedCount} updated, ${rooms.length} total`,
    );
  } finally {
    await mongoose.disconnect();
  }
}

await seed();
