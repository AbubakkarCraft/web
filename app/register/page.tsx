import Image from "next/image";
import Link from "next/link";
import RegisterForm from "@/components/forms/RegisterForm";
import type { RegistrationRole } from "@/types/register";
import styles from "./register.module.css";

type RegisterPageProps = {
  searchParams: Promise<{ role?: string | string[] }>;
};

export default async function RegisterPage({ searchParams }: RegisterPageProps) {
  const params = await searchParams;
  const roleParam = Array.isArray(params.role) ? params.role[0] : params.role;
  const initialRole: RegistrationRole = roleParam === "creator" ? "creator" : "brand";
  const roleTitle = initialRole === "creator" ? "creator" : "brand";

  return (
    <main className={styles.registerPage}>
      <section className={styles.storyPanel} aria-labelledby="story-title">
        <Link className={styles.brand} href="/" aria-label="CollabNepal home">
          <span className={styles.brandSymbol} aria-hidden="true"><i /><i /><i /></span>
          <span>Collab<span>Nepal</span></span>
        </Link>

        <div className={styles.storyContent}>
          <span className={styles.storyEyebrow}><i />Nepal’s collaboration community</span>
          <h1 id="story-title">Good work<br />happens <em>together.</em></h1>
          <p>Meet the people behind Nepal’s next great brand stories. Create meaningful partnerships, with the clarity and trust to make every collaboration count.</p>

          <div className={styles.photoPair} aria-label="Brands and creators collaborating in Nepal">
            <div className={styles.photoMain}>
              <Image src="/images/role-brand.jpg" alt="Nepali business owner preparing handmade products" fill priority sizes="(max-width: 820px) 88vw, 40vw" />
            </div>
            <div className={styles.photoInset}>
              <Image src="/images/role-creator.jpg" alt="Nepali creator filming a product story" fill sizes="(max-width: 820px) 42vw, 18vw" />
            </div>
            <div className={styles.photoBadge}><span>✦</span> Made for collaborations that matter</div>
          </div>

          <div className={styles.trustRow}>
            <div className={styles.trustItem}><span className={styles.trustIcon}>⌖</span><span><strong>Built for Nepal</strong><small>Kathmandu · Pokhara · beyond</small></span></div>
            <div className={styles.trustItem}><span className={styles.trustIcon}>♢</span><span><strong>Protected milestones</strong><small>Clear briefs and secure payouts</small></span></div>
          </div>
        </div>

        <div className={styles.storyFooter}><span>COLLABNEPAL</span><span>Creators × Brands</span><span>01 / 03</span></div>
      </section>

      <section className={styles.formPanel} aria-labelledby="register-title">
        <header className={styles.formHeader}>
          <span className={styles.stepLabel}>STEP 2 OF 3 <i /> ACCOUNT DETAILS</span>
          <span className={styles.formHeaderLogin}>Already a member? <Link href="/login">Log in</Link></span>
        </header>

        <div className={styles.formContent}>
          <div className={styles.formIntro}>
            <span className={styles.formKicker}>Your {roleTitle} journey starts here</span>
            <h2 id="register-title">Create your account</h2>
            <p>Set up your profile to find your next great collaboration.</p>
          </div>
          <RegisterForm key={initialRole} initialRole={initialRole} />
        </div>
        <footer className={styles.formFooter}><span>© 2025 CollabNepal</span><span><i />Your details stay private and secure</span></footer>
      </section>
    </main>
  );
}
