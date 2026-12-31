import {
  Equals,
  IsEmail,
  IsIn,
  IsNotEmpty,
  Matches,
  MinLength,
  Validate,
  ValidatorConstraint,
  type ValidationArguments,
  type ValidatorConstraintInterface,
} from "class-validator";
import type { RegistrationFormValues, RegistrationRole } from "@/types/register";

@ValidatorConstraint({ name: "passwordsMatch", async: false })
class PasswordsMatchConstraint implements ValidatorConstraintInterface {
  validate(value: unknown, args: ValidationArguments) {
    const form = args.object as RegistrationFormValues;
    return typeof value === "string" && value === form.password;
  }

  defaultMessage() {
    return "Passwords must match.";
  }
}

export class RegisterDto implements RegistrationFormValues {
  @IsNotEmpty({ message: "Please enter your full name." })
  @Matches(/\S/, { message: "Please enter your full name." })
  fullName = "";

  @IsNotEmpty({ message: "Please enter your email address." })
  @IsEmail({}, { message: "Enter a valid email address." })
  email = "";

  @IsNotEmpty({ message: "Please enter your phone number." })
  @Matches(/^\d{10}$/, { message: "Enter exactly 10 digits. Only digits are allowed." })
  phoneNumber = "";

  @IsNotEmpty({ message: "Please create a password." })
  @MinLength(8, { message: "Password must be at least 8 characters." })
  password = "";

  @IsNotEmpty({ message: "Please confirm your password." })
  @Validate(PasswordsMatchConstraint)
  confirmPassword = "";

  @IsIn(["brand", "creator"], { message: "Choose Brand or Creator." })
  role: RegistrationRole = "brand";

  @Equals(true, { message: "Please accept the Terms and Conditions." })
  acceptTerms = false;
}
