import Image from "next/image";
import Link from "next/link";
import LoginForm from "@/components/forms/LoginForm";
import shared from "@/app/register/register.module.css";
import styles from "./login.module.css";

export default function LoginPage() {
  return (
    <main className={shared.registerPage}>
      <section className={shared.storyPanel} aria-labelledby="login-story-title">
        <Link className={shared.brand} href="/" aria-label="CollabNepal home">
          <span className={shared.brandSymbol} aria-hidden="true"><i /><i /><i /></span>
          <span>Collab<span>Nepal</span></span>
        </Link>

        <div className={shared.storyContent}>
          <span className={shared.storyEyebrow}><i />Good to have you back</span>
          <h1 id="login-story-title">Your next story<br />starts <em>together.</em></h1>
          <p>Pick up where you left off. Connect with the people and ideas helping Nepal’s creator community grow.</p>

          <div className={shared.photoPair} aria-label="CollabNepal brands and creators">
            <div className={shared.photoMain}>
              <Image src="/images/role-creator.jpg" alt="Nepali creator filming a product story" fill priority sizes="(max-width: 820px) 88vw, 40vw" />
            </div>
            <div className={shared.photoInset}>
              <Image src="/images/role-brand.jpg" alt="Nepali business owner preparing handmade products" fill sizes="(max-width: 820px) 42vw, 18vw" />
            </div>
            <div className={shared.photoBadge}><span>✦</span> Your community is right here</div>
          </div>

          <div className={shared.trustRow}>
            <div className={shared.trustItem}><span className={shared.trustIcon}>⌖</span><span><strong>Made for Nepal</strong><small>Homegrown brands and creators</small></span></div>
            <div className={shared.trustItem}><span className={shared.trustIcon}>♢</span><span><strong>Built on trust</strong><small>Better collaborations, together</small></span></div>
          </div>
        </div>

        <div className={shared.storyFooter}><span>COLLABNEPAL</span><span>Creators × Brands</span><span>MEMBER ACCESS</span></div>
      </section>

      <section className={shared.formPanel} aria-labelledby="login-title">
        <header className={shared.formHeader}>
          <span className={shared.stepLabel}><i />COLLABNEPAL ACCOUNT</span>
          <Link className={styles.headerCreateLink} href="/">Create an account</Link>
        </header>

        <div className={shared.formContent}>
          <div className={shared.formIntro}>
            <span className={shared.formKicker}>Welcome back</span>
            <h2 id="login-title">Log in to your account</h2>
            <p>Enter your details to continue to CollabNepal.</p>
          </div>
          <LoginForm />
        </div>

        <footer className={shared.formFooter}><span>© 2025 CollabNepal</span><span><i />Your details stay private</span></footer>
      </section>
    </main>
  );
}
