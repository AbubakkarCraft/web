"use client";

import Link from "next/link";
import { useState } from "react";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useForm, useWatch, type FieldErrors, type UseFormRegister } from "react-hook-form";
import { RegisterDto } from "@/lib/validations/register.dto";
import type { RegistrationFormValues, RegistrationRole } from "@/types/register";
import styles from "@/app/register/register.module.css";

type RegisterFormProps = { initialRole: RegistrationRole };
type TextFieldName = "fullName" | "email" | "phoneNumber" | "password" | "confirmPassword";

function FieldError({ message, id }: { message?: string; id?: string }) {
  return message ? <span className={styles.fieldError} id={id}>{message}</span> : null;
}

function TextField({
  name,
  label,
  type = "text",
  autoComplete,
  register,
  errors,
}: {
  name: TextFieldName;
  label: string;
  type?: string;
  autoComplete: string;
  register: UseFormRegister<RegistrationFormValues>;
  errors: FieldErrors<RegistrationFormValues>;
}) {
  const error = errors[name]?.message;
  const id = `register-${name}`;
  const field = register(name);

  return (
    <div className={styles.fieldGroup}>
      <label className={styles.fieldLabel} htmlFor={id}>{label}</label>
      <input
        className={`${styles.textInput}${error ? ` ${styles.inputError}` : ""}`}
        id={id}
        type={type}
        autoComplete={autoComplete}
        inputMode={name === "phoneNumber" ? "numeric" : undefined}
        pattern={name === "phoneNumber" ? "[0-9]{10}" : undefined}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...field}
        onChange={field.onChange}
      />
      {error && <span className={styles.fieldError} id={`${id}-error`}>{error}</span>}
    </div>
  );
}

export default function RegisterForm({ initialRole }: RegisterFormProps) {
  const [showPasswords, setShowPasswords] = useState(false);
  const [validationComplete, setValidationComplete] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RegistrationFormValues>({
    resolver: classValidatorResolver(RegisterDto),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: {
      fullName: "",
      email: "",
      phoneNumber: "",
      password: "",
      confirmPassword: "",
      role: initialRole,
      acceptTerms: false,
    },
  });

  const selectedRole = useWatch({ control, name: "role", defaultValue: initialRole });
  const roleError = errors.role?.message;
  const roleErrorId = "register-role-error";
  const onSubmit = () => setValidationComplete(true);

  return (
    <form
      className={styles.form}
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      onChange={() => setValidationComplete(false)}
    >
      <div className={styles.nameEmailGrid}>
        <TextField
          name="fullName"
          label="Full Name"
          autoComplete="name"
          register={register}
          errors={errors}
        />
        <TextField
          name="email"
          label="Work or Personal Email"
          type="email"
          autoComplete="email"
          register={register}
          errors={errors}
        />
        <TextField
          name="phoneNumber"
          label="Phone Number"
          type="tel"
          autoComplete="tel-national"
          register={register}
          errors={errors}
        />
      </div>

      <div className={styles.passwordGrid}>
        {(["password", "confirmPassword"] as const).map((name) => {
          const label = name === "password" ? "Create Password" : "Confirm Password";
          const id = `register-${name}`;
          const error = errors[name]?.message;
          return (
            <div className={styles.fieldGroup} key={name}>
              <label className={styles.fieldLabel} htmlFor={id}>{label}</label>
              <div className={styles.passwordWrap}>
                <input
                  className={`${styles.textInput}${error ? ` ${styles.inputError}` : ""}`}
                  id={id}
                  type={showPasswords ? "text" : "password"}
                  autoComplete={name === "password" ? "new-password" : "new-password"}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? `${id}-error` : undefined}
                  {...register(name)}
                />
                <button
                  className={styles.showPassword}
                  type="button"
                  onClick={() => setShowPasswords((visible) => !visible)}
                  aria-label={showPasswords ? "Hide passwords" : "Show passwords"}
                >
                  {showPasswords ? "Hide" : "Show"}
                </button>
              </div>
              {error && <span className={styles.fieldError} id={`${id}-error`}>{error}</span>}
            </div>
          );
        })}
      </div>

      <fieldset className={styles.roleFieldset}>
        <legend className={styles.fieldLabel} id="register-role-label">I’m joining as</legend>
        <div
          className={styles.roleChoices}
          role="radiogroup"
          aria-labelledby="register-role-label"
          aria-invalid={Boolean(roleError)}
          aria-describedby={roleError ? roleErrorId : undefined}
        >
          {([
            ["brand", "Brand", "I represent a business"],
            ["creator", "Creator", "I make content"],
          ] as const).map(([role, title, description]) => (
            <label
              className={`${styles.roleChoice}${selectedRole === role ? ` ${styles.roleChoiceSelected}` : ""}`}
              key={role}
            >
              <input
                type="radio"
                value={role}
                aria-describedby={roleError ? roleErrorId : undefined}
                {...register("role")}
              />
              <span className={styles.roleChoiceRadio} aria-hidden="true" />
              <span className={styles.roleChoiceCopy}>
                <strong>{title}</strong>
                <small>{description}</small>
              </span>
            </label>
          ))}
        </div>
        <FieldError message={roleError} id={roleErrorId} />
      </fieldset>

      <div className={styles.termsBlock}>
        <label className={styles.termsLabel}>
          <input
            type="checkbox"
            aria-invalid={Boolean(errors.acceptTerms)}
            aria-describedby={errors.acceptTerms ? "register-terms-error" : undefined}
            {...register("acceptTerms")}
          />
          <span className={styles.checkboxVisual} aria-hidden="true" />
          <span>I agree to the <strong>Terms and Conditions</strong> and <strong>Privacy Policy</strong>.</span>
        </label>
        <FieldError message={errors.acceptTerms?.message} id="register-terms-error" />
      </div>

      <button className={styles.submitButton} type="submit">Create {selectedRole === "creator" ? "Creator" : "Brand"} Account</button>

      {validationComplete && (
        <p className={styles.validationSuccess} role="status" aria-live="polite">
          <span aria-hidden="true">✓</span>
          Your details have been validated successfully. Account registration will be available soon.
        </p>
      )}

      <div className={styles.divider}><span />or<span /></div>

      <button className={styles.googleButton} type="button">
        <span className={styles.googleGlyph} aria-hidden="true">G</span>
        Sign up with Google
      </button>

      <p className={styles.loginPrompt}>Already have an account? <Link href="/login">Log in</Link></p>
    </form>
  );
}
