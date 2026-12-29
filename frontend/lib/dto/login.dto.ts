import "reflect-metadata";
import { IsEmail, IsNotEmpty } from "class-validator";

export class LoginDto {
  @IsEmail({}, { message: "Enter a valid email address" })
  @IsNotEmpty({ message: "Email is required" })
  email!: string;

  // No strength rules here: the backend decides whether the password is correct.
  @IsNotEmpty({ message: "Password is required" })
  password!: string;
}
