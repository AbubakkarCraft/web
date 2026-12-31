"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

type Role = {
  id: "brand" | "creator";
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageLabels: [string, string];
  features: { icon: string; title: string; text: string }[];
  href: string;
  action: string;
  featured?: boolean;
};

const roles: Role[] = [
  {
    id: "brand",
    eyebrow: "For businesses & startups",
    title: "Business / Brand",
    description:
      "Discover creators and manage marketing campaigns for your business with guaranteed deliverable escrow.",
    image: "/images/role-brand.jpg",
    imageAlt: "Nepali craft business owner preparing products in her shop",
    imageLabels: ["Trusted by Nepali brands", "Milestone escrow"],
    features: [
      { icon: "✳", title: "Create campaigns", text: "Publish detailed milestone briefs with secured NPR budget escrow." },
      { icon: "⌕", title: "Discover creators", text: "Meet verified Nepali storytellers across Kathmandu, Pokhara, and Lalitpur." },
      { icon: "▥", title: "Track results", text: "Follow delivery, licensing, and campaign performance in one place." },
    ],
    href: "/register?role=brand",
    action: "Continue as Brand",
    featured: true,
  },
  {
    id: "creator",
    eyebrow: "For storytellers & influencers",
    title: "Content Creator",
    description:
      "Find brand partnerships and grow your creator journey with protected milestone releases.",
    image: "/images/role-creator.jpg",
    imageAlt: "Creator filming a product story at a Kathmandu cafe",
    imageLabels: ["Protected payments", "Zero platform fee"],
    features: [
      { icon: "◉", title: "Explore campaigns", text: "Apply to curated paid briefs with clear, protected milestones." },
      { icon: "▧", title: "Build your portfolio", text: "Showcase your media kit, niche, and past brand collaborations." },
      { icon: "♡", title: "Get collaborations", text: "Connect directly with verified homegrown brands." },
    ],
    href: "/register?role=creator",
    action: "Continue as Creator",
  },
];

function RoleCard({
  role,
  selected,
  onSelect,
}: {
  role: Role;
  selected: boolean;
  onSelect: (roleId: Role["id"]) => void;
}) {
  return (
    <article className={`role-card${role.featured ? " role-card-featured" : ""}${selected ? " role-card-selected" : ""}`}>
      <button
        className="role-select-button"
        type="button"
        aria-label={`Select ${role.title}`}
        aria-pressed={selected}
        onClick={() => onSelect(role.id)}
      />
      <div className="card-topline">
        <span className={`role-tag${role.featured ? " role-tag-brand" : ""}`}>
          <span className="tag-dot" />{role.eyebrow}
        </span>
        <span className="selection-mark" aria-hidden="true"><span /></span>
      </div>

      <div className="role-image">
        <Image src={role.image} alt={role.imageAlt} fill sizes="(max-width: 760px) 92vw, 44vw" />
        <div className="image-shade" />
        <span className="image-caption image-caption-left"><span>✦</span>{role.imageLabels[0]}</span>
        <span className="image-caption image-caption-right">{role.imageLabels[1]}</span>
      </div>

      <div className="card-copy">
        <h2>{role.title}</h2>
        <p>{role.description}</p>
      </div>

      <ul className="feature-list">
        {role.features.map((feature) => (
          <li className="feature" key={feature.title}>
            <span className="feature-icon" aria-hidden="true">{feature.icon}</span>
            <span><strong>{feature.title}</strong><span className="feature-description">{feature.text}</span></span>
          </li>
        ))}
      </ul>

      <Link className={`continue-link${role.featured ? " continue-link-primary" : ""}`} href={role.href}>
        {role.action}<span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}

function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>;
}

export default function Home() {
  const [selectedRole, setSelectedRole] = useState<Role["id"]>("brand");

  return (
    <main className="page-shell">
      <div className="site-frame">
        <header className="site-header">
          <Link className="wordmark" href="/" aria-label="CollabNepal home">
            <BrandMark /><span>Collab<span className="wordmark-accent">Nepal</span></span>
          </Link>
          <div className="step-indicator" aria-label="Step 1 of 3: Account type">
            <span>Step 1 of 3: Account type</span>
            <span className="step-track"><i /><i /><i /></span>
          </div>
          <div className="header-login"><span>Already have an account?</span><Link href="/login">Log in</Link><span className="account-icon" aria-hidden="true">↗</span></div>
        </header>

        <section className="intro" aria-labelledby="page-title">
          <div className="welcome-pill"><span>✦</span>Onboarding <b>·</b> Welcome to CollabNepal</div>
          <h1 id="page-title">How would you like to use<br className="desktop-break" /> <em>CollabNepal</em>?</h1>
          <p>Choose your role to get an experience designed around your goals. Connect,<br className="desktop-break" /> collaborate, and grow Nepal’s creator economy together.</p>
        </section>

        <section className="role-grid" aria-label="Choose your account type">
          {roles.map((role) => (
            <RoleCard
              key={role.id}
              role={role}
              selected={selectedRole === role.id}
              onSelect={setSelectedRole}
            />
          ))}
        </section>

        <section className="trust-strip" aria-label="Platform highlights">
          <span><i>⌖</i>Kathmandu · Pokhara · Lalitpur</span><b>•</b>
          <span><i>♢</i>Protected milestone payments</span><b>•</b>
          <span><i>▤</i>Nepal PAN / VAT ready</span>
        </section>
        <p className="role-note">Not sure yet? You can switch roles or add another profile later in your account settings. <a href="mailto:hello@collabnepal.com">Need a team account? Talk to us.</a></p>

        <footer className="site-footer">
          <span>© 2025 CollabNepal. Made for Nepal’s creator community.</span>
          <span className="secure-note"><i>♢</i>Secure collaboration, from brief to payout</span>
        </footer>
      </div>
    </main>
  );
}
