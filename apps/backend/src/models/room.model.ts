import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import type { HydratedDocument } from 'mongoose';

export enum RoomTypes {
  SINGLE = 'single',
  TWIN = 'twin',
  DOUBLE = 'double',
  TRIPLE = 'triple',
  QUAD = 'quad',
  KING_SUITE = 'king_suite',
}

export enum RoomStatuses {
  AVAILABLE = 'available',
  OCCUPIED = 'occupied',
  CLEANING = 'cleaning',
  MAINTENANCE = 'maintenance',
}

@Schema({ _id: false })
export class Beds {
  @Prop({ type: Number, required: true, min: 0, default: 0 })
  single: number;
  @Prop({ type: Number, required: true, min: 0, default: 0 })
  double: number;
}

export const BedsSchema = SchemaFactory.createForClass(Beds);

@Schema({ timestamps: true })
export class Room {
  @Prop({ type: String, required: true, unique: true, trim: true })
  roomNumber: string;
  @Prop({ type: Number, required: true, min: 1 })
  floor: number;
  @Prop({ required: true, type: String, enum: RoomTypes })
  roomType: RoomTypes;
  @Prop({ type: Number, required: true, min: 1 })
  capacity: number;
  @Prop({ required: true, type: BedsSchema })
  beds: Beds;
  @Prop({ type: Boolean, default: false })
  hasBalcony: boolean;
  @Prop({ type: Boolean, default: false })
  hasMinibar: boolean;
  @Prop({ type: Boolean, default: true })
  hasAirConditioning: boolean;
  @Prop({ type: Boolean, default: true })
  hasTv: boolean;
  @Prop({ type: Boolean, default: true })
  hasHairDryer: boolean;
  @Prop({ type: Boolean, default: true })
  hasWifi: boolean;
  @Prop({
    required: true,
    type: String,
    enum: RoomStatuses,
    default: RoomStatuses.AVAILABLE,
  })
  status: RoomStatuses;
}

export type RoomDocument = HydratedDocument<Room>;

export const RoomSchema = SchemaFactory.createForClass(Room);
