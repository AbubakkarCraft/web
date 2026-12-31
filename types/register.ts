export type RegistrationRole = "brand" | "creator";

export type RegistrationFormValues = {
  fullName: string;
  email: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
  role: RegistrationRole;
  acceptTerms: boolean;
};
