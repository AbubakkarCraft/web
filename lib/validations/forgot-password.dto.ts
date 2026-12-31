import { IsEmail, IsNotEmpty } from "class-validator";
import type { ForgotPasswordFormValues } from "@/types/forgot-password";

export class ForgotPasswordDto implements ForgotPasswordFormValues {
  @IsNotEmpty({ message: "Please enter your email address." })
  @IsEmail({}, {
    message: ({ value }) =>
      value === "" || value === undefined || value === null
        ? "Please enter your email address."
        : "Enter a valid email address.",
  })
  email = "";
}
