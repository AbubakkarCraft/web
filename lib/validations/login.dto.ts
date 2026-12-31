import { IsBoolean, IsEmail, IsNotEmpty } from "class-validator";
import type { LoginFormValues } from "@/types/login";

export class LoginDto implements LoginFormValues {
  @IsNotEmpty({ message: "Please enter your email address." })
  @IsEmail({}, {
    message: ({ value }) =>
      value === "" || value === undefined || value === null
        ? "Please enter your email address."
        : "Enter a valid email address.",
  })
  email = "";

  @IsNotEmpty({ message: "Please enter your password." })
  password = "";

  @IsBoolean()
  rememberMe = false;
}
