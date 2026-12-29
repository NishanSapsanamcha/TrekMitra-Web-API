import "reflect-metadata";
import { IsEmail, IsNotEmpty } from "class-validator";

export class ForgetPasswordDto {
  @IsEmail({}, { message: "Enter a valid email address" })
  @IsNotEmpty({ message: "Email is required" })
  email!: string;
}
