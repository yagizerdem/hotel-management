import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { RoomService } from './room.service.js';
import { RoomController } from './room.controller.js';
import { Room, RoomSchema } from '../models/room.model.js';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Room.name, schema: RoomSchema }]),
  ],
  providers: [RoomService],
  controllers: [RoomController],
})
export class RoomModule {}
