import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type UserDocument = HydratedDocument<User>;
@Schema ({timestamps: true }) // yesle createdAt ra updatedAt automatic banaucha
export class User {
    @Prop({required: true, trim: true})
    name: string;

    @Prop({required: true, trim: true, unique: true, lowercase: true})
    email: string;

    @Prop({required: true, select: false})
    password: string;
}
export const UserSchema = SchemaFactory.createForClass(User);