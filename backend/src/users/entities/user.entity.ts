import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type UserDocument = HydratedDocument<User>;
@Schema ({timestamps: true }) // yesle createdAt ra updatedAt automatic banaucha
export class User {
    @Prop({required: true, trim: true})
    name: string;

    @Prop({required: true, trim: true, unique: true, lowercase: true})
    email: string;

    @Prop({required: true, trim: true, unique: true})
    username: string;

    @Prop({required: true})
    password: string;

    @Prop({required: true, trim: true})
    phoneNumber: string;

    @Prop({default: 'default-profile.png'})
    profilePicture: string;

    @Prop({enum: ['user', 'admin'], default: 'user'})
    role: string;
}
export const UserSchema = SchemaFactory.createForClass(User);