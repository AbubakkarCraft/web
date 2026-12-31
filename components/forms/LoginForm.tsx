"use client";

import Link from "next/link";
import { useState } from "react";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useForm } from "react-hook-form";
import { LoginDto } from "@/lib/validations/login.dto";
import type { LoginFormValues } from "@/types/login";
import shared from "@/app/register/register.module.css";
import styles from "@/app/login/login.module.css";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [loginUnavailable, setLoginUnavailable] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: classValidatorResolver(LoginDto),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: { email: "", password: "", rememberMe: false },
  });

  const onSubmit = () => setLoginUnavailable(true);
  const emailError = errors.email?.message;
  const passwordError = errors.password?.message;

  return (
    <form
      className={`${shared.form} ${styles.loginForm}`}
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      onChange={() => setLoginUnavailable(false)}
    >
      <div className={shared.fieldGroup}>
        <label className={shared.fieldLabel} htmlFor="login-email">Email Address</label>
        <input
          className={`${shared.textInput}${emailError ? ` ${shared.inputError}` : ""}`}
          id="login-email"
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(emailError)}
          aria-describedby={emailError ? "login-email-error" : undefined}
          {...register("email")}
        />
        {emailError && <span className={shared.fieldError} id="login-email-error">{emailError}</span>}
      </div>

      <div className={shared.fieldGroup}>
        <label className={shared.fieldLabel} htmlFor="login-password">Password</label>
        <div className={shared.passwordWrap}>
          <input
            className={`${shared.textInput}${passwordError ? ` ${shared.inputError}` : ""}`}
            id="login-password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            aria-invalid={Boolean(passwordError)}
            aria-describedby={passwordError ? "login-password-error" : undefined}
            {...register("password")}
          />
          <button
            className={shared.showPassword}
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
        {passwordError && <span className={shared.fieldError} id="login-password-error">{passwordError}</span>}
      </div>

      <div className={styles.loginOptions}>
        <label className={styles.rememberLabel}>
          <input type="checkbox" {...register("rememberMe")} />
          <span className={styles.rememberBox} aria-hidden="true" />
          <span>Remember Me</span>
        </label>
        <Link className={styles.forgotLink} href="/forgot-password">Forgot Password?</Link>
      </div>

      <button className={`${shared.submitButton} ${styles.loginButton}`} type="submit">Log In</button>

      {loginUnavailable && (
        <p className={styles.loginNotice} role="status" aria-live="polite">
          Sign-in is not connected yet.
        </p>
      )}

      <div className={shared.divider}><span />or<span /></div>

      <button className={shared.googleButton} type="button">
        <span className={shared.googleGlyph} aria-hidden="true">G</span>
        Continue with Google
      </button>

      <p className={`${shared.loginPrompt} ${styles.createPrompt}`}>
        Don’t have an account? <Link href="/">Create an account</Link>
      </p>
    </form>
  );
}
