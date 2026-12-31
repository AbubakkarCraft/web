import Image from "next/image";
import Link from "next/link";
import ForgotPasswordForm from "@/components/forms/ForgotPasswordForm";
import shared from "@/app/register/register.module.css";
import styles from "./forgot-password.module.css";

export default function ForgotPasswordPage() {
  return (
    <main className={shared.registerPage}>
      <section className={shared.storyPanel} aria-labelledby="recovery-story-title">
        <Link className={shared.brand} href="/" aria-label="CollabNepal home">
          <span className={shared.brandSymbol} aria-hidden="true"><i /><i /><i /></span>
          <span>Collab<span>Nepal</span></span>
        </Link>

        <div className={shared.storyContent}>
          <span className={shared.storyEyebrow}><i />A secure way back</span>
          <h1 id="recovery-story-title">Every great collaboration starts with a <em>fresh beginning.</em></h1>
          <p>Recovering access should feel simple and secure. We’ll help you get back to the brands, creators, and collaborations that matter.</p>

          <div className={shared.photoPair} aria-label="CollabNepal creators and brands working together">
            <div className={shared.photoMain}>
              <Image src="/images/role-brand.jpg" alt="Nepali business owner preparing handmade products" fill priority sizes="(max-width: 820px) 88vw, 40vw" />
            </div>
            <div className={shared.photoInset}>
              <Image src="/images/role-creator.jpg" alt="Nepali creator filming a product story" fill sizes="(max-width: 820px) 42vw, 18vw" />
            </div>
            <div className={shared.photoBadge}><span>✦</span> A fresh start for your next story</div>
          </div>

          <div className={shared.trustRow}>
            <div className={shared.trustItem}><span className={shared.trustIcon}>♢</span><span><strong>Private by design</strong><small>Your account details stay protected</small></span></div>
            <div className={shared.trustItem}><span className={shared.trustIcon}>⌑</span><span><strong>Secure recovery</strong><small>Access is always in your hands</small></span></div>
          </div>
        </div>

        <div className={shared.storyFooter}><span>COLLABNEPAL</span><span>Creators × Brands</span><span>ACCOUNT RECOVERY</span></div>
      </section>

      <section className={shared.formPanel} aria-labelledby="recovery-title">
        <header className={shared.formHeader}>
          <span className={shared.stepLabel}><i />ACCOUNT RECOVERY</span>
          <span className={styles.topLoginLink}>Remember your password? <Link href="/login">Log in</Link></span>
        </header>

        <div className={`${shared.formContent} ${styles.recoveryContent}`}>
          <div className={styles.recoveryIntro}>
            <span className={styles.keyBadge} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="8" cy="15.5" r="4.5" stroke="currentColor" strokeWidth="1.7" />
                <path d="m11.2 12.3 7.3-7.3 2.8 2.8-2.1 2.1 1.4 1.4-2 2-1.4-1.4-2.8 2.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="8" cy="15.5" r="1" fill="currentColor" />
              </svg>
            </span>
            <h2 id="recovery-title">Forgot your password?</h2>
            <p>Enter your registered email address and we’ll help you recover access to your account.</p>
          </div>
          <ForgotPasswordForm />
        </div>

        <footer className={shared.formFooter}><span>© 2025 CollabNepal</span><span><i />Your account stays protected</span></footer>
      </section>
    </main>
  );
}
