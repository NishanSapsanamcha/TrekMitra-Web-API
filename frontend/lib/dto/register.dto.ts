import "reflect-metadata";
import { IsEmail, IsNotEmpty, Matches, MaxLength, MinLength } from "class-validator";
import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from "../password-strength";
import { Match } from "./match.decorator";

// With stopAtFirstError, the decorator closest to the property is checked first.
export class RegisterDto {
  @MaxLength(50, { message: "Name must be at most 50 characters" })
  @MinLength(2, { message: "Name must be at least 2 characters" })
  @IsNotEmpty({ message: "Name is required" })
  name!: string;

  @IsEmail({}, { message: "Enter a valid email address" })
  @IsNotEmpty({ message: "Email is required" })
  email!: string;

  @Matches(/^\+?\d{7,15}$/, { message: "Enter a valid phone number (7-15 digits)" })
  @IsNotEmpty({ message: "Phone number is required" })
  phoneNumber!: string;

  @Matches(/[^A-Za-z0-9]/, { message: "Add a symbol" })
  @Matches(/\d/, { message: "Add a number" })
  @Matches(/[A-Z]/, { message: "Add an uppercase letter" })
  @Matches(/[a-z]/, { message: "Add a lowercase letter" })
  @MaxLength(PASSWORD_MAX_LENGTH, { message: "Password must be at most 64 characters" })
  @MinLength(PASSWORD_MIN_LENGTH, { message: "Password must be at least 8 characters" })
  @IsNotEmpty({ message: "Password is required" })
  password!: string;

  @Match("password", { message: "Passwords do not match" })
  @IsNotEmpty({ message: "Confirm your password" })
  confirmPassword!: string;
}
