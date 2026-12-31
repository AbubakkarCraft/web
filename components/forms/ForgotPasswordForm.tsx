"use client";

import { useState } from "react";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useForm } from "react-hook-form";
import { ForgotPasswordDto } from "@/lib/validations/forgot-password.dto";
import type { ForgotPasswordFormValues } from "@/types/forgot-password";
import shared from "@/app/register/register.module.css";
import styles from "@/app/forgot-password/forgot-password.module.css";

export default function ForgotPasswordForm() {
  const [validated, setValidated] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    resolver: classValidatorResolver(ForgotPasswordDto),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: { email: "" },
  });

  const emailError = errors.email?.message;

  return (
    <form
      className={`${shared.form} ${styles.recoveryForm}`}
      noValidate
      onSubmit={handleSubmit(() => setValidated(true))}
      onChange={() => setValidated(false)}
    >
      <div className={shared.fieldGroup}>
        <label className={shared.fieldLabel} htmlFor="recovery-email">Email Address</label>
        <input
          className={`${shared.textInput}${emailError ? ` ${shared.inputError}` : ""}`}
          id="recovery-email"
          type="email"
          autoComplete="email"
          placeholder="Enter your registered email address"
          aria-invalid={Boolean(emailError)}
          aria-describedby={emailError ? "recovery-email-error" : undefined}
          {...register("email")}
        />
        {emailError && <span className={shared.fieldError} id="recovery-email-error">{emailError}</span>}
      </div>

      <button className={`${shared.submitButton} ${styles.sendButton}`} type="submit">
        Send Reset Link <span aria-hidden="true">→</span>
      </button>

      {validated && (
        <p className={styles.confirmation} role="status" aria-live="polite">
          <span className={styles.confirmationMark} aria-hidden="true">✓</span>
          Your request has been validated. Password recovery will be available soon.
        </p>
      )}

      <aside className={styles.securityBox}>
        <span className={styles.securityIcon} aria-hidden="true">♢</span>
        <p><strong>Your account stays protected.</strong> Password recovery is not connected yet, so no email will be sent from this form.</p>
      </aside>
    </form>
  );
}
